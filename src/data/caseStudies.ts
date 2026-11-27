export interface CaseStudy {
  id: string;
  client: string;
  clientCategory: string;
  title: string;
  tagline: string;
  heroImage: string;
  overview: string;
  challenge: string;
  solution: string;
  metrics: {
    label: string;
    value: string;
    before: string;
    growth: string;
  }[];
  platforms: string[];
  deliverables: string[];
  quote: {
    text: string;
    author: string;
    title: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'finledger',
    client: 'FinLedger · Austin, TX',
    clientCategory: 'Fintech SaaS',
    title: 'Web App Redesign & High-Intent Search Scaled Demos by 3.4x',
    tagline: '4.1x Google Ads ROAS · $46 Cost/Demo · 1.1s Page Load',
    heroImage: '/images/case-fintech.jpg',
    overview:
      'FinLedger needed to replace a slow legacy marketing site and stop burning $18K/month on broad-match Google Ads with poor landing page conversion.',
    challenge:
      'High cost per qualified demo ($142) and a generic WordPress site that failed to convert CFO and controller traffic.',
    solution:
      'Rebuilt the web app and interactive ROI calculator in Next.js, then restructured Google Search around exact-intent financial workflows with dedicated landing pages.',
    metrics: [
      { label: 'Google Ads ROAS', value: '4.1x', before: '1.3x', growth: '+215%' },
      { label: 'Cost Per Demo', value: '$46', before: '$142', growth: '68% lower' },
      { label: 'Page Load Time', value: '1.1s', before: '4.9s', growth: '99 PageSpeed' },
      { label: 'Qualified Demos', value: '310/mo', before: '90/mo', growth: '+244%' },
    ],
    platforms: ['Next.js', 'Google Search Ads', 'HubSpot'],
    deliverables: ['Custom Web App', 'Dedicated Ad Landers', 'Conversion Tracking'],
    quote: {
      text: 'Fluxilin shipped our Next.js web app and rebuilt our Google Search campaigns in three weeks. Our cost per qualified demo dropped from $142 to $46.',
      author: 'Marcus Vance',
      title: 'Co-Founder, FinLedger',
    },
  },
  {
    id: 'kanso-goods',
    client: 'Kanso Goods · Brooklyn, NY',
    clientCategory: 'D2C E-Commerce',
    title: 'Custom Storefront & Organic Content Drove 3.2x Monthly Revenue',
    tagline: '3.2x Revenue · 65% Organic Traffic · $118 Avg. Order Value',
    heroImage: '/images/case-ecommerce.jpg',
    overview:
      'Kanso Goods needed a flagship e-commerce experience that matched their tactile stoneware craft and reduced reliance on expensive Meta ads.',
    challenge:
      'Cookie-cutter Shopify theme with slow mobile checkout and inconsistent social storytelling.',
    solution:
      'Designed an editorial storefront with instant cart drawer, upsell bundles, and launched a consistent founder-led short-form video cadence.',
    metrics: [
      { label: 'Monthly Revenue', value: '3.2x', before: '$28K/mo', growth: '$90K/mo' },
      { label: 'Mobile Checkout', value: '4.4%', before: '1.8%', growth: '+144%' },
      { label: 'Organic Traffic', value: '65%', before: '19%', growth: '+242%' },
      { label: 'Avg. Order Value', value: '$118', before: '$84', growth: '+40%' },
    ],
    platforms: ['Shopify Plus', 'Next.js', 'Instagram & TikTok'],
    deliverables: ['Custom Storefront', 'Technical SEO', 'Short-Form Content'],
    quote: {
      text: 'They replaced our clunky template store with a custom storefront and took over our organic content. Monthly revenue tripled inside two quarters.',
      author: 'Hannah Lindqvist',
      title: 'Founder, Kanso Goods',
    },
  },
  {
    id: 'relayops',
    client: 'RelayOps · Chicago, IL',
    clientCategory: 'B2B AI & RevOps',
    title: 'AI Lead Qualification & HubSpot Automation Cut Response Time 90%',
    tagline: '< 30s Speed-to-Lead · 38% Demo Booking · $0 Added SDR Cost',
    heroImage: 'custom-relayops-ui',
    overview:
      'RelayOps was losing enterprise inbound leads because manual CRM routing took 24–48 hours. We engineered an AI triage agent wired directly into HubSpot.',
    challenge:
      'Inbound form fills sat in an unmonitored inbox overnight, causing qualified US prospects to book with competitors.',
    solution:
      'Built a custom LLM qualification agent integrated with HubSpot CRM, Clearbit enrichment, and instant Calendly routing.',
    metrics: [
      { label: 'Speed-to-Lead', value: '25 sec', before: '36 hours', growth: '99% faster' },
      { label: 'Demo Book Rate', value: '38%', before: '11%', growth: '+245%' },
      { label: 'Pipeline Close', value: '24%', before: '8%', growth: '3x Lift' },
      { label: 'SDR Overhead', value: '$0', before: '$6.5K/mo', growth: 'Full Savings' },
    ],
    platforms: ['HubSpot CRM', 'OpenAI / Claude', 'n8n Webhooks'],
    deliverables: ['AI Qualification Agent', 'HubSpot Architecture', 'Automated Routing'],
    quote: {
      text: 'Their AI qualification agent and HubSpot automation cut our speed-to-lead from 36 hours to 25 seconds. It paid for the entire engagement in week two.',
      author: 'Devon Brooks',
      title: 'VP of Revenue, RelayOps',
    },
  },
];
