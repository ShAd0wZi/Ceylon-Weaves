'use client';

import Link from 'next/link';
import { X, User, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin?: boolean;
}

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'Our Craft' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

export function MobileMenu({ isOpen, onClose, isAdmin }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handleKeyDown);
      panelRef.current?.focus();
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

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
        ref={panelRef}
        tabIndex={-1}
        className={`fixed left-0 top-0 h-full w-[min(72%,18rem)] bg-background z-50 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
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
          {isAdmin && (
            <Link
              href="/admin"
              onClick={onClose}
              className="flex items-center text-brand-orange font-semibold py-3 text-lg border-b border-brand-sand/30 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
            >
              <ShieldCheck className="w-5 h-5 mr-3 text-brand-orange" /> Admin Dashboard
            </Link>
          )}
          <Link
            href="/account"
            onClick={onClose}
            className="flex items-center text-foreground/80 hover:text-brand-orange py-3 text-lg border-b border-brand-sand/30 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
          >
            <User className="w-5 h-5 mr-3" /> Account
          </Link>
          <Link
            href="/cart"
            onClick={onClose}
            className="flex items-center text-foreground/80 hover:text-brand-orange py-3 text-lg border-b border-brand-sand/30 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm last:border-b-0"
          >
            <ShoppingBag className="w-5 h-5 mr-3" /> Cart
          </Link>
        </nav>
      </div>
    </>
  );
}
