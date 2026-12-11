import React, { useCallback, useEffect, useState } from 'react';
import {
  CalendarClock,
  Check,
  Clock,
  Download,
  MonitorPlay,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import { SiteHeader } from './components/SiteHeader';
import { BrandStorySection, VideoModalMode } from './components/BrandStorySection';
import { DoctorsSection } from './components/DoctorsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { UxWalkthroughOverlay } from './components/UxWalkthroughOverlay';
import { AdminBookingModal } from './components/AdminBookingModal';
import { LangCode, TRANSLATIONS } from './data/translations';
import { BookingRequest } from './types/booking';

const MY_RECEIPTS_STORAGE_KEY = 'klykium_my_receipts_v1';

interface BookingReceipt {
  id: string;
  receiptToken: string;
}

function loadStoredReceipts(): BookingReceipt[] {
  try {
    const raw = localStorage.getItem(MY_RECEIPTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is BookingReceipt =>
          Boolean(item) &&
          typeof (item as BookingReceipt).id === 'string' &&
          typeof (item as BookingReceipt).receiptToken === 'string'
      )
      .slice(0, 20);
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<LangCode>('EN');
  const [activeNav, setActiveNav] = useState('home');
  const [selectedLocationIdx, setSelectedLocationIdx] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoMode, setVideoMode] = useState<VideoModalMode>('ux');
  const [uxTourActive, setUxTourActive] = useState(false);
  const [demoSliderPos, setDemoSliderPos] = useState<number | null>(null);

  // Admin auth token held strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [adminRequests, setAdminRequests] = useState<BookingRequest[]>([]);
  const [loadingAdminRequests, setLoadingAdminRequests] = useState(false);

  // Customer request modal state (First Name, Last Name, Phone, Service Type)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceIdx, setServiceIdx] = useState(0);
  const [preferredDoctorIdx, setPreferredDoctorIdx] = useState<number | null>(null);
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedRequest, setConfirmedRequest] = useState<BookingRequest | null>(null);

  const [myReceipts, setMyReceipts] = useState<BookingReceipt[]>(loadStoredReceipts);
  const [myBookings, setMyBookings] = useState<BookingRequest[]>([]);

  const t = TRANSLATIONS[lang];
  const pendingCount = adminToken
    ? adminRequests.filter((r) => r.status === 'pending').length
    : 0;

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    try {
      localStorage.setItem(MY_RECEIPTS_STORAGE_KEY, JSON.stringify(myReceipts));
    } catch {
      // Storage unavailable
    }
  }, [myReceipts]);

  const handleAdminLogout = useCallback(() => {
    const token = adminToken;
    setAdminToken(null);
    setAdminEmail(null);
    setAdminRequests([]);
    if (token) {
      fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
  }, [adminToken]);

  const fetchAdminBookings = useCallback(
    async (tokenOverride?: string) => {
      const token = tokenOverride ?? adminToken;
      if (!token) return;
      setLoadingAdminRequests(true);
      try {
        const res = await fetch('/api/admin/bookings', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          handleAdminLogout();
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as { bookings?: BookingRequest[] };
        if (Array.isArray(data.bookings)) {
          setAdminRequests(data.bookings);
        }
      } catch {
        // Network error
      } finally {
        setLoadingAdminRequests(false);
      }
    },
    [adminToken, handleAdminLogout]
  );

  // Refresh admin bookings whenever admin modal opens with a valid session
  useEffect(() => {
    if (adminOpen && adminToken) {
      void fetchAdminBookings();
    }
  }, [adminOpen, adminToken, fetchAdminBookings]);

  // Refresh customer's own submitted request statuses when booking modal opens
  useEffect(() => {
    if (!bookOpen || myReceipts.length === 0) {
      if (myReceipts.length === 0) setMyBookings([]);
      return;
    }
    let active = true;
    fetch('/api/bookings/my-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ receipts: myReceipts }),
    })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as { bookings?: BookingRequest[] };
      })
      .then((data) => {
        if (active && data && Array.isArray(data.bookings)) {
          setMyBookings(data.bookings);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [bookOpen, myReceipts]);

  const handleNavClick = useCallback((id: string) => {
    setActiveNav(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'about') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'doctors' || id === 'services') {
      document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'reviews') {
      document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookWithDoctor = useCallback(
    (docIdx: number, branchIdx: number, srvIdx: number) => {
      setConfirmedRequest(null);
      setFormError('');
      setPreferredDoctorIdx(docIdx);
      setSelectedLocationIdx(branchIdx);
      setServiceIdx(srvIdx);
      setBookOpen(true);
    },
    []
  );

  const handleAdminAuthSuccess = useCallback(
    (token: string, email: string) => {
      setAdminToken(token);
      setAdminEmail(email);
      void fetchAdminBookings(token);
    },
    [fetchAdminBookings]
  );

  const handleUpdateRequest = useCallback(
    async (id: string, patch: Partial<BookingRequest>) => {
      if (!adminToken) return;
      try {
        const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(patch),
        });
        if (res.status === 401) {
          handleAdminLogout();
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as { booking?: BookingRequest };
        if (data.booking) {
          const updated = data.booking;
          setAdminRequests((prev) => prev.map((r) => (r.id === id ? updated : r)));
          setMyBookings((prev) => prev.map((r) => (r.id === id ? updated : r)));
        }
      } catch {
        // Network error
      }
    },
    [adminToken, handleAdminLogout]
  );

  const handleDeleteRequest = useCallback(
    async (id: string) => {
      if (!adminToken) return;
      try {
        const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.status === 401) {
          handleAdminLogout();
          return;
        }
        if (!res.ok) return;
        setAdminRequests((prev) => prev.filter((r) => r.id !== id));
        setMyBookings((prev) => prev.filter((r) => r.id !== id));
        setMyReceipts((prev) => prev.filter((r) => r.id !== id));
      } catch {
        // Network error
      }
    },
    [adminToken, handleAdminLogout]
  );

  const handleAddSampleRequest = useCallback(async () => {
    if (!adminToken) return;
    try {
      const res = await fetch('/api/admin/bookings/sample', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ lang, branchIdx: selectedLocationIdx }),
      });
      if (res.status === 401) {
        handleAdminLogout();
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { booking?: BookingRequest };
      if (data.booking) {
        setAdminRequests((prev) => [data.booking!, ...prev]);
      }
    } catch {
      // Network error
    }
  }, [adminToken, handleAdminLogout, lang, selectedLocationIdx]);

  const handleDemoBookStep = useCallback(
    (stage: 'close' | 'open_fill' | 'submit') => {
      if (stage === 'close') {
        setBookOpen(false);
        setFormError('');
        setConfirmedRequest(null);
        return;
      }
      if (stage === 'open_fill') {
        setConfirmedRequest(null);
        setFormError('');
        setFirstName('سارة');
        setLastName('المنصور');
        setPhone('+966 55 123 4567');
        setServiceIdx(3);
        setPreferredDoctorIdx(0);
        setBookOpen(true);
        return;
      }
      if (stage === 'submit') {
        setConfirmedRequest({
          id: 'REQ-482910',
          firstName: 'سارة',
          lastName: 'المنصور',
          phone: '+966 55 123 4567',
          serviceIdx: 3,
          preferredDoctorIdx: 0,
          preferredBranchIdx: selectedLocationIdx,
          status: 'pending',
          scheduledDate: null,
          scheduledTime: null,
          assignedDoctorIdx: 0,
          assignedBranchIdx: selectedLocationIdx,
          adminNote: '',
          createdAt: new Date().toISOString(),
        });
      }
    },
    [selectedLocationIdx]
  );

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedPhone = phone.trim();
    const phoneValid = /^[+\d\u0660-\u0669][\d\u0660-\u0669\s()-]{6,}$/.test(trimmedPhone);

    if (trimmedFirst.length < 2) {
      setFormError(t.booking.errorFirstName);
      return;
    }
    if (trimmedLast.length < 2) {
      setFormError(t.booking.errorLastName);
      return;
    }
    if (!phoneValid) {
      setFormError(t.booking.errorPhone);
      return;
    }

    setSubmittingBooking(true);
    setFormError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: trimmedFirst,
          lastName: trimmedLast,
          phone: trimmedPhone,
          serviceIdx,
          preferredDoctorIdx,
          preferredBranchIdx: selectedLocationIdx,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        booking?: BookingRequest;
        receiptToken?: string;
        error?: string;
      };
      if (!res.ok || !data.booking || !data.receiptToken) {
        setFormError(data.error || t.booking.errorPhone);
        return;
      }

      setMyReceipts((prev) =>
        [{ id: data.booking!.id, receiptToken: data.receiptToken! }, ...prev].slice(0, 20)
      );
      setMyBookings((prev) => [data.booking!, ...prev].slice(0, 20));
      setConfirmedRequest(data.booking);
      if (adminToken) {
        setAdminRequests((prev) => [data.booking!, ...prev]);
      }
    } catch {
      setFormError(t.booking.errorPhone);
    } finally {
      setSubmittingBooking(false);
    }
  };

  const resetBookingForm = () => {
    setFirstName('');
    setLastName('');
    setPhone('');
    setServiceIdx(0);
    setPreferredDoctorIdx(null);
    setFormError('');
    setConfirmedRequest(null);
  };

  const closeBookModal = () => {
    setBookOpen(false);
    setFormError('');
    setConfirmedRequest(null);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F1F2F4] text-[#1A1A1D]">
      <SiteHeader
        activeNav={activeNav}
        onNavClick={handleNavClick}
        onBookClick={() => setBookOpen(true)}
        lang={lang}
        onLangChange={setLang}
        selectedLocationIdx={selectedLocationIdx}
        onLocationChange={setSelectedLocationIdx}
        t={t}
      />

      <main className="space-y-4">
        <BrandStorySection
          t={t}
          externalVideoOpen={videoOpen}
          onExternalVideoChange={setVideoOpen}
          videoMode={videoMode}
          onVideoModeChange={setVideoMode}
        />
        <DoctorsSection t={t} onBookDoctor={handleBookWithDoctor} />
        <BeforeAfterSection t={t} externalSliderPos={demoSliderPos} />
      </main>

      <footer dir={t.dir} className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pb-10">
        <div className="rounded-[16px] bg-[#E6E7EA]/70 border border-[#D8D9DE] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#5A5A60]">
            <span className="font-medium text-[#1A1A1D]">KLYKIUM</span> · {t.footer.filmLabel}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setVideoMode('ux');
                setVideoOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{t.footer.watchUxVideo}</span>
            </button>
            <a
              href="/klykium-ux-demo-video.mp4"
              download="KLYKIUM-UX-Walkthrough.mp4"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] border border-[#D8D9DE] bg-white hover:bg-[#F6F7F9] text-[#1A1A1D] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.footer.downloadUxMp4}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setVideoOpen(false);
                setUxTourActive(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] border border-[#1A1A1D] bg-transparent hover:bg-[#1A1A1D] hover:text-white text-[#1A1A1D] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{t.footer.runLiveUx}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setVideoMode('brand');
                setVideoOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[9px] border border-[#D8D9DE] bg-[#F6F7F9] hover:bg-white text-[#5A5A60] hover:text-[#1A1A1D] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.footer.watchVideo}</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] border border-[#1A1A1D]/30 bg-white hover:bg-[#1A1A1D] hover:text-white text-[#1A1A1D] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span>
                {t.footer.adminPortal}
                {pendingCount > 0 ? ` (${pendingCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      </footer>

      <UxWalkthroughOverlay
        active={uxTourActive}
        onClose={() => setUxTourActive(false)}
        onSetLang={setLang}
        onSetNav={handleNavClick}
        onSetSliderPos={setDemoSliderPos}
        onDemoBookStep={handleDemoBookStep}
      />

      {/* Customer Booking Request Modal (Contact Info + Request Only) */}
      {bookOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.booking.title}
          className="fixed inset-0 z-50 bg-[#0B0C0E]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeBookModal}
        >
          <div
            dir={t.dir}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#D8D9DE] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.1em] text-[#7D8088]">
                  {t.booking.kicker}
                </div>
                <h3 className="text-2xl font-light tracking-[-0.02em] text-[#1A1A1D] mt-1">
                  {t.booking.title}
                </h3>
                <p className="text-xs text-[#686B72] mt-1.5 leading-relaxed">
                  {t.booking.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBookModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg hover:bg-[#F1F2F4] text-[#1A1A1D] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmedRequest ? (
              <div className="mt-6 py-3 space-y-4">
                <div className="w-11 h-11 rounded-full bg-[#1A1A1D] text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-medium text-[#1A1A1D]">
                    {t.booking.successTitle}
                  </h4>
                  <p className="text-xs text-[#7D8088] mt-1">
                    {t.booking.successRefLabel}:{' '}
                    <span dir="ltr" className="font-mono font-semibold text-[#1A1A1D]">
                      {confirmedRequest.id}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F6F7F9] border border-[#D8D9DE] p-4 text-xs sm:text-sm space-y-2.5 text-[#1A1A1D]">
                  <p className="text-[#686B72] leading-relaxed">
                    {t.booking.successBodyPrefix}{' '}
                    <strong>
                      {confirmedRequest.firstName} {confirmedRequest.lastName}
                    </strong>
                    . {t.booking.successBodyMiddle}{' '}
                    <strong dir="ltr" className="text-[#1A1A1D]">
                      {confirmedRequest.phone}
                    </strong>
                    .
                  </p>
                  <div className="text-xs text-[#5A5A60]">
                    <span className="text-[#7D8088]">{t.booking.serviceLabel}: </span>
                    <span className="font-medium text-[#1A1A1D]">
                      {t.booking.services[confirmedRequest.serviceIdx] ?? t.booking.services[0]}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#D8D9DE] flex items-center gap-2 text-xs text-amber-800">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.booking.adminWillContactNote}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetBookingForm}
                    className="px-4 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-white hover:bg-[#F6F7F9] text-[#1A1A1D] text-xs font-medium cursor-pointer"
                  >
                    {t.booking.bookAnotherButton}
                  </button>
                  <button
                    type="button"
                    onClick={closeBookModal}
                    className="px-5 py-2.5 rounded-[10px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-xs font-medium cursor-pointer"
                  >
                    {t.booking.doneButton}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} className="mt-5 space-y-4">
                {preferredDoctorIdx !== null && t.doctors.items[preferredDoctorIdx] && (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[9px] bg-[#F6F7F9] border border-[#E6E7EA] text-xs text-[#5A5A60]">
                    <span>
                      {t.booking.requestedDoctorTag}:{' '}
                      <strong className="text-[#1A1A1D]">
                        {t.doctors.items[preferredDoctorIdx].name}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreferredDoctorIdx(null)}
                      aria-label="Clear requested doctor"
                      className="text-[#7D8088] hover:text-[#1A1A1D] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="kly-first-name"
                      className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                    >
                      {t.booking.firstNameLabel}
                    </label>
                    <input
                      id="kly-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={t.booking.firstNamePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kly-last-name"
                      className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                    >
                      {t.booking.lastNameLabel}
                    </label>
                    <input
                      id="kly-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder={t.booking.lastNamePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kly-phone"
                    className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                  >
                    {t.booking.phoneLabel}
                  </label>
                  <input
                    id="kly-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.booking.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="kly-service"
                    className="block text-xs font-medium text-[#1A1A1D] mb-1.5"
                  >
                    {t.booking.serviceLabel}
                  </label>
                  <select
                    id="kly-service"
                    value={serviceIdx}
                    onChange={(e) => setServiceIdx(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D9DE] bg-[#F6F7F9] text-sm text-[#1A1A1D] focus:outline-none focus:border-[#1A1A1D]"
                  >
                    {t.booking.services.map((srv, idx) => (
                      <option key={srv} value={idx}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                {formError && (
                  <p className="text-xs text-red-600" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="w-full py-3 rounded-[10px] bg-[#1A1A1D] hover:bg-[#2B2B30] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {t.booking.submitButton}
                </button>

                {myBookings.length > 0 && (
                  <div className="pt-3 border-t border-[#E6E7EA]">
                    <div className="flex items-center justify-between text-[11px] text-[#7D8088] mb-2">
                      <span>{t.booking.recentBookingsTitle}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setMyReceipts([]);
                          setMyBookings([]);
                        }}
                        className="inline-flex items-center gap-1 hover:text-[#1A1A1D] cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{t.booking.clearBookings}</span>
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto">
                      {myBookings.map((r) => {
                        const assignedDoc =
                          r.assignedDoctorIdx !== null
                            ? t.doctors.items[r.assignedDoctorIdx]?.name
                            : null;
                        const serviceName = t.booking.services[r.serviceIdx] ?? t.booking.services[0];
                        return (
                          <div
                            key={r.id}
                            className="px-3 py-2 rounded-lg bg-[#F6F7F9] border border-[#D8D9DE]/70 text-[11px] space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium text-[#1A1A1D] truncate">
                                {r.firstName} {r.lastName}
                              </span>
                              <span
                                className={`font-medium shrink-0 ${
                                  r.status === 'scheduled'
                                    ? 'text-[#1A1A1D]'
                                    : r.status === 'cancelled'
                                      ? 'text-red-600'
                                      : 'text-amber-700'
                                }`}
                              >
                                {r.status === 'scheduled'
                                  ? t.booking.scheduledBadge
                                  : r.status === 'completed'
                                    ? t.booking.completedBadge
                                    : r.status === 'cancelled'
                                      ? t.booking.cancelledBadge
                                      : t.booking.pendingBadge}
                              </span>
                            </div>
                            <div className="text-[10.5px] text-[#5A5A60] truncate">
                              {serviceName}
                            </div>
                            {r.status === 'scheduled' && r.scheduledDate && r.scheduledTime ? (
                              <div className="text-[10.5px] text-[#5A5A60] tabular-nums">
                                <span dir="ltr" className="font-medium text-[#1A1A1D]">
                                  {r.scheduledDate} · {r.scheduledTime}
                                </span>
                                {assignedDoc ? ` · ${assignedDoc}` : ''} ·{' '}
                                {t.locations[r.assignedBranchIdx]}
                              </div>
                            ) : (
                              <div className="text-[10.5px] text-[#7D8088]" dir="ltr">
                                {r.phone} · {r.id}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setBookOpen(false);
                      setAdminOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-[11.5px] text-[#5A5A60] hover:text-[#1A1A1D] underline underline-offset-4 cursor-pointer"
                  >
                    <CalendarClock className="w-3.5 h-3.5" />
                    <span>
                      {t.booking.openAdminLink}
                      {pendingCount > 0 ? ` (${pendingCount})` : ''}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <AdminBookingModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        t={t}
        adminToken={adminToken}
        adminEmail={adminEmail}
        onAuthSuccess={handleAdminAuthSuccess}
        onLogout={handleAdminLogout}
        requests={adminRequests}
        loadingRequests={loadingAdminRequests}
        onUpdateRequest={handleUpdateRequest}
        onDeleteRequest={handleDeleteRequest}
        onAddSampleRequest={handleAddSampleRequest}
      />
    </div>
  );
}
