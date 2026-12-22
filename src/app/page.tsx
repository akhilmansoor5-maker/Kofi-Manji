import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { coffees, history, origin } from "@/lib/content";
import { photos, type Photo } from "@/lib/photos";

function Fill({ photo, sizes, preload, right }: { photo: Photo; sizes: string; preload?: boolean; right?: boolean }) {
  return (
    <div className="relative min-h-[19rem] bg-mist">
      <Image src={photo.src} alt={photo.alt} fill preload={preload} sizes={sizes} className={`object-cover ${right ? "object-right" : ""}`} />
    </div>
  );
}

/** One chapter: a photograph on one side, a block of colour with the words on the other. */
function Chapter({
  photo,
  title,
  colour,
  flip,
  children,
}: {
  photo: Photo;
  title: string;
  colour: string;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`chapter on-colour grid grid-rows-[1fr_auto] lg:grid-cols-2 lg:grid-rows-1 ${colour}`}>
      <Fill photo={photo} sizes="(min-width: 1024px) 50vw, 100vw" />
      <div className={`flex flex-col justify-center px-5 py-9 sm:px-10 lg:p-16 ${flip ? "lg:-order-1" : ""}`}>
        <h2 className="title-xl max-w-[11ch]">{title}</h2>
        <div className="lede mt-5 max-w-lg lg:mt-8">{children}</div>
      </div>
    </section>
  );
}

/**
 * The home page is the story of the coffee, told in order. Each chapter fills
 * the screen and the next one slides over it (see .chapter in globals.css).
 */
export default function HomePage() {
  const [planted, reservoir] = history;
  return (
    <main id="main">
      <div>
        <section className="chapter grid grid-rows-[auto_1fr] bg-white lg:grid-cols-2 lg:grid-rows-1">
          <div className="flex flex-col justify-center px-5 py-9 sm:px-10 lg:p-16">
            <h1 className="title-xl max-w-[9ch]">Every origin has a story</h1>
            <p className="lede mt-5 max-w-md lg:mt-8">
              Ours is about a coffee from the hills of {origin.district}, in {origin.state}.
            </p>
            <Link href="#story" className="btn btn-dark mt-7 self-start">
              Start the story
            </Link>
          </div>
          <div className="grid grid-cols-2">
            <Fill photo={photos.harvester} sizes="(min-width: 1024px) 25vw, 50vw" preload />
            <Fill photo={photos.picking} sizes="(min-width: 1024px) 25vw, 50vw" preload right />
          </div>
        </section>

        <section id="story" className="chapter grid grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
          <h2 className="sr-only">How coffee came to Koraput</h2>
          <div className="flex flex-col justify-end bg-leaf px-5 py-8 text-white sm:px-10 lg:p-16">
            <h3 className="title-year">1930s</h3>
            <p className="lede mt-4 max-w-lg lg:mt-8">{planted.text}</p>
          </div>
          <div className="flex flex-col justify-end bg-sari px-5 py-8 sm:px-10 lg:p-16">
            <h3 className="title-year">{reservoir.when}</h3>
            <p className="lede mt-4 max-w-lg lg:mt-8">{reservoir.text}</p>
          </div>
        </section>

        {/* Set in type until there is a photograph we know is of her. */}
        <section className="chapter on-colour flex flex-col justify-between gap-10 bg-basket px-5 py-9 text-white sm:px-10 lg:p-16">
          <p className="lede max-w-lg">
            Today, in the village of {origin.village}, a tribal coffee producer grows Arabica at about 1,400 metres.
            Her name is
          </p>
          <div>
            <h2 className="title-year">{origin.producer}</h2>
            <p className="lede mt-6 max-w-xl lg:mt-10">
              Her trees stand in the shade of silver oak, jackfruit, mango and fig. We buy the fresh cherries straight
              from her, so we can always tell you who grew your coffee.
            </p>
          </div>
        </section>

        <Chapter photo={photos.basket} title="Picked by hand" colour="bg-court text-white">
          <p>The ripe cherries come off the branch by hand and leave the trees in a basket.</p>
        </Chapter>

        <Chapter photo={photos.fermenting} title="Then 42 hours of waiting" colour="bg-leaf text-white" flip>
          <p>
            At our own facility we take off the skin and pulp. The coffee ferments in tanks for 42 hours, and then we
            wash it clean.
          </p>
        </Chapter>

        <Chapter photo={photos.drying} title="Twelve days in the sun" colour="bg-sari text-roast">
          <p>
            It dries on the yard for about 12 days, down to 11.5% moisture. Then it rests, still in its papery
            parchment.
          </p>
        </Chapter>
      </div>

      <section id="coffee" className="relative bg-white">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-xl max-w-[14ch]">The next part is yours</h2>
          <p className="lede mt-6 max-w-xl">Take it green and roast it yourself, or have it roasted and ready to grind.</p>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {coffees.map((coffee) => (
              <ProductCard key={coffee.slug} coffee={coffee} />
            ))}
          </div>
          <p className="lede mt-12">
            Buying for a roastery, café or shop?{" "}
            <Link href="/b2b" className="link font-semibold">
              Tell us how much you need
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
