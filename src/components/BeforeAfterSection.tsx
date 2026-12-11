import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TranslationBundle } from '../data/translations';

const TEETH_ROW_IMAGE = '/src/assets/images/klykium_teeth_row_1796847076616.jpg';
const SMILE_BASE_IMAGE = '/src/assets/images/klykium_smile_macro_1796847076781.jpg';

function useAlignedSmileVariants(src: string) {
  const [beforeUrl, setBeforeUrl] = useState<string>(src);
  const [afterUrl, setAfterUrl] = useState<string>(src);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!active) return;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!w || !h) return;

      const cBefore = document.createElement('canvas');
      cBefore.width = w;
      cBefore.height = h;
      const ctxB = cBefore.getContext('2d');

      const cAfter = document.createElement('canvas');
      cAfter.width = w;
      cAfter.height = h;
      const ctxA = cAfter.getContext('2d');

      if (!ctxB || !ctxA) return;

      ctxB.drawImage(img, 0, 0);
      ctxA.drawImage(img, 0, 0);

      const dataB = ctxB.getImageData(0, 0, w, h);
      const dataA = ctxA.getImageData(0, 0, w, h);
      const pxB = dataB.data;
      const pxA = dataA.data;

      for (let i = 0; i < pxB.length; i += 4) {
        const r = pxB[i];
        const g = pxB[i + 1];
        const b = pxB[i + 2];

        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        const rednessGap = r - Math.max(g, b);
        if (luma > 138 && rednessGap < 38) {
          const weight = Math.min(1, (luma - 138) / 70) * Math.min(1, (38 - rednessGap) / 28);

          pxB[i] = Math.min(255, Math.round(r - 4 * weight));
          pxB[i + 1] = Math.min(255, Math.round(g - 11 * weight));
          pxB[i + 2] = Math.max(0, Math.round(b - 34 * weight));

          pxA[i] = Math.min(255, Math.round(r + 22 * weight));
          pxA[i + 1] = Math.min(255, Math.round(g + 24 * weight));
          pxA[i + 2] = Math.min(255, Math.round(b + 30 * weight));
        }
      }

      ctxB.putImageData(dataB, 0, 0);
      ctxA.putImageData(dataA, 0, 0);

      try {
        const urlB = cBefore.toDataURL('image/jpeg', 0.92);
        const urlA = cAfter.toDataURL('image/jpeg', 0.92);
        if (active) {
          setBeforeUrl(urlB);
          setAfterUrl(urlA);
        }
      } catch {
        // Retain base src if canvas export is restricted
      }
    };
    img.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  return { beforeUrl, afterUrl };
}

interface BeforeAfterSectionProps {
  t: TranslationBundle;
  externalSliderPos?: number | null;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  t,
  externalSliderPos = null,
}) => {
  const [sliderPos, setSliderPos] = useState(53);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const { beforeUrl, afterUrl } = useAlignedSmileVariants(SMILE_BASE_IMAGE);

  const effectiveSliderPos = externalSliderPos ?? sliderPos;
  const isRtl = t.dir === 'rtl';

  const updateFromClientX = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 2));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 2));
    }
  };

  return (
    <section
      id="reviews"
      aria-label="Before and After Smile Comparison"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-2 pb-12"
    >
      <div
        dir="ltr"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch min-h-[540px] lg:min-h-[600px]"
      >
        {/* Left Info Card: 04 | BEFORE/AFTER */}
        <div className="rounded-[20px] bg-gradient-to-b from-[#F7F8FA] via-[#EFF1F4] to-[#E3E5EA] overflow-hidden flex flex-col justify-between pt-9 sm:pt-12 px-7 sm:px-12 pb-0 min-h-[420px] lg:min-h-[600px]">
          <div dir={t.dir} className={isRtl ? 'text-right' : 'text-left'}>
            <div className="text-[12px] tracking-[0.11em] uppercase font-light text-[#7D8088]">
              {t.beforeAfter.kicker}
            </div>

            <h2 className="mt-5 text-[36px] sm:text-[44px] xl:text-[48px] font-light leading-[1.12] tracking-[-0.02em] text-[#1A1A1D]">
              {t.beforeAfter.headingLine1}
              <br />
              {t.beforeAfter.headingLine2}
            </h2>

            <p
              className={`mt-6 text-[14px] sm:text-[15px] leading-[1.55] text-[#686B72] max-w-[390px] ${
                isRtl ? 'ms-auto' : ''
              }`}
            >
              {t.beforeAfter.description}
            </p>
          </div>

          {/* Bottom 4-Tooth 3D Porcelain Row */}
          <div className="relative mt-8 w-full flex items-end justify-center overflow-hidden h-[155px] sm:h-[185px] xl:h-[205px]">
            <img
              src={TEETH_ROW_IMAGE}
              alt="Row of four pearlescent porcelain dental crowns"
              referrerPolicy="no-referrer"
              className="w-[96%] max-w-[540px] h-full object-cover object-bottom mix-blend-multiply select-none pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#E7E9ED] to-transparent"
            />
          </div>
        </div>

        {/* Right Interactive Comparison Card */}
        <div
          id="ba-slider-box"
          ref={sliderRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.sliderAria}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(effectiveSliderPos)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative rounded-[20px] overflow-hidden min-h-[400px] lg:min-h-[600px] select-none touch-none cursor-ew-resize bg-[#221A1B] focus-visible:outline-2 focus-visible:outline-[#1A1A1D]"
        >
          {/* Bottom Layer: AFTER (Whitened Smile) */}
          <img
            src={afterUrl}
            alt="Whitened smile after treatment"
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Top Layer: BEFORE (Unwhitened Natural Smile) clipped dynamically */}
          <img
            src={beforeUrl}
            alt="Original smile before treatment"
            referrerPolicy="no-referrer"
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - effectiveSliderPos}% 0 0)` }}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Vertical White Divider */}
          <div
            aria-hidden="true"
            style={{ left: `${effectiveSliderPos}%` }}
            className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.2)] pointer-events-none"
          />

          {/* Circular Drag Handle (< >) */}
          <div
            aria-hidden="true"
            style={{ left: `${effectiveSliderPos}%` }}
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#1A1A1D] shadow-[0_2px_12px_rgba(0,0,0,0.22)] flex items-center justify-center pointer-events-none transition-transform duration-100 ${
              isDragging ? 'scale-110' : 'scale-100'
            }`}
          >
            <div className="flex items-center -space-x-1">
              <ChevronLeft className="w-3.5 h-3.5 stroke-[2.2]" />
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </div>
          </div>

          {/* Bottom-Left Before Pill */}
          <div className="pointer-events-none absolute left-4 bottom-4 px-3 py-1 rounded-[6px] bg-white/95 text-[#1A1A1D] text-[12px] font-medium shadow-sm">
            {t.beforeAfter.beforeLabel}
          </div>

          {/* Bottom-Right After Pill */}
          <div className="pointer-events-none absolute right-4 bottom-4 px-3 py-1 rounded-[6px] bg-[#1A1A1D]/92 text-white text-[12px] font-medium shadow-sm">
            {t.beforeAfter.afterLabel}
          </div>
        </div>
      </div>
    </section>
  );
};
