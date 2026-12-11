import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import { LangCode } from '../data/translations';

interface UxWalkthroughOverlayProps {
  active: boolean;
  onClose: () => void;
  onSetLang: (lang: LangCode) => void;
  onSetNav: (navId: string) => void;
  onSetSliderPos: (pos: number | null) => void;
  onDemoBookStep: (stage: 'close' | 'open_fill' | 'submit') => void;
}

interface StepInfo {
  num: string;
  title: string;
  subtitle: string;
}

const STEPS: StepInfo[] = [
  {
    num: '01',
    title: 'انطباع بصري فاخر وهوية واضحة',
    subtitle: 'تصميم مقسم يجمع بين الفخامة والوضوح مع معاينة مباشرة لقصة العيادة',
  },
  {
    num: '02',
    title: 'تبديل فوري للغة العربية (RTL)',
    subtitle: 'تحوّل كامل لاتجاه الواجهة من اليمين إلى اليسار مع ثبات الشعار والهوية البصرية',
  },
  {
    num: '03',
    title: 'المقارنة التفاعلية قبل وبعد',
    subtitle: 'سحب مباشر للنتائج يمنح العميل ثقة فورية في جودة الخدمات التجميلية',
  },
  {
    num: '04',
    title: 'إرسال طلب الحجز بالبيانات المطلوبة',
    subtitle: 'يدخل الزبون الاسم واللقب ورقم الهاتف ونوع الخدمة فقط، ثم يحدد الأدمن موعد الحجز',
  },
  {
    num: '05',
    title: 'تجربة مستخدم متكاملة جاهزة للإطلاق',
    subtitle: 'جاهزة للتقديم للعميل أو تحميلها كفيديو MP4 لعرض المبيعات',
  },
];

