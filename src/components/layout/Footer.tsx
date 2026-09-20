import Link from 'next/link';

export function Footer() {
  const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#';
  const facebook = process.env.NEXT_PUBLIC_FACEBOOK_URL || '#';
  const pinterest = process.env.NEXT_PUBLIC_PINTEREST_URL || '#';

  return (
    <footer className="bg-brand-sand/20 border-t border-brand-sand pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold mb-4">
              Ceylon <span className="text-brand-magenta">Weaves</span>
            </h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Authentic Sri Lankan handloom craftsmanship, brought to the UK. Handwoven, ethically sourced, and timeless.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About Ceylon Weaves</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/about" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">About Us</Link></li>
              <li><Link href="/about#craft" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Our Craft</Link></li>
              <li><Link href="/journal" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/faqs" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">FAQs</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Shipping &amp; Returns</Link></li>
              <li><Link href="/size-guide" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Size Guide</Link></li>
              <li><Link href="/terms" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <address className="not-italic text-sm text-foreground/70 space-y-2">
              <p>No 22 Chapman Close</p>
              <p>Kempston, Bedford</p>
              <p>MK42 8RU, UK</p>
              <p className="pt-2">
                <a href="tel:+447951324601" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">+44 7951 324601</a>
              </p>
              <p>
                <a href="mailto:hello@ceylonweaves.co.uk" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">hello@ceylonweaves.co.uk</a>
              </p>
            </address>
          </div>

        </div>
        
        <div className="border-t border-brand-sand pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Ceylon Weaves. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href={instagram}
              className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(instagram !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a
              href={facebook}
              className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(facebook !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.53-4H14V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href={pinterest}
              className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(pinterest !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label="Pinterest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.3 2.7 8 6.5 9.3-.1-1-.1-2.4 0-3.4l1.5-6.5s-.4-.8-.4-2c0-1.9 1.1-3.3 2.5-3.3 1.2 0 1.7.9 1.7 1.9 0 1.2-.8 3-1.2 4.6-.3 1.4.7 2.5 2 2.5 2.5 0 4.3-2.6 4.3-6.4 0-3.4-2.5-5.7-5.8-5.7-3.8 0-6 2.8-6 5.8 0 1.1.4 2.4 1 3 .1.1.1.2 0 .4l-.3 1.2c-.1.2-.2.2-.4.1-1.5-.7-2.4-2.8-2.4-4.5 0-3.7 2.7-7.1 7.7-7.1 4.1 0 7.3 2.9 7.3 6.8 0 4-2.5 7.2-6 7.2-1.2 0-2.3-.6-2.7-1.3l-.7 2.8c-.3 1-1 2.3-1.5 3 1.1.3 2.3.5 3.5.5 5.5 0 10-4.5 10-10S17.5 2 12 2Z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
