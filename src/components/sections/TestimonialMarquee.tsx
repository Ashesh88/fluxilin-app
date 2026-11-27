'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '@/data/testimonials';

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="w-[340px] sm:w-[400px] shrink-0 mx-3 p-6 bg-surface border border-border hover:border-main transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs uppercase tracking-wider font-semibold text-main">
            {item.logoText}
          </span>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-[var(--accent)] text-[var(--accent)]" />
            ))}
          </div>
        </div>
        <p className="text-sm text-muted leading-relaxed mb-6">“{item.quote}”</p>
      </div>
      <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 overflow-hidden border border-border shrink-0">
            <Image src={item.avatar} alt={item.name} fill unoptimized className="object-cover" />
          </div>
          <div>
            <div className="text-xs font-semibold text-main">{item.name}</div>
            <div className="text-[11px] text-subtle">
              {item.role}, {item.company}
            </div>
          </div>
        </div>
        <span className="font-mono text-[10px] font-medium text-[var(--accent)] border border-border px-2.5 py-1 whitespace-nowrap">
          {item.highlightMetric}
        </span>
      </div>
    </div>
  );
}

export function TestimonialMarquee() {
  const row1 = TESTIMONIALS.slice(0, 3);
  const row2 = TESTIMONIALS.slice(3, 6);

  return (
    <section className="py-28 bg-base border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
          05 / Client Notes
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
          Trusted by founders{' '}
          <span className="font-serif italic font-normal text-muted">
            across Austin, NY &amp; SF.
          </span>
        </h2>
      </div>

      <div className="overflow-hidden mb-5">
        <div className="animate-marquee">
          {row1.map((t, i) => <TestimonialCard key={`a-${i}`} item={t} />)}
          {row1.map((t, i) => <TestimonialCard key={`b-${i}`} item={t} />)}
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee-rev">
          {row2.map((t, i) => <TestimonialCard key={`c-${i}`} item={t} />)}
          {row2.map((t, i) => <TestimonialCard key={`d-${i}`} item={t} />)}
        </div>
      </div>
    </section>
  );
}
