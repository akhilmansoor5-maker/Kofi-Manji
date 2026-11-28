"use client";

import { useState } from "react";
import Image from "next/image";
import { BeanField } from "@/components/BeanField";
import { origin } from "@/lib/content";
import { cn } from "@/lib/cn";

const slides = [
  {
    src: "/images/origin/harvester.jpg",
    alt: "A woman in a yellow sari picking coffee among young trees, with another picker further up the row.",
    kicker: "The harvest",
    title: "Under shade",
    body: `The trees stand at about 1,400 metres in ${origin.village}, ${origin.block}. They are shade-grown under silver oak, jackfruit, mango and fig, and the ripe cherries are picked by hand.`,
  },
  {
    src: "/images/origin/picking.jpg",
    alt: "A woman in a maroon blouse and cream sari picking coffee cherries under shade.",
    kicker: "The producer",
    title: "Bought as cherry",
    body: `The coffee is bought from ${origin.producer} as fresh cherry. She is a tribal coffee producer in the Koraput region. Kofi Manji pays her for the fruit and moves it to its own processing facility. There is no trader in between on this lot.`,
  },
  {
    src: "/images/origin/basket.jpg",
    alt: "A picker carrying a blue basket of red cherries through the coffee trees.",
    kicker: "The fruit",
    title: "Off the branch",
    body: "Cherries leave the trees in a basket, still on the way to the pulper. The picking is by hand, from the same trees, on the same slope.",
  },
];

const facts: Array<[string, string]> = [
  ["Place", origin.place],
  ["Elevation", origin.elevation],
  ["Shade", origin.shade.join(", ")],
  ["Harvest", origin.harvest],
  ["Bought from", origin.producer],
];

export function StoryReel() {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <section className="border-t border-ink/10 bg-cream" aria-roledescription="carousel" aria-label="The harvest">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
        <div className="relative min-h-[58svh] bg-sand lg:min-h-[72vh]">
          {slides.map((item, slideIndex) => (
            <Image
              key={item.src}
              src={item.src}
              alt={slideIndex === index ? item.alt : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-700 motion-reduce:transition-none",
                slideIndex === index ? "opacity-100" : "opacity-0",
              )}
              aria-hidden={slideIndex !== index}
            />
          ))}
          <button
            type="button"
            className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-pointer"
            onClick={() => go(index + 1)}
            aria-label="Next photograph"
          />
          <button
            type="button"
            className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
            onClick={() => go(index - 1)}
            aria-label="Previous photograph"
          />
          <p className="pointer-events-none absolute bottom-6 right-6 z-20 bg-ink/55 px-4 py-2 text-cream backdrop-blur-sm">
            <span className="label">Next</span>
          </p>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
          <BeanField />
          <div className="relative">
            <p className="label text-clay">
              {slide.kicker}
              <span className="mx-3 text-muted">
                0{index + 1} / 0{slides.length}
              </span>
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,4vw,3.8rem)] text-forest">{slide.title}</h2>
            <p className="mt-6 max-w-lg text-[1.12rem] leading-relaxed text-ink">{slide.body}</p>
            <div className="mt-8 flex gap-2" role="tablist" aria-label="Photographs">
              {slides.map((item, slideIndex) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === index}
                  aria-label={`Photograph ${slideIndex + 1} of ${slides.length}`}
                  className={cn(
                    "h-11 w-8",
                    slideIndex === index ? "border-b-2 border-forest" : "border-b border-forest/25",
                  )}
                  onClick={() => go(slideIndex)}
                />
              ))}
            </div>
          </div>

          <dl className="relative mt-12 border-t border-ink/15">
            {facts.map(([term, detail]) => (
              <div key={term} className="grid gap-1 border-b border-ink/15 py-3 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <dt className="label pt-1 text-clay">{term}</dt>
                <dd className="text-[0.98rem] leading-snug">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
