'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, LinkedinIcon, TwitterIcon } from '@/components/ui/SocialIcons';

const LINKS: Record<string, { name: string; href: string }[]> = {
  Studio: [
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Our Process', href: '#process' },
    { name: 'Contact Us', href: '#contact' },
  ],
  Capabilities: [
    { name: 'Web Engineering', href: '#services' },
    { name: 'iOS & Android Apps', href: '#services' },
    { name: 'AI & CRM Automation', href: '#services' },
    { name: 'Google Ads', href: '#services' },
    { name: 'Website Packages', href: '/websites' },
  ],
};

const SOCIALS = [
  { Icon: LinkedinIcon, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { Icon: TwitterIcon, href: 'https://x.com', label: 'X / Twitter' },
  { Icon: InstagramIcon, href: 'https://www.instagram.com', label: 'Instagram' },
  { Icon: YoutubeIcon, href: 'https://www.youtube.com', label: 'YouTube' },
];

const LEGAL = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setDone(true);
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    if (href === '#') return;
    if (pathname === '/') {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/' + href);
    }
  };

  return (
    <footer className="bg-base border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-border">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <Image
                src="/logo.png"
                alt="Fluxilin"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-lg font-bold text-main">Fluxilin</span>
            </Link>

            <p className="text-sm text-muted leading-relaxed mb-6 max-w-xs">
              Product engineering, AI workflows, CRM architecture, and Google Ads — built for US founders who care about speed and ROI.
            </p>

            <div className="flex items-center gap-2.5 mb-8">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-surface hover:bg-card border border-border flex items-center justify-center text-muted hover:text-[var(--accent)] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            {done ? (
              <div className="flex items-center gap-2 text-sm text-[var(--accent)] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                Subscribed. Talk soon.
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Monthly engineering & growth notes"
                  className="flex-grow px-3.5 py-2.5 bg-surface border border-border text-sm text-main placeholder:text-subtle focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          {/* Nav columns */}
          {Object.entries(LINKS).map(([col, items]) => (
            <div key={col} className="lg:col-span-2">
              <h5 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted mb-5">
                {col}
              </h5>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="text-sm text-muted hover:text-main transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA */}
          <div className="lg:col-span-3">
            <h5 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted mb-5">
              Availability
            </h5>
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-main">
                <span className="w-2 h-2 bg-[#15803D] inline-block" />
                Booking New Sprints (EST / PST)
              </div>
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold px-4 py-3 transition-colors"
              >
                Book Discovery Call
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="pt-3 border-t border-border-subtle space-y-2">
                <span className="font-mono text-[10px] text-subtle uppercase tracking-wider block">
                  Direct Contact
                </span>
                <a
                  href="tel:+919214645846"
                  className="text-xs font-semibold text-main hover:text-[var(--accent)] flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                  +91 92146 45846
                </a>
                <a
                  href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted hover:text-[var(--accent)] flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="font-mono text-[11px] text-subtle pt-1">
                Remote Studio · Serving US &amp; Global Teams
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-subtle">
          <div>© {new Date().getFullYear()} Fluxilin Digital. All rights reserved.</div>
          <div className="flex items-center gap-5">
            {LEGAL.map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-main transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
