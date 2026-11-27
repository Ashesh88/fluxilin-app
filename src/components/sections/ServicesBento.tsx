'use client';

import React from 'react';
import { Target, Sparkles, Smartphone, Globe, BarChart3, Crown, Check } from 'lucide-react';
import { SERVICES } from '@/data/services';

const icons: Record<string, React.ReactNode> = {
  Target: <Target className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Smartphone: <Smartphone className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Crown: <Crown className="w-5 h-5" />,
};

export function ServicesBento() {
  return (
    <section id="services" className="py-28 bg-base border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-border items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
              02 / Capabilities
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
              Six core disciplines,{' '}
              <span className="font-serif italic font-normal text-muted">
                shipped by senior builders.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-muted leading-relaxed">
              No junior handoffs or bloated retainers. Every engagement pairs full-stack engineering with measurable customer acquisition.
            </p>
          </div>
        </div>

        {/* Architectural Hairline Index Grid (No generic floating rounded cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-border">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="p-8 bg-base hover:bg-surface border-r border-b border-border transition-colors duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-subtle group-hover:text-[var(--accent)] transition-colors">
                    {s.index}
                  </span>
                  <div className="w-9 h-9 border border-border group-hover:border-[var(--accent)] text-main group-hover:text-[var(--accent)] flex items-center justify-center transition-colors">
                    {icons[s.iconName]}
                  </div>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-subtle mb-2">
                  {s.tagline}
                </p>
                <h3 className="font-display font-bold text-xl text-main mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-8">
                  {s.description}
                </p>
              </div>

              <div>
                <div className="space-y-2 pt-5 border-t border-border-subtle mb-6">
                  {s.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-muted">
                      <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="font-mono text-xs font-medium text-main pt-3 border-t border-border-subtle flex items-center justify-between">
                  <span className="text-subtle">BENCHMARK</span>
                  <span>{s.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
