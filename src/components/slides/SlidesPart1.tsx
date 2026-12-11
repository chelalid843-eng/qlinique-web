import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Globe,
  MessageCircle,
  Play,
  Search,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  SCREENSHOTS,
  SEARCH_INTENTS,
  SlideMeta,
  VIDEO_ASSET_SRC,
} from '../../data/presentationData';
import { ResilientScreenshot, SlideFrame } from '../SlideFrame';

interface SlideProps {
  slide: SlideMeta;
  totalSlides: number;
  onNextSlide?: () => void;
  onJumpToSlide?: (slideId: number) => void;
  onOpenVideo?: () => void;
}

export const Slide1Cover: React.FC<SlideProps> = ({
  slide,
  totalSlides,
  onNextSlide,
  onOpenVideo,
}) => {
  return (
    <SlideFrame slide={slide} totalSlides={totalSlides} dark hideHeader>
      <div className="relative h-full min-h-[540px] flex flex-col justify-between">
        <img
          src="/screenshots/01-hero-fr.png"
          alt="Flower King 2 illuminated boutique storefront with falling petals"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#170F14]/95 via-[#1C1418]/82 to-[#1C1418]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#170F14]/90 via-transparent to-[#170F14]/50" />

        <div className="relative z-10 flex items-center justify-between px-8 sm:px-12 pt-8 text-xs text-white/75">
          <span>Flower King 2 · Strategic Business Proposal</span>
          <span className="font-mono-num">01 / {String(totalSlides).padStart(2, '0')}</span>
        </div>

        <div className="relative z-10 px-8 sm:px-12 py-10 max-w-3xl">
          <p className="text-sm font-medium text-[#E9A8C2] tracking-wide mb-3">
            Digital Transformation & Business Growth Proposal
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white tracking-tight leading-[1.08] [text-wrap:balance]">
            Flower King 2
          </h1>
          <p className="text-lg sm:text-xl text-white/85 mt-4 leading-relaxed max-w-2xl">
            A modern digital experience for a growing floral brand—built to turn online discovery into higher-value orders, stronger brand prestige, and lasting search visibility.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNextSlide}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#8B1D4A] hover:bg-[#A02356] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenVideo}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Watch Video (MP4 · AR)</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 px-8 sm:px-12 pb-8 pt-6 border-t border-white/12 bg-[#170F14]/65 backdrop-blur-sm">
          <div>
            <div className="text-xs text-white/60">Live Platform Foundation</div>
            <div className="text-sm font-medium text-white mt-0.5">
              Trilingual FR / AR / EN · 3D Atelier · WhatsApp
            </div>
          </div>
          <div>
            <div className="text-xs text-white/60">Commercial Focus</div>
            <div className="text-sm font-medium text-white mt-0.5">
              24/7 Sales Channel & Bridal / Wedding Car Funnel
            </div>
          </div>
          <div>
            <div className="text-xs text-white/60">Long-Term Growth Layer</div>
            <div className="text-sm font-medium text-white mt-0.5">
              Local & Technical SEO · GA4 & Search Console
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide2Opportunity: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1418]">
              Why a Modern Digital Presence Matters in Floral Retail
            </h3>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed max-w-2xl">
              Floral purchasing is driven by emotion, timing, and visual trust. Whether a customer is ordering a birthday peony arrangement late at night or planning wedding car decorations weeks ahead, the buying journey begins online long before stepping into a shop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/8">
              <div className="text-xs font-medium text-[#65595F]">Physical-Only Constraint</div>
              <h4 className="text-base font-semibold text-[#1C1418] mt-1">
                Limited to Foot Traffic & Shop Hours
              </h4>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                Relying strictly on walk-in customers or manual social DMs limits visibility outside opening hours and slows down pricing inquiries.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/8">
              <div className="text-xs font-medium text-[#8B1D4A]">Digital Growth Opportunity</div>
              <h4 className="text-base font-semibold text-[#1C1418] mt-1">
                24/7 Discovery & Instant Ordering
              </h4>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                A dedicated storefront captures high-intent searches, displays transparent pricing and sizing, and turns casual browsers into buyers anytime.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-[#1C1418]/10 bg-white">
            <div className="text-xs font-medium text-[#8B1D4A] mb-3">
              Four Strategic Shifts for Flower King 2
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs text-[#8B1D4A] mt-0.5">01.</span>
                <span className="text-[#1C1418]">
                  Convert online visitors into direct orders without manual DM bottlenecks.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs text-[#8B1D4A] mt-0.5">02.</span>
                <span className="text-[#1C1418]">
                  Build immediate credibility for high-ticket bridal and wedding bookings.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs text-[#8B1D4A] mt-0.5">03.</span>
                <span className="text-[#1C1418]">
                  Enable diaspora and out-of-town buyers to order in French, Arabic, or English.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs text-[#8B1D4A] mt-0.5">04.</span>
                <span className="text-[#1C1418]">
                  Establish an owned asset that accumulates Google search equity over time.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <ResilientScreenshot
            src="/screenshots/02-hero-ar.png"
            alt="Flower King 2 Arabic RTL storefront view"
            timestamp="00:01"
            caption="Existing Foundation: Flower King 2 connects physical boutique trust with an interactive digital storefront."
          />

          <div className="p-5 rounded-xl bg-[#1C1418] text-white">
            <div className="text-xs text-[#E9A8C2] font-medium">
              Fact Check · Present vs. Future
            </div>
            <p className="text-sm text-white/85 mt-1.5 leading-relaxed">
              The interactive 3D storefront, language switching, and WhatsApp bridge are <strong className="text-white">already demonstrated</strong>. Adding SEO, analytics, and campaign funnels turns this existing platform into a scalable revenue engine.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide3WebsiteShowcase: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const [selectedId, setSelectedId] = useState<string>('hero-fr');
  const [showVideo, setShowVideo] = useState(false);

  const activeShot =
    SCREENSHOTS.find((s) => s.id === selectedId) || SCREENSHOTS[0];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="flex flex-col gap-5 h-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#F6EFEA] border border-[#1C1418]/8">
            {SCREENSHOTS.slice(0, 6).map((shot) => {
              const active = !showVideo && selectedId === shot.id;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setSelectedId(shot.id);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8B1D4A] text-white'
                      : 'text-[#65595F] hover:text-[#1C1418]'
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowVideo(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showVideo
                  ? 'bg-[#1C1418] text-white'
                  : 'text-[#8B1D4A] hover:bg-white/70'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Play Recording (13s)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0 items-start">
          <div className="lg:col-span-8">
            {showVideo ? (
              <div className="overflow-hidden rounded-xl border border-[#1C1418]/12 bg-[#1C1418]">
                <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 text-[11px] text-white/70">
                  <span>Original Screen Recording · Flower King 2 Live Walkthrough</span>
                  <span className="font-mono-num">00:13</span>
                </div>
                <video
                  src={VIDEO_ASSET_SRC}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="w-full aspect-video bg-black"
                />
              </div>
            ) : (
              <ResilientScreenshot
                src={activeShot.src}
                alt={activeShot.caption}
                timestamp={activeShot.timestamp}
                caption={activeShot.caption}
              />
            )}
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
              <div className="text-xs font-medium text-[#8B1D4A]">
                {showVideo ? 'Full Walkthrough Summary' : `Captured at ${activeShot.timestamp}`}
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1C1418] mt-1">
                {showVideo ? 'Verified Website Capabilities' : activeShot.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {(showVideo
                  ? [
                      'Bespoke storefront hero with falling 3D petals animation',
                      'Instant French, Arabic (RTL) & English switching',
                      'Real-time 360° 3D Bouquet Atelier with 3 lighting moods',
                      'Bridal & wedding car decoration category ($240+)',
                      'Dynamic product modal ($218 → $283) with gift card note & WhatsApp',
                    ]
                  : activeShot.verifiedFeatures
                ).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#1C1418]/90"
                  >
                    <Check className="w-4 h-4 text-[#8B1D4A] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-[#1C1418]/10 bg-white text-xs text-[#65595F] leading-relaxed">
              <strong className="text-[#1C1418]">Note on Scope:</strong> Every screenshot above is extracted directly from the Flower King 2 screen recording—zero mockups or unverified claims.
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide4BrandIdentity: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="grid grid-cols-2 gap-4">
            <ResilientScreenshot
              src="/screenshots/01-hero-fr.png"
              alt="French Hero view showing Flower King NATURAL storefront"
              timestamp="00:00"
            />
            <ResilientScreenshot
              src="/screenshots/02-hero-ar.png"
              alt="Arabic RTL Hero view showing ملك الورد الطبيعي 2"
              timestamp="00:01"
            />
          </div>

          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
            <div className="text-xs font-medium text-[#65595F] mb-3">
              Observed Brand Palette & Visual Signature
            </div>
            <div className="grid grid-cols-4 gap-3">
              <div>
                <div className="h-10 rounded-lg bg-[#8B1D4A]" />
                <div className="text-xs font-medium text-[#1C1418] mt-1.5">Royal Plum</div>
                <div className="font-mono-num text-[11px] text-[#65595F]">#8B1D4A</div>
              </div>
              <div>
                <div className="h-10 rounded-lg bg-[#FAF5F2] border border-[#1C1418]/15" />
                <div className="text-xs font-medium text-[#1C1418] mt-1.5">Studio Blush</div>
                <div className="font-mono-num text-[11px] text-[#65595F]">#FAF5F2</div>
              </div>
              <div>
                <div className="h-10 rounded-lg bg-[#1C1418]" />
                <div className="text-xs font-medium text-[#1C1418] mt-1.5">Espresso Ink</div>
                <div className="font-mono-num text-[11px] text-[#65595F]">#1C1418</div>
              </div>
              <div>
                <div className="h-10 rounded-lg bg-[#16A34A]" />
                <div className="text-xs font-medium text-[#1C1418] mt-1.5">WhatsApp</div>
                <div className="font-mono-num text-[11px] text-[#65595F]">#16A34A</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-xl border border-[#1C1418]/10 bg-white">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B1D4A]">
              <Store className="w-4 h-4" />
              <span>01. Physical-to-Digital Trust Bridge</span>
            </div>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
              By showcasing the real illuminated boutique facade—complete with the <strong className="text-[#1C1418]">Flower King NATURAL · ملك الورد الطبيعي 2</strong> signage and hotline <span className="font-mono-num text-[#1C1418]">0774 90 51 50</span>—buyers immediately know they are ordering from an authentic local florist, not an anonymous drop-shipper.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-[#1C1418]/10 bg-white">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B1D4A]">
              <Globe className="w-4 h-4" />
              <span>02. Trilingual Luxury Positioning (FR / AR / EN)</span>
            </div>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
              Seamless switching between editorial French (<em>&ldquo;Chaque fleur raconte une histoire&rdquo;</em>), native RTL Arabic (<em>&ldquo;كل زهرة تحكي قصة&rdquo;</em>), and English elevates perceived brand value across local and international gift buyers.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-[#1C1418]/10 bg-white">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8B1D4A]">
              <Sparkles className="w-4 h-4" />
              <span>03. Category Differentiation</span>
            </div>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
              Where typical competitors post static phone photos on social feeds, Flower King 2 pairs falling 3D petals with an interactive 3D bouquet studio and dedicated bridal & wedding car decoration services—positioning the brand as the modern market leader.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide5CustomerExperience: React.FC<SlideProps> = ({
  slide,
  totalSlides,
}) => {
  const [stepIdx, setStepIdx] = useState(0);

  const steps = [
    {
      label: '1. Configure Size & Style',
      shot: SCREENSHOTS[2],
      headline: 'Interactive 360° Bouquet Customization',
      detail:
        'Customers choose botanical style, stem count tier (Petite 14–16, Standard 24–28, Royal 38–44), and inspect proportions in real time.',
    },
    {
      label: '2. Compare Wrapping & Vessels',
      shot: SCREENSHOTS[3],
      headline: 'Natural Linen Wrap vs. Luxury Vase Preview',
      detail:
        'Shoppers switch instantly between Natural Linen Wrap, Luxury Ceramic Vase, Opaline Glass, and Smoked Glass—eliminating guesswork.',
    },
    {
      label: '3. Test Studio Lighting',
      shot: SCREENSHOTS[4],
      headline: 'Daylight, Golden Hour & Evening Simulation',
      detail:
        'Buyers preview how colors and glass vessels look in morning daylight versus warm evening ambiance before placing an order.',
    },
    {
      label: '4. Personalize & Order',
      shot: SCREENSHOTS[7],
      headline: 'Gift Note, Live Pricing & 1-Click WhatsApp',
      detail:
        'Inside the Royal Peony modal, customers add a personal gift card note, inspect the 3D ribbed stoneware upgrade ($218 → $283), and either Add to Cart or message via WhatsApp.',
    },
  ];

  const current = steps[stepIdx];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="flex flex-col gap-5 h-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`px-3.5 py-2.5 rounded-lg text-left text-xs font-medium border transition-colors cursor-pointer ${
                stepIdx === idx
                  ? 'bg-[#8B1D4A] text-white border-[#8B1D4A]'
                  : 'bg-[#FAF5F2] text-[#1C1418] border-[#1C1418]/10 hover:border-[#8B1D4A]/40'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
          <div className="lg:col-span-7">
            <ResilientScreenshot
              src={current.shot.src}
              alt={current.shot.caption}
              timestamp={current.shot.timestamp}
              caption={current.shot.caption}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-6 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
              <div className="text-xs font-medium text-[#8B1D4A]">
                Friction-Reduction Step 0{stepIdx + 1}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1C1418] mt-1">
                {current.headline}
              </h3>
              <p className="text-sm text-[#65595F] mt-3 leading-relaxed">
                {current.detail}
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[#1C1418]/10 bg-white">
              <div className="text-xs font-medium text-[#1C1418] mb-2">
                Why This Increases Conversion Opportunity
              </div>
              <ul className="space-y-2 text-sm text-[#65595F]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#8B1D4A] shrink-0 mt-0.5" />
                  <span>Visual transparency builds confidence for higher-priced arrangements ($218–$283+).</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#8B1D4A] shrink-0 mt-0.5" />
                  <span>Built-in gift card field removes back-and-forth messaging after checkout.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#8B1D4A] shrink-0 mt-0.5" />
                  <span>Hybrid Cart + WhatsApp path serves both self-serve buyers and bespoke planners.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide6SalesRevenue: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10 flex flex-col justify-between">
            <div>
              <div className="font-mono-num text-xs text-[#8B1D4A]">01 · Channel Expansion</div>
              <h3 className="text-base font-semibold text-[#1C1418] mt-1.5">
                24/7 Digital Sales Counter
              </h3>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                Captures evening, weekend, and last-minute gift buyers when physical doors are closed or staff are busy serving walk-ins.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#1C1418]/8 text-xs text-[#1C1418]">
              Status: <span className="font-medium text-[#8B1D4A]">Storefront Live</span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10 flex flex-col justify-between">
            <div>
              <div className="font-mono-num text-xs text-[#8B1D4A]">02 · Ticket Expansion</div>
              <h3 className="text-base font-semibold text-[#1C1418] mt-1.5">
                Built-In Average Order Value Upsells
              </h3>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                Demonstrated live in the Royal Peony modal: selecting <strong className="text-[#1C1418]">Matte Ribbed Stoneware (+$65)</strong> raises basket value from <span className="font-mono-num">$218</span> to <span className="font-mono-num font-semibold text-[#8B1D4A]">$283</span> (+29.8%).
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#1C1418]/8 text-xs text-[#1C1418]">
              Status: <span className="font-medium text-[#8B1D4A]">Demonstrated in Modal</span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#1C1418]/10 flex flex-col justify-between">
            <div>
              <div className="font-mono-num text-xs text-[#8B1D4A]">03 · High-Margin Events</div>
              <h3 className="text-base font-semibold text-[#1C1418] mt-1.5">
                Bridal & Wedding Car Funnel
              </h3>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                Dedicated showcase for <span className="font-medium text-[#1C1418]">باقة العروس وتزيين سيارة الزفاف</span> starting from <span className="font-mono-num">$240</span> anchors premium event pricing online.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#1C1418]/8 text-xs text-[#1C1418]">
              Status: <span className="font-medium text-[#8B1D4A]">Catalog Live</span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#1C1418]/10 flex flex-col justify-between">
            <div>
              <div className="font-mono-num text-xs text-[#8B1D4A]">04 · Seasonal & Cross-Sell</div>
              <h3 className="text-base font-semibold text-[#1C1418] mt-1.5">
                Campaign Bundles & Gift Add-Ons
              </h3>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                Structured architecture supports future seasonal landing pages (Valentine’s Day, Mother’s Day) and complementary gift add-ons.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#1C1418]/8 text-xs text-[#65595F]">
              Status: <span className="font-medium text-[#1C1418]">Proposed Growth Layer</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <ResilientScreenshot
            src="/screenshots/06-wedding-catalog.png"
            alt="Flower King 2 bridal bouquet and wedding car decoration starting at $240"
            timestamp="00:10"
            caption="Authentic Capture: Bridal & wedding car decoration catalog starting from $240."
          />

          <div className="p-5 rounded-xl bg-[#1C1418] text-white">
            <div className="flex items-center justify-between text-xs text-[#E9A8C2]">
              <span>Observed Upsell Mechanics</span>
              <span className="font-mono-num">+29.8% AOV Lift</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-white/75">Standard Peony (Linen Wrap)</span>
              <span className="font-mono-num font-medium">$218</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-sm">
              <span className="text-white/75">+ Matte Ribbed Stoneware</span>
              <span className="font-mono-num font-semibold text-[#E9A8C2]">+$65 → $283</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide7SeoVisibility: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const [selectedQueryId, setSelectedQueryId] = useState(SEARCH_INTENTS[0].id);
  const activeQuery =
    SEARCH_INTENTS.find((q) => q.id === selectedQueryId) || SEARCH_INTENTS[0];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[#8B1D4A] mb-2">
              Interactive Search Intent Explorer · Click a Query
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SEARCH_INTENTS.map((item) => {
                const active = item.id === selectedQueryId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedQueryId(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#8B1D4A] text-white border-[#8B1D4A]'
                        : 'bg-[#FAF5F2] text-[#1C1418] border-[#1C1418]/10 hover:border-[#8B1D4A]/40'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">&ldquo;{item.query}&rdquo;</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#1C1418]/12 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#8B1D4A]">{activeQuery.intentType}</span>
                <span className="text-[#65595F]">Target: {activeQuery.targetPage}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1C1418] mt-2">
                &ldquo;{activeQuery.query}&rdquo;
              </h3>
              <p className="text-xs text-[#65595F] mt-1">
                Multilingual opportunity: {activeQuery.frArEquivalent}
              </p>
              <p className="text-sm text-[#1C1418]/90 mt-3 leading-relaxed">
                {activeQuery.recommendedAction}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#1C1418]/8 space-y-1.5">
              {activeQuery.schemaAndOnPage.map((line) => (
                <div key={line} className="flex items-start gap-2 text-xs text-[#65595F]">
                  <Check className="w-3.5 h-3.5 text-[#8B1D4A] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
            <div className="text-xs font-semibold text-[#8B1D4A]">
              Local & On-Page Strategy
            </div>
            <ul className="mt-2.5 space-y-2 text-xs text-[#1C1418]/90">
              <li><strong className="font-medium">Keyword Research:</strong> High-intent local, bridal, and gifting terms across EN, FR, and AR.</li>
              <li><strong className="font-medium">Local SEO & Google Business Profile:</strong> Verified hours, storefront photos, service areas, and WhatsApp/call consistency.</li>
              <li><strong className="font-medium">Product & Category Pages:</strong> Dedicated indexable URLs for Royal Peony, Wedding Cars, and custom bouquets.</li>
              <li><strong className="font-medium">Content & Floral Guides:</strong> Editorial blog articles on flower care, bridal tips, and occasion gifting.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
            <div className="text-xs font-semibold text-[#8B1D4A]">
              Technical & Performance SEO
            </div>
            <ul className="mt-2.5 space-y-2 text-xs text-[#1C1418]/90">
              <li><strong className="font-medium">Technical SEO:</strong> Clean XML sitemaps, canonical tags, and multilingual hreflang routing.</li>
              <li><strong className="font-medium">Mobile Performance:</strong> Audit & polish mobile layouts (not shown in desktop recording) for thumb-friendly ordering.</li>
              <li><strong className="font-medium">Page Speed:</strong> Lazy-load 3D viewport bundles so initial text & hero render rapidly.</li>
              <li><strong className="font-medium">Image Alt Text & Product Schema:</strong> Descriptive alt attributes + JSON-LD structured data for rich price snippets.</li>
            </ul>
          </div>

          <div className="sm:col-span-2 p-4 rounded-xl bg-[#1C1418] text-white flex items-center justify-between gap-4">
            <div className="text-xs text-white/85 leading-relaxed">
              <strong className="text-[#E9A8C2]">Implementation Distinction:</strong> SEO foundations, Google Business Profile optimization, and mobile speed tuning are <strong className="text-white">proposed growth services</strong> layered onto the existing Flower King 2 website.
            </div>
            <MessageCircle className="w-5 h-5 text-[#E9A8C2] shrink-0" />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
