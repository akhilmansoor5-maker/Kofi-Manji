import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { OrderChoice } from "@/components/OrderChoice";
import { WhatsAppButton } from "@/components/Type";
import { coffees, origin, roaster } from "@/lib/content";

const path = [
  { src: "/images/hero/cherry.jpg", alt: "A hand holding one ripe coffee cherry.", label: "Cherry", note: "Hand-picked at Kudubgram." },
  { src: "/images/products/wash.jpg", alt: "Wet hands holding coffee cherries over a tank.", label: "Pulp", note: "Then into the tank." },
  { src: "/images/products/sieve.jpg", alt: "Hands holding a sieve of ripe cherries.", label: "42 hours", note: "Ferment, after the pulp." },
  { src: "/images/products/drying.jpg", alt: "Parchment coffee drying on sheets in a yard.", label: "12 days", note: "On the yard, in the sun." },
  { src: "/images/products/moisture.jpg", alt: "A moisture meter over drying parchment.", label: "11.5%", note: "Then into parchment." },
  { src: "/images/products/green.jpg", alt: "Unroasted green Arabica beans.", label: "The sack", note: "Hulled when you order." },
];

export default function HomePage() {
  const [green, roasted] = coffees;

  return (
    <main id="main">
      <HeroCarousel />

      <section aria-label="From cherry to sack" className="bg-ink text-cream">
        <div className="flex items-end justify-between gap-6 px-5 py-8 sm:px-8 lg:px-12">
          <h2 className="display max-w-[14ch] text-[clamp(2rem,4vw,3.2rem)]">From the branch to the sack.</h2>
          <p className="hidden max-w-xs text-sm leading-relaxed text-sand sm:block">
            {origin.elevation}. Shade of silver oak, jackfruit, mango and fig.
          </p>
        </div>
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-8 sm:px-8 lg:px-12">
          {path.map((step) => (
            <figure key={step.label} className="relative h-72 w-[78vw] shrink-0 snap-start overflow-hidden sm:h-80 sm:w-72">
              <Image src={step.src} alt={step.alt} fill sizes="320px" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4">
                <span className="display block text-3xl">{step.label}</span>
                <span className="mt-1 block text-sm text-sand">{step.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="label text-clay">{origin.collection}</p>
          <h2 className="display mt-4 max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] text-forest">
            Two ways to buy the same lot.
          </h2>
        </div>

        {[green, roasted].map((coffee, index) => (
          <article key={coffee.slug} className="grid items-center lg:grid-cols-2">
            <Link
              href={`/our-coffee/${coffee.slug}`}
              aria-label={`${coffee.name}, ${coffee.price} ${coffee.priceNote}`}
              className={`group relative block min-h-[52vw] bg-sand lg:min-h-[36rem] ${index % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <Image
                src={coffee.image}
                alt={coffee.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </Link>
            <div className="px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
              <p className="label text-clay">{coffee.kind}</p>
              <h3 className="display mt-3 text-[clamp(2.4rem,4vw,3.6rem)] text-forest">{coffee.name}</h3>
              <p className="mt-5 font-sans text-[clamp(2rem,3vw,2.6rem)] font-medium tabular-nums text-forest">
                {coffee.price}
                <span className="ml-2 align-middle font-sans text-base font-normal text-muted">{coffee.priceNote}</span>
              </p>
              <p className="mt-2 text-muted">{coffee.weight}</p>
              <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed">{coffee.cup}</p>
              <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">{coffee.summary}</p>
              {coffee.slug === "roasted-arabica" ? (
                <p className="mt-4 text-sm text-muted">
                  Roasted at {roaster.name}, {roaster.place}.
                </p>
              ) : null}
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <WhatsAppButton product={`${coffee.name}, ${coffee.weight}`}>Order on WhatsApp</WhatsAppButton>
                <Link href={`/our-coffee/${coffee.slug}`} className="label inline-flex min-h-12 items-center">
                  The details →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="border-t border-ink/10 bg-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <h2 className="display max-w-[14ch] text-[clamp(2.2rem,4vw,3.4rem)] text-forest">How do you want it?</h2>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-muted">
            Bought as cherry from {origin.producer}, in {origin.village}. Prepared at Kofi Manji’s own facility.
          </p>
          <div className="mt-10">
            <OrderChoice />
          </div>
        </div>
      </section>
    </main>
  );
}
