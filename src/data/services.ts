export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  metric: string;
  iconName: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Engineering & Design',
    tagline: 'Next.js · React · Shopify',
    description:
      'Custom marketing sites, SaaS frontends, and headless storefronts built for speed and clarity. Sub-second page loads, accessible markup, and zero bloated templates.',
    features: ['Custom Editorial UI/UX', 'Next.js / TypeScript / Tailwind', '99+ Core Web Vitals & Technical SEO'],
    metric: '1.1s Avg. Load',
    iconName: 'Globe',
  },
  {
    id: 'app-development',
    index: '02',
    title: 'iOS & Android Apps',
    tagline: 'React Native · Flutter',
    description:
      'Production-ready mobile apps shipped from a single clean codebase. We handle architecture, API integration, App Store / Play Store submission, and telemetry.',
    features: ['Native-Feel Cross-Platform Builds', 'Stripe / Apple Pay Integration', 'App Store & Play Store Launch'],
    metric: '6-Week MVP',
    iconName: 'Smartphone',
  },
  {
    id: 'ai-integration',
    index: '03',
    title: 'AI Workflows & Agents',
    tagline: 'OpenAI · Claude · Gemini',
    description:
      'Practical AI systems wired directly into your operations — custom RAG knowledge bases, automated lead qualification, document parsing, and internal copilots.',
    features: ['Custom LLM & RAG Pipelines', '24/7 AI Support & Lead Agents', 'n8n / Zapier / Webhook Automation'],
    metric: '18 hrs/wk Saved',
    iconName: 'Sparkles',
  },
  {
    id: 'crm-systems',
    index: '04',
    title: 'CRM Architecture & RevOps',
    tagline: 'HubSpot · Salesforce · Custom',
    description:
      'Stop losing inbound leads in spreadsheets. We architect clean CRM pipelines, automated follow-up sequences, and real-time attribution dashboards.',
    features: ['HubSpot / Pipedrive / Custom CRM', 'Automated Lead Routing & Scoring', 'Calendar & Email Sequence Sync'],
    metric: '3.1x Faster Close',
    iconName: 'Target',
  },
  {
    id: 'google-ads',
    index: '05',
    title: 'Google Ads & Paid Search',
    tagline: 'Search · Shopping · YouTube',
    description:
      'High-intent paid acquisition managed without wasted spend. Tight keyword sculpting, custom landing pages, server-side conversion tracking, and weekly P&L reporting.',
    features: ['High-Intent Search & Shopping', 'Server-Side Conversion Tracking', 'Dedicated Landing Page A/B Tests'],
    metric: '4.2x Blended ROAS',
    iconName: 'BarChart3',
  },
  {
    id: 'social-media',
    index: '06',
    title: 'Social & Founder Content',
    tagline: 'LinkedIn · X · Instagram',
    description:
      'Consistent, non-generic content that builds authority with US buyers. We handle positioning, short-form editing, LinkedIn ghostwriting, and community growth.',
    features: ['Founder LinkedIn & X Positioning', 'Short-Form Video & Motion Edits', 'Monthly Pipeline Attribution'],
    metric: '4.6x Inbound Lift',
    iconName: 'Crown',
  },
];
