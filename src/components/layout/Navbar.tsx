'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();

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
            <div className="flex items-center space-x-4 sm:space-x-6">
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
