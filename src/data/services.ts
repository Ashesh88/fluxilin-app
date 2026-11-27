export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  colSpan: string;
  features: string[];
  metric: string;
  iconName: string;
  gradient: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Design & Development',
    tagline: 'Fast. Modern. Conversion-Optimised.',
    description: 'We build lightning-fast websites and web apps using Next.js, React, and Tailwind — designed to convert visitors into paying customers. From landing pages to full-stack SaaS platforms.',
    colSpan: 'md:col-span-8',
    features: ['Custom UI/UX Design', 'Next.js / React / Node.js', 'SEO & Core Web Vitals Optimised'],
    metric: '99+ PageSpeed Score',
    iconName: 'Globe',
    gradient: 'from-indigo-500/20 via-violet-500/10 to-transparent',
  },
  {
    id: 'app-development',
    title: 'Mobile App Development',
    tagline: 'iOS & Android. One Codebase.',
    description: 'Cross-platform mobile apps built with React Native or Flutter. From MVP to full product — we design, develop, and launch apps that users actually love.',
    colSpan: 'md:col-span-4',
    features: ['React Native / Flutter', 'App Store & Play Store Launch', 'Push Notifications & Analytics'],
    metric: 'Cross-Platform in One Build',
    iconName: 'Smartphone',
    gradient: 'from-violet-500/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'ai-integration',
    title: 'AI & Automation Integration',
    tagline: 'Automate. Scale. Dominate.',
    description: 'We integrate cutting-edge AI into your existing tools — chatbots, content generation, lead scoring, predictive analytics, and workflow automation using OpenAI, Gemini, and custom LLM pipelines.',
    colSpan: 'md:col-span-4',
    features: ['ChatGPT / Gemini API Integration', 'AI Chatbots & Lead Bots', 'Workflow Automation (n8n / Zapier)'],
    metric: '10x Faster Operations',
    iconName: 'Sparkles',
    gradient: 'from-lime-500/20 via-green-500/10 to-transparent',
  },
  {
    id: 'crm-systems',
    title: 'CRM Setup & Custom Systems',
    tagline: 'Never Lose a Lead Again.',
    description: 'We set up and customise CRM systems (HubSpot, Zoho, custom-built) so your sales pipeline, follow-ups, and client data are fully automated and organised — no more spreadsheet chaos.',
    colSpan: 'md:col-span-8',
    features: ['HubSpot / Zoho / Custom CRM', 'Sales Pipeline Automation', 'Lead Scoring & Email Sequences'],
    metric: '3x Faster Deal Closure',
    iconName: 'Target',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
  },
  {
    id: 'google-ads',
    title: 'Google Ads Management',
    tagline: 'Every Rupee Working Harder.',
    description: 'Data-driven Google Ads campaigns — Search, Display, Shopping, and YouTube. We handle keyword research, ad copy, bidding strategy, A/B testing, and weekly reporting for maximum ROAS.',
    colSpan: 'md:col-span-6',
    features: ['Search, Display & Shopping Ads', 'Conversion Tracking Setup', 'A/B Testing & ROAS Optimisation'],
    metric: '4.2x Average ROAS',
    iconName: 'BarChart3',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    tagline: 'Content That Builds Brands.',
    description: 'Full-service social media management across Instagram, LinkedIn, Facebook, and X. Strategy, content creation, scheduling, community management, and monthly performance reports.',
    colSpan: 'md:col-span-6',
    features: ['Content Strategy & Calendar', 'Reels / Posts / Stories Creation', 'Monthly Analytics & Growth Report'],
    metric: '5x Organic Reach Growth',
    iconName: 'Crown',
    gradient: 'from-rose-500/20 via-pink-500/10 to-transparent',
  },
];
