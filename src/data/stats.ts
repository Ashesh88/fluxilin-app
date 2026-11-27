export const HERO_STATS = [
  { value: 80, suffix: '+', label: 'Projects Delivered', sublabel: 'Across web, mobile & marketing' },
  { value: 50, suffix: '+', label: 'Happy Clients', sublabel: 'Startups to established brands' },
  { value: 4.9, suffix: '/5', label: 'Client Rating', sublabel: 'Based on verified reviews' },
  { value: 3, suffix: ' days', label: 'Avg. Response Time', sublabel: 'From brief to first mockup' },
];

export const MARKET_2026_STATS = [
  {
    id: 'web-impact',
    metric: '94%',
    label: 'First Impressions Are Design-Based',
    subtext: 'Users judge your business in under 50ms. A poor website loses clients before you even speak to them.',
    source: 'Stanford Web Credibility Research',
    trend: 'Design = Trust',
    highlightColor: 'from-indigo-400 to-violet-600',
  },
  {
    id: 'ai-growth',
    metric: '₹8,400 Cr',
    label: "India's AI Market by 2027",
    subtext: 'Businesses that adopt AI automation now will have an insurmountable advantage over those who wait.',
    source: 'NASSCOM Tech Report 2026',
    trend: '+45% YoY Growth',
    highlightColor: 'from-lime-400 to-green-600',
  },
  {
    id: 'google-ads-roi',
    metric: '8x',
    label: 'Average ROI on Google Ads',
    subtext: 'Google Ads deliver ₹8 in revenue for every ₹1 spent — when managed with the right strategy.',
    source: 'Google Economic Impact Report',
    trend: 'Highest Paid ROI Channel',
    highlightColor: 'from-amber-400 to-orange-500',
  },
  {
    id: 'mobile-first',
    metric: '77%',
    label: 'of Indians Browse on Mobile',
    subtext: 'If your app or website is not optimised for mobile, you are losing 3 out of 4 potential customers.',
    source: 'IAMAI Digital India Report 2026',
    trend: 'Mobile-First Is Non-Negotiable',
    highlightColor: 'from-rose-400 to-pink-500',
  },
  {
    id: 'social-commerce',
    metric: '4.2x',
    label: 'Higher Conversions with Active Social Presence',
    subtext: 'Brands posting consistently on social media generate 4x more leads than those who post irregularly.',
    source: 'HubSpot State of Marketing 2026',
    trend: 'Content Compounds Over Time',
    highlightColor: 'from-violet-400 to-indigo-500',
  },
];

export const TRADITIONAL_VS_DIGITAL = [
  {
    factor: 'Web Presence & Trust',
    traditional: 'No website or outdated design — 75% of users judge credibility by website quality',
    digital: 'Modern, fast, SEO-optimised site that converts visitors into leads 24/7',
    advantage: '+312% Credibility Boost',
  },
  {
    factor: 'Lead Generation',
    traditional: 'Relying on word-of-mouth and cold outreach with unpredictable results',
    digital: 'Google Ads + landing pages delivering qualified leads with measurable cost-per-lead',
    advantage: 'Predictable Pipeline',
  },
  {
    factor: 'Operational Efficiency',
    traditional: 'Manual follow-ups, spreadsheets, and missed leads costing revenue daily',
    digital: 'CRM + AI automation handling follow-ups, scoring, and nurturing on autopilot',
    advantage: '10x Faster Operations',
  },
  {
    factor: 'Brand Authority',
    traditional: 'Invisible on social media — potential clients cannot find or trust the brand',
    digital: 'Consistent content strategy building authority, trust, and inbound demand',
    advantage: 'Compounding Brand Equity',
  },
  {
    factor: 'Technology Stack',
    traditional: 'Outdated tools, no mobile app, no AI — falling behind competitors rapidly',
    digital: 'Mobile app + AI integrations that create moats competitors cannot easily replicate',
    advantage: 'Unfair Tech Advantage',
  },
];

// Keep old name for backward compat
export const TRADITIONAL_VS_INFLUENCER = TRADITIONAL_VS_DIGITAL;
export const MARKET_2026_STATS_DATA = MARKET_2026_STATS;
