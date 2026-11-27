'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight, ShieldCheck, Clock, PhoneCall, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

const SERVICES = [
  'Web / App Development',
  'AI & Workflow Automation',
  'Google Ads Management',
  'Social & Founder Content',
  'HubSpot / Custom CRM',
  'Full-Stack Growth Retainer',
];

export function CampaignCalculatorCTA() {
  const [service, setService] = useState('Web / App Development');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({ particleCount: 70, spread: 55, origin: { y: 0.6 }, colors: ['#D94E28', '#141413', '#ECEAE2'] });
  };

  return (
    <section id="contact" className="py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-border items-end mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
              07 / Start a Project
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-main leading-[1.08] tracking-tight">
              Tell us what you’re building.{' '}
              <span className="font-serif italic font-normal text-muted">
                Get a fixed-scope quote in 4 hours.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-muted leading-relaxed">
              USD billing, NDA-ready, and EST/PST meeting overlap. Share your brief below or message us directly on WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scope Selector */}
          <div className="lg:col-span-5 p-7 bg-base border border-border">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs uppercase tracking-wider font-semibold text-main">
                Select Primary Scope
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] border border-border px-2.5 py-1 bg-surface">
                USD Quotes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-8">
              {SERVICES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setService(s)}
                  className={`p-3.5 text-sm font-medium text-left transition-colors flex items-center gap-3 border ${
                    service === s
                      ? 'bg-surface border-[var(--accent)] text-main'
                      : 'bg-base border-border-subtle text-muted hover:text-main hover:border-border'
                  }`}
                >
                  <span className={`w-2 h-2 shrink-0 ${service === s ? 'bg-[var(--accent)]' : 'bg-border'}`} />
                  {s}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 border-t border-l border-border">
              {[
                { label: 'Response Time', value: '< 4 Hours' },
                { label: 'Timezone', value: 'EST / PST' },
                { label: 'Client Rating', value: '4.9 / 5' },
                { label: 'Websites From', value: '$99 USD' },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-surface border-r border-b border-border text-center">
                  <div className="font-display text-xl font-bold text-main">{item.value}</div>
                  <div className="font-mono text-[10px] text-subtle mt-1 uppercase tracking-wider">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-7 sm:p-9 bg-base border border-border">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center gap-5">
                <div className="w-12 h-12 border border-[var(--accent)] flex items-center justify-center text-[var(--accent)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-main">Brief Received</h3>
                <p className="text-muted text-sm max-w-sm">
                  We will review your scope and reply to <strong className="text-main">{form.email}</strong> within 4 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] hover:underline font-semibold"
                >
                  Submit another brief
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h3 className="font-display font-bold text-xl text-main mb-6">Project Brief</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[11px] font-semibold text-muted uppercase tracking-wider block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 bg-surface border border-border focus:border-[var(--accent)] text-main placeholder:text-subtle text-sm focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] font-semibold text-muted uppercase tracking-wider block mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-surface border border-border focus:border-[var(--accent)] text-main placeholder:text-subtle text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[11px] font-semibold text-muted uppercase tracking-wider block mb-1.5">
                    Company / Website
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Acme Labs (acmelabs.io)"
                    className="w-full px-4 py-3 bg-surface border border-border focus:border-[var(--accent)] text-main placeholder:text-subtle text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="font-mono text-[11px] font-semibold text-muted uppercase tracking-wider block mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={`Tell us about your ${service} goals, target launch date, and budget range...`}
                    className="w-full px-4 py-3 bg-surface border border-border focus:border-[var(--accent)] text-main placeholder:text-subtle text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold py-3.5 transition-colors"
                >
                  Send Brief &amp; Get Quote
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-6 font-mono text-[11px] text-subtle pt-2">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" /> NDA Ready
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent)]" /> 4-Hour Reply
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <span className="text-muted">Prefer instant chat?</span>
                  <div className="flex items-center gap-3">
                    <a
                      href="tel:+919214645846"
                      className="inline-flex items-center gap-1.5 text-main hover:text-[var(--accent)] bg-surface border border-border px-3 py-1.5 transition-colors font-semibold"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[var(--accent)]" />
                      +91 92146 45846
                    </a>
                    <a
                      href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-main hover:text-[var(--accent)] bg-surface border border-border px-3 py-1.5 transition-colors font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[var(--accent)]" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