export const UxWalkthroughOverlay: React.FC<UxWalkthroughOverlayProps> = ({
  active,
  onClose,
  onSetLang,
  onSetNav,
  onSetSliderPos,
  onDemoBookStep,
}) => {
  const [paused, setPaused] = useState(false);
  const [runId, setRunId] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [cursor, setCursor] = useState({ x: 340, y: 120, clicking: false, visible: true });
  const [progress, setProgress] = useState(0);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (!active) {
      onSetSliderPos(null);
      return;
    }

    let cancelled = false;
    let elapsedMs = 0;
    let lastTs = performance.now();
    const totalMs = 21500;

    let appliedLangEn = false;
    let appliedLangAr = false;
    let appliedScrollReviews = false;
    let appliedScrollTop = false;
    let appliedOpenBook = false;
    let appliedSubmitBook = false;

    const resetSequence = () => {
      appliedLangEn = false;
      appliedLangAr = false;
      appliedScrollReviews = false;
      appliedScrollTop = false;
      appliedOpenBook = false;
      appliedSubmitBook = false;
      onSetSliderPos(null);
      onDemoBookStep('close');
      onSetNav('home');
      onSetLang('EN');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    resetSequence();

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;

      if (!pausedRef.current && elapsedMs < totalMs) {
        elapsedMs = Math.min(totalMs, elapsedMs + dt);
      }

      const t = elapsedMs / 1000;
      setProgress(Math.min(100, (elapsedMs / totalMs) * 100));

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Step 1: 0s - 3.8s (EN Hero + Video Preview hover)
      if (t < 3.8) {
        setStepIdx(0);
        if (!appliedLangEn) {
          appliedLangEn = true;
          onSetLang('EN');
          onSetNav('home');
        }
        const vidEl = document.getElementById('clinic-video-preview');
        const rect = vidEl?.getBoundingClientRect();
        const tx = rect ? rect.left + rect.width * 0.5 : vw * 0.72;
        const ty = rect ? rect.top + rect.height * 0.5 : vh * 0.48;
        const p = Math.min(1, t / 2.2);
        setCursor({
          x: vw * 0.35 + (tx - vw * 0.35) * p,
          y: 80 + (ty - 80) * p,
          clicking: t > 2.4 && t < 2.8,
          visible: true,
        });
      }
      // Step 2: 3.8s - 7.4s (Switch to Arabic RTL)
      else if (t < 7.4) {
        setStepIdx(1);
        const langBtn = document.querySelector<HTMLElement>('button[aria-label="Select language"]');
        const rect = langBtn?.getBoundingClientRect();
        const tx = rect ? rect.left + rect.width * 0.5 : vw * 0.76;
        const ty = rect ? rect.top + rect.height * 0.5 : 36;

        if (t > 5.0 && !appliedLangAr) {
          appliedLangAr = true;
          onSetLang('AR');
        }
        setCursor({
          x: tx,
          y: ty,
          clicking: t > 4.6 && t < 5.1,
          visible: true,
        });
      }
      // Step 3: 7.4s - 13.6s (Scroll to Before/After + live slider drag)
      else if (t < 13.6) {
        setStepIdx(2);
        if (!appliedScrollReviews) {
          appliedScrollReviews = true;
          onSetNav('reviews');
          document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
        }
        const st = t - 7.4;
        let split = 53;
        if (st > 1.0 && st <= 2.6) {
          split = 53 - ((st - 1.0) / 1.6) * 32; // 53 -> 21
        } else if (st > 2.6 && st <= 4.8) {
          split = 21 + ((st - 2.6) / 2.2) * 58; // 21 -> 79
        } else if (st > 4.8) {
          split = 79 - ((st - 4.8) / 1.4) * 26; // 79 -> 53
        }
        onSetSliderPos(split);

        const sliderEl = document.getElementById('ba-slider-box');
        const rect = sliderEl?.getBoundingClientRect();
        if (rect) {
          setCursor({
            x: rect.left + (rect.width * split) / 100,
            y: rect.top + rect.height * 0.5,
            clicking: st > 1.0 && st < 5.9,
            visible: true,
          });
        }
      }
      // Step 4: 13.6s - 19.6s (Open Booking Modal, fill Arabic details, confirm)
      else if (t < 19.6) {
        setStepIdx(3);
        onSetSliderPos(null);
        if (!appliedScrollTop) {
          appliedScrollTop = true;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (t > 14.5 && !appliedOpenBook) {
          appliedOpenBook = true;
          onDemoBookStep('open_fill');
        }
        if (t > 17.5 && !appliedSubmitBook) {
          appliedSubmitBook = true;
          onDemoBookStep('submit');
        }
        setCursor({
          x: t < 14.6 ? vw * 0.14 : vw * 0.5,
          y: t < 14.6 ? 38 : vh * 0.72,
          clicking: (t > 14.2 && t < 14.6) || (t > 17.2 && t < 17.6),
          visible: true,
        });
      }
      // Step 5: 19.6s - 21.5s (Done summary)
      else {
        setStepIdx(4);
        setCursor((c) => ({ ...c, clicking: false, visible: false }));
      }

      if (elapsedMs < totalMs) {
        requestAnimationFrame(tick);
      }
    };

    const rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [active, runId, onDemoBookStep, onSetLang, onSetNav, onSetSliderPos]);

  if (!active) return null;

  const currentStep = STEPS[stepIdx] ?? STEPS[0];

  return (
    <>
      {/* Live Animated Pointer Cursor */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
          }}
          className="fixed top-0 left-0 z-[70] pointer-events-none transition-transform duration-150 ease-out"
        >
          {cursor.clicking && (
            <span className="absolute -left-3 -top-3 w-7 h-7 rounded-full border-2 border-[#1A1A1D] bg-white/40 animate-ping" />
          )}
          <svg
            width="28"
            height="34"
            viewBox="0 0 28 34"
            fill="none"
            className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.38)]"
          >
            <path
              d="M3 2L3 27L9.5 21L14.2 31L18.2 29.2L13.6 19.2L22.5 19.2L3 2Z"
              fill="#111214"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Floating Bottom Client-Pitch Narration & Controls Bar */}
      <div
        dir="rtl"
        className="fixed bottom-4 inset-x-4 z-[75] max-w-3xl mx-auto rounded-2xl bg-[#111214]/95 backdrop-blur-md border border-white/15 text-white shadow-2xl px-4 sm:px-5 py-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <span className="px-2.5 py-1 rounded-lg bg-white text-[#111214] text-xs font-semibold shrink-0 tabular-nums">
              {currentStep.num} / 05
            </span>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white truncate">{currentStep.title}</div>
              <div className="text-xs text-[#B5B8C0] mt-0.5 leading-relaxed">
                {currentStep.subtitle}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'استئناف الجولة' : 'إيقاف مؤقت'}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{paused ? 'استئناف' : 'إيقاف'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(false);
                setRunId((n) => n + 1);
              }}
              aria-label="إعادة تشغيل الجولة"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSetSliderPos(null);
                onDemoBookStep('close');
                onClose();
              }}
              aria-label="إغلاق جولة تجربة المستخدم"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#111214] hover:bg-white/90 text-xs font-medium transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>إنهاء</span>
            </button>
          </div>
        </div>

        {/* Thin progress track */}
        <div className="mt-2.5 h-1 w-full rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
};
