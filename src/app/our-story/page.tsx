import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { history, origin, pageMeta } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata: Metadata = pageMeta(
  "Koraput",
  `The origin of Koraput coffee, from the first plantations of the 1930s to ${origin.producer} in ${origin.village}.`,
  "/our-story",
);

export default function OurStoryPage() {
  return (
    <main id="main">
      <section className="wrap grid items-center gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24">
        <div>
          <h1 className="title-xl max-w-[10ch]">Koraput grows coffee, too</h1>
          <p className="lede mt-7 max-w-xl">
            Koraput is in the south of Odisha, high in the Eastern Ghats. It is a place of forests, hills and tribal
            communities, and it is becoming known for its Arabica.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist">
          <Image
            src={photos.harvester.src}
            alt={photos.harvester.alt}
            fill
            preload
            sizes="(min-width: 1024px) 38rem, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="on-colour bg-leaf text-white">
        <div className="wrap py-16 lg:py-24">
          <h2 className="title-lg max-w-[18ch]">Coffee has been here for about ninety years</h2>
          <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
            {history.map((entry) => (
              <li key={entry.when} className="border-t-2 border-white pt-5">
                <h3 className="title-md">{entry.when}</h3>
                <p className="mt-3 max-w-md">{entry.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-mist">
          <Image
            src={photos.basket.src}
            alt={photos.basket.alt}
            fill
            sizes="(min-width: 1024px) 38rem, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="title-lg">{origin.producer}</h2>
          <div className="lede mt-7 max-w-xl space-y-5">
            <p>
              Our coffee begins with {origin.producer}, a tribal woman who grows Arabica in {origin.village},{" "}
              {origin.block}. Her trees are about 1,400 metres up, under silver oak, jackfruit, mango and fig.
            </p>
            <p>
              A lot of green coffee passes through several traders and loses its name on the way. We buy the fresh
              cherries straight from her, so we can always tell you who grew your coffee and where.
            </p>
            <p>
              The cherries then come to our own facility to be washed, dried, stored, hulled and graded.
            </p>
          </div>
          <Link href="/our-coffee" className="btn btn-dark mt-9">
            See her coffee
          </Link>
        </div>
      </section>

      <section className="bg-sari">
        <div className="wrap py-16 lg:py-24">
          <h2 className="title-lg max-w-[20ch]">What Koraput coffee is known for</h2>
          <p className="lede mt-6 max-w-2xl">
            Coffee from this region is usually described as aromatic and smooth, with mild acidity and a taste that
            lingers.
          </p>
        </div>
      </section>
    </main>
  );
}
