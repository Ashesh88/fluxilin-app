export const HERO_STATS = [
  { value: 84, suffix: '+', label: 'US & Global Launches' },
  { value: 4.9, suffix: '/5', label: 'Verified Client Rating', decimals: 1 },
  { value: 48, suffix: 'h', label: 'First Prototype Turnaround' },
  { value: 96, suffix: '%', label: 'On-Schedule Delivery' },
];

export const MARKET_2026_STATS = [
  {
    id: 'web-impact',
    metric: '50ms',
    label: 'To Earn or Lose Visitor Trust',
    subtext: 'US buyers form a credibility judgment in 50 milliseconds. Outdated templates cost you qualified pipeline before a sales call ever happens.',
    source: 'Stanford Web Credibility Research',
    trend: 'First Impression',
  },
  {
    id: 'ai-growth',
    metric: '18 hrs',
    label: 'Saved Weekly via AI & CRM Ops',
    subtext: 'Teams automating lead triage, enrichment, and follow-ups respond in under 60 seconds — converting 3x more inbound demos.',
    source: 'Harvard Business Review / RevOps Study',
    trend: 'Speed-to-Lead',
  },
  {
    id: 'google-ads-roi',
    metric: '4.2x',
    label: 'Average Return on High-Intent Search',
    subtext: 'Pairing tight Google Search campaigns with dedicated landing pages captures buyers actively searching for your solution.',
    source: 'Fluxilin US Client Benchmark',
    trend: 'Paid Acquisition',
  },
  {
    id: 'mobile-first',
    metric: '68%',
    label: 'of US B2B & D2C Traffic Is Mobile',
    subtext: 'Slow, desktop-only web apps hemorrhage conversions on iOS Safari and mobile Chrome.',
    source: 'Similarweb US Digital Index',
    trend: 'Mobile UX',
  },
  {
    id: 'social-commerce',
    metric: '3.8x',
    label: 'Higher Close Rate from Organic Authority',
    subtext: 'Prospects who read founder content on LinkedIn and X arrive on discovery calls already sold on your expertise.',
    source: 'Edelman-LinkedIn B2B Thought Leadership',
    trend: 'Organic Pipeline',
  },
];

export const TRADITIONAL_VS_DIGITAL = [
  {
    factor: 'Web Architecture',
    traditional: 'Bloated WordPress themes or cookie-cutter templates that feel generic',
    digital: 'Bespoke Next.js builds with sub-second loads and distinct brand typography',
    advantage: '2.8x Higher Conversion',
  },
  {
    factor: 'Paid Acquisition',
    traditional: 'Broad-match Google Ads burning budget on low-intent clicks',
    digital: 'Exact-intent search sculpting paired with dedicated conversion landing pages',
    advantage: '42% Lower CPA',
  },
  {
    factor: 'Lead Follow-Up',
    traditional: 'Manual inbox triage taking 24–48 hours while competitors close the deal',
    digital: 'AI-qualified routing into HubSpot/CRM with instant calendar booking',
    advantage: '< 60s Response',
  },
  {
    factor: 'Engineering Velocity',
    traditional: 'Slow traditional agencies charging $15k/mo retainers for basic updates',
    digital: 'Senior full-stack execution with 48-hour prototypes and async US overlap',
    advantage: '3x Faster Shipping',
  },
];

export const TRADITIONAL_VS_INFLUENCER = TRADITIONAL_VS_DIGITAL;
