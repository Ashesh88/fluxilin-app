export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  logoText: string;
  quote: string;
  highlightMetric: string;
  campaignType: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ankush Verma',
    role: 'Founder',
    company: 'Vridhi Finance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    logoText: 'Vridhi',
    quote: 'Fluxilin built our entire web app and ran Google Ads that became profitable in the first month. The speed and quality of execution was unlike anything I expected.',
    highlightMetric: '4.1x ROAS on Google Ads',
    campaignType: 'Web App + Google Ads',
  },
  {
    id: 't-2',
    name: 'Meera Joshi',
    role: 'Founder',
    company: 'CraftLane',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
    logoText: 'CraftLane',
    quote: 'From zero to 22K Instagram followers and 3x revenue in 6 months. The website and content strategy they built for us completely transformed our business.',
    highlightMetric: '3.2x Revenue in 6 Months',
    campaignType: 'Website + Social Media',
  },
  {
    id: 't-3',
    name: 'Rohan Kapoor',
    role: 'CEO',
    company: 'Nexora SaaS',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    logoText: 'Nexora',
    quote: 'The AI chatbot pays for itself every single month. We went from losing leads to booking demos while we sleep. Best investment we made this year.',
    highlightMetric: '90% Faster Lead Response',
    campaignType: 'AI Integration + CRM',
  },
  {
    id: 't-4',
    name: 'Priya Mehta',
    role: 'Founder',
    company: 'Studio Priya',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    logoText: 'Studio Priya',
    quote: 'The website design is stunning and clients notice it immediately. I get compliments on my site every week. Leads have doubled since launch.',
    highlightMetric: '2x Inbound Leads',
    campaignType: 'Web Design',
  },
  {
    id: 't-5',
    name: 'Ritesh Sharma',
    role: 'Owner',
    company: 'RK Sweets',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    logoText: 'RK Sweets',
    quote: 'Never thought a website would change my business so much. Online orders started within 3 weeks of going live. Fast, professional, and affordable.',
    highlightMetric: 'Online Orders in 3 Weeks',
    campaignType: 'Website Development',
  },
  {
    id: 't-6',
    name: 'Farhan Siddiqui',
    role: 'Founder',
    company: 'TechFix Solutions',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    logoText: 'TechFix',
    quote: 'Google Ads ROI was 5x in the first 60 days. The targeting and keyword strategy Fluxilin set up was incredibly well thought out. Highly recommend.',
    highlightMetric: '5x Google Ads ROI',
    campaignType: 'Google Ads Management',
  },
];
