import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Film,
  Printer,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { ROADMAP_PHASES, SlideMeta } from '../../data/presentationData';
import { ResilientScreenshot, SlideFrame } from '../SlideFrame';

interface SlideProps {
  slide: SlideMeta;
  totalSlides: number;
  onJumpToSlide?: (slideId: number) => void;
  onPrintDeck?: () => void;
  onOpenVideo?: () => void;
}

export const Slide8SeoEconomics: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const [horizon, setHorizon] = useState<'12m' | '24m'>('24m');

  const months =
    horizon === '12m'
      ? ['M1', 'M3', 'M6', 'M9', 'M12']
      : ['M1', 'M6', 'M12', 'M18', 'M24'];

  const organicPoints =
    horizon === '12m'
      ? [
          { x: 40, y: 185 },
          { x: 145, y: 170 },
          { x: 250, y: 140 },
          { x: 355, y: 102 },
          { x: 460, y: 65 },
        ]
      : [
          { x: 40, y: 185 },
          { x: 145, y: 148 },
          { x: 250, y: 105 },
          { x: 355, y: 62 },
          { x: 460, y: 30 },
        ];

  const paidPoints = [
    { x: 40, y: 112 },
    { x: 145, y: 112 },
    { x: 250, y: 112 },
    { x: 355, y: 112 },
    { x: 460, y: 188 },
  ];

  const toPath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-[#8B1D4A]">
                Illustrative Acquisition Curve · No Guaranteed Rankings
              </div>
              <h3 className="text-base font-semibold text-[#1C1418] mt-0.5">
                Rented Ad Clicks vs. Compounding Search Equity
              </h3>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-white border border-[#1C1418]/10">
              <button
                type="button"
                onClick={() => setHorizon('12m')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  horizon === '12m'
                    ? 'bg-[#8B1D4A] text-white'
                    : 'text-[#65595F] hover:text-[#1C1418]'
                }`}
              >
                12 Months
              </button>
              <button
                type="button"
                onClick={() => setHorizon('24m')}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  horizon === '24m'
                    ? 'bg-[#8B1D4A] text-white'
                    : 'text-[#65595F] hover:text-[#1C1418]'
                }`}
              >
                24 Months
              </button>
            </div>
          </div>

          <div className="my-4 bg-white rounded-xl border border-[#1C1418]/8 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-52 overflow-visible">
              {[40, 90, 140, 190].map((y) => (
                <line
                  key={y}
                  x1="36"
                  y1={y}
                  x2="470"
                  y2={y}
                  stroke="rgba(28,20,24,0.08)"
                  strokeDasharray="4 4"
                />
              ))}

              <path
                d={toPath(paidPoints)}
                fill="none"
                stroke="#65595F"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
              <path
                d={toPath(organicPoints)}
                fill="none"
                stroke="#8B1D4A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {organicPoints.map((p, idx) => (
                <circle key={idx} cx={p.x} cy={p.y} r="4.5" fill="#8B1D4A" />
              ))}
              {paidPoints.map((p, idx) => (
                <circle key={idx} cx={p.x} cy={p.y} r="3.5" fill="#65595F" />
              ))}

              {months.map((m, idx) => (
                <text
                  key={m}
                  x={40 + idx * 105}
                  y="212"
                  textAnchor="middle"
                  className="fill-[#65595F] text-[11px] font-mono"
                >
                  {m}
                </text>
              ))}

              <text x="355" y="102" className="fill-[#65595F] text-[10px]">
                Paid Ads (Stops if budget pauses)
              </text>
              <text
                x="300"
                y={horizon === '24m' ? '42' : '56'}
                className="fill-[#8B1D4A] text-[10px] font-semibold"
              >
                Organic SEO Asset (Compounds)
              </text>
            </svg>
          </div>

          <p className="text-xs text-[#65595F] leading-relaxed">
            <strong>Disclaimer:</strong> Chart illustrates structural economics only. Google rankings depend on market competition, consistency, and content quality—no specific rank or traffic volume is guaranteed.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-xl bg-white border border-[#1C1418]/10">
            <div className="text-xs font-semibold text-[#65595F]">
              Paid Advertising (Short-Term Sprint)
            </div>
            <h4 className="text-base font-semibold text-[#1C1418] mt-1">
              Fast Visibility, Ongoing Rental Cost
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#65595F]">
              <li>• Every click incurs a direct media fee.</li>
              <li>• Competition spikes during Valentine’s Day and Mother’s Day, raising Cost Per Click.</li>
              <li>• Traffic drops to zero the moment campaigns are paused.</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#8B1D4A]/20">
            <div className="text-xs font-semibold text-[#8B1D4A]">
              Organic SEO (Long-Term Asset)
            </div>
            <h4 className="text-base font-semibold text-[#1C1418] mt-1">
              Sustainable Discovery & Lower Blended CAC
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#1C1418]/90">
              <li>• Optimized bouquet, bridal, and local pages continue attracting buyers without per-click fees.</li>
              <li>• Reduces over-reliance on paid ad budgets over 12–24 months.</li>
              <li>• Captures high-trust organic buyers searching directly for local floral services.</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide9MarketingIntegration: React.FC<SlideProps> = ({
  slide,
  totalSlides,
}) => {
  const channels = [
    {
      title: 'Instagram & Facebook Campaigns',
      status: 'Proposed Campaign Funnel',
      desc: 'Instead of sending ad clicks to a crowded DM inbox, link Reels and carousel ads straight to the 3D Bouquet Atelier or Royal Peony modal.',
    },
    {
      title: 'WhatsApp Customer Communication',
      status: 'Live on Website (0774 90 51 50)',
      desc: 'Persistent WhatsApp button on every page and inside the product modal lets bridal and corporate buyers ask custom questions in one tap.',
    },
    {
      title: 'Seasonal & Cultural Peaks',
      status: 'Proposed Campaign Calendar',
      desc: 'Dedicated landing sections for Valentine’s Day, Mother’s Day, Wedding Season, and Eid capture peak gifting urgency.',
    },
    {
      title: 'Customer Retention & Remarketing',
      status: 'Proposed Growth Layer',
      desc: 'Ethical Meta pixel remarketing reconnects with visitors who explored the 3D configurator, while gift-note records support anniversary reminders.',
    },
  ];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {channels.map((ch, idx) => (
            <div
              key={ch.title}
              className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-num text-xs text-[#8B1D4A]">
                  0{idx + 1}. {ch.status}
                </div>
                <h3 className="text-base font-semibold text-[#1C1418] mt-1.5">
                  {ch.title}
                </h3>
                <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                  {ch.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <ResilientScreenshot
            src="/screenshots/07-product-modal.png"
            alt="Flower King 2 Royal Peony ordering modal with Add to Cart and WhatsApp Inquiry"
            timestamp="00:11"
            caption="Central Conversion Hub: Ad traffic lands on transparent pricing, gift card input, Cart, and WhatsApp Inquiry."
          />

          <div className="p-5 rounded-xl bg-[#1C1418] text-white">
            <div className="text-xs font-medium text-[#E9A8C2]">
              Why Centralizing on the Website Multiplies Ad ROI
            </div>
            <p className="text-sm text-white/85 mt-1.5 leading-relaxed">
              Sending social media traffic to a 3D interactive storefront pre-qualifies buyers on size, vessel ($218 vs. $283), and delivery expectations before they ever message your team.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide10BusinessRoi: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const [visitors, setVisitors] = useState(1800);
  const [conversionRate, setConversionRate] = useState(2.2);
  const [aov, setAov] = useState(185);
  const [adSavings, setAdSavings] = useState(450);

  const monthlyOrders = Math.round(visitors * (conversionRate / 100));
  const monthlyRevenue = monthlyOrders * aov;
  const annualRevenue = monthlyRevenue * 12;
  const annualMarketingSavings = adSavings * 12;
  const illustrativeInvestment = 4500;
  const estimatedCac = monthlyOrders > 0 ? Math.round(600 / monthlyOrders) : 0;
  const illustrativeMultiple = (
    (annualRevenue * 0.35 + annualMarketingSavings) /
    illustrativeInvestment
  ).toFixed(1);

  const resetDefaults = () => {
    setVisitors(1800);
    setConversionRate(2.2);
    setAov(185);
    setAdSavings(450);
  };

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="flex flex-col gap-5 h-full">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#FAF5F2] border border-[#8B1D4A]/20 text-xs">
          <span className="font-medium text-[#8B1D4A]">
            Hypothetical Illustrative Scenario · Not Actual Flower King 2 Business Results
          </span>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1418] hover:text-[#8B1D4A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Scenario</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
          <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-[#1C1418]/10 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-[#1C1418]">
                Adjust Scenario Assumptions
              </h3>
              <p className="text-xs text-[#65595F] mt-1">
                Anchored to real Flower King 2 catalog tiers ($218 Peony, $240 Bridal, $283 Stoneware).
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#65595F]">Monthly Qualified Visitors</span>
                  <span className="font-mono-num font-semibold text-[#1C1418]">
                    {visitors.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={6000}
                  step={100}
                  value={visitors}
                  onChange={(e) => setVisitors(Number(e.target.value))}
                  className="w-full accent-[#8B1D4A] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#65595F]">Order + WhatsApp Conversion Rate</span>
                  <span className="font-mono-num font-semibold text-[#1C1418]">
                    {conversionRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.8}
                  max={5.0}
                  step={0.2}
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full accent-[#8B1D4A] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#65595F]">Average Order Value (AOV)</span>
                  <span className="font-mono-num font-semibold text-[#1C1418]">
                    ${aov}
                  </span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={320}
                  step={5}
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="w-full accent-[#8B1D4A] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#65595F]">Monthly Paid Ad Offset via SEO</span>
                  <span className="font-mono-num font-semibold text-[#1C1418]">
                    ${adSavings}/mo
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1500}
                  step={50}
                  value={adSavings}
                  onChange={(e) => setAdSavings(Number(e.target.value))}
                  className="w-full accent-[#8B1D4A] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
              <div className="text-xs text-[#65595F]">Illustrative Monthly Orders</div>
              <div className="font-mono-num text-3xl font-semibold text-[#1C1418] mt-1">
                {monthlyOrders} orders
              </div>
              <p className="text-xs text-[#65595F] mt-2">
                Combined cart orders and WhatsApp-assisted bookings at {conversionRate.toFixed(1)}% conversion.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
              <div className="text-xs text-[#65595F]">Illustrative Monthly Digital Revenue</div>
              <div className="font-mono-num text-3xl font-semibold text-[#8B1D4A] mt-1">
                ${monthlyRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-[#65595F] mt-2">
                Annualized gross revenue opportunity: <span className="font-mono-num font-medium text-[#1C1418]">${annualRevenue.toLocaleString()}</span>/yr.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#1C1418]/10">
              <div className="text-xs text-[#65595F]">Customer Acquisition & Ad Savings</div>
              <div className="font-mono-num text-2xl font-semibold text-[#1C1418] mt-1">
                ${estimatedCac} est. CAC · ${annualMarketingSavings.toLocaleString()}/yr saved
              </div>
              <p className="text-xs text-[#65595F] mt-2">
                Illustrative acquisition efficiency assuming $600/mo blended marketing overhead offset by organic search.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#1C1418] text-white">
              <div className="text-xs text-[#E9A8C2]">Illustrative 12-Month Value Ratio</div>
              <div className="font-mono-num text-3xl font-semibold text-white mt-1">
                {illustrativeMultiple}× ROI
              </div>
              <p className="text-xs text-white/75 mt-2 leading-relaxed">
                Modeled at 35% illustrative gross margin + annual ad savings against a sample $4,500 platform & SEO budget. Hypothetical only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide11Analytics: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const kpis = [
    { metric: 'Website Visitors', tool: 'GA4', purpose: 'Measures total market reach across FR, AR & EN' },
    { metric: 'Traffic Sources', tool: 'GA4', purpose: 'Compares Organic Google vs. Instagram, Facebook & Direct' },
    { metric: 'Product Views', tool: 'GA4', purpose: 'Identifies top-viewed bouquets & 3D Atelier configurations' },
    { metric: 'WhatsApp Clicks', tool: 'GA4 Event', purpose: 'Tracks high-intent bridal & custom car inquiries' },
    { metric: 'Orders Generated', tool: 'GA4 E-Com', purpose: 'Counts completed online orders & gift note submissions' },
    { metric: 'Conversion Rate', tool: 'GA4', purpose: 'Measures how effectively storefront UX turns visits into sales' },
    { metric: 'Average Order Value', tool: 'GA4 E-Com', purpose: 'Monitors upsell uptake (e.g., +$65 Stoneware upgrades)' },
    { metric: 'Organic Clicks & Impressions', tool: 'Search Console', purpose: 'Shows real Google search visibility before users click' },
    { metric: 'SEO Keyword Performance', tool: 'Search Console', purpose: 'Tracks rankings & CTR for local, bridal & birthday queries' },
  ];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-8 overflow-hidden rounded-xl border border-[#1C1418]/10 bg-white flex flex-col">
          <div className="px-5 py-3.5 bg-[#FAF5F2] border-b border-[#1C1418]/8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1418]">
              <BarChart3 className="w-4 h-4 text-[#8B1D4A]" />
              <span>Measurable Commercial KPI Framework</span>
            </div>
            <span className="text-xs text-[#65595F]">Proposed Tracking Setup</span>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1C1418]/8 text-xs text-[#65595F]">
                  <th className="py-2.5 px-5 font-medium">KPI Metric</th>
                  <th className="py-2.5 px-4 font-medium">Recommended Source</th>
                  <th className="py-2.5 px-5 font-medium">Business Decision Supported</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1418]/6 text-xs sm:text-sm">
                {kpis.map((row) => (
                  <tr key={row.metric} className="hover:bg-[#FAF5F2]/60">
                    <td className="py-2.5 px-5 font-medium text-[#1C1418] whitespace-nowrap">
                      {row.metric}
                    </td>
                    <td className="py-2.5 px-4 font-mono-num text-xs text-[#8B1D4A] whitespace-nowrap">
                      {row.tool}
                    </td>
                    <td className="py-2.5 px-5 text-[#65595F]">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
            <div className="text-xs font-semibold text-[#8B1D4A]">
              Proposed Integration 01
            </div>
            <h3 className="text-base font-semibold text-[#1C1418] mt-1">
              Google Analytics 4 (GA4)
            </h3>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
              Records every 3D configurator interaction, Add-to-Cart event, WhatsApp button click, and completed order—revealing exactly which campaigns drive revenue.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10">
            <div className="text-xs font-semibold text-[#8B1D4A]">
              Proposed Integration 02
            </div>
            <h3 className="text-base font-semibold text-[#1C1418] mt-1">
              Google Search Console
            </h3>
            <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
              Reveals the exact French, Arabic, and English search terms bringing local buyers to Flower King 2, along with mobile usability and indexing health.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#1C1418] text-white text-xs leading-relaxed">
            <strong className="text-[#E9A8C2]">Accountability Standard:</strong> Every monthly review ties traffic and keyword growth directly to WhatsApp leads and cart revenue.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide12Roadmap: React.FC<SlideProps> = ({ slide, totalSlides }) => {
  const [activePhase, setActivePhase] = useState(0);
  const current = ROADMAP_PHASES[activePhase];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="flex flex-col gap-5 h-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ROADMAP_PHASES.map((p, idx) => {
            const active = idx === activePhase;
            return (
              <button
                key={p.phase}
                type="button"
                onClick={() => setActivePhase(idx)}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8B1D4A] text-white border-[#8B1D4A]'
                    : 'bg-[#FAF5F2] text-[#1C1418] border-[#1C1418]/10 hover:border-[#8B1D4A]/40'
                }`}
              >
                <div
                  className={`font-mono-num text-xs ${
                    active ? 'text-[#F5D0DF]' : 'text-[#8B1D4A]'
                  }`}
                >
                  {p.phase} · {p.timeframe}
                </div>
                <div className="text-sm font-semibold mt-1">{p.title}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
          <div className="lg:col-span-8 p-6 rounded-xl bg-white border border-[#1C1418]/10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#8B1D4A]">{current.badge}</span>
                <span className="font-mono-num text-[#65595F]">{current.timeframe}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1C1418] mt-1.5">
                {current.phase}: {current.title}
              </h3>
              <p className="text-sm text-[#65595F] mt-2 leading-relaxed">
                {current.objective}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.deliverables.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-lg bg-[#FAF5F2] border border-[#1C1418]/8 flex items-start gap-2.5 text-sm text-[#1C1418]"
                  >
                    <Check className="w-4 h-4 text-[#8B1D4A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#1C1418]/8 flex items-center justify-between gap-4 text-sm">
              <span className="text-[#65595F]">Expected Milestone Outcome:</span>
              <span className="font-medium text-[#1C1418] text-right">
                {current.outcome}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 p-6 rounded-xl bg-[#1C1418] text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-[#E9A8C2]">
                All-Phase Overview
              </div>
              <div className="mt-4 space-y-4">
                {ROADMAP_PHASES.map((p, idx) => (
                  <div
                    key={p.phase}
                    className={`pb-3 border-b border-white/10 last:border-b-0 ${
                      idx === activePhase ? 'opacity-100' : 'opacity-60'
                    }`}
                  >
                    <div className="font-mono-num text-xs text-[#E9A8C2]">
                      {p.phase} · {p.timeframe}
                    </div>
                    <div className="text-sm font-medium text-white mt-0.5">
                      {p.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-white/70 pt-3 border-t border-white/10">
              Phased sequencing prevents wasted ad spend by verifying mobile speed, checkout, and tracking before scaling campaigns.
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide13StrategicValue: React.FC<SlideProps> = ({
  slide,
  totalSlides,
}) => {
  const pillars = [
    {
      index: '01',
      title: 'Distinctive Brand Equity',
      summary:
        'Unites the physical Flower King NATURAL boutique with a trilingual, 3D-enabled luxury digital presence no ordinary local shop matches.',
    },
    {
      index: '02',
      title: '24/7 Higher-Ticket Sales',
      summary:
        'Captures continuous gifting and bridal car orders while naturally lifting average order value through visible size and stoneware upgrades.',
    },
    {
      index: '03',
      title: 'Compounding Google Discovery',
      summary:
        'Structured SEO and Google Business Profile optimization build durable organic demand rather than relying forever on paid ads.',
    },
    {
      index: '04',
      title: 'Owned Customer Relationships',
      summary:
        'Every WhatsApp conversation, gift-note order, and repeat anniversary buyer belongs directly to Flower King 2—with zero marketplace commissions.',
    },
  ];

  return (
    <SlideFrame slide={slide} totalSlides={totalSlides}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((p) => (
            <div
              key={p.index}
              className="p-5 rounded-xl bg-[#FAF5F2] border border-[#1C1418]/10 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-num text-xs text-[#8B1D4A]">
                  Pillar {p.index}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1C1418] mt-1.5">
                  {p.title}
                </h3>
                <p className="text-sm text-[#65595F] mt-2.5 leading-relaxed">
                  {p.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <ResilientScreenshot
            src="/screenshots/08-product-modal-3d.png"
            alt="Flower King 2 Royal Peony 3D inspection inside purchase modal"
            timestamp="00:12"
            caption="Craftsmanship Meets Commerce: Interactive 3D inspection paired directly with transparent pricing."
          />

          <div className="p-5 rounded-xl bg-[#1C1418] text-white">
            <div className="flex items-center gap-2 text-xs text-[#E9A8C2] font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Executive Takeaway</span>
            </div>
            <p className="text-sm text-white/85 mt-1.5 leading-relaxed">
              This platform is not a static digital brochure—it is an appreciating commercial asset built to expand Flower King 2’s market share year after year.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

export const Slide14Closing: React.FC<SlideProps> = ({
  slide,
  totalSlides,
  onJumpToSlide,
  onPrintDeck,
  onOpenVideo,
}) => {
  return (
    <SlideFrame slide={slide} totalSlides={totalSlides} dark hideHeader>
      <div className="relative h-full min-h-[540px] flex flex-col justify-between">
        <img
          src="/screenshots/02-hero-ar.png"
          alt="Flower King 2 boutique storefront at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#170F14]/96 via-[#1C1418]/88 to-[#1C1418]/60" />

        <div className="relative z-10 flex items-center justify-between px-8 sm:px-12 pt-8 text-xs text-white/75">
          <span>Flower King 2 · Closing Summary</span>
          <span className="font-mono-num">
            {String(totalSlides).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <div className="relative z-10 px-8 sm:px-12 py-8 max-w-3xl">
          <p className="text-sm font-medium text-[#E9A8C2] tracking-wide mb-3">
            Strategic Digital Growth Partnership
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.1] [text-wrap:balance]">
            More Than a Website. A Digital Growth Platform.
          </h2>
          <p className="text-base sm:text-lg text-white/85 mt-4 leading-relaxed max-w-2xl">
            A digital investment designed to help Flower King attract customers, increase sales opportunities, and grow its brand.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-xl bg-white/8 border border-white/12">
              <div className="font-mono-num text-xs text-[#E9A8C2]">Step 01</div>
              <div className="text-sm font-medium text-white mt-1">
                Verify Mobile & Checkout Flow
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/8 border border-white/12">
              <div className="font-mono-num text-xs text-[#E9A8C2]">Step 02</div>
              <div className="text-sm font-medium text-white mt-1">
                Connect GA4, GSC & Google Business
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/8 border border-white/12">
              <div className="font-mono-num text-xs text-[#E9A8C2]">Step 03</div>
              <div className="text-sm font-medium text-white mt-1">
                Launch Seasonal & Local SEO
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenVideo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B1D4A] hover:bg-[#A02356] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Film className="w-4 h-4" />
              <span>Watch Video (MP4 · AR)</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide?.(10)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Review ROI Simulator</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide?.(1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Return to Cover</span>
            </button>
            <button
              type="button"
              onClick={onPrintDeck}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-8 sm:px-12 pb-8 pt-5 border-t border-white/12 text-xs text-white/70">
          <span>Flower King 2 · ملك الورد الطبيعي 2 · WhatsApp 0774 90 51 50</span>
          <span>Prepared as an Executive Business & SEO Proposal</span>
        </div>
      </div>
    </SlideFrame>
  );
};
