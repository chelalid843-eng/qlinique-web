import React, { useState } from 'react';
import { Download, Play, X } from 'lucide-react';
import { KlykiumWordmark } from './KlykiumWordmark';
import { TranslationBundle } from '../data/translations';

const MOLAR_IMAGE = '/src/assets/images/klykium_tooth_molar_1796847074490.jpg';
const VIDEO_POSTER = '/src/assets/images/klykium_dentist_video_1796847076066.jpg';
const PRESENTATION_VIDEO = '/klykium-presentation-video.mp4';
const UX_WALKTHROUGH_VIDEO = '/klykium-ux-demo-video.mp4';

export type VideoModalMode = 'brand' | 'ux';

interface BrandStorySectionProps {
  t: TranslationBundle;
  externalVideoOpen?: boolean;
  onExternalVideoChange?: (open: boolean) => void;
  videoMode?: VideoModalMode;
  onVideoModeChange?: (mode: VideoModalMode) => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({
  t,
  externalVideoOpen,
  onExternalVideoChange,
  videoMode = 'brand',
  onVideoModeChange,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalMode, setInternalMode] = useState<VideoModalMode>(videoMode);
  const videoOpen = externalVideoOpen ?? internalOpen;
  const activeMode = onVideoModeChange ? videoMode : internalMode;
  const setMode = (next: VideoModalMode) => {
    setInternalMode(next);
    onVideoModeChange?.(next);
  };
  const setVideoOpen = (val: boolean) => {
    setInternalOpen(val);
    onExternalVideoChange?.(val);
  };

  const isRtl = t.dir === 'rtl';

  return (
    <section
      id="about"
      aria-label="KLYKIUM Brand Story"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-2 pb-4"
    >
      {/* Keep structural split LTR so the dual-tone KLY | KIUM wordmark boundary never swaps */}
      <div
        dir="ltr"
        className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch min-h-[600px] lg:min-h-[640px]"
      >
        {/* Mobile / Tablet Wordmark */}
        <div className="lg:hidden px-2 pt-2 pb-1">
          <KlykiumWordmark className="w-full h-auto" color="#141416" includeDot />
        </div>

        {/* Desktop Split Wordmark Layer 1: Left Black Half (#141416) */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 z-20"
          style={{ clipPath: 'inset(0 calc(50% + 8px) 0 0)' }}
        >
          <div className="px-8 xl:px-10 pt-7 xl:pt-8">
            <KlykiumWordmark className="w-full h-auto" color="#141416" includeDot />
          </div>
        </div>

        {/* Desktop Split Wordmark Layer 2: Right White Half (#FFFFFF) */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 z-20"
          style={{ clipPath: 'inset(0 0 0 calc(50% + 8px))' }}
        >
          <div className="px-8 xl:px-10 pt-7 xl:pt-8">
            <KlykiumWordmark className="w-full h-auto" color="#FFFFFF" includeDot />
          </div>
        </div>

        {/* Left Column: Light Editorial Panel + Headline + 3D Porcelain Molar */}
        <div className="relative rounded-[20px] bg-gradient-to-b from-[#F5F6F8] via-[#F0F1F4] to-[#E6E8EC] overflow-hidden flex flex-col justify-between px-7 sm:px-10 pt-8 lg:pt-[220px] xl:pt-[245px] pb-0 min-h-[420px] lg:min-h-[640px]">
          <div
            dir={t.dir}
            className={`relative z-10 ${isRtl ? 'w-full text-right' : 'max-w-[420px] text-left'}`}
          >
            <h1 className="text-[32px] sm:text-[38px] xl:text-[42px] font-light leading-[1.16] tracking-[-0.02em] text-[#1A1A1D]">
              {t.brandStory.headlineLine1}
              <br />
              {t.brandStory.headlinePrefix}
              <em className="italic font-light">{t.brandStory.headlineItalic}</em>
              {t.brandStory.headlineSuffix}
            </h1>
          </div>

          {/* Bottom-anchored 3D porcelain molar render */}
          <div className="relative mt-6 w-full flex justify-center items-end overflow-hidden h-[210px] sm:h-[250px] xl:h-[270px]">
            <img
              src={MOLAR_IMAGE}
              alt="Glossy 3D porcelain molar tooth"
              referrerPolicy="no-referrer"
              className="w-[82%] max-w-[460px] h-full object-cover object-top scale-[1.28] translate-y-[18%] mix-blend-multiply select-none pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#ECEEF1] to-transparent"
            />
          </div>
        </div>

        {/* Right Column: Deep Black Brand Story & Video Panel */}
        <div className="relative rounded-[20px] bg-[#111214] text-white overflow-hidden flex flex-col justify-between p-7 sm:p-10 lg:pt-[220px] xl:pt-[245px] min-h-[460px] lg:min-h-[640px]">
          {/* Middle Row: Canine Statement + Embedded Video Preview */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[1fr_1.05fr] gap-6 items-center my-auto py-4">
            <p
              dir={t.dir}
              className={`text-[20px] sm:text-[22px] xl:text-[24px] font-normal leading-[1.3] tracking-[-0.01em] text-white ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              {t.brandStory.canineStatement}
            </p>

            <button
              id="clinic-video-preview"
              type="button"
              onClick={() => {
                setMode('brand');
                setVideoOpen(true);
              }}
              aria-label={t.brandStory.playVideoAria}
              className="group relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-white/25 bg-[#1C1E22] cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <img
                src={VIDEO_POSTER}
                alt="Dentist wearing protective face shield in modern clinic"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-[0.86] contrast-[1.04] saturate-[0.65] transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0E1318]/20 group-hover:bg-[#0E1318]/10 transition-colors"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </span>
              </span>
            </button>
          </div>

          {/* Bottom Row: Secondary Story Paragraph */}
          <div dir={t.dir} className={`relative z-10 pt-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <p className="text-[14px] sm:text-[15px] leading-[1.55] text-[#A8ABB2] max-w-[94%]">
              {t.brandStory.secondaryParagraph}
            </p>
          </div>
        </div>
      </div>

      {/* Clinic Story & UX Walkthrough Video Lightbox Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeMode === 'ux' ? t.brandStory.uxModalTitle : t.brandStory.videoModalTitle
          }
          className="fixed inset-0 z-50 bg-[#0B0C0E]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setVideoOpen(false)}
        >
          <div
            dir={t.dir}
            className="w-full max-w-4xl rounded-2xl bg-[#111214] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium">
                  {activeMode === 'ux' ? t.brandStory.uxModalTitle : t.brandStory.videoModalTitle}
                </span>
                <div className="inline-flex items-center p-0.5 rounded-lg bg-white/10">
                  <button
                    type="button"
                    onClick={() => setMode('brand')}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeMode === 'brand'
                        ? 'bg-white text-[#111214]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {t.brandStory.tabBrandFilm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('ux')}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeMode === 'ux'
                        ? 'bg-white text-[#111214]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {t.brandStory.tabUxWalkthrough}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={activeMode === 'ux' ? UX_WALKTHROUGH_VIDEO : PRESENTATION_VIDEO}
                  download={
                    activeMode === 'ux'
                      ? 'KLYKIUM-UX-Walkthrough.mp4'
                      : 'KLYKIUM-Presentation-Video.mp4'
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#111214] hover:bg-white/90 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.brandStory.downloadMp4}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label="Close video dialog"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="relative aspect-video bg-black">
              <video
                key={activeMode}
                src={activeMode === 'ux' ? UX_WALKTHROUGH_VIDEO : PRESENTATION_VIDEO}
                poster={activeMode === 'brand' ? VIDEO_POSTER : undefined}
                controls
                autoPlay
                playsInline
                className="w-full h-full bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
