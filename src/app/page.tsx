import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { DataStorySection } from '@/components/sections/DataStorySection';
import { ServicesBento } from '@/components/sections/ServicesBento';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { TestimonialMarquee } from '@/components/sections/TestimonialMarquee';
import { CampaignCalculatorCTA } from '@/components/sections/CampaignCalculatorCTA';
import { BrandEquitySection } from '@/components/sections/BrandEquitySection';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO */}
      <HeroSection />

      {/* 2. WHY DIGITAL — Data & Market Stats */}
      <DataStorySection />

      {/* 3. SERVICES — Bento Grid */}
      <ServicesBento />

      {/* 4. HOW WE WORK — Process Timeline */}
      <ProcessTimeline />

      {/* 5. CASE STUDIES */}
      <CaseStudies />

      {/* 6. TESTIMONIALS */}
      <TestimonialMarquee />

      {/* 7. BRAND EQUITY STATEMENT */}
      <BrandEquitySection />

      {/* 8. CTA / CONTACT */}
      <CampaignCalculatorCTA />
    </div>
  );
}
