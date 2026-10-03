'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, User, Menu, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { CartIcon } from './CartIcon';
import { createClient } from '@/lib/supabase-browser';
import { isUserAdmin } from '@/lib/auth-utils';

const preloadMobileMenu = () => import('./MobileMenu').then(mod => mod.MobileMenu);
const preloadSearchOverlay = () => import('./SearchOverlay').then(mod => mod.SearchOverlay);

const MobileMenu = dynamic(preloadMobileMenu);
const SearchOverlay = dynamic(preloadSearchOverlay);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hasMountedMobile, setHasMountedMobile] = useState(false);
  const [hasMountedSearch, setHasMountedSearch] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data: { user } }) => {
        setIsAdmin(isUserAdmin(user));
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setIsAdmin(isUserAdmin(session?.user));
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch {
      // Gracefully handle any Supabase client initialization failures (e.g. in test env)
    }
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setHasMountedSearch(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'Our Craft' },
    { href: '/journal', label: 'Journal' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className="border-b border-brand-sand/30 bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center min-h-20">

            {/* Left side: Hamburger (mobile) + Logo */}
            <div className="flex items-center gap-4">
              {/* Hamburger — mobile only */}
              <button
                onClick={() => {
                  setMobileOpen(true);
                  setHasMountedMobile(true);
                }}
                onMouseEnter={preloadMobileMenu}
                onFocus={preloadMobileMenu}
                className="md:hidden text-foreground hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Logo */}
              <Link href="/" className="font-serif text-2xl font-bold text-foreground flex-shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
                Ceylon <span className="text-brand-magenta">Weaves</span>
              </Link>
            </div>

            {/* Desktop Nav — hidden on mobile */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                  className={`transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm ${pathname.startsWith(link.href) ? 'text-brand-orange font-medium' : 'text-foreground/80 hover:text-brand-orange'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-brand-orange text-white hover:bg-brand-orange/90 transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none"
                  aria-label="Admin Dashboard"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Admin Dashboard</span>
                  <span className="sm:hidden">Admin</span>
                </Link>
              )}
              <button
                onClick={() => {
                  setSearchOpen(true);
                  setHasMountedSearch(true);
                }}
                onMouseEnter={preloadSearchOverlay}
                onFocus={preloadSearchOverlay}
                aria-label="Search"
                aria-expanded={searchOpen}
                aria-controls="search-overlay"
                aria-keyshortcuts="Meta+K"
                className="flex items-center gap-1.5 text-foreground hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
                <kbd className="hidden sm:inline-flex text-[10px] font-medium font-sans border border-current rounded px-1.5 py-0.5 opacity-60">⌘K</kbd>
              </button>
              <Link href="/account" aria-label="Account" className="text-foreground hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
                <User className="w-5 h-5" />
              </Link>
              <CartIcon />
            </div>

          </div>
        </div>
      </nav>

      {/* ⚡ Bolt: Performance Optimization
          Only render these heavy dynamic components once the user interacts with them.
          This prevents Next.js from immediately fetching their chunks on page load,
          saving significant initial bundle size. */}
      {hasMountedMobile && (
        <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} isAdmin={isAdmin} />
      )}
      {hasMountedSearch && (
        <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}
