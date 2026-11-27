'use client';

import React, { useState } from 'react';
import {
  Check, ArrowUpRight, Zap, Globe, ShieldCheck,
  Smartphone, BarChart2, Headphones, Star, ChevronDown, ChevronUp
} from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    tag: 'Launch Fast',
    price: '$99',
    sub: 'One-time · 5-day delivery',
    popular: false,
    features: [
      'Up to 5 custom pages',
      'Mobile & Safari responsive',
      'Lead capture form + WhatsApp/Calendly',
      'Technical SEO & meta tags',
      '1 revision round',
      'Delivered in 5 business days',
    ],
  },
  {
    name: 'Growth',
    tag: 'Most Popular',
    price: '$299',
    sub: 'One-time · 10-day delivery',
    popular: true,
    features: [
      'Up to 12 custom pages',
      'Editorial UI/UX design in Figma',
      'Blog / CMS integration',
      'Advanced SEO + XML sitemap',
      'GA4 & Conversion Tracking setup',
      'CRM / HubSpot form sync',
      '3 revision rounds',
      'Delivered in 10 business days',
    ],
  },
  {
    name: 'Scale',
    tag: 'Full Product / Store',
    price: '$699',
    sub: 'One-time · 21-day delivery',
    popular: false,
    features: [
      'Unlimited pages / SaaS marketing + app',
      'Custom e-commerce or web app build',
      'Stripe / Razorpay checkout setup',
      '99+ Core Web Vitals optimization',
      'AI chatbot or lead agent included',
      'Unlimited revisions during sprint',
      '3 months post-launch support',
    ],
  },
];

const FEATURES = [
  { icon: <Smartphone className="w-5 h-5" />, title: 'Mobile & Safari Ready', desc: 'Tested on real iOS and Android devices so mobile visitors never bounce.' },
  { icon: <Zap className="w-5 h-5" />, title: 'Sub-Second Loads', desc: 'Built on Next.js and edge CDNs for 99+ PageSpeed scores—not bloated themes.' },
  { icon: <Globe className="w-5 h-5" />, title: 'Technical SEO Built-In', desc: 'Clean semantic HTML, OpenGraph tags, sitemaps, and schema markup from day one.' },
  { icon: <ShieldCheck className="w-5 h-5" />, title: 'SSL & Zero Maintenance', desc: 'Deployed on enterprise edge hosting with automatic SSL and 99.99% uptime.' },
  { icon: <BarChart2 className="w-5 h-5" />, title: 'Analytics & Pixels', desc: 'GA4, Google Ads conversion tags, and Meta Pixel wired accurately before launch.' },
  { icon: <Headphones className="w-5 h-5" />, title: 'US Timezone Overlap', desc: 'Direct WhatsApp & Slack communication with EST/PST morning overlap.' },
];

const PROCESS = [
  { step: '01', title: '15-Min Brief', desc: 'Share your business, target customers, and examples you like.' },
  { step: '02', title: '48h Mockup', desc: 'Review a live interactive preview before we finalize the build.' },
  { step: '03', title: 'Clean Build', desc: 'We engineer the full site with fast animations, forms, and SEO.' },
  { step: '04', title: 'Launch Live', desc: 'We connect your domain, SSL, and analytics—ready to convert traffic.' },
];

const FAQS = [
  { q: 'How fast can you deliver my website?', a: 'Starter sites ship in 5 business days, Growth sites in 10 days, and Scale builds in 21 days.' },
  { q: 'Do I own 100% of the code and domain?', a: 'Yes. You get full GitHub repository ownership, Figma files, and direct deployment on your own Vercel/hosting account.' },
  { q: 'How do payments work for US clients?', a: '50% upfront to kick off the sprint, 50% upon final approval before domain cutover. We accept Stripe, Wise, wire, and cards.' },
  { q: 'Can you integrate HubSpot, Calendly, or Stripe?', a: 'Yes—every site can connect directly to HubSpot, Pipedrive, Calendly, Stripe, or custom webhooks.' },
  { q: 'What if I need edits after launch?', a: 'Every package includes 30 days of post-launch bug fixes and minor copy tweaks at no extra cost.' },
];

