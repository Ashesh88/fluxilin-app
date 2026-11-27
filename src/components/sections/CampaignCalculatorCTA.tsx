'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, ArrowUpRight, ShieldCheck, Clock, PhoneCall, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

const SERVICES = ['Web / App Development', 'AI & Automation', 'Google Ads Management', 'Social Media Management', 'CRM Setup', 'Other'];

export function CampaignCalculatorCTA() {
  const [service, setService] = useState('Web / App Development');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 }, colors: ['#6366F1', '#A3E635', '#818CF8'] });
  };

  return (
    <section id="contact" className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#6366F1]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3E635] mb-4">
            <div className="w-8 h-px bg-[#A3E635]" /> Get In Touch
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-main leading-tight mb-4">
            Let's build something great.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Tell us what you need. We'll get back to you within 4 hours with a plan and a quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Service Selector Card */}
          <div className="lg:col-span-5 p-7 bg-card border border-border-subtle rounded-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-5 h-5 bg-[#6366F1] rounded flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">✦</span>
              </div>
              <span className="text-sm font-semibold text-main">What do you need?</span>
              <span className="ml-auto text-[10px] text-[#A3E635] font-semibold bg-[#A3E635]/10 px-2 py-0.5 rounded-full">Free Quote</span>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-8">
              {SERVICES.map((s) => (
                <button key={s} onClick={() => setService(s)}
                  className={`p-3.5 rounded-xl text-sm font-medium text-left transition-all flex items-center gap-3 ${service === s ? 'bg-[#6366F1]/15 border border-[#6366F1]/50 text-main' : 'bg-base border border-border-subtle text-muted hover:text-main'}`}>
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${service === s ? 'bg-[#6366F1]' : 'bg-border'}`} />
                  {s}
                </button>
              ))}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Response Time', value: '< 4 Hours' },
                { label: 'Projects Done', value: '80+' },
                { label: 'Client Rating', value: '4.9 / 5' },
                { label: 'Satisfaction', value: '100%' },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-base border border-border-subtle rounded-xl text-center">
                  <div className="font-display text-xl font-bold text-main">{item.value}</div>
                  <div className="text-[10px] text-subtle mt-1 uppercase tracking-wide">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-7 bg-card border border-border-subtle rounded-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center gap-5">
                <div className="w-14 h-14 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#818CF8]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-main">Message Received!</h3>
                <p className="text-muted text-sm max-w-sm">
                  We'll review your project and reply to{' '}
                  <strong className="text-main">{form.email}</strong> within 4 hours with a detailed plan.
                </p>
                <button onClick={() => setSubmitted(false)} className="text-sm text-[#6366F1] hover:text-[#818CF8] font-semibold transition-colors">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h3 className="font-display font-bold text-xl text-main mb-6">Tell us about your project</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-muted uppercase tracking-wide block mb-1.5">Full Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-base border border-border-subtle hover:border-border focus:border-[#6366F1] text-main placeholder-subtle text-sm focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted uppercase tracking-wide block mb-1.5">Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-base border border-border-subtle hover:border-border focus:border-[#6366F1] text-main placeholder-subtle text-sm focus:outline-none transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide block mb-1.5">Business Name</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Your company or brand name"
                    className="w-full px-4 py-3 rounded-xl bg-base border border-border-subtle hover:border-border focus:border-[#6366F1] text-main placeholder-subtle text-sm focus:outline-none transition-colors" />
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide block mb-1.5">Project Details</label>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={`Tell us about your ${service} project — goals, timeline, budget, any specific requirements...`}
                    className="w-full px-4 py-3 rounded-xl bg-base border border-border-subtle hover:border-border focus:border-[#6366F1] text-main placeholder-subtle text-sm focus:outline-none transition-colors resize-none" />
                </div>

                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#6366F1]/30">
                  Send Message & Get Free Quote
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-5 text-xs text-subtle pt-2">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#A3E635]" /> NDA on request</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#6366F1]" /> 4-hour response</span>
                </div>

                <div className="mt-4 pt-4 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <span className="text-muted">Prefer to talk directly?</span>
                  <div className="flex items-center gap-3">
                    <a href="tel:+919214645846"
                      className="inline-flex items-center gap-1.5 text-main hover:text-[#A3E635] bg-base border border-border px-3 py-1.5 rounded-lg transition-colors font-semibold">
                      <PhoneCall className="w-3.5 h-3.5 text-[#A3E635]" />
                      +91 92146 45846
                    </a>
                    <a href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A3E635] hover:text-main bg-[#A3E635]/10 border border-[#A3E635]/20 px-3 py-1.5 rounded-lg transition-colors font-semibold">
                      <MessageSquare className="w-3.5 h-3.5" />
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
