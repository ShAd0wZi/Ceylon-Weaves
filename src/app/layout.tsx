import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ceylon Weaves | Authentic Sri Lankan Handloom",
  description: "Authentic Sri Lankan handloom products including kurthas, blouses, lungis, sarongs, and more. Handwoven and ethically sourced.",
  openGraph: {
    title: "Ceylon Weaves | Authentic Sri Lankan Handloom",
    description:
      "Authentic Sri Lankan handloom products including kurthas, blouses, lungis, sarongs, and more. Handwoven and ethically sourced.",
    url: "https://www.ceylonweaves.co.uk",
    siteName: "Ceylon Weaves",
    images: [
      {
        url: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Ceylon Weaves — Authentic Sri Lankan Handloom",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceylon Weaves | Authentic Sri Lankan Handloom",
    description:
      "Authentic Sri Lankan handloom products. Handwoven and ethically sourced.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <WhatsAppButton />
        <Footer />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
