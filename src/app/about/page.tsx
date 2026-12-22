import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { origin, pageMeta } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata: Metadata = pageMeta(
  "About",
  "Kofi Manji is a coffee company from Koraput, Odisha. We buy Arabica cherries from the grower and prepare them ourselves.",
  "/about",
);

export default function AboutPage() {
  return (
    <main id="main">
      <section className="wrap pb-16 pt-12 sm:pt-16 lg:pb-24">
        <h1 className="title-xl max-w-[14ch]">A small coffee company from Koraput</h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist">
            <Image
              src={photos.drying.src}
              alt={photos.drying.alt}
              fill
              preload
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lede max-w-xl space-y-6 lg:self-center">
            <p>
              Kofi Manji buys ripe Arabica cherries from {origin.producer} in {origin.village}. We pulp, ferment,
              wash and dry them at our own facility.
            </p>
            <p>
              Most of the coffee waits in its parchment until somebody orders it. Big orders are graded by machine.
              Small ones are sorted by hand, and we take out the beans that are not good enough.
            </p>
            <p>
              We do not have a roastery, so we work with one. If you roast your own, we will sell you the same coffee
              green.
            </p>
            <p>
              {origin.collection} is our first collection. We would like it to be the start of more people asking for
              Koraput coffee by name.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-[1.0625rem]">
              <Link href="/our-coffee" className="btn btn-dark">
                See the coffee
              </Link>
              <Link href="/contact" className="btn btn-line">
                Write to us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="on-colour bg-court text-white">
        <p className="wrap title-lg py-20 font-bold tracking-tight lg:py-28">
          <span className="block max-w-[22ch] leading-[1.05]">{origin.line}</span>
        </p>
      </section>
    </main>
  );
}
