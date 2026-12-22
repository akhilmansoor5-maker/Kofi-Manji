import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { origin, pageMeta } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata: Metadata = pageMeta(
  "For business",
  "Green Arabica from Kudubgram, hulled to order, and roasted coffee from a partner roastery. For roasters, cafés and retailers.",
  "/b2b",
);

const buyers = [
  {
    title: "Roasters",
    text: "Green Arabica, stored in parchment and hulled when you order. Larger lots are graded by machine, smaller ones by hand.",
  },
  {
    title: "Cafés and hotels",
    text: "The same coffee, roasted by our partner. We agree the roast with you before anything goes in the drum.",
  },
  {
    title: "Shops",
    text: "Green or roasted. Tell us what your shelf needs and we will talk about pack sizes.",
  },
];

export default function B2BPage() {
  return (
    <main id="main">
      <section className="wrap grid items-end gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h1 className="title-xl max-w-[12ch]">Koraput coffee for your business</h1>
          <p className="lede mt-7 max-w-xl">
            It all comes from {origin.producer} in {origin.village}. Tell us how much you need, and whether you want it
            green or roasted.
          </p>
        </div>
        <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden rounded-3xl bg-mist">
          <Image src={photos.drying.src} alt={photos.drying.alt} fill preload sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover" />
        </div>
      </section>
      <section className="bg-sari">
        <ul className="wrap grid gap-10 py-16 lg:grid-cols-3 lg:gap-12">
          {buyers.map((buyer) => (
            <li key={buyer.title}>
              <h2 className="title-md">{buyer.title}</h2>
              <p className="mt-3 max-w-md">{buyer.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap max-w-4xl py-20 lg:py-28">
        <Suspense fallback={<p>Loading the form…</p>}>
          <EnquiryForm
            id="supply"
            heading="Tell us what you need"
            intro="How much, green or roasted, and when. That is enough for us to come back with a proper answer."
            requireOrganisation
            defaultIntent="wholesale"
          />
        </Suspense>
      </section>
    </main>
  );
}
