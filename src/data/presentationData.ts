export interface SlideMeta {
  id: number;
  slug: string;
  section: 'Overview' | 'Live Experience' | 'Growth & SEO' | 'Economics & Roadmap';
  kicker: string;
  title: string;
  subtitle: string;
  statusNote: string;
  speakerNotes: string[];
}

export interface ScreenshotAsset {
  id: string;
  label: string;
  timestamp: string;
  src: string;
  caption: string;
  verifiedFeatures: string[];
}

export const VIDEO_ASSET_SRC = '/assets/aistudio/flower-king-2-3d-showcase_d22cfd38.mp4';

export const SCREENSHOTS: ScreenshotAsset[] = [
  {
    id: 'hero-fr',
    label: 'Hero (French)',
    timestamp: '00:00',
    src: '/screenshots/01-hero-fr.png',
    caption: 'Atmospheric boutique storefront hero with live 3D falling petals and French interface.',
    verifiedFeatures: [
      'Physical storefront photography ("Flower King NATURAL · ملك الورد الطبيعي 2")',
      'FR / AR / EN language switcher',
      'Toggleable 3D petals animation ("Pétales 3D : Activés")',
      'Persistent WhatsApp contact button & live cart counter',
    ],
  },
  {
    id: 'hero-ar',
    label: 'Hero (Arabic RTL)',
    timestamp: '00:01',
    src: '/screenshots/02-hero-ar.png',
    caption: 'Seamless RTL Arabic localization ("كل زهرة تحكي قصة") tailored to local clientele.',
    verifiedFeatures: [
      'Full RTL navigation ("الرئيسية · المنتجات · قصتنا · طلبات خاصة")',
      'Arabic brand narrative & direct product CTAs',
      'Visible storefront WhatsApp hotline (0774 90 51 50)',
    ],
  },
  {
    id: 'atelier-vase',
    label: '3D Atelier (Vase)',
    timestamp: '00:03',
    src: '/screenshots/03-3d-atelier-vase.png',
    caption: 'True-to-scale 360° interactive 3D bouquet studio in natural daylight ceramic styling.',
    verifiedFeatures: [
      'Botanical style & occasion selectors',
      'Three bouquet sizes: Petite (14–16), Standard (24–28), Royal (38–44)',
      'Daylight studio lighting preset with mouse-drag 360° rotation',
    ],
  },
  {
    id: 'atelier-wrap',
    label: '3D Atelier (Linen Wrap)',
    timestamp: '00:04',
    src: '/screenshots/04-3d-atelier-wrap.png',
    caption: 'Instant vessel-to-wrapping switch ("تغليف كتان طبيعي") updating the 3D arrangement live.',
    verifiedFeatures: [
      'Real-time packaging comparison before purchase',
      'Natural kraft/linen wrap geometry in 3D viewport',
      'Auto-rotate and angle preset tabs at bottom',
    ],
  },
  {
    id: 'atelier-evening',
    label: '3D Atelier (Evening)',
    timestamp: '00:07',
    src: '/screenshots/05-3d-atelier-evening.png',
    caption: 'Smoked glass vessel under Evening Light ("إضاءة مسائية") mood simulation.',
    verifiedFeatures: [
      'Three lighting moods: Daylight, Golden Hour, Evening Light',
      'Dark smoked/metallic glass container material rendering',
      'High-detail bloom & foliage inspection',
    ],
  },
  {
    id: 'wedding-catalog',
    label: 'Bridal & Car Decor',
    timestamp: '00:10',
    src: '/screenshots/06-wedding-catalog.png',
    caption: 'High-value wedding car & bridal bouquet offering ("ابتداءً من $240").',
    verifiedFeatures: [
      'Dedicated bridal & wedding car decoration category',
      'Freshness indicator ("10–12 days") & starting price ($240)',
      'Direct quick-add button & footer WhatsApp link',
    ],
  },
  {
    id: 'product-modal',
    label: 'Order & Upsell Modal',
    timestamp: '00:11',
    src: '/screenshots/07-product-modal.png',
    caption: 'Royal Peony Bouquet modal featuring size tiers, stoneware upgrade, and gift card note.',
    verifiedFeatures: [
      'Size tier pricing ($218 Standard) & vessel upgrade (+$65 Stoneware)',
      'Optional personal gift card message input field',
      'Quantity stepper, Add to Cart CTA, and WhatsApp Inquiry button',
    ],
  },
  {
    id: 'product-modal-3d',
    label: 'Modal 3D Inspection',
    timestamp: '00:12',
    src: '/screenshots/08-product-modal-3d.png',
    caption: 'Dynamic price update ($283) paired with live 3D ribbed stoneware preview inside the modal.',
    verifiedFeatures: [
      'Live price calculation ($218 → $283) with Matte Ribbed Stoneware',
      'In-modal 3D preview toggle ("معاينة ثلاثية الأبعاد")',
      'Camera angle & lighting controls directly beside purchase button',
    ],
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'cover',
    section: 'Overview',
    kicker: 'Slide 01 · Executive Business Proposal',
    title: 'Flower King 2',
    subtitle: 'Digital Transformation & Business Growth Proposal',
    statusNote: 'A modern digital experience for a growing floral brand.',
    speakerNotes: [
      'Open by positioning this deck not as a technical review, but as a commercial growth blueprint for Flower King 2.',
      'Highlight that the brand already possesses a rare digital differentiator: an authentic storefront presence paired with an interactive 3D floral configurator.',
      'Frame the meeting goal: aligning on how to turn this platform into a consistent driver of orders, higher ticket sizes, and local Google visibility.',
    ],
  },
  {
    id: 2,
    slug: 'digital-opportunity',
    section: 'Overview',
    kicker: 'Slide 02 · Market Context & Commercial Shift',
    title: 'The Digital Opportunity',
    subtitle: 'Turning high-intent online discovery into measurable floral revenue.',
    statusNote: 'Strategic Market Context · Demonstrated Foundation vs. Growth Potential',
    speakerNotes: [
      'Walk-in foot traffic is bounded by storefront hours and street visibility; floral gifting and wedding planning happen disproportionately online and after business hours.',
      'Today, buyers compare flower shops on Google Maps and Instagram within minutes—first impressions decide who earns the inquiry.',
      'Flower King 2 already bridges physical trust (real boutique photography and phone/WhatsApp) with modern interactive shopping.',
    ],
  },
  {
    id: 3,
    slug: 'introducing-website',
    section: 'Live Experience',
    kicker: 'Slide 03 · Authentic Platform Showcase',
    title: 'Introducing the Flower King 2 Website',
    subtitle: 'Verified features captured directly from the live digital experience.',
    statusNote: 'Demonstrated in Live Recording · 8 Interactive Checkpoints',
    speakerNotes: [
      'Use the screenshot tabs or embedded recording to walk the owner through their own live experience frame by frame.',
      'Point out the trilingual switcher (FR / AR / EN), the real boutique facade with falling 3D petals, the 3D Atelier, bridal car decoration catalog, and Royal Peony ordering modal.',
      'Emphasize that every visual shown here is authentic—nothing is fabricated or mocked.',
    ],
  },
  {
    id: 4,
    slug: 'brand-identity',
    section: 'Live Experience',
    kicker: 'Slide 04 · Differentiation & Trust',
    title: 'Brand Identity & Positioning',
    subtitle: 'Translating physical boutique prestige into an unmistakable digital signature.',
    statusNote: 'Demonstrated Brand System · Storefront + Digital Alignment',
    speakerNotes: [
      'Most local florists rely solely on casual social media feeds with inconsistent pricing and manual DM replies.',
      'Flower King 2 carries its real storefront sign ("Flower King NATURAL · ملك الورد الطبيعي 2") directly into a cohesive plum-and-alabaster digital palette.',
      'Tri-lingual support (Arabic RTL, French, English) positions Flower King 2 to serve local families, corporate clients, and diaspora gifting seamlessly.',
    ],
  },
  {
    id: 5,
    slug: 'customer-experience',
    section: 'Live Experience',
    kicker: 'Slide 05 · Frictionless Buyer Journey',
    title: 'Customer Experience & 3D Discovery',
    subtitle: 'Eliminating floral buying uncertainty through true-to-scale 3D visualization.',
    statusNote: 'Demonstrated Ordering Flow · 3D Atelier + Modal Checkout Path',
    speakerNotes: [
      'Online flower buyers hesitate because they fear the bouquet will look smaller or different from a flat photo.',
      'Flower King 2 solves this directly: buyers rotate arrangements 360°, compare linen wrap vs. luxury stoneware or smoked glass, test daylight vs. evening lighting, and add a personal gift card message.',
      'Every step reduces pre-purchase friction and gives buyers either instant Add-to-Cart or 1-click WhatsApp reassurance.',
    ],
  },
  {
    id: 6,
    slug: 'sales-revenue',
    section: 'Live Experience',
    kicker: 'Slide 06 · Commercial Engines',
    title: 'Sales & Revenue Opportunities',
    subtitle: 'Five commercial levers built into the Flower King 2 storefront architecture.',
    statusNote: 'Observed Pricing Mechanics ($218 → $283) + Proposed Campaign Levers',
    speakerNotes: [
      'Point directly to the Royal Peony modal ($218 base → $283 with Matte Ribbed Stoneware +$65): this is structured, automated upselling.',
      'Bridal bouquets and wedding car decoration ("ابتداءً من $240") open high-margin event inquiries 24 hours a day.',
      'Distinguish clearly: upsell tiers, cart, and WhatsApp are live today; structured seasonal landing bundles and cross-sell flows are next-step enhancements.',
    ],
  },
  {
    id: 7,
    slug: 'seo-visibility',
    section: 'Growth & SEO',
    kicker: 'Slide 07 · Search Acquisition Architecture',
    title: 'SEO: Google Visibility',
    subtitle: 'Capturing high-intent floral buyers actively searching on Google.',
    statusNote: 'Proposed Strategic Implementation · Technical, Local & Content SEO',
    speakerNotes: [
      'Be explicit: SEO is a proposed growth layer built on top of the existing website.',
      'Click through the 4 buyer search intents ("Flower shop near me", "Buy flowers online", "Flower delivery in [City]", "Birthday flower arrangements") to explain how dedicated category pages, Google Business Profile, and Product Schema match each query.',
      'Note that mobile responsiveness verification and page speed optimization (especially 3D asset lazy-loading & WebP images) are critical Phase 1–2 technical SEO priorities.',
    ],
  },
  {
    id: 8,
    slug: 'seo-economics',
    section: 'Growth & SEO',
    kicker: 'Slide 08 · Paid Media vs. Owned Search Asset',
    title: 'SEO: Long-Term Economic Value',
    subtitle: 'Building compounding organic traffic instead of renting every click forever.',
    statusNote: 'Illustrative Strategic Comparison · No Guaranteed Rankings',
    speakerNotes: [
      'Paid ads act like renting a storefront: traffic stops the day ad spend stops, and seasonal CPCs spike during Valentine’s Day and Mother’s Day.',
      'SEO acts like owning the building: upfront optimization compounds over 12–24 months to lower blended Customer Acquisition Cost (CAC).',
      'Always emphasize: search rankings depend on competition, consistency, and local authority—never promise guaranteed #1 spots.',
    ],
  },
  {
    id: 9,
    slug: 'marketing-integration',
    section: 'Growth & SEO',
    kicker: 'Slide 09 · Omnichannel Hub',
    title: 'Digital Marketing Integration',
    subtitle: 'Making the website the conversion center for social, seasonal, and WhatsApp growth.',
    statusNote: 'WhatsApp Live Today · Social, Seasonal & Remarketing Proposed',
    speakerNotes: [
      'Instead of asking Instagram or Facebook followers to "DM for price," ads send motivated buyers straight to the interactive 3D bouquet page.',
      'The persistent WhatsApp button (0774 90 51 50) captures bespoke wedding car and custom event leads immediately.',
      'Seasonal campaigns (Valentine’s Day, Mother’s Day, weddings) and pixel-based remarketing bring window shoppers back to complete their order.',
    ],
  },
  {
    id: 10,
    slug: 'business-economics-roi',
    section: 'Economics & Roadmap',
    kicker: 'Slide 10 · Interactive Commercial Model',
    title: 'Business Economics & ROI',
    subtitle: 'Illustrative unit-economics simulator grounded in Flower King 2 price tiers.',
    statusNote: 'Hypothetical Illustrative Scenarios Only · Not Actual Business Results',
    speakerNotes: [
      'Invite the owner to adjust the sliders using conservative numbers (e.g., 1,500 monthly visitors, 2.0% conversion rate, $185 average order value).',
      'Show how just 30 monthly digital orders at $185 equal $5,550/month in gross revenue opportunity—before factoring in high-ticket bridal car bookings.',
      'Reiterate clearly that these are hypothetical planning scenarios, not guaranteed forecasts or historical metrics.',
    ],
  },
  {
    id: 11,
    slug: 'analytics-tracking',
    section: 'Economics & Roadmap',
    kicker: 'Slide 11 · Measurement & Accountability',
    title: 'Analytics & Performance Tracking',
    subtitle: 'Connecting Google Analytics 4 and Search Console to real commercial KPIs.',
    statusNote: 'Proposed GA4 & Google Search Console Integration',
    speakerNotes: [
      'A business investment requires clear measurement. Proposed integrations with GA4 and Google Search Console give full visibility without guesswork.',
      'Highlight WhatsApp click tracking alongside Add-to-Cart and Order Conversion—crucial in markets where many high-ticket wedding orders close via chat.',
      'Monthly KPI reviews let Flower King 2 double down on top-performing bouquets and highest-converting search terms.',
    ],
  },
  {
    id: 12,
    slug: 'growth-roadmap',
    section: 'Economics & Roadmap',
    kicker: 'Slide 12 · Phased Execution Plan',
    title: 'Future Growth Roadmap',
    subtitle: 'A structured 4-phase rollout from live storefront validation to compounding scale.',
    statusNote: 'Phased Implementation Plan · Clear Scope Separation',
    speakerNotes: [
      'Phase 1 validates mobile responsiveness, checkout completion, image/3D speed, and analytics tracking on the already-built website.',
      'Phase 2 establishes local & technical SEO foundations (GBP, Schema, FR/AR/EN keyword pages).',
      'Phases 3 & 4 layer on targeted Meta campaigns, seasonal promotions, and ongoing conversion optimization.',
    ],
  },
  {
    id: 13,
    slug: 'strategic-value',
    section: 'Economics & Roadmap',
    kicker: 'Slide 13 · Executive Summary',
    title: 'Strategic Value for Flower King 2',
    subtitle: 'How brand prestige, 24/7 commerce, SEO, and customer ownership reinforce each other.',
    statusNote: 'Long-Term Asset Synthesis',
    speakerNotes: [
      'Summarize the compounding flywheel: strong brand identity builds trust → interactive 3D UX converts higher AOV → SEO and social marketing feed qualified traffic → analytics refines margins.',
      'Unlike third-party delivery apps that charge high commissions and own the customer relationship, Flower King 2 owns its platform and brand equity.',
    ],
  },
  {
    id: 14,
    slug: 'closing',
    section: 'Economics & Roadmap',
    kicker: 'Slide 14 · Partnership & Next Steps',
    title: 'Flower King 2',
    subtitle: 'More Than a Website. A Digital Growth Platform.',
    statusNote: 'A digital investment designed to help Flower King attract customers, increase sales opportunities, and grow its brand.',
    speakerNotes: [
      'Close with confidence: the hardest creative foundation—a distinctive trilingual 3D floral website—is already demonstrated.',
      'Propose immediate next steps: finalize Phase 1 mobile/checkout QA, connect GA4 + Search Console, and claim/optimize Google Business Profile.',
    ],
  },
];

