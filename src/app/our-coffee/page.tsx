import type { Metadata } from "next";
import { Process } from "@/components/Process";
import { ProductCard } from "@/components/ProductCard";
import { coffees, origin, pageMeta, roaster } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Coffee",
  "Green and roasted Arabica from Kudubgram, Koraput. Washed, fermented 42 hours, sun-dried about 12 days, stored in parchment until the order.",
  "/our-coffee",
);

export default function OurCoffeePage() {
  return (
    <main id="main">
      <section className="wrap pb-20 pt-12 sm:pt-16 lg:pb-28">
        <h1 className="title-xl">Our coffee</h1>
        <p className="lede mt-6 max-w-2xl">
          This is {origin.collection}, our first limited edition. It is Arabica from a single grower in{" "}
          {origin.village}, and you can have it green or roasted.
        </p>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {coffees.map((coffee) => (
            <ProductCard key={coffee.slug} coffee={coffee} />
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-soft">
          We do not roast it ourselves. The 250 g bag is roasted
          {roaster ? ` at ${roaster.name}, ${roaster.place},` : " by a partner roastery"} and sold as whole beans.
          Light, medium and dark roasts are still being worked out, so ask us which one is ready.
        </p>
      </section>
      <section id="prepared" className="bg-mist">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-lg max-w-[18ch]">How we prepare it</h2>
          <div className="mt-10">
            <Process />
          </div>
        </div>
      </section>
    </main>
  );
}
