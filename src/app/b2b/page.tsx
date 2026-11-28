import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { coffees, origin, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Supply",
  "Green Arabica from Kudubgram, hulled to order, and roasted coffee from a partner roastery. For roasters, cafés and retailers.",
  "/b2b",
);

const buyers = [
  {
    title: "Roasters",
    text: "Green Arabica, stored in parchment and hulled when you order. Machine graded for a larger lot, hand graded for a smaller one.",
  },
  {
    title: "Cafés and hotels",
    text: "Roasted coffee from the same lot, produced with a partner roastery. The profile — light, medium or dark — is agreed before anything is roasted.",
  },
  {
    title: "Retailers",
    text: "Either form. Pack weight and a printed note are not fixed yet, so the first conversation is about what the shelf actually needs.",
  },
];

export default function B2BPage() {
  return (
    <main id="main">
      <header className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-8 pt-32 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-40">
        <div className="lg:col-span-6">
          <p className="label text-clay">Supply</p>
          <h1 className="display mt-5 text-[clamp(3rem,6.4vw,5.6rem)] text-forest">
            Green for a roaster. Roasted for a café.
          </h1>
        </div>
        <p className="max-w-md self-end text-xl leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
          Both come from {origin.place}, bought as cherry from {origin.producer}. Tell us the
          form, the volume, and — if you want it roasted — which profile.
        </p>
      </header>

      <figure className="mx-auto grid max-w-[1600px] items-end gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="relative aspect-[16/9] bg-sand lg:col-span-8">
          <Image
            src="/images/origin/green-beans.jpg"
            alt="Unroasted green Arabica beans."
            fill
            preload
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="text-[1.05rem] leading-relaxed text-muted lg:col-span-3 lg:col-start-10">
          Green coffee stays in parchment until the order. That is the lot a roaster is buying.
        </figcaption>
      </figure>

      <section className="mx-auto grid max-w-[1600px] gap-12 border-t border-ink/15 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
        <h2 className="display text-[clamp(2rem,3.6vw,3rem)] text-forest lg:col-span-4">Who it is for.</h2>
        <ul className="lg:col-span-7 lg:col-start-6">
          {buyers.map((buyer) => (
            <li key={buyer.title} className="border-b border-ink/15 py-8">
              <h3 className="display text-3xl text-forest">{buyer.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">{buyer.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <h2 className="display text-[clamp(2rem,3.6vw,3rem)] text-forest">Start with the lot.</h2>
          <ul className="mt-8 space-y-4 text-[1.05rem]">
            {coffees.map((coffee) => (
              <li key={coffee.slug}>
                <span className="text-forest">{coffee.name}.</span>{" "}
                <span className="text-muted">{coffee.summary}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Suspense fallback={<p className="text-muted">Loading the form…</p>}>
            <EnquiryForm
              id="supply"
              heading="Wholesale enquiry"
              intro="Volume, form, and if you need it roasted, which profile. That is enough to answer properly."
              requireOrganisation
              defaultIntent="wholesale"
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
