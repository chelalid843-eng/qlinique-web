import React, { useState } from 'react';
import { SlideMeta } from '../data/presentationData';

interface SlideFrameProps {
  slide: SlideMeta;
  totalSlides: number;
  dark?: boolean;
  hideHeader?: boolean;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  slide,
  totalSlides,
  dark = false,
  hideHeader = false,
  children,
}) => {
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden rounded-2xl border transition-colors ${
        dark
          ? 'bg-[#1C1418] text-[#FAF5F2] border-white/10'
          : 'bg-white text-[#1C1418] border-[#1C1418]/10 shadow-[0_24px_60px_-28px_rgba(28,20,24,0.12)]'
      }`}
    >
      {!hideHeader && (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 pt-6 pb-4 border-b ${
            dark ? 'border-white/10' : 'border-[#1C1418]/8'
          }`}
        >
          <div className="min-w-0">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide ${
                dark ? 'text-[#E9C9D6]' : 'text-[#8B1D4A]'
              }`}
            >
              <span>{slide.kicker}</span>
              <span aria-hidden="true">·</span>
              <span className={dark ? 'text-white/60' : 'text-[#65595F]'}>
                {slide.statusNote}
              </span>
            </div>
            <h2
              className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight mt-1 [text-wrap:balance] ${
                dark ? 'text-white' : 'text-[#1C1418]'
              }`}
            >
              {slide.title}
            </h2>
            <p
              className={`text-sm mt-1 max-w-3xl ${
                dark ? 'text-white/75' : 'text-[#65595F]'
              }`}
            >
              {slide.subtitle}
            </p>
          </div>

          <div
            className={`font-mono-num text-xs shrink-0 ${
              dark ? 'text-white/60' : 'text-[#65595F]'
            }`}
          >
            {String(slide.id).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </div>
      )}

      <div className={`flex-1 min-h-0 ${hideHeader ? '' : 'px-6 sm:px-10 py-6'}`}>
        {children}
      </div>

      {!hideHeader && (
        <div
          className={`flex items-center justify-between px-6 sm:px-10 py-3 border-t text-xs ${
            dark
              ? 'border-white/10 text-white/55'
              : 'border-[#1C1418]/8 text-[#65595F]'
          }`}
        >
          <span>Flower King 2 · Digital Transformation & Business Growth Proposal</span>
          <span className="hidden sm:inline">Authentic Capture · Verified Strategy</span>
        </div>
      )}
    </div>
  );
};

interface ResilientScreenshotProps {
  src: string;
  alt: string;
  caption?: string;
  timestamp?: string;
  className?: string;
  aspectClass?: string;
}

export const ResilientScreenshot: React.FC<ResilientScreenshotProps> = ({
  src,
  alt,
  caption,
  timestamp,
  className = '',
  aspectClass = 'aspect-video',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={`overflow-hidden rounded-xl border border-[#1C1418]/12 bg-[#F6EFEA] ${className}`}
    >
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#1C1418]/8 bg-[#FAF5F2] text-[11px] text-[#65595F]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#1C1418]/15" />
          <span className="w-2 h-2 rounded-full bg-[#1C1418]/15" />
          <span className="w-2 h-2 rounded-full bg-[#1C1418]/15" />
          <span className="ml-2 font-medium text-[#1C1418]/75 truncate">
            flowerking2.store
          </span>
        </div>
        {timestamp && (
          <span className="font-mono-num text-[11px] text-[#8B1D4A]">
            Frame {timestamp}
          </span>
        )}
      </div>

      <div className={`relative w-full ${aspectClass} bg-[#EFE6E0] overflow-hidden`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F6EFEA] to-[#EADDD5]">
            <span className="font-display text-lg font-semibold text-[#8B1D4A]">
              Flower King 2
            </span>
            <span className="text-xs text-[#65595F] mt-1">{alt}</span>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="px-3.5 py-2 text-xs text-[#65595F] bg-white border-t border-[#1C1418]/8">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
