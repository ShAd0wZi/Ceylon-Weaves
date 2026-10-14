"use client";

import { useState, useEffect } from "react";
import { setCookie, hasCookie } from "cookies-next";
import Link from "next/link";

export function CookieBanner() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    if (!hasCookie("localConsent")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowConsent(true);
    }
  }, []);

  const acceptCookie = () => {
    setShowConsent(false);
    setCookie("localConsent", "true", { maxAge: 60 * 60 * 24 * 365 }); // 1 year
  };

  const declineCookie = () => {
    setShowConsent(false);
    setCookie("localConsent", "false", { maxAge: 60 * 60 * 24 * 365 });
  };

  if (!showConsent) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Cookie consent" className="fixed bottom-0 inset-x-0 pb-4 sm:pb-6 z-50 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="p-4 sm:p-5 rounded-2xl bg-background shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-brand-sand flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-foreground/80 text-center sm:text-left flex-1">
            We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking &quot;Accept&quot;, you consent to our use of cookies. Read our{" "}
            <Link href="/cookies" className="font-semibold underline hover:text-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
              Cookie Policy
            </Link>
            .
          </div>
          <div className="flex gap-3 flex-shrink-0 w-full sm:w-auto justify-center sm:justify-end">
            <button
              onClick={declineCookie}
              className="px-5 py-2.5 text-sm font-medium text-foreground/70 hover:bg-brand-sand/30 transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-lg"
            >
              Decline
            </button>
            <button
              onClick={acceptCookie}
              className="px-6 py-2.5 text-sm font-medium bg-brand-green text-white hover:bg-brand-green/90 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
