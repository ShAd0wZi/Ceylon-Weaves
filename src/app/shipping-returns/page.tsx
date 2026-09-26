import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Returns | Ceylon Weaves",
  description: "Delivery information and returns policy for Ceylon Weaves orders in the UK and internationally.",
};

export default function ShippingReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Shipping &amp; Returns</h1>
        <p className="text-foreground/70 max-w-xl mx-auto">
          We want your Ceylon Weaves order to arrive beautifully and on time. Below you&apos;ll find everything you need to know about our delivery options and return process.
        </p>
      </div>

      {/* UK Delivery */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          UK Standard Delivery
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          We offer free standard delivery on all UK orders over <strong>£50</strong>. For orders below this threshold, a flat shipping fee of <strong>£4.99</strong> applies. Standard delivery is fulfilled via Royal Mail Tracked 48 and typically arrives within <strong>3–5 business days</strong> of dispatch.
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Free delivery on orders over £50</li>
          <li>£4.99 flat rate for orders under £50</li>
          <li>Estimated delivery: 3–5 business days</li>
          <li>Tracking number provided by email once dispatched</li>
          <li>We dispatch Monday to Friday, excluding UK public holidays</li>
        </ul>
        <p className="text-foreground/70 text-sm">
          We aim to process and dispatch orders within <strong>1–2 business days</strong>. If your order is placed before 12:00 noon on a business day, we will aim to dispatch the same day.
        </p>
      </section>

      {/* International Delivery */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          International Delivery
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          We ship to most countries worldwide. International shipping rates and estimated delivery times are calculated at checkout based on the destination. As a guide:
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Europe: approximately 5–10 business days</li>
          <li>North America, Australia &amp; New Zealand: approximately 7–14 business days</li>
          <li>Rest of the world: approximately 10–21 business days</li>
        </ul>
        <p className="text-foreground/70 text-sm">
          International shipments are sent via Royal Mail International Tracked. Please note that delivery times may be affected by local customs processing, which is beyond our control.
        </p>
        <div className="bg-brand-sand/20 border border-brand-sand rounded-xl p-4 text-sm text-foreground/70">
          <strong className="text-foreground">Customs &amp; Import Duties:</strong> International orders may be subject to customs duties, taxes, or import fees levied by the destination country. These charges are the sole responsibility of the recipient. Ceylon Weaves declares the true value of all goods on customs documentation and cannot mark parcels as &quot;gifts&quot; to avoid charges.
        </div>
      </section>

      {/* Returns Policy */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          Returns Policy
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          We hope you will be delighted with your purchase. However, if you are not completely satisfied, you may return your item(s) within <strong>14 days</strong> of receiving your order, subject to the conditions below.
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Items must be unworn, unwashed, and in their original condition with all tags attached.</li>
          <li>Items must be returned in the original packaging or equivalent secure packaging.</li>
          <li>Sale items and bespoke/customised orders are non-returnable unless faulty.</li>
          <li>For hygiene reasons, we cannot accept returns on earrings or other pierced jewellery.</li>
        </ul>
        <p className="text-foreground/70 text-sm">
          Once we receive and inspect your return, we will process a refund to your original payment method within <strong>5–7 business days</strong>. We will notify you by email when your refund has been issued.
        </p>
      </section>

      {/* How to Return */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          How to Initiate a Return
        </h2>
        <ol className="list-decimal list-inside text-foreground/70 space-y-3 text-sm leading-relaxed">
          <li>
            Email us at{" "}
            <Link href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">
              hello@ceylonweaves.co.uk
            </Link>{" "}
            with your order number and reason for return.
          </li>
          <li>Our team will respond within 2 business days with a Return Authorisation (RA) number and return address.</li>
          <li>Pack your item(s) securely and include a note with your RA number inside the parcel.</li>
          <li>Ship the parcel using a tracked service — we recommend keeping proof of postage. Customers are responsible for return postage costs unless the item is faulty or incorrect.</li>
          <li>Once received and inspected, your refund or exchange will be processed promptly.</li>
        </ol>
      </section>

      {/* Handcrafted Note */}
      <section className="bg-brand-sand/20 border border-brand-sand rounded-2xl p-6 space-y-3">
        <h2 className="font-serif text-xl font-semibold">A Note on Handcrafted Items</h2>
        <p className="text-foreground/70 text-sm leading-relaxed">
          Each Ceylon Weaves product is individually handwoven by skilled artisans. As a result, there may be subtle variations in colour, texture, and dimensions from item to item and from product photography. These natural variations are not defects — they are the hallmark of authentic handloom craft and make every piece truly one of a kind.
        </p>
        <p className="text-foreground/70 text-sm leading-relaxed">
          We do not accept returns solely on the basis of natural variation. If you have any questions about a specific product before purchasing, please don&apos;t hesitate to{" "}
          <Link href="/contact" className="text-brand-orange hover:underline">
            contact us
          </Link>
          .
        </p>
      </section>

      {/* Contact */}
      <section className="text-center space-y-2 pt-4">
        <p className="text-foreground/70 text-sm">
          Questions about your order? We&apos;re here to help.
        </p>
        <Link
          href="mailto:hello@ceylonweaves.co.uk"
          className="inline-block bg-brand-orange hover:bg-brand-orange/90 text-white px-6 py-3 rounded-full font-medium transition-colors text-sm"
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
}
