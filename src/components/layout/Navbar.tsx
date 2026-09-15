'use client';

import Link from 'next/link';
import { Search, User, Menu } from 'lucide-react';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { CartIcon } from './CartIcon';

const preloadMobileMenu = () => import('./MobileMenu').then(mod => mod.MobileMenu);
const preloadSearchOverlay = () => import('./SearchOverlay').then(mod => mod.SearchOverlay);

const MobileMenu = dynamic(preloadMobileMenu);
const SearchOverlay = dynamic(preloadSearchOverlay);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hasMountedMobile, setHasMountedMobile] = useState(false);
  const [hasMountedSearch, setHasMountedSearch] = useState(false);

  return (
    <>
      <nav className="border-b border-brand-sand/30 bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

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
              <Link href="/" className="font-serif text-2xl font-bold text-foreground flex-shrink-0 focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
                Ceylon <span className="text-brand-magenta">Weaves</span>
              </Link>
            </div>

            {/* Desktop Nav — hidden on mobile */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link href="/shop" className="text-foreground/80 hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Shop</Link>
              <Link href="/about" className="text-foreground/80 hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Our Craft</Link>
              <Link href="/journal" className="text-foreground/80 hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Journal</Link>
              <Link href="/contact" className="text-foreground/80 hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Contact</Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6">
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
                className="text-foreground hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              >
                <Search className="w-5 h-5" />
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
        <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      )}
      {hasMountedSearch && (
        <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}
