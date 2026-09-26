import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Ceylon Weaves",
  description: "Information about how Ceylon Weaves uses cookies on our website.",
};

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Cookie Policy</h1>
        <p className="text-foreground/60 text-sm">Last updated: 6 September 2026</p>
      </div>

      <p className="text-foreground/70 leading-relaxed">
        This Cookie Policy explains what cookies are, how we use them, the types of cookies we use, and how you can manage your cookie preferences. This policy applies to your use of the Ceylon Weaves website (ceylonweaves.co.uk).
      </p>

      {/* 1. What Are Cookies? */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          1. What Are Cookies?
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
        </p>
      </section>

      {/* 2. How We Use Cookies */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          2. How We Use Cookies
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          We use cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate (we refer to these as &quot;essential&quot; cookies). Other cookies enable us to track and target the interests of our users to enhance the experience on our site or track usage analytics.
        </p>
      </section>

      {/* 3. Types of Cookies We Use */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          3. Types of Cookies We Use
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-foreground">Strictly Necessary Cookies</h3>
            <p className="text-foreground/70 leading-relaxed text-sm">
              These cookies are essential for you to browse the website and use its features, such as accessing secure areas of the site (e.g., shopping cart, checkout, secure login). Without these cookies, services like shopping baskets and e-billing cannot be provided.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Analytics Cookies</h3>
            <p className="text-foreground/70 leading-relaxed text-sm">
              These cookies collect information about how you use a website, like which pages you visited and which links you clicked on. None of this information can be used to identify you. It is all aggregated and, therefore, anonymized. Their sole purpose is to improve website functions. This includes cookies from third-party analytics services (such as Vercel Analytics).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Marketing & Tracking Cookies</h3>
            <p className="text-foreground/70 leading-relaxed text-sm">
              We may use third-party tools to help us understand our user behavior or to display targeted advertisements across other platforms. These cookies track your online activity to help advertisers deliver more relevant advertising or to limit how many times you see an ad.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Managing Cookies */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          4. Managing Cookies
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          You can choose to accept or decline cookies. When you first visit our website, we present a Cookie Banner that allows you to manage your consent.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm">
          Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. However, this may prevent you from taking full advantage of the website.
        </p>
        <p className="text-foreground/70 leading-relaxed text-sm mt-4">
          To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit <Link href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline">allaboutcookies.org</Link>.
        </p>
      </section>

      {/* Contact Details */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold border-b border-brand-sand pb-3">
          Contact Details
        </h2>
        <p className="text-foreground/70 leading-relaxed text-sm">
          If you have any questions about our use of cookies, please contact us at:
        </p>
        <address className="text-foreground/90 text-base not-italic leading-relaxed">
          Email:{" "}
          <Link href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">
            hello@ceylonweaves.co.uk
          </Link>
        </address>
      </section>
    </div>
  );
}
