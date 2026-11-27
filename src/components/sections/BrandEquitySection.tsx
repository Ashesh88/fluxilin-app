'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const STATS = [
  { value: '84+', label: 'Launches Shipped' },
  { value: '4.9/5', label: 'US Client Rating' },
  { value: '48h', label: 'First Prototype' },
];

export function BrandEquitySection() {
  return (
    <section className="py-28 bg-base border-b border-border">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-6">
          06 / Long-Term Partner
        </p>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-main leading-[1.08] tracking-tight mb-8">
          Senior engineering &amp; growth,{' '}
          <span className="font-serif italic font-normal text-[var(--accent)]">
            without the agency markup.
          </span>
        </h2>

        <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed mb-10">
          Direct communication with the builders shipping your product. Clean code, transparent USD pricing, and measurable revenue impact.
        </p>

        <div className="mb-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-9 py-4 text-sm font-semibold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            Schedule a 20-Min Call
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Clean 3-column architectural stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-border max-w-3xl mx-auto">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="py-8 px-6 bg-surface border-r border-b border-border flex flex-col items-center justify-center"
            >
              <span className="font-display text-4xl font-bold text-main counter-number">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
