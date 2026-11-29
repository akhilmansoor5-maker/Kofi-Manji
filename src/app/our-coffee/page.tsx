import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeanField } from "@/components/BeanField";
import { PhotoHero } from "@/components/PhotoHero";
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
        lede={`One lot from ${origin.village}. Green in a 30 kg sack, or roasted at ${roaster.name} and bagged at 250 g.`}
      />

      <section className="bg-cream" aria-labelledby="shelf-heading">
        <div className="mx-auto max-w-[1600px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-28">
          <p className="label text-clay">The shelf</p>
          <div className="mt-5 grid items-end gap-6 border-b border-ink/15 pb-10 lg:grid-cols-12 lg:pb-12">
            <h2 id="shelf-heading" className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] text-forest lg:col-span-7">
              Two ways to take the lot home.
            </h2>
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
              One harvest from {origin.village}. The sack if you roast it. The bag if you want the cup.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-2 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-14">
          {coffees.map((coffee) => (
            <Link
              key={coffee.slug}
              href={`/our-coffee/${coffee.slug}`}
              className="group bg-paper transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-sand">
                <Image
                  src={coffee.image}
                  alt={coffee.alt}
                  fill
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <p className="absolute bottom-4 left-4 bg-cream px-3 py-2 font-sans text-lg font-medium tabular-nums text-forest">
                  {coffee.price}
                  <span className="ml-2 text-sm font-normal text-muted">{coffee.priceNote}</span>
                </p>
              </div>
              <div className="px-5 py-7 sm:px-7 sm:py-8">
                <p className="label text-clay">{coffee.kind}</p>
                <h3 className="display mt-3 text-[clamp(2rem,4vw,2.8rem)] text-forest">{coffee.name}</h3>
                <p className="mt-2 text-muted">{coffee.weight}</p>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{coffee.cup}</p>
                <span className="label mt-6 inline-flex min-h-11 items-center gap-2 text-forest">
                  Open this coffee
                  <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="prepared" className="relative overflow-hidden bg-paper">
        <BeanField />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
          <h2 className="display max-w-[16ch] text-[clamp(2rem,8vw,3.8rem)] text-forest">
            After the cherry is picked.
          </h2>
          <ol className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 md:gap-8 lg:gap-10">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="group bg-cream transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="px-5 py-7 sm:px-8 sm:py-8">
                  <p className="label text-clay">0{index + 1}</p>
                  <h3 className="display mt-3 text-[clamp(1.7rem,5vw,1.875rem)] text-forest">{step.title}</h3>
                  <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-ink sm:text-[1.05rem]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-deep text-cream">
        <BeanField tone="light" />
        <div className="relative mx-auto grid max-w-[1600px] gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-24">
          <h2 className="display text-[clamp(2rem,4vw,3.4rem)] lg:col-span-5">Roasted with a partner.</h2>
          <div className="max-w-xl space-y-6 text-[1.08rem] leading-relaxed text-sand lg:col-span-6 lg:col-start-7">
            <p>
              Kofi Manji does not run a roastery. The 250 g bag is roasted medium at {roaster.name},{" "}
              {roaster.place}, and sold whole bean. A lighter or darker roast can be asked for on
              WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
