'use client';

import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Scope',
    desc: 'We audit your current stack, funnel bottlenecks, and target unit economics in a focused 30-minute call.',
    deliverables: ['Technical & growth audit', 'Architecture recommendation', 'Fixed-scope milestone plan'],
  },
  {
    num: '02',
    title: '48h Prototype',
    desc: 'Instead of weeks of slide decks, you review an interactive design or working staging prototype within 48 hours.',
    deliverables: ['Interactive Figma / live preview', 'Copy & positioning draft', 'Conversion flow sign-off'],
  },
  {
    num: '03',
    title: 'Senior Build Sprint',
    desc: 'Weekly sprints with direct Slack/WhatsApp access and Loom walkthroughs—no account manager middlemen.',
    deliverables: ['Clean TypeScript / React code', 'CRM & AI webhook wiring', 'Staging link updated daily'],
  },
  {
    num: '04',
    title: 'QA & Speed Audit',
    desc: 'Cross-device testing on iOS Safari, Chrome, and desktop—making sure Core Web Vitals hit 99+ before launch.',
    deliverables: ['Mobile & Safari QA', 'Server-side tracking check', 'Technical SEO verification'],
  },
  {
    num: '05',
    title: 'Production Launch',
    desc: 'Zero-downtime deployment to Vercel/AWS, DNS configuration, and live Google Ads / analytics activation.',
    deliverables: ['Production cutover', 'GA4 + Tag Manager live', 'Ad campaign activation'],
  },
  {
    num: '06',
    title: 'Iterate & Scale',
    desc: 'Post-launch optimization based on real user behavior, search query data, and pipeline conversion rates.',
    deliverables: ['30-day warranty & support', 'Weekly ROAS & funnel review', 'Ongoing feature sprints'],
  },
];

export function ProcessTimeline() {
  return (
    <section id="process" className="py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-border items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
              03 / Delivery Model
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
              From brief to production.{' '}
              <span className="font-serif italic font-normal text-muted">
                Six phases, zero guesswork.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-muted leading-relaxed">
              Async-first execution with US EST/PST overlap so your team wakes up to shipped work every morning.
            </p>
          </div>
        </div>

        {/* Hairline 6-cell grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-border">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="p-8 bg-surface hover:bg-base border-r border-b border-border transition-colors duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm font-medium text-[var(--accent)]">
                    {step.num}
                  </span>
                  <span className="w-2 h-2 bg-border group-hover:bg-[var(--accent)] transition-colors" />
                </div>

                <h3 className="font-display font-bold text-xl text-main mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">{step.desc}</p>
              </div>

              <div className="space-y-2 pt-4 border-t border-border-subtle">
                {step.deliverables.map((d, di) => (
                  <div key={di} className="flex items-center gap-2 text-xs text-muted">
                    <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
