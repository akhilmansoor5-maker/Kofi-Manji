import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OrderBand } from "@/components/OrderBand";
import { WhatsAppDock } from "@/components/WhatsAppDock";
import { site } from "@/lib/content";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-family",
});

const text = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kofi Manji — Origin Theory, Arabica from Koraput",
    template: "%s — Kofi Manji",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Koraput coffee",
    "single origin Arabica",
    "green coffee India",
    "Odisha coffee",
    "Kudubgram",
    "Kofi Manji",
    "Origin Theory",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Kofi Manji — Origin Theory, Arabica from Koraput",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kofi Manji — Origin Theory, Arabica from Koraput",
    description: site.description,
  },
  icons: { icon: "/images/logo-cream.png" },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kofi Manji",
  description: site.description,
  url: site.url,
  logo: new URL("/images/logo-cream.png", site.url).toString(),
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Koraput",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  knowsAbout: ["Koraput coffee", "Arabica coffee", "Green coffee", "Washed process coffee"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} h-full`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <noscript>
          <style>{`.fade-up,.line-mask>span,.img-mask img{opacity:1!important;transform:none!important}.img-mask::after{display:none}`}</style>
        </noscript>
        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-[70] focus:bg-forest focus:px-5 focus:py-4 focus:text-cream"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Header />
        {children}
        <OrderBand />
        <Footer />
        <WhatsAppDock />
      </body>
    </html>
  );
}
