import type { Metadata } from "next";
import { origin, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Terms",
  "Terms for using the Kofi Manji website, including how product information and enquiries are treated.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main id="main">
      <section className="wrap max-w-3xl pb-24 pt-12 sm:pt-16">
        <h1 className="title-xl">Terms</h1>
        <p className="mt-6 font-semibold">Draft for review</p>
        <div className="mt-8 space-y-6">
          <p>
            This page is a working draft, not a finished agreement. It will be replaced with
            the company&rsquo;s terms before launch.
          </p>
          <p>
            Product information follows the Origin Theory document: Arabica from {origin.place},
            bought from {origin.producer}, washed, fermented for {origin.fermentHours}, sun-dried
            for {origin.dryDays.toLowerCase()}, and stored at {origin.moisture} moisture. Green
            coffee is hulled to order and listed as a 30 kg sack. Roasted coffee is a 250 g
            bag, roasted by a partner roastery.
            A message on WhatsApp starts the order. It is confirmed when Kofi Manji replies, not when
            the button is pressed.
          </p>
        </div>
      </section>
    </main>
  );
}