const REVIEWS = [
  { name: 'Claire Morales', biz: 'Harbor Legal · Seattle, WA', text: 'Finally an agency that writes sharp copy and builds fast without looking like a generic SaaS template. Bookings doubled.' },
  { name: 'Hannah Lindqvist', biz: 'Kanso Goods · Brooklyn, NY', text: 'Our custom storefront feels completely unique to our brand. Page load dropped from 4.8s to under 1 second.' },
  { name: 'Marcus Vance', biz: 'FinLedger · Austin, TX', text: 'Delivered our marketing site in 6 days flat. Clean code, zero drama, and immediate lift in Google Ads conversion rate.' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-border bg-surface cursor-pointer transition-colors hover:border-main"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <span className="font-semibold text-main text-base">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-muted shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted shrink-0" />}
      </div>
      {open && (
        <div className="px-6 pb-5 text-muted text-sm leading-relaxed border-t border-border-subtle pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function WebsitesPage() {
  return (
    <main className="bg-base text-main overflow-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-24 px-6 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-6">
            Fixed-Price Web Packages · USD Billing
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.03] tracking-tight mb-7">
            Bespoke Websites That{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              Convert US Buyers.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
            No bloated WordPress themes or $15k agency timelines. We design and ship fast, conversion-focused Next.js websites starting at{' '}
            <span className="text-main font-bold">$99 USD</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
            <a
              href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20book%20a%20website%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-8 py-4 text-base transition-colors"
            >
              Get a Free Quote <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 border border-border bg-surface hover:bg-card text-main font-medium px-8 py-4 text-base transition-colors"
            >
              View Packages ↓
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider text-muted pt-8 border-t border-border">
            {['84+ Sites Shipped', '5-Day Turnaround', '100% Code Ownership', 'EST / PST Overlap'].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Standards</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">
              Built like a product,{' '}
              <span className="font-serif italic font-normal text-muted">not a brochure.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-surface hover:bg-base border-r border-b border-border p-7 transition-colors">
                <div className="w-10 h-10 border border-border text-[var(--accent)] flex items-center justify-center mb-5">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-main mb-2">{f.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 bg-base border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Transparent Pricing</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-3">
              Fixed scope.{' '}
              <span className="font-serif italic font-normal text-muted">Zero hidden fees.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`border flex flex-col bg-surface ${
                  plan.popular ? 'border-[var(--accent)] border-2' : 'border-border'
                }`}
              >
                {plan.popular && (
                  <div className="bg-[var(--accent)] text-white font-mono text-[11px] font-bold tracking-widest uppercase text-center py-2 px-4">
                    Most Popular
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] mb-3">
                    {plan.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-main mb-1">{plan.name}</h3>
                  <div className="font-display text-5xl font-bold text-main mt-3 mb-1">{plan.price}</div>
                  <p className="font-mono text-xs text-subtle mb-8">{plan.sub}</p>

                  <ul className="space-y-3 flex-1 mb-8 pt-6 border-t border-border-subtle">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent)]" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/919214645846?text=Hi%20Fluxilin!%20I'm%20interested%20in%20the%20${plan.name}%20website%20package%20(${plan.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-center py-3.5 px-6 font-semibold text-sm transition-colors ${
                      plan.popular
                        ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
                        : 'border border-border hover:border-main text-main bg-base'
                    }`}
                  >
                    Start {plan.name} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 px-6 bg-surface border-b border-border">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Timeline</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">Four steps to launch</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
            {PROCESS.map((p, i) => (
              <div key={i} className="bg-surface p-6 border-r border-b border-border">
                <span className="font-mono text-sm font-bold text-[var(--accent)] block mb-4">{p.step}</span>
                <h3 className="font-display font-bold text-lg text-main mb-2">{p.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 px-6 bg-base border-b border-border">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Reviews</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">What founders say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-surface border border-border p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-[var(--accent)] text-[var(--accent)]" />
                    ))}
                  </div>
                  <p className="text-muted text-sm leading-relaxed mb-6">“{r.text}”</p>
                </div>
                <div className="pt-4 border-t border-border-subtle">
                  <p className="text-main font-semibold text-sm">{r.name}</p>
                  <p className="text-subtle text-xs">{r.biz}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-surface border-b border-border">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">FAQ</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 px-6 bg-base text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to ship?{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">Let’s start this week.</span>
          </h2>
          <p className="text-muted text-lg mb-10">
            Message us directly on WhatsApp for a free 15-minute scope review and 48-hour mockup.
          </p>
          <a
            href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20my%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-10 py-4 text-base transition-colors"
          >
            Chat on WhatsApp <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
