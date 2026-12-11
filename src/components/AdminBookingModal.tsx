import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { BookingRequest, BookingStatus } from '../types/booking';

interface AdminAuthStatusResponse {
  configured: boolean;
  envConfigured: boolean;
  authenticated: boolean;
  email: string | null;
}

interface AdminBookingModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
  adminToken: string | null;
  adminEmail: string | null;
  onAuthSuccess: (token: string, email: string) => void;
  onLogout: () => void;
  requests: BookingRequest[];
  loadingRequests: boolean;
  onUpdateRequest: (id: string, patch: Partial<BookingRequest>) => Promise<void>;
  onDeleteRequest: (id: string) => Promise<void>;
  onAddSampleRequest: () => Promise<void>;
}

type FilterTab = 'all' | 'pending' | 'scheduled' | 'cancelled';

interface DraftSchedule {
  date: string;
  time: string;
  doctorIdx: number | null;
  branchIdx: number;
  adminNote: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const AdminBookingModal: React.FC<AdminBookingModalProps> = ({
  open,
  onClose,
  t,
  adminToken,
  adminEmail,
  onAuthSuccess,
  onLogout,
  requests,
  loadingRequests,
  onUpdateRequest,
  onDeleteRequest,
  onAddSampleRequest,
}) => {
  const [authLoading, setAuthLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submittingAuth, setSubmittingAuth] = useState(false);
  const [authError, setAuthError] = useState('');

  const [filter, setFilter] = useState<FilterTab>('all');
  const [drafts, setDrafts] = useState<Record<string, DraftSchedule>>({});
  const [errorById, setErrorById] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    let active = true;
    setAuthLoading(true);
    setAuthError('');

    const headers: Record<string, string> = {};
    if (adminToken) {
      headers.Authorization = `Bearer ${adminToken}`;
    }

    fetch('/api/admin/auth/status', { headers })
      .then(async (res) => {
        if (!res.ok) throw new Error('status_failed');
        return (await res.json()) as AdminAuthStatusResponse;
      })
      .then((data) => {
        if (!active) return;
        setConfigured(data.configured);
        if (adminToken && !data.authenticated) {
          onLogout();
        }
      })
      .catch(() => {
        if (!active) return;
        setConfigured(true);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, [open, adminToken, onLogout]);

  if (!open) return null;

  const isAuthenticated = Boolean(adminToken);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setAuthError(t.admin.errorInvalidEmail);
      return;
    }

    if (!configured) {
      if (password.length < 8) {
        setAuthError(t.admin.errorPasswordMin);
        return;
      }
      if (password !== confirmPassword) {
        setAuthError(t.admin.errorPasswordMismatch);
        return;
      }
    } else if (password.length === 0) {
      setAuthError(t.admin.errorInvalidCredentials);
      return;
    }

    setSubmittingAuth(true);
    setAuthError('');

    try {
      const endpoint = configured ? '/api/admin/auth/login' : '/api/admin/auth/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        email?: string;
        error?: string;
      };

      if (!res.ok || !data.token || !data.email) {
        setAuthError(
          res.status === 401
            ? t.admin.errorInvalidCredentials
            : data.error || t.admin.errorGenericAuth
        );
        return;
      }

      setPassword('');
      setConfirmPassword('');
      setConfigured(true);
      onAuthSuccess(data.token, data.email);
    } catch {
      setAuthError(t.admin.errorGenericAuth);
    } finally {
      setSubmittingAuth(false);
    }
  };

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const scheduledCount = requests.filter((r) => r.status === 'scheduled').length;

  const filteredRequests = requests.filter((req) => {
    if (filter === 'all') return true;
    if (filter === 'scheduled') return req.status === 'scheduled' || req.status === 'completed';
    return req.status === filter;
  });

  const getDraft = (req: BookingRequest): DraftSchedule => {
    if (drafts[req.id]) return drafts[req.id];
    return {
      date: req.scheduledDate || getTodayIso(),
      time: req.scheduledTime || t.booking.timeSlots[1],
      doctorIdx: req.assignedDoctorIdx ?? req.preferredDoctorIdx ?? 0,
      branchIdx: req.assignedBranchIdx ?? req.preferredBranchIdx ?? 0,
      adminNote: req.adminNote || '',
    };
  };

  const setDraftField = (req: BookingRequest, patch: Partial<DraftSchedule>) => {
    const current = getDraft(req);
    setDrafts((prev) => ({
      ...prev,
      [req.id]: { ...current, ...patch },
    }));
    if (errorById[req.id]) {
      setErrorById((prev) => {
        const next = { ...prev };
        delete next[req.id];
        return next;
      });
    }
  };

  const handleConfirmSchedule = async (req: BookingRequest) => {
    const draft = getDraft(req);
    if (!draft.date || !draft.time) {
      setErrorById((prev) => ({ ...prev, [req.id]: t.admin.errorMissingSchedule }));
      return;
    }
    await onUpdateRequest(req.id, {
      status: 'scheduled',
      scheduledDate: draft.date,
      scheduledTime: draft.time,
      assignedDoctorIdx: draft.doctorIdx,
      assignedBranchIdx: draft.branchIdx,
      adminNote: draft.adminNote.trim(),
    });
  };

  const statusLabel = (status: BookingStatus) => {
    if (status === 'scheduled') return t.booking.scheduledBadge;
    if (status === 'completed') return t.booking.completedBadge;
    if (status === 'cancelled') return t.booking.cancelledBadge;
    return t.booking.pendingBadge;
  };

  const statusStyle = (status: BookingStatus) => {
    if (status === 'scheduled') return 'bg-[#1A1A1D] text-white border-[#1A1A1D]';
    if (status === 'completed') return 'bg-[#E6E7EA] text-[#1A1A1D] border-[#D8D9DE]';
    if (status === 'cancelled') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-amber-50 text-amber-800 border-amber-200';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAuthenticated ? t.admin.title : t.admin.loginTitle}
      className="fixed inset-0 z-50 bg-[#0B0C0E]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        dir={t.dir}
        className={`w-full ${
          isAuthenticated ? 'max-w-4xl' : 'max-w-md'
        } max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#D8D9DE] p-5 sm:p-7 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {authLoading ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F1F2F4] border border-[#D8D9DE] flex items-center justify-center mx-auto">
              <Lock className="w-4 h-4 text-[#1A1A1D]" />
            </div>
            <p className="text-xs text-[#686B72]">{t.admin.authChecking}</p>
          </div>
        ) : !isAuthenticated ? (
          /* Admin Login or First-Run Setup View */
          <div>
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E7EA]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.1em] text-[#7D8088]">
                  {configured ? t.admin.loginKicker : t.admin.setupKicker}
                </div>
                <h3 className="text-xl sm:text-2xl font-light tracking-[-0.02em] text-[#1A1A1D] mt-1">
                  {configured ? t.admin.loginTitle : t.admin.setupTitle}
                </h3>
                <p className="text-xs text-[#686B72] mt-1.5 leading-relaxed">
                  {configured ? t.admin.loginSubtitle : t.admin.setupSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close admin modal"
                className="p-1.5 rounded-lg hover:bg-[#F1F2F4] text-[#1A1A1D] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="kly-admin-email"
                  className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                >
                  {t.admin.emailLabel}
                </label>
                <input
                  id="kly-admin-email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.admin.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                />
              </div>

              <div>
                <label
                  htmlFor="kly-admin-password"
                  className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                >
                  {t.admin.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    id="kly-admin-password"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    autoComplete={configured ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.admin.passwordPlaceholder}
                    className="w-full px-3.5 py-2.5 pe-10 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-[#7D8088] hover:text-[#1A1A1D] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!configured && (
                <div>
                  <label
                    htmlFor="kly-admin-confirm"
                    className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                  >
                    {t.admin.confirmPasswordLabel}
                  </label>
                  <input
                    id="kly-admin-confirm"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t.admin.confirmPasswordPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                  />
                </div>
              )}

              {authError && (
                <p className="text-xs text-red-600" role="alert">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingAuth}
                className="w-full py-3 rounded-[10px] bg-[#1A1A1D] hover:bg-[#2B2B30] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>
                  {submittingAuth
                    ? t.admin.signingInLabel
                    : configured
                      ? t.admin.loginSubmitBtn
                      : t.admin.setupSubmitBtn}
                </span>
              </button>

              <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#7D8088]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{t.admin.envManagedNotice}</span>
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard View */
          <>
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E6E7EA]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.1em] text-[#7D8088]">
                  {t.admin.kicker}
                </div>
                <h3 className="text-xl sm:text-2xl font-light tracking-[-0.02em] text-[#1A1A1D] mt-1">
                  {t.admin.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#686B72] mt-1">{t.admin.subtitle}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {adminEmail && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#F6F7F9] border border-[#E6E7EA] text-[11px] text-[#5A5A60]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1A1A1D]" />
                    <span dir="ltr" className="font-medium text-[#1A1A1D]">
                      {adminEmail}
                    </span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-3 py-1.5 rounded-[9px] border border-[#D8D9DE] bg-white hover:bg-[#F6F7F9] text-[#1A1A1D] text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.admin.logoutBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close admin panel"
                  className="p-2 rounded-lg hover:bg-[#F1F2F4] text-[#1A1A1D] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Summary Metrics & Filter Tabs */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A5A60] tabular-nums">
                <span>
                  {t.admin.totalLabel}: <strong className="text-[#1A1A1D]">{requests.length}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.admin.pendingLabel}: <strong className="text-amber-700">{pendingCount}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.admin.scheduledLabel}:{' '}
                  <strong className="text-[#1A1A1D]">{scheduledCount}</strong>
                </span>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#E6E7EA]">
                {(
                  [
                    { id: 'all', label: t.admin.filterAll },
                    { id: 'pending', label: t.admin.filterPending },
                    { id: 'scheduled', label: t.admin.filterScheduled },
                    { id: 'cancelled', label: t.admin.filterCancelled },
                  ] as { id: FilterTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === tab.id
                        ? 'bg-[#1A1A1D] text-white'
                        : 'text-[#5A5A60] hover:text-[#1A1A1D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Requests List */}
            {loadingRequests ? (
              <div className="mt-6 rounded-[16px] bg-[#F6F7F9] border border-[#E6E7EA] p-8 text-center text-xs text-[#686B72]">
                {t.admin.authChecking}
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="mt-6 rounded-[16px] bg-[#F6F7F9] border border-[#E6E7EA] p-8 text-center">
                <p className="text-sm font-medium text-[#1A1A1D]">{t.admin.emptyTitle}</p>
                <p className="text-xs text-[#686B72] mt-1 max-w-md mx-auto">
                  {t.admin.emptyBody}
                </p>
                {requests.length === 0 && (
                  <button
                    type="button"
                    onClick={onAddSampleRequest}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-[9px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.admin.addSampleRequest}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredRequests.map((req) => {
                  const draft = getDraft(req);
                  const err = errorById[req.id];
                  return (
                    <div
                      key={req.id}
                      className="rounded-[16px] bg-[#F6F7F9] border border-[#D8D9DE] p-4 sm:p-5 space-y-4"
                    >
                      {/* Request Top Row: Customer Info & Status */}
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E6E7EA]">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-medium text-[#1A1A1D]">
                              {req.firstName} {req.lastName}
                            </span>
                            <span
                              dir="ltr"
                              className="text-[11px] font-mono text-[#7D8088] tabular-nums"
                            >
                              ({req.id})
                            </span>
                          </div>
                          <div className="text-xs text-[#5A5A60] flex flex-wrap items-center gap-2">
                            <span className="text-[#7D8088]">{t.admin.customerPhoneLabel}:</span>
                            <span dir="ltr" className="font-medium text-[#1A1A1D] select-all">
                              {req.phone}
                            </span>
                          </div>
                          <div className="text-xs text-[#5A5A60]">
                            <span className="text-[#7D8088]">
                              {t.admin.customerServiceLabel}:{' '}
                            </span>
                            <span className="font-medium text-[#1A1A1D]">
                              {t.booking.services[req.serviceIdx] ?? t.booking.services[0]}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] border text-[11px] font-medium whitespace-nowrap shrink-0 ${statusStyle(
                            req.status
                          )}`}
                        >
                          {req.status === 'scheduled' || req.status === 'completed' ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          <span>{statusLabel(req.status)}</span>
                        </span>
                      </div>

                      {/* Admin Scheduling Form Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="flex items-center gap-1 text-[11px] font-medium text-[#5A5A60] mb-1">
                            <Calendar className="w-3 h-3" />
                            <span>{t.admin.assignDateLabel}</span>
                          </label>
                          <input
                            type="date"
                            min={getTodayIso()}
                            value={draft.date}
                            onChange={(e) => setDraftField(req, { date: e.target.value })}
                            className="w-full px-2.5 py-2 rounded-[9px] border border-[#D8D9DE] bg-white text-xs text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-1 text-[11px] font-medium text-[#5A5A60] mb-1">
                            <Clock className="w-3 h-3" />
                            <span>{t.admin.assignTimeLabel}</span>
                          </label>
                          <select
                            value={draft.time}
                            onChange={(e) => setDraftField(req, { time: e.target.value })}
                            className="w-full px-2.5 py-2 rounded-[9px] border border-[#D8D9DE] bg-white text-xs text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                          >
                            {t.booking.timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="flex items-center gap-1 text-[11px] font-medium text-[#5A5A60] mb-1">
                            <UserCheck className="w-3 h-3" />
                            <span>{t.admin.assignDoctorLabel}</span>
                          </label>
                          <select
                            value={draft.doctorIdx === null ? '0' : String(draft.doctorIdx)}
                            onChange={(e) =>
                              setDraftField(req, { doctorIdx: Number(e.target.value) })
                            }
                            className="w-full px-2.5 py-2 rounded-[9px] border border-[#D8D9DE] bg-white text-xs text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                          >
                            {t.doctors.items.map((doc, idx) => (
                              <option key={doc.id} value={idx}>
                                {doc.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-[#5A5A60] mb-1">
                            {t.admin.assignBranchLabel}
                          </label>
                          <select
                            value={draft.branchIdx}
                            onChange={(e) =>
                              setDraftField(req, { branchIdx: Number(e.target.value) })
                            }
                            className="w-full px-2.5 py-2 rounded-[9px] border border-[#D8D9DE] bg-white text-xs text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                          >
                            {t.locations.map((loc, idx) => (
                              <option key={loc} value={idx}>
                                {loc}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Admin Note + Action Buttons */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <input
                          type="text"
                          value={draft.adminNote}
                          onChange={(e) => setDraftField(req, { adminNote: e.target.value })}
                          placeholder={t.admin.adminNotePlaceholder}
                          aria-label={t.admin.adminNoteLabel}
                          className="flex-1 px-3 py-2 rounded-[9px] border border-[#D8D9DE] bg-white text-xs text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                        />

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleConfirmSchedule(req)}
                            className="px-3.5 py-2 rounded-[9px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{t.admin.confirmScheduleBtn}</span>
                          </button>

                          {req.status === 'scheduled' && (
                            <button
                              type="button"
                              onClick={() => onUpdateRequest(req.id, { status: 'completed' })}
                              className="px-3 py-2 rounded-[9px] border border-[#D8D9DE] bg-white hover:bg-[#E6E7EA] text-[#1A1A1D] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {t.admin.markCompletedBtn}
                            </button>
                          )}

                          {req.status !== 'cancelled' && (
                            <button
                              type="button"
                              onClick={() => onUpdateRequest(req.id, { status: 'cancelled' })}
                              className="px-3 py-2 rounded-[9px] border border-[#D8D9DE] bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-[#5A5A60] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {t.admin.cancelRequestBtn}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onDeleteRequest(req.id)}
                            aria-label={t.admin.deleteRequestBtn}
                            className="p-2 rounded-[9px] border border-[#D8D9DE] bg-white hover:bg-red-50 hover:text-red-700 text-[#7D8088] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {err && (
                        <p className="text-xs text-red-600" role="alert">
                          {err}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
