import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Ceylon Weaves",
  description: "Privacy policy and data protection information for Ceylon Weaves.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Privacy Policy</h1>
        <p className="text-foreground/60 text-sm">Last updated: 6 September 2026</p>
      </div>

      <p className="text-foreground/70 leading-relaxed">
        Ceylon Weaves (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
      </p>

      {/* 1. Information We Collect */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          1. Information We Collect
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
          <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
          <li><strong>Financial Data:</strong> includes payment card details (processed securely via Stripe; we do not store your full card details).</li>
          <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products you have purchased from us.</li>
          <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
        </ul>
      </section>

      {/* 2. How We Use Your Information */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          2. How We Use Your Information
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., fulfilling your order).</li>
          <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          <li>Where we need to comply with a legal obligation.</li>
          <li>To send you marketing communications, but only if you have opted in.</li>
        </ul>
      </section>

      {/* 3. Disclosures of Your Personal Data */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          3. Disclosures of Your Personal Data
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We only share your data with trusted third parties necessary to operate our business. These include:
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Service providers acting as processors based in the UK, EU, or US who provide IT and system administration services (e.g., Vercel, Supabase).</li>
          <li>Payment processors such as Stripe.</li>
          <li>Delivery couriers such as Royal Mail to fulfill your orders.</li>
          <li>Professional advisers acting as processors or joint controllers including lawyers, bankers, auditors and insurers.</li>
        </ul>
        <p className="text-foreground/70 leading-relaxed text-sm mt-4">
          We require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes.
        </p>
      </section>

      {/* 4. Data Security */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          4. Data Security
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
        </p>
      </section>

      {/* 5. Your Legal Rights */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          5. Your Legal Rights
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:
        </p>
        <ul className="list-disc list-inside text-foreground/70 space-y-2 text-sm">
          <li>Request access to your personal data.</li>
          <li>Request correction of your personal data.</li>
          <li>Request erasure of your personal data.</li>
          <li>Object to processing of your personal data.</li>
          <li>Request restriction of processing your personal data.</li>
          <li>Request transfer of your personal data.</li>
          <li>Right to withdraw consent.</li>
        </ul>
        <p className="text-foreground/70 leading-relaxed text-sm mt-4">
          If you wish to exercise any of the rights set out above, please contact us.
        </p>
      </section>

      {/* Contact Details */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          Contact Details
        </h2>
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
