'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Results', href: '#roi-story' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Process', href: '#process' },
  { name: 'Websites', href: '/websites' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (!href.startsWith('#')) return;

    e.preventDefault();
    if (pathname === '/') {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', href);
    } else {
      router.push('/' + href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-base/95 backdrop-blur-md border-b border-border py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/logo.png"
            alt="Fluxilin"
            width={32}
            height={32}
            priority
            className="h-8 w-8 object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-main font-display">
            Fluxilin
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.name}
              href={l.href.startsWith('#') && pathname !== '/' ? '/' + l.href : l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className="text-sm font-medium text-muted hover:text-main transition-colors whitespace-nowrap"
            >
              {l.name}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <a
            href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-main hover:bg-card bg-surface px-4 py-2 border border-border transition-colors"
          >
            WhatsApp
          </a>
          <Link
            href={pathname === '/' ? '#contact' : '/#contact'}
            onClick={(e) => handleNavClick(e, '#contact')}
            className="flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold px-5 py-2 transition-colors"
          >
            Get a Quote
            <ArrowUpRight className="w-4 h-4 text-white" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-muted hover:text-main"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-surface border-b border-border px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link
                key={l.name}
                href={l.href.startsWith('#') && pathname !== '/' ? '/' + l.href : l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className="text-base text-main font-medium py-1 border-b border-border-subtle"
              >
                {l.name}
              </Link>
            ))}
            <a
              href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 bg-card border border-border text-main text-sm font-medium px-5 py-2.5"
            >
              WhatsApp Us
            </a>
            <Link
              href={pathname === '/' ? '#contact' : '/#contact'}
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex items-center justify-center gap-2 bg-[var(--accent)] text-white text-sm font-semibold px-5 py-3"
            >
              Get a Quote <ArrowUpRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
