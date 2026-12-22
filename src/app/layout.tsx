import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppDock } from "@/components/WhatsAppDock";
import { site } from "@/lib/content";
import "./globals.css";

const sans = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-family",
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
    <html lang="en" className={`${sans.variable} h-full`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-[70] focus:rounded-lg focus:bg-roast focus:px-5 focus:py-4 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <WhatsAppDock />
      </body>
    </html>
  );
}
