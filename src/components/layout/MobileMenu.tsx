'use client';

import Link from 'next/link';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'Our Craft' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Panel */}
      <div
        id="mobile-menu"
        className={`fixed left-0 top-0 h-full w-72 bg-background z-50 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Header: Logo + Close button */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand-sand/30">
          <Link href="/" className="font-serif text-2xl font-bold text-foreground focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm" onClick={onClose}>
            Ceylon <span className="text-brand-magenta">Weaves</span>
          </Link>
          <button onClick={onClose} className="text-foreground hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm" aria-label="Close menu">
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col px-6 mt-2">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className="text-foreground/80 hover:text-brand-orange py-3 text-lg border-b border-brand-sand/30 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
