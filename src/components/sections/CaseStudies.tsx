'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '@/data/caseStudies';

function RelayOpsPreview() {
  return (
    <div className="w-full h-full min-h-[340px] lg:min-h-[500px] bg-[#141413] text-[#F2F0E9] p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
            <span className="w-2 h-2 bg-[#D94E28] inline-block" />
            RelayOps · AI RevOps Pipeline
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 border border-white/20 text-white/70">
            LIVE SYNC
          </span>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Stripe Enterprise Inquiry', score: '94 / 100', status: 'Demo Booked · 22s', active: true },
            { name: 'Series B Fintech Lead', score: '89 / 100', status: 'Routed to AE · HubSpot', active: false },
            { name: 'SaaS Migration Request', score: '86 / 100', status: 'Enriched & Qualified', active: false },
          ].map((row, idx) => (
            <div
              key={idx}
              className={`p-3.5 border ${
                row.active ? 'border-[#D94E28] bg-white/5' : 'border-white/10 bg-white/[0.02]'
              } flex items-center justify-between gap-3`}
            >
              <div>
                <div className="text-xs font-semibold text-white">{row.name}</div>
                <div className="font-mono text-[10px] text-white/50 mt-0.5">{row.status}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-[#E85D35]">{row.score}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D35]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-white/60">
        <span>HUBSPOT + CLAUDE API</span>
        <span className="text-white">AVG RESPONSE: 25s</span>
      </div>
    </div>
  );
}

export function CaseStudies() {
  const [idx, setIdx] = useState(0);
  const study = CASE_STUDIES[idx];

  return (
    <section id="case-studies" className="py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-border">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
              04 / Selected Work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
              Shipped systems.{' '}
              <span className="font-serif italic font-normal text-muted">
                Verified revenue impact.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {CASE_STUDIES.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setIdx(i)}
                className={`h-1.5 transition-all duration-300 ${
                  idx === i ? 'w-8 bg-[var(--accent)]' : 'w-3 bg-border hover:bg-muted'
                }`}
                aria-label={`View ${c.client}`}
              />
            ))}
            <div className="flex items-center gap-2 ml-2">
              <button
                onClick={() => setIdx((idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length)}
                className="w-9 h-9 border border-border hover:border-main text-muted hover:text-main flex items-center justify-center transition-colors bg-base"
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIdx((idx + 1) % CASE_STUDIES.length)}
                className="w-9 h-9 border border-border hover:border-main text-muted hover:text-main flex items-center justify-center transition-colors bg-base"
                aria-label="Next case study"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Case Study Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="bg-base border border-border overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Showcase */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[500px] overflow-hidden border-b lg:border-b-0 lg:border-r border-border bg-card">
                {study.heroImage === 'custom-relayops-ui' ? (
                  <RelayOpsPreview />
                ) : (
                  <>
                    <Image
                      src={study.heroImage}
                      alt={study.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute top-5 left-5">
                      <span className="font-mono text-[11px] uppercase tracking-wider bg-black/80 text-white border border-white/20 px-3 py-1.5">
                        {study.client} · {study.clientCategory}
                      </span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="bg-black/85 border border-white/15 p-4 text-xs text-white">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#E85D35] block mb-1">
                          Stack &amp; Channels
                        </span>
                        <strong>{study.platforms.join(' · ')}</strong>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between bg-surface">
                <div>
                  <p className="font-mono text-xs text-[var(--accent)] font-semibold uppercase tracking-wider mb-3">
                    {study.tagline}
                  </p>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold text-main mb-4 leading-tight">
                    {study.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-8">{study.overview}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-border mb-8">
                    {study.metrics.map((m, i) => (
                      <div key={i} className="p-4 bg-base border-r border-b border-border text-center">
                        <div className="font-mono text-[10px] text-subtle uppercase tracking-wider mb-1">
                          {m.label}
                        </div>
                        <div className="font-display text-xl font-bold text-main">{m.value}</div>
                        <div className="font-mono text-[10px] font-semibold text-[var(--accent)] mt-1">
                          {m.growth}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="p-5 bg-base border border-border">
                    <Quote className="w-4 h-4 text-[var(--accent)] mb-2" />
                    <p className="text-sm text-muted italic leading-relaxed mb-3">
                      “{study.quote.text}”
                    </p>
                    <div className="text-xs">
                      <span className="font-semibold text-main">{study.quote.author}</span>
                      <span className="text-subtle ml-1">· {study.quote.title}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border-subtle">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                  >
                    Start a similar project
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
