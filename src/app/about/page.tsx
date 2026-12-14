import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InView } from "@/components/InView";
import { PhotoBreak } from "@/components/PhotoBreak";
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
        title="We buy the cherry and prepare the bean."
        lede={`${origin.collection} is the company’s first collection. Arabica from a single village in ${origin.district}, ${origin.state}.`}
      />

      <InView as="section" className="bg-cream">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
          <h2 className="fade-up display text-[clamp(2.4rem,4.5vw,3.8rem)] text-forest lg:col-span-5">
            A company built around one lot.
          </h2>
          <div className="fade-up max-w-xl space-y-6 text-[1.12rem] leading-[1.7] lg:col-span-6 lg:col-start-7" style={{ ["--d" as string]: "100ms" }}>
            <p>
              Kofi Manji works from {origin.district}, {origin.state}. It buys Arabica cherry, prepares it,
              and sells the same coffee two ways: green, hulled when you order, or roasted with a partner
              roastery.
            </p>
            <p>
              The company does not run its own roastery. The roasted bag is a medium roast from a partner.
              The line on the collection is simple: {origin.line}
            </p>
          </div>
        </div>
      </InView>

      <PhotoBreak
        src="/images/hero/drying.jpg"
        alt="Green coffee spread on black sheets in a sunlit drying yard."
        caption="Washed. Fermented. Sun-dried on the yard."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-[1600px]">
          {pillars.map((pillar, index) => (
            <InView
              key={pillar.title}
              as="article"
              className="grid gap-6 border-b border-ink/10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-16"
            >
              <p className="fade-up label text-clay lg:col-span-2">0{index + 1}</p>
              <h2 className="fade-up display text-[clamp(2.2rem,4vw,3.4rem)] text-forest lg:col-span-4">{pillar.title}</h2>
              <p className="fade-up max-w-xl text-[1.08rem] leading-relaxed text-ink lg:col-span-5 lg:col-start-8" style={{ ["--d" as string]: "80ms" }}>
                {pillar.text}
              </p>
            </InView>
          ))}
        </div>
      </section>

      <InView as="section" className="bg-cream">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <p className="fade-up label text-clay">What we sell</p>
          <h2 className="fade-up display mt-5 max-w-[14ch] text-[clamp(2.4rem,5vw,4rem)] text-forest">
            Green if you roast it. Roasted if you want the cup.
          </h2>
          <div className="mt-14 grid gap-px bg-ink/10 lg:grid-cols-2">
            {coffees.map((coffee, index) => (
              <Link
                key={coffee.slug}
                href={`/our-coffee/${coffee.slug}`}
                className="group grid gap-6 bg-cream p-6 transition-colors hover:bg-paper sm:grid-cols-[11rem_1fr] sm:p-8"
              >
                <div className="relative aspect-square overflow-hidden bg-sand">
                  <Image
                    src={coffee.image}
                    alt={coffee.alt}
                    fill
                    sizes="176px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="label text-clay">{coffee.kind}</p>
                  <h3 className="display mt-2 text-3xl text-forest sm:text-4xl">{coffee.name}</h3>
                  <p className="mt-3 font-sans text-xl font-medium tabular-nums text-forest">
                    {coffee.price}{" "}
                    <span className="text-base font-normal text-muted">{coffee.priceNote}</span>
                  </p>
                  <span className="label mt-5 inline-flex min-h-11 items-center gap-2 text-forest">
                    Open this coffee
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </span>
                </div>
                <span className="sr-only">{index === 0 ? "Green" : "Roasted"}</span>
              </Link>
            ))}
          </div>
          <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:gap-12">
            <ArrowLink href="/our-story">Our story</ArrowLink>
            <ArrowLink href="/our-coffee">Our products</ArrowLink>
            <ArrowLink href="/contact">Contact</ArrowLink>
          </div>
        </div>
      </InView>
    </main>
  );
}
