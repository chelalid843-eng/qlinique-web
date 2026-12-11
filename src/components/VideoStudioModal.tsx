import React, { useRef, useState } from 'react';
import { Check, Copy, Download, Film, Play, X } from 'lucide-react';

interface VideoChapter {
  time: number;
  label: string;
  titleAr: string;
  scriptAr: string;
}

const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    time: 0,
    label: '00:00',
    titleAr: 'المقدمة: Flower King 2 · ملك الورد الطبيعي',
    scriptAr:
      'أهلاً بكم في العرض التقديمي لمنصة Flower King 2 — أكثر من مجرد متجر إلكتروني، بل منصة متكاملة لزيادة المبيعات وبناء علامة تجارية راقية.',
  },
  {
    time: 6.5,
    label: '00:06',
    titleAr: 'هوية فاخرة بثلاث لغات',
    scriptAr:
      'يعكس الموقع واجهة المتجر الحقيقي بثلاث لغات: العربية والفرنسية والإنجليزية، ليمنح كل عميل ثقة فورية على مدار الساعة.',
  },
  {
    time: 14.0,
    label: '00:14',
    titleAr: 'استوديو الباقات ثلاثي الأبعاد 360°',
    scriptAr:
      'يتيح الاستوديو التفاعلي للعميل تدوير الباقة 360 درجة، واختيار الحجم والتغليف وإضاءة العرض قبل الشراء لإزالة أي تردد.',
  },
  {
    time: 23.0,
    label: '00:23',
    titleAr: 'فرص مبيعات أعلى وباقات الأعراس',
    scriptAr:
      'من تزيين سيارات الزفاف ابتداءً من 240 دولار إلى ترقية المزهريات من 218 إلى 283 دولار، مع بطاقة إهداء وطلب فوري عبر واتساب.',
  },
  {
    time: 30.5,
    label: '00:30',
    titleAr: 'الظهور على Google والتسويق الرقمي',
    scriptAr:
      'من خلال تحسين محركات البحث (SEO) وربط حملات إنستغرام وفيسبوك مباشرة بالمتجر، نستقطب الباحثين عن الزهور بشكل مستدام.',
  },
  {
    time: 37.5,
    label: '00:37',
    titleAr: 'قياس الأداء وخارطة النمو',
    scriptAr:
      'ربط أدوات Google Analytics 4 و Search Console يضمن قياس الزوار ونقرات واتساب والطلبات الفعلية ضمن خطة نمو من 4 مراحل.',
  },
  {
    time: 44.5,
    label: '00:44',
    titleAr: 'الختام: منصة نمو رقمي متكاملة',
    scriptAr:
      'Flower King 2 — استثمار رقمي طويل الأمد لجذب العملاء، زيادة فرص المبيعات، وترسيخ مكانة العلامة.',
  },
];

interface VideoStudioModalProps {
  open: boolean;
  onClose: () => void;
}

export const VideoStudioModal: React.FC<VideoStudioModalProps> = ({
  open,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const seekTo = (idx: number, seconds: number) => {
    setActiveChapter(idx);
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      void videoRef.current.play();
    }
  };

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    let current = 0;
    for (let i = 0; i < VIDEO_CHAPTERS.length; i++) {
      if (t >= VIDEO_CHAPTERS[i].time) {
        current = i;
      }
    }
    setActiveChapter(current);
  };

  const copyFullScript = async () => {
    const text = VIDEO_CHAPTERS.map(
      (c) => `[${c.label}] ${c.titleAr}\n${c.scriptAr}`
    ).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Flower King 2 Presentation Video"
      className="no-print fixed inset-0 z-50 bg-[#170F14]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-6xl max-h-[92vh] bg-[#FBF8F6] rounded-2xl border border-[#1C1418]/15 flex flex-col overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white border-b border-[#1C1418]/10">
          <div className="flex items-center gap-3">
            <Film className="w-5 h-5 text-[#8B1D4A]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#1C1418]">
                الفيديو التقديمي · Presentation Video (HD MP4)
              </h2>
              <p className="text-xs text-[#65595F]">
                52-second Arabic executive pitch combining authentic Flower King 2 footage & growth roadmap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/flower-king-2-presentation-video.mp4"
              download="Flower-King-2-Presentation-Video.mp4"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B1D4A] hover:bg-[#6E1439] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تحميل الفيديو (MP4)</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="p-2 rounded-lg hover:bg-[#F6EFEA] text-[#1C1418] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="overflow-hidden rounded-xl border border-[#1C1418]/15 bg-[#170F14]">
              <video
                ref={videoRef}
                src="/flower-king-2-presentation-video.mp4"
                controls
                autoPlay
                playsInline
                onTimeUpdate={handleTimeUpdate}
                className="w-full aspect-video bg-black"
              />
            </div>

            <div
              dir="rtl"
              className="p-4 rounded-xl bg-white border border-[#1C1418]/10 text-right"
            >
              <div className="text-xs font-semibold text-[#8B1D4A]">
                النص التعليقي للمشهد الحالي ({VIDEO_CHAPTERS[activeChapter].label})
              </div>
              <p className="text-sm text-[#1C1418] mt-1 leading-relaxed">
                {VIDEO_CHAPTERS[activeChapter].scriptAr}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1C1418]">
                فصول الفيديو · Video Chapters
              </span>
              <button
                type="button"
                onClick={copyFullScript}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B1D4A] hover:text-[#6E1439] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>تم نسخ النص</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ نص التعليق الصوتي</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2">
              {VIDEO_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={chap.label}
                    type="button"
                    onClick={() => seekTo(idx, chap.time)}
                    dir="rtl"
                    className={`w-full p-3 rounded-xl border text-right transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#8B1D4A] text-white border-[#8B1D4A]'
                        : 'bg-white text-[#1C1418] border-[#1C1418]/10 hover:border-[#8B1D4A]/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold flex items-center gap-1.5">
                        <Play className="w-3 h-3 shrink-0" />
                        <span>{chap.titleAr}</span>
                      </div>
                      <p
                        className={`text-[11px] mt-1 line-clamp-2 ${
                          isActive ? 'text-white/85' : 'text-[#65595F]'
                        }`}
                      >
                        {chap.scriptAr}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className={`font-mono-num text-[11px] shrink-0 ${
                        isActive ? 'text-[#F5D0DF]' : 'text-[#8B1D4A]'
                      }`}
                    >
                      {chap.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
