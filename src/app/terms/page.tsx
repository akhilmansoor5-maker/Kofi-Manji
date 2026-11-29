import type { Metadata } from "next";
import { Display } from "@/components/Display";
import { InView } from "@/components/InView";
import { Eyebrow } from "@/components/Type";
import { origin, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Terms",
  "Terms for using the Kofi Manji website, including how product information and enquiries are treated.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main id="main">
      <InView as="section" className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        <div className="fade-up">
          <Eyebrow className="text-forest">Draft for review</Eyebrow>
        </div>
        <Display as="h1" lines={["Terms"]} className="mt-7 text-[clamp(3rem,7vw,5.5rem)] text-forest" />
        <div className="mt-12 space-y-6 text-[1.08rem] leading-relaxed text-ink">
          <p>
            This page is a working draft, not a finished agreement. It will be replaced with
            the company&rsquo;s terms before launch.
          </p>
          <p>
            Product information follows the Origin Theory document: Arabica from {origin.place},
            bought from {origin.producer}, washed, fermented for {origin.fermentHours}, sun-dried
            for {origin.dryDays.toLowerCase()}, and stored at {origin.moisture} moisture. Green
            coffee is hulled to order and listed as a 30 kg sack. Roasted coffee is a 250 g
            bag, roasted medium with a partner. Prices on the site are opening prices and can change.
            A message on WhatsApp starts the order. It is confirmed when Kofi Manji replies, not when
            the button is pressed.
          </p>
        </div>
      </InView>
    </main>
  );
}
