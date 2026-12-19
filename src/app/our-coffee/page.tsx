import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { InView } from "@/components/InView";
import { PhotoBreak } from "@/components/PhotoBreak";
import { PhotoHero } from "@/components/PhotoHero";
import { WhatsAppButton } from "@/components/Type";
import { coffees, origin, pageMeta, roaster } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "The coffee",
  "Green and roasted Arabica from Kudubgram, Koraput. Washed, fermented 42 hours, sun-dried about 12 days, stored in parchment until the order.",
  "/our-coffee",
);

const steps = [
  {
    title: "Bought as cherry",
    text: `Fresh Arabica cherries are purchased from ${origin.producer} and carried from the plantation to Kofi Manji’s processing facility.`,
    image: "/images/products/sieve.jpg",
    alt: "Hands holding a round sieve full of ripe red coffee cherries.",
  },
  {
    title: "Pulped, then 42 hours",
    text: "The cherries go through a pulping machine. The pulped coffee ferments in tanks for 42 hours.",
    image: "/images/products/wash.jpg",
    alt: "Wet hands holding red and yellow coffee cherries over a dark tank of water.",
  },
  {
    title: "Washed, then the yard",
    text: "After fermentation the coffee is washed to clear the mucilage, then sun-dried on the yard for about 12 days.",
    image: "/images/products/drying.jpg",
    alt: "Parchment coffee drying in the sun on black sheets in a rural yard.",
  },
  {
    title: "11.5%, then parchment",
    text: "Drying stops around 11.5% moisture. The beans are stored with the parchment still on. Hulling happens when an order is placed, by machine for a larger lot and by hand for a smaller one.",
    image: "/images/products/moisture.jpg",
    alt: "A hand holding a moisture meter over a tray of drying parchment coffee.",
  },
];

export default function OurCoffeePage() {
  return (
    <main id="main">
      <PhotoHero
        src="/images/hero/yard.jpg"
        alt="Jute sacks of parchment coffee beside drying sheets in a hill yard."
        eyebrow={origin.collection}
        title="Green, and roasted."
        lede={`One lot from ${origin.village}. Green in a 30 kg sack, or roasted with a partner and bagged at 250 g.`}
      />

      <section className="bg-cream" aria-labelledby="shelf-heading">
        <InView className="mx-auto max-w-[1600px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-28">
          <p className="fade-up label text-clay">The shelf</p>
          <div className="mt-5 grid items-end gap-6 border-b border-ink/15 pb-10 lg:grid-cols-12 lg:pb-12">
            <h2
              id="shelf-heading"
              className="fade-up display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest lg:col-span-7"
            >
              Two ways to take the lot home.
            </h2>
            <p
              className="fade-up max-w-sm text-[1.05rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9"
              style={{ ["--d" as string]: "100ms" }}
            >
              One harvest from {origin.village}. The sack if you roast it. The bag if you want the cup.
            </p>
          </div>
        </InView>

        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:gap-14 lg:px-12 lg:pb-28 lg:pt-16">
          {coffees.map((coffee, index) => (
            <InView
              key={coffee.slug}
              as="article"
              className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                index % 2 === 1 ? "lg:[&>a]:order-2" : ""
              }`}
            >
              <Link
                href={`/our-coffee/${coffee.slug}`}
                className="group relative block aspect-[5/4] overflow-hidden bg-sand lg:col-span-7"
              >
                <ViewTransition name={`coffee-${coffee.slug}`} share="morph" default="none">
                  <div className="img-mask absolute inset-0">
                    <Image
                      src={coffee.image}
                      alt={coffee.alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </ViewTransition>
              </Link>
              <div className="lg:col-span-5">
                <p className="fade-up label text-clay">{coffee.kind}</p>
                <h3 className="fade-up display mt-3 text-[clamp(2.4rem,4vw,3.4rem)] text-forest">{coffee.name}</h3>
                <p className="fade-up mt-5 font-sans text-3xl font-medium tabular-nums text-forest">
                  {coffee.price}
                  <span className="ml-2 text-base font-normal text-muted">{coffee.priceNote}</span>
                </p>
                <p className="fade-up mt-2 text-muted">{coffee.weight}</p>
                {coffee.cup ? <p className="fade-up mt-6 border-l-2 border-clay pl-4 leading-relaxed">{coffee.cup}</p> : null}
                <div className="fade-up mt-8 flex flex-col items-start gap-3 sm:flex-row">
                  <WhatsAppButton product={`${coffee.name}, ${coffee.weight}`}>Order on WhatsApp</WhatsAppButton>
                  <Link href={`/our-coffee/${coffee.slug}`} className="label inline-flex min-h-12 items-center">
                    The details →
                  </Link>
                </div>
              </div>
            </InView>
          ))}
        </div>
      </section>

      <PhotoBreak
        src="/images/hero/drying.jpg"
        alt="Parchment coffee drying in a rural yard."
        caption="After the cherry is picked, the work happens here."
      />

      <section id="prepared" className="bg-ink text-cream">
        <InView className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <h2 className="fade-up display max-w-[14ch] text-[clamp(2.4rem,5vw,4.2rem)]">
            After the cherry is picked.
          </h2>
        </InView>
        <ol className="mx-auto max-w-[1600px]">
          {steps.map((step, index) => (
            <InView
              key={step.title}
              as="li"
              className="grid border-t border-cream/10 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep lg:col-span-6 lg:aspect-auto lg:min-h-[22rem]">
                <Image src={step.image} alt={step.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-5 lg:col-start-8 lg:px-0 lg:py-16">
                <p className="fade-up label text-sand">0{index + 1}</p>
                <h3 className="fade-up display mt-4 text-[clamp(2rem,3.5vw,2.8rem)]">{step.title}</h3>
                <p className="fade-up mt-5 max-w-md text-[1.05rem] leading-relaxed text-sand">{step.text}</p>
              </div>
            </InView>
          ))}
        </ol>
      </section>

      <InView as="section" className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
          <h2 className="fade-up display text-[clamp(2.2rem,4vw,3.6rem)] text-forest lg:col-span-5">
            Roasted with a partner.
          </h2>
          <p
            className="fade-up max-w-xl text-[1.08rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7"
            style={{ ["--d" as string]: "100ms" }}
          >
            Kofi Manji does not run a roastery. The 250 g bag is roasted
            {roaster ? ` at ${roaster.name}, ${roaster.place},` : " by a partner roastery"} and sold whole bean.
            Light, medium and dark profiles are in development. Ask on WhatsApp which is available.
          </p>
        </div>
      </InView>
    </main>
  );
}
