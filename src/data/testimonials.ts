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
    name: 'Marcus Vance',
    role: 'Co-Founder',
    company: 'FinLedger · Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    logoText: 'FinLedger',
    quote:
      'Fluxilin shipped our Next.js web app and rebuilt our Google Search campaigns in three weeks. Our cost per qualified demo dropped from $142 to $46.',
    highlightMetric: '4.1x Google Ads ROAS',
    campaignType: 'Web App + Paid Search',
  },
  {
    id: 't-2',
    name: 'Hannah Lindqvist',
    role: 'Founder',
    company: 'Kanso Goods · Brooklyn, NY',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
    logoText: 'Kanso',
    quote:
      'They replaced our clunky template store with a custom Shopify storefront and took over our organic content. Monthly revenue tripled inside two quarters.',
    highlightMetric: '3.2x Revenue in 6 Mos',
    campaignType: 'E-Commerce + Social',
  },
  {
    id: 't-3',
    name: 'Devon Brooks',
    role: 'VP of Revenue',
    company: 'RelayOps · Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    logoText: 'RelayOps',
    quote:
      'Their AI qualification agent and HubSpot automation cut our speed-to-lead from 36 hours to 25 seconds. It paid for the entire engagement in week two.',
    highlightMetric: '90% Faster Lead Response',
    campaignType: 'AI Agent + HubSpot CRM',
  },
  {
    id: 't-4',
    name: 'Claire Morales',
    role: 'Managing Partner',
    company: 'Harbor Legal · Seattle, WA',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    logoText: 'Harbor',
    quote:
      'Finally an agency that writes clean copy and designs without looking like every other SaaS template. Inbound consultation bookings doubled after launch.',
    highlightMetric: '2.1x Inbound Consults',
    campaignType: 'Website Redesign',
  },
  {
    id: 't-5',
    name: 'Ethan Gallagher',
    role: 'Founder',
    company: 'Fieldnote App · Denver, CO',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    logoText: 'Fieldnote',
    quote:
      'We needed an iOS and Android MVP fast for a seed demo. Fluxilin delivered a rock-solid React Native build in 5 weeks with daily async Loom updates.',
    highlightMetric: '5-Week iOS/Android MVP',
    campaignType: 'Mobile App Dev',
  },
  {
    id: 't-6',
    name: 'Sophia Chen',
    role: 'Head of Growth',
    company: 'KitePay · San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    logoText: 'KitePay',
    quote:
      'Tight keyword sculpting, zero wasted ad spend, and dedicated landing pages for every ad group. Best paid acquisition partner we have worked with.',
    highlightMetric: '44% Lower CAC',
    campaignType: 'Google Ads Management',
  },
];
