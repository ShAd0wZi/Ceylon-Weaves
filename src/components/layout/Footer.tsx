import Link from "next/link";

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
              <li><Link href="/about" className="hover:text-brand-orange">About Us</Link></li>
              <li><Link href="/about" className="hover:text-brand-orange">Our Craft</Link></li>
              <li><Link href="/journal" className="hover:text-brand-orange">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/faqs" className="hover:text-brand-orange">FAQs</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-brand-orange">Shipping &amp; Returns</Link></li>
              <li><Link href="/size-guide" className="hover:text-brand-orange">Size Guide</Link></li>
              <li><Link href="/terms" className="hover:text-brand-orange">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-brand-orange">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <address className="not-italic text-sm text-foreground/70 space-y-2">
              <p>No 22 Chapman Close</p>
              <p>Kempston, Bedford</p>
              <p>MK42 8RU, UK</p>
              <p className="pt-2">
                <a href="tel:+447951324601" className="hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">+44 7951 324601</a>
              </p>
              <p>
                <a href="mailto:hello@ceylonweaves.co.uk" className="hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">hello@ceylonweaves.co.uk</a>
              </p>
            </address>
          </div>

        </div>
        
        <div className="border-t border-brand-sand pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Ceylon Weaves. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href={instagram}
              className="hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(instagram !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              Instagram
            </a>
            <a
              href={facebook}
              className="hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(facebook !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              Facebook
            </a>
            <a
              href={pinterest}
              className="hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
              {...(pinterest !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
