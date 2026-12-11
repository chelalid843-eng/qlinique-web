import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, Menu, X } from 'lucide-react';
import { KlykiumWordmark } from './KlykiumWordmark';
import { LangCode, TranslationBundle } from '../data/translations';

interface SiteHeaderProps {
  activeNav: string;
  onNavClick: (id: string) => void;
  onBookClick: () => void;
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  selectedLocationIdx: number;
  onLocationChange: (idx: number) => void;
  t: TranslationBundle;
}

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'FR', label: 'Français' },
  { code: 'AR', label: 'العربية' },
];

const LangFlag: React.FC<{ code: LangCode }> = ({ code }) => {
  if (code === 'FR') {
    return (
      <svg viewBox="0 0 60 40" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
        <rect width="20" height="40" x="0" fill="#002395" />
        <rect width="20" height="40" x="20" fill="#FFFFFF" />
        <rect width="20" height="40" x="40" fill="#ED2939" />
      </svg>
    );
  }
  if (code === 'AR') {
    return (
      <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-[2px] bg-[#1A1A1D] text-white text-[9px] font-medium leading-none shrink-0">
        ع
      </span>
    );
  }
  return (
    <svg viewBox="0 0 60 40" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
      <clipPath id="uk-clip-hdr">
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath="url(#uk-clip-hdr)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#FFF" strokeWidth="7" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0V40M0 20H60" stroke="#FFF" strokeWidth="11" />
        <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="6.5" />
      </g>
    </svg>
  );
};

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activeNav,
  onNavClick,
  onBookClick,
  lang,
  onLangChange,
  selectedLocationIdx,
  onLocationChange,
  t,
}) => {
  const [showLocations, setShowLocations] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target as Node)) {
        setShowLocations(false);
        setShowLangs(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'doctors', label: t.nav.doctors },
    { id: 'reviews', label: t.nav.reviews },
  ];

  const isRtl = t.dir === 'rtl';

  return (
    <header dir={t.dir} className="sticky top-0 z-40 bg-[#F1F2F4]/95 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        {/* Left/Start Zone: KLYKIUM Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('home');
          }}
          className="shrink-0 flex items-center"
          aria-label="KLYKIUM Home"
        >
          <div dir="ltr">
            <KlykiumWordmark
              className="w-[96px] sm:w-[108px] h-auto"
              color="#111214"
              includeDot={false}
            />
          </div>
        </a>

        {/* Center Zone: Soft Grey Rounded Container with 5 Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-[10px] bg-[#E6E7EA]"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavClick(item.id)}
                className={`px-4 py-1.5 rounded-[8px] text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1A1D] text-white font-medium'
                    : 'text-[#5A5A60] hover:text-[#1A1A1D] font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right/End Zone: Location Pin + Language Selector + Book a Consultation CTA */}
        <div ref={controlsRef} className="flex items-center gap-2 shrink-0 relative">
          {/* Location Pin Button */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setShowLocations((prev) => !prev);
                setShowLangs(false);
              }}
              aria-label={t.nav.selectLocation}
              className="w-9 h-9 rounded-[9px] border border-[#D8D9DE] bg-[#F6F7F9]/60 hover:bg-white flex items-center justify-center text-[#1A1A1D] transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 stroke-[1.75]" />
            </button>

            {showLocations && (
              <div
                className={`absolute ${
                  isRtl ? 'left-0' : 'right-0'
                } mt-2 w-64 rounded-xl bg-white border border-[#D8D9DE] shadow-lg p-1.5 z-50`}
              >
                <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#7D8088]">
                  {t.nav.selectLocation}
                </div>
                {t.locations.map((loc, idx) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => {
                      onLocationChange(idx);
                      setShowLocations(false);
                    }}
                    className={`w-full ${
                      isRtl ? 'text-right' : 'text-left'
                    } px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      selectedLocationIdx === idx
                        ? 'bg-[#1A1A1D] text-white font-medium'
                        : 'text-[#1A1A1D] hover:bg-[#F1F2F4]'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowLangs((prev) => !prev);
                setShowLocations(false);
              }}
              aria-label="Select language"
              className="h-9 px-2.5 rounded-[9px] border border-[#D8D9DE] bg-[#F6F7F9]/60 hover:bg-white flex items-center gap-1.5 text-[#1A1A1D] transition-colors cursor-pointer"
            >
              <LangFlag code={lang} />
              <ChevronDown className="w-3.5 h-3.5 text-[#5A5A60]" />
            </button>

            {showLangs && (
              <div
                className={`absolute ${
                  isRtl ? 'left-0' : 'right-0'
                } mt-2 w-36 rounded-xl bg-white border border-[#D8D9DE] shadow-lg p-1.5 z-50`}
              >
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onLangChange(item.code);
                      setShowLangs(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      lang === item.code
                        ? 'bg-[#1A1A1D] text-white font-medium'
                        : 'text-[#1A1A1D] hover:bg-[#F1F2F4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] opacity-70">{item.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary CTA: Book a Consultation + nested white square arrow */}
          <button
            type="button"
            onClick={onBookClick}
            className="h-9 ps-3.5 pe-1.5 rounded-[10px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-[13px] font-medium inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>{t.nav.bookCta}</span>
            <span className="w-6 h-6 rounded-[6px] bg-white text-[#1A1A1D] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              {isRtl ? (
                <ChevronLeft className="w-3.5 h-3.5 stroke-[2.25]" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.25]" />
              )}
            </span>
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-[9px] border border-[#D8D9DE] bg-white flex items-center justify-center text-[#1A1A1D] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D8D9DE] bg-[#F1F2F4] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavClick(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full ${
                  isRtl ? 'text-right' : 'text-left'
                } px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1A1D] text-white font-medium'
                    : 'text-[#5A5A60] hover:bg-[#E6E7EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
