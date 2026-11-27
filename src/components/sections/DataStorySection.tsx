'use client';

import React from 'react';
import { TrendingUp, Globe, Zap, Award, Flame } from 'lucide-react';
import { MARKET_2026_STATS } from '@/data/stats';

const FEATURED = {
  metric: '50ms',
  label: 'To Earn or Lose a US Buyer’s Trust',
  growth: '2.8x Conversion Lift',
  bullets: [
    'Visitors form a credibility judgment in under 50 milliseconds',
    'Bespoke, fast-loading Next.js sites convert 2.8x more demos than templates',
    'Sub-60s AI + CRM follow-up captures leads before competitors reply',
  ],
};

const iconMap: Record<string, React.ReactNode> = {
  'web-impact': <Flame className="w-4 h-4" />,
  'ai-growth': <Zap className="w-4 h-4" />,
  'google-ads-roi': <TrendingUp className="w-4 h-4" />,
  'mobile-first': <Globe className="w-4 h-4" />,
  'social-commerce': <Award className="w-4 h-4" />,
};

export function DataStorySection() {
  return (
    <section id="roi-story" className="py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
            01 / Market Reality
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
            Speed and craft compound.{' '}
            <span className="font-serif italic font-normal text-muted">
              Generic templates don’t.
            </span>
          </h2>
        </div>

        {/* Featured Editorial Benchmark (Fixed contrast for both Light & Dark mode) */}
        <div className="mb-10 p-8 lg:p-12 bg-base border border-border grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest mb-3">
              US Buyer Benchmark
            </p>
            <div className="font-display text-5xl lg:text-7xl font-bold text-main mb-2">
              {FEATURED.metric}
            </div>
            <p className="text-lg text-muted mb-6">{FEATURED.label}</p>
            <span className="inline-flex items-center gap-2 border border-border bg-surface text-main font-mono text-xs uppercase tracking-wider px-4 py-2">
              <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
              {FEATURED.growth}
            </span>
          </div>

          <div className="lg:col-span-7 space-y-4 lg:border-l lg:border-border lg:pl-10">
            {FEATURED.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-mono text-xs text-[var(--accent)] mt-1 shrink-0">
                  0{i + 1}
                </span>
                <p className="text-main text-base leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 stat blocks — architectural hairline cells */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {MARKET_2026_STATS.slice(1).map((stat) => (
            <div
              key={stat.id}
              className="p-6 bg-surface hover:bg-base border-r border-b border-border transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-8 h-8 border border-border text-[var(--accent)] flex items-center justify-center">
                  {iconMap[stat.id]}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted border border-border px-2 py-0.5">
                  {stat.trend}
                </span>
              </div>

              <div className="font-display text-3xl font-bold text-main mb-2">
                {stat.metric}
              </div>
              <p className="text-xs font-semibold text-main mb-2 leading-snug">
                {stat.label}
              </p>
              <p className="text-xs text-muted leading-relaxed mb-4">
                {stat.subtext}
              </p>
              <div className="font-mono text-[10px] text-subtle border-t border-border-subtle pt-3">
                {stat.source}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
