import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { InView } from "@/components/InView";
import { FollowTheLot } from "@/components/FollowTheLot";
import { OrderChoice } from "@/components/OrderChoice";
import { PhotoBreak } from "@/components/PhotoBreak";
import { WhatsAppButton } from "@/components/Type";
import { coffees, origin, roaster } from "@/lib/content";

export default function HomePage() {
  const [green, roasted] = coffees;

  return (
    <main id="main">
      <HeroCarousel />

      <InView as="section" className="bg-cream">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
          <p className="fade-up label text-clay lg:col-span-3">{origin.collection}</p>
          <div className="lg:col-span-8 lg:col-start-5">
            <h2 className="fade-up display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.8rem)] text-forest">
              One village. One producer. One lot, sold two ways.
            </h2>
            <p className="fade-up mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted" style={{ ["--d" as string]: "120ms" }}>
              Bought as cherry from {origin.producer} in {origin.village}. Prepared at Kofi Manji’s own
              facility. Green for the roastery. Roasted for the cup.
            </p>
          </div>
        </div>
      </InView>

      <FollowTheLot />

      <PhotoBreak
        tall
        src="/images/hero/shade.jpg"
        alt="Coffee bushes under jackfruit and shade trees on a hillside."
        caption={`${origin.place}. Shade-grown. Hand-picked.`}
      />

      <section className="bg-cream">
        <InView className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="fade-up label text-clay">For sale</p>
          <h2 className="fade-up display mt-4 max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.8rem)] text-forest">
            Two ways to buy the same lot.
          </h2>
        </InView>

        {[green, roasted].map((coffee, index) => (
          <InView
            key={coffee.slug}
            as="article"
            className="grid items-stretch border-t border-ink/10 lg:grid-cols-2"
          >
            <Link
              href={`/our-coffee/${coffee.slug}`}
              aria-label={`${coffee.name}, ${coffee.price} ${coffee.priceNote}`}
              className={`group relative block min-h-[58vw] overflow-hidden bg-sand lg:min-h-[40rem] ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <ViewTransition name={`coffee-${coffee.slug}`} share="morph" default="none">
                <div className="img-mask absolute inset-0">
                  <Image
                    src={coffee.image}
                    alt={coffee.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </ViewTransition>
            </Link>
            <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-16 lg:py-20">
              <p className="fade-up label text-clay">{coffee.kind}</p>
              <h3 className="fade-up display mt-3 text-[clamp(2.6rem,4.5vw,4rem)] text-forest">{coffee.name}</h3>
              <p className="fade-up mt-6 font-sans text-[clamp(2.1rem,3vw,2.8rem)] font-medium tabular-nums text-forest">
                {coffee.price}
                <span className="ml-2 align-middle font-sans text-base font-normal text-muted">{coffee.priceNote}</span>
              </p>
              <p className="fade-up mt-2 text-muted">{coffee.weight}</p>
              {coffee.cup ? (
                <p className="fade-up mt-7 max-w-md border-l-2 border-clay pl-4 text-[1.08rem] leading-relaxed">
                  {coffee.cup}
                </p>
              ) : null}
              <p className="fade-up mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">{coffee.summary}</p>
              {coffee.slug === "roasted-arabica" && roaster ? (
                <p className="fade-up mt-4 text-sm text-muted">
                  Roasted at {roaster.name}, {roaster.place}.
                </p>
              ) : null}
              <div className="fade-up mt-9 flex flex-col items-start gap-3 sm:flex-row">
                <WhatsAppButton product={`${coffee.name}, ${coffee.weight}`}>Order on WhatsApp</WhatsAppButton>
                <Link href={`/our-coffee/${coffee.slug}`} className="label inline-flex min-h-12 items-center">
                  The details →
                </Link>
              </div>
            </div>
          </InView>
        ))}
      </section>

      <section className="bg-forest-deep text-cream">
        <InView className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <h2 className="fade-up display max-w-[12ch] text-[clamp(2.4rem,5vw,4rem)]">How do you want it?</h2>
          <p className="fade-up mt-5 max-w-lg text-[1.05rem] leading-relaxed text-sand">
            Pick green, roasted, or a question. WhatsApp opens with the message already written.
          </p>
          <div className="fade-up mt-12">
            <OrderChoice />
          </div>
        </InView>
      </section>
    </main>
  );
}
