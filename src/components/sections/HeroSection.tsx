'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { StatCounter } from '@/components/ui/StatCounter';
import { CanvasContainer } from '@/components/3d/CanvasContainer';
import { HeroScene } from '@/components/3d/HeroScene';
import { useIsDesktop } from '@/lib/useIsDesktop';
import { HERO_STATS } from '@/data/stats';

export function HeroSection() {
  const isDesktop = useIsDesktop();

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-base border-b border-border">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-lines opacity-70 pointer-events-none" />

      {/* 3D Architectural Canvas — right side (desktop only) */}
      {isDesktop && (
        <div className="absolute right-0 top-0 bottom-0 w-[46%] z-10 pointer-events-auto cursor-grab active:cursor-grabbing">
          <CanvasContainer cameraPosition={[0, 0, 8.2]} fov={42} className="w-full h-full">
            <HeroScene />
          </CanvasContainer>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-20 pointer-events-none flex flex-col justify-center flex-grow pt-36 pb-16 px-6 lg:px-10 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl pointer-events-auto">
          {/* Editorial Index Line (replaces generic AI pill badge) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted mb-8"
          >
            <span className="w-2 h-2 bg-[var(--accent)] inline-block" />
            <span>EST / PST Overlap · Product &amp; Growth Studio</span>
          </motion.div>

          {/* Headline — Editorial Serif + Display pairing, solid ink, zero gradient text */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.03em] text-main leading-[1.03] mb-7"
          >
            Engineering, AI &amp;{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              Paid Growth
            </span>{' '}
            for US Founders.
          </motion.h1>

          {/* Subheadline — specific, direct, no fluff */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-lg sm:text-xl text-muted max-w-xl leading-relaxed mb-10"
          >
            We ship fast Next.js websites, mobile apps, AI workflows, HubSpot CRMs, and profitable Google Ads — built cleanly in 48-hour sprints without agency bloat.
          </motion.p>

          {/* CTAs — crisp architectural buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-col sm:flex-row gap-3 mb-16"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-7 py-3.5 rounded-none transition-colors duration-200"
            >
              Book a Discovery Call
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center justify-center gap-2 bg-surface hover:bg-card border border-border text-main font-semibold px-7 py-3.5 rounded-none transition-colors duration-200"
            >
              Read Case Studies
            </a>
          </motion.div>

          {/* Stats Row — Architectural hairline grid */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border pointer-events-auto"
          >
            {HERO_STATS.map((s, i) => (
              <div key={i}>
                <div className="font-display text-3xl font-bold text-main counter-number">
                  <StatCounter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-muted mt-1.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
