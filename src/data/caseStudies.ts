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
  creatorsCount: number;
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
    id: 'vridhi-finance',
    client: 'Vridhi Finance',
    clientCategory: 'Fintech Startup',
    title: 'From Zero to 8,000 App Installs with a Custom Web App & Google Ads',
    tagline: '8K Installs · ₹38 Cost-Per-Install · 4.1x ROAS on Google Ads',
    heroImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1400&q=80',
    overview: 'Vridhi Finance needed a full digital presence from scratch — a web app, landing pages, and a paid acquisition channel to drive app installs for their personal loan product.',
    challenge: 'No website, no brand identity, and a tight budget of ₹50K/month for ads in a fiercely competitive fintech space.',
    solution: 'We built a React web app with a loan eligibility calculator, integrated it with their backend API, and ran hyper-targeted Google Search Ads focused on high-intent keywords like "instant personal loan online".',
    metrics: [
      { label: 'App Installs (90 days)', value: '8,200', before: '0', growth: 'From scratch' },
      { label: 'Cost Per Install', value: '₹38', before: '₹120 industry avg', growth: '68% lower' },
      { label: 'Google Ads ROAS', value: '4.1x', before: 'No ads running', growth: 'First campaign' },
      { label: 'Avg. Page Load Speed', value: '1.2s', before: 'No site', growth: '99 PageSpeed' },
    ],
    creatorsCount: 0,
    platforms: ['Google Search Ads', 'React Web App', 'Android App'],
    deliverables: ['Full web app', 'Landing pages', 'Google Ads setup & management'],
    quote: {
      text: 'Fluxilin built our entire digital stack in 3 weeks and the Google Ads hit profitability in the first month. Exceptional work.',
      author: 'Ankush Verma',
      title: 'Founder, Vridhi Finance',
    },
  },
  {
    id: 'craftlane',
    client: 'CraftLane',
    clientCategory: 'D2C E-Commerce',
    title: 'Social Media + SEO Website Drove 3x Revenue in 6 Months',
    tagline: '3x Revenue · 22K Instagram Followers · 65% Organic Traffic',
    heroImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
    overview: 'CraftLane sells handcrafted home décor and needed an e-commerce website and consistent social media presence to compete with larger D2C players.',
    challenge: 'Low brand awareness, no website, and 100% dependency on WhatsApp for orders — completely unscalable.',
    solution: 'Built a Shopify-based store with custom design, integrated Razorpay, and launched a 3-posts/week Instagram content strategy focused on interior styling reels.',
    metrics: [
      { label: 'Monthly Revenue Growth', value: '3.2x', before: '₹1.4L/mo', growth: '+220%' },
      { label: 'Instagram Followers', value: '22K', before: '800', growth: '+2,650%' },
      { label: 'Organic Website Traffic', value: '65%', before: '0% (no site)', growth: 'Fully organic' },
      { label: 'Average Order Value', value: '₹2,100', before: '₹1,400', growth: '+50%' },
    ],
    creatorsCount: 0,
    platforms: ['Shopify', 'Instagram', 'Google SEO'],
    deliverables: ['E-commerce website', 'Monthly content calendar', 'SEO blog strategy'],
    quote: {
      text: 'Within 6 months, 65% of our revenue was coming from the website and Instagram. We stopped relying on WhatsApp entirely.',
      author: 'Meera Joshi',
      title: 'Founder, CraftLane',
    },
  },
  {
    id: 'nexora-saas',
    client: 'Nexora SaaS',
    clientCategory: 'B2B SaaS',
    title: 'CRM + AI Chatbot Reduced Lead Response Time by 90%',
    tagline: '90% Faster Response · 3x Lead Conversion · ₹0 Extra Headcount',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    overview: 'Nexora was losing leads because their sales team could not follow up fast enough. We built an AI-powered chatbot on their website and integrated it with HubSpot CRM.',
    challenge: 'Leads coming in via website form were waiting 24-48 hours for a response — by which time, competitors had already closed the deal.',
    solution: 'Deployed a custom AI chatbot (Gemini API) that qualifies leads, books demo calls, and pushes data into HubSpot automatically — zero manual effort.',
    metrics: [
      { label: 'Lead Response Time', value: '< 30 sec', before: '24–48 hours', growth: '90% faster' },
      { label: 'Demo Booking Rate', value: '38%', before: '11%', growth: '+245%' },
      { label: 'Lead-to-Customer Rate', value: '3x', before: '8%', growth: '24% close rate' },
      { label: 'Extra Headcount Hired', value: '₹0', before: '₹2.4L/mo SDR cost', growth: 'Full savings' },
    ],
    creatorsCount: 0,
    platforms: ['HubSpot CRM', 'Gemini AI', 'Next.js'],
    deliverables: ['AI chatbot integration', 'HubSpot CRM setup', 'Lead automation workflows'],
    quote: {
      text: 'The AI chatbot pays for itself every single month. We went from losing leads to booking demos while we sleep.',
      author: 'Rohan Kapoor',
      title: 'CEO, Nexora SaaS',
    },
  },
];
