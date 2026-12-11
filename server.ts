import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

type BookingStatus = 'pending' | 'scheduled' | 'completed' | 'cancelled';

interface BookingPublic {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  serviceIdx: number;
  preferredDoctorIdx: number | null;
  preferredBranchIdx: number;
  status: BookingStatus;
  scheduledDate: string | null;
  scheduledTime: string | null;
  assignedDoctorIdx: number | null;
  assignedBranchIdx: number;
  adminNote: string;
  createdAt: string;
}

interface StoredBooking extends BookingPublic {
  receiptHash: string;
}

interface StoredAdmin {
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface ClinicStore {
  admin: StoredAdmin | null;
  bookings: StoredBooking[];
}

interface AdminTokenPayload {
  sub: 'admin';
  email: string;
  jti: string;
  iat: number;
  exp: number;
}

interface AuthedRequest extends Request {
  adminAuth?: AdminTokenPayload;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.klykium-data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16
    ? process.env.ADMIN_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const revokedTokens = new Map<string, number>(); // jti -> expMs
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getEnvAdminConfig(): { email: string; password: string } | null {
  const email = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (email.length > 0 && password.length > 0) {
    return { email, password };
  }
  return null;
}

function ensureStoreDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function readStore(): ClinicStore {
  ensureStoreDir();
  if (!fs.existsSync(STORE_FILE)) {
    return { admin: null, bookings: [] };
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ClinicStore>;
    return {
      admin: parsed.admin && typeof parsed.admin === 'object' ? parsed.admin : null,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
    };
  } catch {
    return { admin: null, bookings: [] };
  }
}

function writeStore(store: ClinicStore): void {
  ensureStoreDir();
  const tmpPath = `${STORE_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), { mode: 0o600 });
  fs.renameSync(tmpPath, STORE_FILE);
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(sha256Hex(a), 'hex');
  const bufB = Buffer.from(sha256Hex(b), 'hex');
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashPasswordScrypt(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPasswordScrypt(password: string, salt: string, expectedHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signAdminToken(email: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminTokenPayload = {
    sub: 'admin',
    email,
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + TOKEN_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

function pruneRevokedTokens(): void {
  const nowMs = Date.now();
  for (const [jti, expMs] of revokedTokens.entries()) {
    if (expMs <= nowMs) revokedTokens.delete(jti);
  }
}

function getActiveAdminEmail(store: ClinicStore): string | null {
  const envCfg = getEnvAdminConfig();
  if (envCfg) return envCfg.email;
  return store.admin?.email ?? null;
}

function verifyAdminToken(token: string, store: ClinicStore): AdminTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<AdminTokenPayload>;
    if (
      parsed.sub !== 'admin' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    const nowSec = Math.floor(Date.now() / 1000);
    if (parsed.exp <= nowSec) return null;

    pruneRevokedTokens();
    if (revokedTokens.has(parsed.jti)) return null;

    const activeEmail = getActiveAdminEmail(store);
    if (!activeEmail || !timingSafeEqualStr(parsed.email.toLowerCase(), activeEmail.toLowerCase())) {
      return null;
    }

    return parsed as AdminTokenPayload;
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const store = readStore();
  const payload = verifyAdminToken(token, store);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  req.adminAuth = payload;
  next();
}

function sanitizeBooking(record: StoredBooking): BookingPublic {
  const { receiptHash: _ignored, ...rest } = record;
  return rest;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  return /^[+\d\u0660-\u0669][\d\u0660-\u0669\s()-]{6,29}$/.test(phone);
}

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginAttempts.delete(ip);
    return false;
  }
  return entry.count >= 10;
}

function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const existing = loginAttempts.get(ip);
  if (!existing || now > existing.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + windowMs });
  } else {
    existing.count += 1;
  }
}

function clearFailedLogins(ip: string): void {
  loginAttempts.delete(ip);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Check admin configuration & current Bearer token validity
  app.get('/api/admin/auth/status', (req: Request, res: Response) => {
    const store = readStore();
    const envCfg = getEnvAdminConfig();
    const envConfigured = Boolean(envCfg);
    const configured = envConfigured || Boolean(store.admin);

    const token = extractBearerToken(req);
    const payload = token ? verifyAdminToken(token, store) : null;

    res.json({
      configured,
      envConfigured,
      authenticated: Boolean(payload),
      email: payload ? payload.email : null,
    });
  });

  // One-time first-run admin setup when env ADMIN_EMAIL/ADMIN_PASSWORD are unset and no admin exists yet
  app.post('/api/admin/auth/setup', (req: Request, res: Response) => {
    const store = readStore();
    if (getEnvAdminConfig() || store.admin !== null) {
      res.status(403).json({ error: 'Admin account is already configured.' });
      return;
    }

    const body = req.body as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid admin email address.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPasswordScrypt(password, salt);

    store.admin = {
      email,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = signAdminToken(email);
    res.status(201).json({ token, email });
  });

  // Admin email + password login
  app.post('/api/admin/auth/login', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({ error: 'Too many login attempts. Please try again later.' });
      return;
    }

    const body = req.body as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email) || password.length === 0 || password.length > 128) {
      recordFailedLogin(ip);
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const store = readStore();
    const envCfg = getEnvAdminConfig();

    if (envCfg) {
      const emailMatch = timingSafeEqualStr(email, envCfg.email);
      const passMatch = timingSafeEqualStr(password, envCfg.password);
      if (!emailMatch || !passMatch) {
        recordFailedLogin(ip);
        res.status(401).json({ error: 'Invalid email or password.' });
        return;
      }
      clearFailedLogins(ip);
      const token = signAdminToken(envCfg.email);
      res.json({ token, email: envCfg.email });
      return;
    }

    if (!store.admin) {
      res.status(400).json({ error: 'Admin account has not been set up yet.' });
      return;
    }

    const emailMatch = timingSafeEqualStr(email, store.admin.email.toLowerCase());
    const passMatch = verifyPasswordScrypt(
      password,
      store.admin.salt,
      store.admin.passwordHash
    );
    if (!emailMatch || !passMatch) {
      recordFailedLogin(ip);
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    clearFailedLogins(ip);
    const token = signAdminToken(store.admin.email);
    res.json({ token, email: store.admin.email });
  });

  // Admin logout (revokes current session token in memory)
  app.post('/api/admin/auth/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      const store = readStore();
      const payload = verifyAdminToken(token, store);
      if (payload) {
        revokedTokens.set(payload.jti, payload.exp * 1000);
      }
    }
    res.json({ ok: true });
  });

  // Public customer booking submission
  app.post('/api/bookings', (req: Request, res: Response) => {
    const body = req.body as {
      firstName?: unknown;
      lastName?: unknown;
      phone?: unknown;
      serviceIdx?: unknown;
      preferredDoctorIdx?: unknown;
      preferredBranchIdx?: unknown;
    };

    const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

    if (firstName.length < 2 || firstName.length > 80) {
      res.status(400).json({ error: 'Invalid first name.' });
      return;
    }
    if (lastName.length < 2 || lastName.length > 80) {
      res.status(400).json({ error: 'Invalid last name.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Invalid phone number.' });
      return;
    }

    const serviceIdx =
      typeof body.serviceIdx === 'number' &&
      Number.isInteger(body.serviceIdx) &&
      body.serviceIdx >= 0 &&
      body.serviceIdx <= 3
        ? body.serviceIdx
        : 0;

    const preferredDoctorIdx =
      typeof body.preferredDoctorIdx === 'number' &&
      Number.isInteger(body.preferredDoctorIdx) &&
      body.preferredDoctorIdx >= 0 &&
      body.preferredDoctorIdx <= 2
        ? body.preferredDoctorIdx
        : null;

    const preferredBranchIdx =
      typeof body.preferredBranchIdx === 'number' &&
      Number.isInteger(body.preferredBranchIdx) &&
      body.preferredBranchIdx >= 0 &&
      body.preferredBranchIdx <= 2
        ? body.preferredBranchIdx
        : 0;

    const receiptToken = crypto.randomBytes(16).toString('hex');
    const record: StoredBooking = {
      id: `REQ-${crypto.randomInt(100000, 999999)}`,
      firstName,
      lastName,
      phone,
      serviceIdx,
      preferredDoctorIdx,
      preferredBranchIdx,
      status: 'pending',
      scheduledDate: null,
      scheduledTime: null,
      assignedDoctorIdx: preferredDoctorIdx ?? 0,
      assignedBranchIdx: preferredBranchIdx,
      adminNote: '',
      createdAt: new Date().toISOString(),
      receiptHash: sha256Hex(receiptToken),
    };

    const store = readStore();
    store.bookings = [record, ...store.bookings].slice(0, 500);
    writeStore(store);

    res.status(201).json({
      booking: sanitizeBooking(record),
      receiptToken,
    });
  });

  // Customer status lookup strictly for their own receipt tokens
  app.post('/api/bookings/my-status', (req: Request, res: Response) => {
    const body = req.body as { receipts?: unknown };
    if (!Array.isArray(body.receipts)) {
      res.status(400).json({ error: 'Invalid receipts list.' });
      return;
    }

    const store = readStore();
    const results: BookingPublic[] = [];

    for (const item of body.receipts.slice(0, 20)) {
      if (!item || typeof item !== 'object') continue;
      const { id, receiptToken } = item as { id?: unknown; receiptToken?: unknown };
      if (typeof id !== 'string' || typeof receiptToken !== 'string' || receiptToken.length < 16) {
        continue;
      }
      const found = store.bookings.find((b) => b.id === id);
      if (!found) continue;
      if (timingSafeEqualStr(sha256Hex(receiptToken), found.receiptHash)) {
        results.push(sanitizeBooking(found));
      }
    }

    res.json({ bookings: results });
  });

  // Protected Admin Routes
  app.get('/api/admin/bookings', requireAdmin, (_req: AuthedRequest, res: Response) => {
    const store = readStore();
    res.json({
      bookings: store.bookings.map(sanitizeBooking),
    });
  });

  app.post('/api/admin/bookings/sample', requireAdmin, (req: AuthedRequest, res: Response) => {
    const body = req.body as { lang?: unknown; branchIdx?: unknown };
    const isAr = body.lang === 'AR';
    const branchIdx =
      typeof body.branchIdx === 'number' &&
      Number.isInteger(body.branchIdx) &&
      body.branchIdx >= 0 &&
      body.branchIdx <= 2
        ? body.branchIdx
        : 0;

    const record: StoredBooking = {
      id: `REQ-${crypto.randomInt(100000, 999999)}`,
      firstName: isAr ? 'أحمد' : 'Daniel',
      lastName: isAr ? 'العتيبي' : 'Brooks',
      phone: '+966 55 842 1900',
      serviceIdx: 0,
      preferredDoctorIdx: 0,
      preferredBranchIdx: branchIdx,
      status: 'pending',
      scheduledDate: null,
      scheduledTime: null,
      assignedDoctorIdx: 0,
      assignedBranchIdx: branchIdx,
      adminNote: '',
      createdAt: new Date().toISOString(),
      receiptHash: sha256Hex(crypto.randomBytes(16).toString('hex')),
    };

    const store = readStore();
    store.bookings = [record, ...store.bookings].slice(0, 500);
    writeStore(store);

    res.status(201).json({ booking: sanitizeBooking(record) });
  });

  app.patch('/api/admin/bookings/:id', requireAdmin, (req: AuthedRequest, res: Response) => {
    const targetId = req.params.id;
    const store = readStore();
    const index = store.bookings.findIndex((b) => b.id === targetId);
    if (index === -1) {
      res.status(404).json({ error: 'Booking request not found.' });
      return;
    }

    const current = store.bookings[index];
    const body = req.body as {
      status?: unknown;
      scheduledDate?: unknown;
      scheduledTime?: unknown;
      assignedDoctorIdx?: unknown;
      assignedBranchIdx?: unknown;
      adminNote?: unknown;
    };

    const allowedStatuses: BookingStatus[] = ['pending', 'scheduled', 'completed', 'cancelled'];
    const nextStatus: BookingStatus =
      typeof body.status === 'string' && allowedStatuses.includes(body.status as BookingStatus)
        ? (body.status as BookingStatus)
        : current.status;

    const nextDate =
      body.scheduledDate === null
        ? null
        : typeof body.scheduledDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.scheduledDate)
          ? body.scheduledDate
          : current.scheduledDate;

    const nextTime =
      body.scheduledTime === null
        ? null
        : typeof body.scheduledTime === 'string' && body.scheduledTime.trim().length <= 30
          ? body.scheduledTime.trim()
          : current.scheduledTime;

    const nextDoc =
      body.assignedDoctorIdx === null
        ? null
        : typeof body.assignedDoctorIdx === 'number' &&
            Number.isInteger(body.assignedDoctorIdx) &&
            body.assignedDoctorIdx >= 0 &&
            body.assignedDoctorIdx <= 2
          ? body.assignedDoctorIdx
          : current.assignedDoctorIdx;

    const nextBranch =
      typeof body.assignedBranchIdx === 'number' &&
      Number.isInteger(body.assignedBranchIdx) &&
      body.assignedBranchIdx >= 0 &&
      body.assignedBranchIdx <= 2
        ? body.assignedBranchIdx
        : current.assignedBranchIdx;

    const nextNote =
      typeof body.adminNote === 'string'
        ? body.adminNote.trim().slice(0, 500)
        : current.adminNote;

    if (nextStatus === 'scheduled' && (!nextDate || !nextTime)) {
      res.status(400).json({ error: 'Appointment date and time are required.' });
      return;
    }

    const updated: StoredBooking = {
      ...current,
      status: nextStatus,
      scheduledDate: nextDate,
      scheduledTime: nextTime,
      assignedDoctorIdx: nextDoc,
      assignedBranchIdx: nextBranch,
      adminNote: nextNote,
    };

    store.bookings[index] = updated;
    writeStore(store);

    res.json({ booking: sanitizeBooking(updated) });
  });

  app.delete('/api/admin/bookings/:id', requireAdmin, (req: AuthedRequest, res: Response) => {
    const targetId = req.params.id;
    const store = readStore();
    const prevLen = store.bookings.length;
    store.bookings = store.bookings.filter((b) => b.id !== targetId);
    if (store.bookings.length === prevLen) {
      res.status(404).json({ error: 'Booking request not found.' });
      return;
    }
    writeStore(store);
    res.json({ ok: true });
  });

  // Frontend serving (Vite middleware in dev, dist/ in production)
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KLYKIUM server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
