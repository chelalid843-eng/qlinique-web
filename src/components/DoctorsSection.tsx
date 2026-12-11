import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { TranslationBundle } from '../data/translations';

interface DoctorsSectionProps {
  t: TranslationBundle;
  onBookDoctor: (doctorIdx: number, branchIdx: number, serviceIdx: number) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ t, onBookDoctor }) => {
  const [selectedDoctorIdx, setSelectedDoctorIdx] = useState<number | null>(null);
  const isRtl = t.dir === 'rtl';

  const selectedDoctor =
    selectedDoctorIdx !== null ? t.doctors.items[selectedDoctorIdx] ?? null : null;

  return (
    <section
      id="doctors"
      dir={t.dir}
      aria-label="KLYKIUM Doctors"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-6"
    >
      {/* Editorial Section Header Row */}
      <div className="rounded-[20px] bg-white border border-[#D8D9DE]/80 p-7 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#E6E7EA]">
          <div className="lg:col-span-7">
            <div className="text-[12px] tracking-[0.11em] uppercase font-light text-[#7D8088]">
              {t.doctors.kicker}
            </div>
            <h2 className="mt-4 text-[34px] sm:text-[42px] xl:text-[46px] font-light leading-[1.12] tracking-[-0.02em] text-[#1A1A1D]">
              {t.doctors.headingLine1}
              <br />
              {t.doctors.headingLine2}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#686B72]">
              {t.doctors.description}
            </p>
          </div>
        </div>

        {/* 3-Column Doctor Editorial Profile Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.doctors.items.map((doc, idx) => (
            <article
              key={doc.id}
              className="group flex flex-col justify-between rounded-[16px] bg-[#F6F7F9] border border-[#E6E7EA] overflow-hidden transition-colors hover:border-[#1A1A1D]/30"
            >
              <div>
                {/* Editorial Portrait Container */}
                <button
                  type="button"
                  onClick={() => setSelectedDoctorIdx(idx)}
                  aria-label={`${doc.name} — ${t.doctors.viewProfile}`}
                  className="relative w-full aspect-[4/5] bg-[#E8EAEE] overflow-hidden block cursor-pointer text-start"
                >
                  <img
                    src={doc.image}
                    alt={doc.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top saturate-[0.78] contrast-[1.03] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111214]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </button>

                {/* Clean Unboxed Typographic Metadata & Name */}
                <div className="p-6 pb-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#7D8088] tabular-nums">
                    <span>{doc.experience}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr">{doc.regCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.locations[doc.branchIdx]}</span>
                  </div>

                  <h3 className="mt-2.5 text-[22px] font-normal tracking-[-0.015em] text-[#1A1A1D]">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#5A5A60]">{doc.role}</p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#686B72] line-clamp-3">
                    {doc.bio}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-2 border-t border-[#E6E7EA]/80">
                <button
                  type="button"
                  onClick={() => setSelectedDoctorIdx(idx)}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1A1A1D] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.doctors.viewProfile}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onBookDoctor(idx, doc.branchIdx, doc.serviceIdx)}
                  className="h-9 px-3.5 rounded-[9px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.doctors.bookWithDoctor}</span>
                  {isRtl ? (
                    <ChevronLeft className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Doctor Full Profile Modal */}
      {selectedDoctor && selectedDoctorIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoctor.name}
          className="fixed inset-0 z-50 bg-[#0B0C0E]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDoctorIdx(null)}
        >
          <div
            dir={t.dir}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#D8D9DE] shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Portrait Column */}
            <div className="md:col-span-5 bg-[#ECEEF1] min-h-[280px] md:min-h-[440px]">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top saturate-[0.8]"
              />
            </div>

            {/* Right Clinical Dossier Column */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[#7D8088] tabular-nums">
                      {selectedDoctor.experience} ·{' '}
                      <span dir="ltr">{selectedDoctor.regCode}</span>
                    </div>
                    <h3 className="mt-1.5 text-2xl font-light tracking-[-0.02em] text-[#1A1A1D]">
                      {selectedDoctor.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5A5A60] mt-0.5">
                      {selectedDoctor.role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDoctorIdx(null)}
                    aria-label={t.doctors.closeProfile}
                    className="p-1.5 rounded-lg hover:bg-[#F1F2F4] text-[#1A1A1D] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5A5A60]">
                  {selectedDoctor.bio}
                </p>

                <div className="mt-5 pt-4 border-t border-[#E6E7EA] space-y-4">
                  <div>
                    <div className="text-[11px] font-medium text-[#7D8088]">
                      {t.doctors.credentialsLabel}
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#1A1A1D]">
                      {selectedDoctor.credentials.map((cred) => (
                        <li key={cred} className="leading-relaxed">
                          · {cred}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="text-[11px] font-medium text-[#7D8088]">
                        {t.doctors.focusLabel}
                      </div>
                      <div className="mt-1 text-[#1A1A1D] leading-relaxed">
                        {selectedDoctor.focusAreas.join(' · ')}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-[#7D8088]">
                        {t.doctors.languagesLabel}
                      </div>
                      <div className="mt-1 text-[#1A1A1D]">{selectedDoctor.languages}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E7EA] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#686B72]">
                  {t.locations[selectedDoctor.branchIdx]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = selectedDoctorIdx;
                    const doc = selectedDoctor;
                    setSelectedDoctorIdx(null);
                    onBookDoctor(idx, doc.branchIdx, doc.serviceIdx);
                  }}
                  className="px-5 py-2.5 rounded-[10px] bg-[#1A1A1D] hover:bg-[#2B2B30] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.doctors.bookWithDoctor}</span>
                  {isRtl ? (
                    <ChevronLeft className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