export interface SearchIntentCase {
  id: string;
  query: string;
  intentType: string;
  frArEquivalent: string;
  targetPage: string;
  recommendedAction: string;
  schemaAndOnPage: string[];
}

export const SEARCH_INTENTS: SearchIntentCase[] = [
  {
    id: 'near-me',
    query: 'Flower shop near me',
    intentType: 'High-Urgency Local Map Pack',
    frArEquivalent: 'Fleuriste près de moi / محل ورد قريب مني',
    targetPage: 'Homepage + Google Business Profile',
    recommendedAction: 'Optimize Google Business Profile with exact NAP (0774 90 51 50), store photos, hours, and local schema markup.',
    schemaAndOnPage: [
      'LocalBusiness / Florist JSON-LD schema with address & opening hours',
      'Consistent boutique name: Flower King 2 (ملك الورد الطبيعي 2)',
      'Fast-loading mobile hero & one-tap WhatsApp/call button',
    ],
  },
  {
    id: 'buy-online',
    query: 'Buy flowers online',
    intentType: 'Transactional E-Commerce',
    frArEquivalent: 'Acheter des fleurs en ligne / شراء ورد أونلاين',
    targetPage: 'Product Catalog & Interactive 3D Atelier',
    recommendedAction: 'Create crawlable category and product URLs with descriptive titles, transparent pricing ($218–$283), and Product Schema.',
    schemaAndOnPage: [
      'Product Schema (name, price, currency, availability, longevity 10–12 days)',
      'Descriptive alt text on bouquet & vessel photography',
      'Clean French, Arabic (hreflang="ar"), and English URL routing',
    ],
  },
  {
    id: 'delivery-city',
    query: 'Flower delivery in [City]',
    intentType: 'Geo-Targeted Service Intent',
    frArEquivalent: 'Livraison de fleurs [Ville] / توصيل ورد في [المدينة]',
    targetPage: 'Dedicated City Delivery & Wedding Service Landing Page',
    recommendedAction: 'Publish dedicated delivery zone pages detailing same-day windows, bridal car decoration, and bouquet care.',
    schemaAndOnPage: [
      'AreaServed & Service Schema targeting local neighborhoods',
      'FAQ section answering delivery timing & custom card notes',
      'Compressed WebP media & Core Web Vitals speed optimization',
    ],
  },
  {
    id: 'birthday-arrangements',
    query: 'Birthday flower arrangements',
    intentType: 'Occasion-Specific Gifting',
    frArEquivalent: 'Bouquet anniversaire / باقة ورد عيد ميلاد',
    targetPage: 'Occasion Collection + Editorial Gift Guide Articles',
    recommendedAction: 'Build occasion-specific landing pages and helpful blog guides linking directly into the 3D bouquet customizer.',
    schemaAndOnPage: [
      'Occasion keyword optimization in H1, meta descriptions & URLs',
      'Internal links from editorial guides to Royal Peony & 3D Atelier',
      'Gift card personalization highlighted in snippet copy',
    ],
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeframe: string;
  badge: 'Foundation Live + Optimization' | 'Proposed Growth Layer';
  objective: string;
  deliverables: string[];
  outcome: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Website Launch & Optimization',
    timeframe: 'Weeks 1–3',
    badge: 'Foundation Live + Optimization',
    objective: 'Ensure the demonstrated 3D storefront performs flawlessly across mobile devices, checkout, and speed benchmarks.',
    deliverables: [
      'Verify responsive layouts across iOS/Android mobile viewports (not shown in desktop recording)',
      'Test end-to-end cart, gift note submission, and WhatsApp order handoff',
      'Compress images and lazy-load 3D assets for fast mobile page speed',
      'Install Google Analytics 4 and Google Search Console tracking',
    ],
    outcome: 'Conversion-ready storefront prepared for paid and organic traffic.',
  },
  {
    phase: 'Phase 2',
    title: 'SEO Foundation & Local Visibility',
    timeframe: 'Weeks 4–8',
    badge: 'Proposed Growth Layer',
    objective: 'Make Flower King 2 discoverable for local, transactional, and occasion-based Google searches in FR, AR, and EN.',
    deliverables: [
      'Optimize Google Business Profile with storefront photos & 0774 90 51 50 contact',
      'Implement Florist LocalBusiness & Product structured data (Schema.org)',
      'Create keyword-targeted category pages (Bridal, Wedding Cars, Peony Bouquets)',
      'Add multilingual hreflang tags, alt text, and technical sitemap indexing',
    ],
    outcome: 'Search-engine-readable architecture capturing local intent.',
  },
  {
    phase: 'Phase 3',
    title: 'Digital Marketing & Customer Acquisition',
    timeframe: 'Months 2–4',
    badge: 'Proposed Growth Layer',
    objective: 'Connect social discovery and seasonal floral moments directly to high-converting product pages.',
    deliverables: [
      'Launch Instagram & Facebook campaigns pointing to 3D bouquet & wedding pages',
      'Build seasonal landing sections for Valentine’s Day, Mother’s Day & Wedding Season',
      'Configure WhatsApp quick-reply workflows for bridal car inquiries ($240+)',
      'Set up ethical remarketing audiences for cart & 3D studio visitors',
    ],
    outcome: 'Predictable seasonal demand capture and higher-value inquiries.',
  },
  {
    phase: 'Phase 4',
    title: 'Analytics, Optimization & Growth',
    timeframe: 'Month 4 Onward',
    badge: 'Proposed Growth Layer',
    objective: 'Compound ROI by refining conversion rates, expanding content, and improving average order value.',
    deliverables: [
      'Monthly KPI reviews (GA4 conversions, WhatsApp clicks, GSC keyword impressions)',
      'Publish editorial floral care & gifting guides to capture long-tail searches',
      'Optimize vessel upsell defaults & bundle offers based on real buyer data',
      'Repeat-buyer reminders for anniversaries and annual gifting occasions',
    ],
    outcome: 'Self-sustaining digital growth engine with declining acquisition cost.',
  },
];
