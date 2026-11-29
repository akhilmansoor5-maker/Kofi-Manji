import type { Metadata } from "next";
import Link from "next/link";
import { BeanField } from "@/components/BeanField";
import { PhotoHero } from "@/components/PhotoHero";
import { ArrowLink } from "@/components/Type";
import { coffees, origin, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "About us",
  "Kofi Manji is an Indian coffee company. Origin Theory is single-origin Arabica from Kudubgram, Koraput, bought from Chandrama Pangi.",
  "/about",
);

const pillars = [
  {
    title: "One village",
    text: `${origin.place}. The trees stand at about 1,400 metres, shade-grown under silver oak, jackfruit, mango and fig. The ripe fruit is picked by hand.`,
  },
  {
    title: "One producer",
    text: `Cherries are bought directly from ${origin.producer}, a tribal coffee producer in the Koraput region. On this lot there is no trader between the tree and Kofi Manji.`,
  },
  {
    title: "One facility",
    text: "The fruit is pulped, fermented for 42 hours, washed and sun-dried for about 12 days at Kofi Manji’s own processing facility. It is stored in parchment until an order arrives.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PhotoHero
        src="/images/hero/shade.jpg"
        alt="Coffee bushes under jackfruit and shade trees on a hillside."
        eyebrow="About us"
        title="Kofi Manji buys the cherry and prepares the bean."
        lede={`${origin.collection} is the company’s first collection. Arabica from a single village in ${origin.district}, ${origin.state}.`}
      />

      <section className="relative overflow-hidden bg-cream">
        <BeanField />
        <div className="relative mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] text-forest lg:col-span-5">
            A company built around one lot.
          </h2>
          <div className="max-w-xl space-y-6 text-[1.12rem] leading-[1.7] lg:col-span-6 lg:col-start-7">
            <p>
              Kofi Manji works from {origin.district}, {origin.state}. It buys Arabica cherry,
              prepares it, and sells the same coffee two ways: green, hulled when you order, or
              roasted with a partner roastery.
            </p>
            <p>
              The company does not run its own roastery. The roasted bag is a medium roast from a
              partner. The line on the collection is simple: {origin.line}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="border-ink/10 px-5 py-12 transition-colors duration-300 hover:bg-cream sm:px-8 sm:py-14 md:border-r md:px-10 md:last:border-r-0 lg:px-12"
            >
              <p className="label text-clay">0{index + 1}</p>
              <h2 className="display mt-4 text-4xl text-forest">{pillar.title}</h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-ink">{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <BeanField />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <p className="label text-clay">What we sell</p>
        <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.2rem,4vw,3.6rem)] text-forest">
          Green if you roast it. Roasted if you want the cup.
        </h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {coffees.map((coffee) => (
            <Link
              key={coffee.slug}
              href={`/our-coffee/${coffee.slug}`}
              className="group border-t border-ink/15 pt-8"
            >
              <p className="label text-clay">{coffee.kind}</p>
              <h3 className="display mt-3 text-4xl text-forest">{coffee.name}</h3>
              <p className="mt-4 font-sans text-xl font-medium tabular-nums text-forest">
                {coffee.price} <span className="text-base font-normal text-muted">{coffee.priceNote}</span>
              </p>
              <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-muted">{coffee.summary}</p>
              <span className="label mt-6 inline-flex min-h-11 items-center gap-2 text-forest">
                Open this coffee
                <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:gap-12">
          <ArrowLink href="/our-story">Our story</ArrowLink>
          <ArrowLink href="/our-coffee">Our products</ArrowLink>
          <ArrowLink href="/contact">Contact</ArrowLink>
        </div>
        </div>
      </section>
    </main>
  );
}
