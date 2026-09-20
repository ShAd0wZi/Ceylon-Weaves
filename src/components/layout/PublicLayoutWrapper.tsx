"use client";

import { usePathname } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CookieBanner } from "@/components/layout/CookieBanner";

export function PublicLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-grow h-full bg-background">{children}</main>;
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main id="main-content" className="flex-grow">{children}</main>
      <WhatsAppButton />
      <Footer />
      <CookieBanner />
    </>
  );
}
