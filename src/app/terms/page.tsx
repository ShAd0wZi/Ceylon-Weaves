import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Ceylon Weaves",
  description: "Terms and Conditions for Ceylon Weaves, a UK-based Sri Lankan handloom textile retailer.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Terms &amp; Conditions</h1>
        <p className="text-foreground/60 text-sm">Last updated: 6 September 2026</p>
      </div>

      <p className="text-foreground/70 leading-relaxed">
        Please read these Terms &amp; Conditions carefully before using the Ceylon Weaves website or placing an order. By accessing our website or purchasing from us, you agree to be bound by these terms. If you do not agree, please do not use our site.
      </p>

      {/* 1. Introduction */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          1. Introduction &amp; Acceptance of Terms
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Ceylon Weaves (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates an online retail store selling authentic Sri Lankan handloom textiles and accessories. Our registered business address is <strong>No 22 Chapman Close, Kempston, Bedford MK42 8RU, United Kingdom</strong>.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          These Terms &amp; Conditions govern your use of our website at ceylonweaves.co.uk and all purchases made through it. We reserve the right to update these terms at any time. Continued use of our website following any changes constitutes acceptance of the revised terms.
        </p>
      </section>

      {/* 2. Products and Pricing */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          2. Products &amp; Pricing
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          All prices displayed on our website are in <strong>British Pounds Sterling (£)</strong> and include VAT where applicable. We reserve the right to change prices at any time without notice, but changes will not affect orders that have already been confirmed.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          As our products are handcrafted, product images are illustrative. Natural variations in colour, texture, and dimensions are inherent to handloom goods and do not constitute defects. We aim to represent our products as accurately as possible.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We reserve the right to withdraw any product from sale at any time and to refuse supply of any product to any person for any reason.
        </p>
      </section>

      {/* 3. Ordering and Payment */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          3. Ordering &amp; Payment
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          By placing an order, you are making an offer to purchase the selected items on these terms. A contract is formed only when we send you an order confirmation email confirming dispatch of your goods. We reserve the right to cancel or decline any order, for example due to stock unavailability or a pricing error, in which case we will issue a full refund.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          All payments are processed securely via <strong>Stripe</strong>. We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, and PayPal. We do not store your card details. By completing a purchase, you confirm that you are authorised to use the selected payment method.
        </p>
      </section>

      {/* 4. Delivery */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          4. Delivery
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We aim to dispatch orders within 1–2 business days. Delivery times are estimates and not guaranteed. Risk in the goods passes to you upon delivery. For full details of our delivery options, costs, and international shipping, please see our{" "}
          <Link href="/shipping-returns" className="text-brand-orange hover:underline">
            Shipping &amp; Returns
          </Link>{" "}
          page.
        </p>
      </section>

      {/* 5. Returns and Refunds */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          5. Returns &amp; Refunds
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Under the <strong>UK Consumer Rights Act 2015</strong> and the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you have the right to cancel your order within <strong>14 days</strong> of receiving your goods (the &quot;cooling-off period&quot;) without giving any reason. To exercise this right, you must notify us within this period by emailing{" "}
          <Link href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">
            hello@ceylonweaves.co.uk
          </Link>
          .
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Items must be returned in an unworn, unwashed, and saleable condition. Return postage costs are the customer&apos;s responsibility unless the item is faulty or not as described. Refunds will be issued to the original payment method within 14 days of receiving the returned goods. Bespoke and customised items are exempt from the right to cancel unless they are faulty.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          If goods are faulty or not as described, you are entitled to a repair, replacement, or full refund under the Consumer Rights Act 2015.
        </p>
      </section>

      {/* 6. Intellectual Property */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          6. Intellectual Property
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          All content on this website — including text, photography, graphics, logos, and design — is the intellectual property of Ceylon Weaves or its licensors and is protected by copyright law. You may not reproduce, distribute, or use any content from this site without our prior written consent. The Ceylon Weaves name and logo are trademarks of our business.
        </p>
      </section>

      {/* 7. Limitation of Liability */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          7. Limitation of Liability
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          To the fullest extent permitted by law, Ceylon Weaves shall not be liable for any indirect, incidental, or consequential loss or damage arising from your use of this website or from any products purchased through it. Our liability to you in connection with any order will not exceed the total price paid for that order. Nothing in these terms excludes or limits our liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.
        </p>
      </section>

      {/* 8. Governing Law */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          8. Governing Law
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          These Terms &amp; Conditions are governed by and construed in accordance with the laws of <strong>England and Wales</strong>. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
        </p>
      </section>

      {/* 9. Contact */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          9. Contact Details
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          If you have any questions about these terms, please contact us:
        </p>
        <address className="text-foreground/90 text-base not-italic leading-relaxed">
          <strong>Ceylon Weaves</strong><br />
          No 22 Chapman Close<br />
          Kempston, Bedford<br />
          MK42 8RU<br />
          United Kingdom<br />
          Email:{" "}
          <Link href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">
            hello@ceylonweaves.co.uk
          </Link>
        </address>
      </section>
    </div>
  );
}
