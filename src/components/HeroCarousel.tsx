"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { coffees, origin } from "@/lib/content";
import { cn } from "@/lib/cn";

const slides = [
  {
    src: "/images/hero/cherry.jpg",
    alt: "A hand holding one ripe coffee cherry above a hillside of coffee trees.",
  },
  {
    src: "/images/hero/shade.jpg",
    alt: "Coffee bushes under jackfruit and shade trees, with a woman picking along a dirt path.",
  },
  {
    src: "/images/hero/drying.jpg",
    alt: "Green coffee spread on black sheets in a sunlit drying yard.",
  },
  {
    src: "/images/hero/beans.jpg",
    alt: "A pile of unroasted green beans beside a pile of roasted beans on a wooden table.",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduced, index]);

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <section
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream"
      aria-roledescription="carousel"
      aria-label="Kofi Manji"
    >
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none",
            slideIndex === index ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={slideIndex !== index}
        >
          <Image
            src={slide.src}
            alt={slideIndex === index ? slide.alt : ""}
            fill
            preload={slideIndex === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-transform duration-[6500ms] ease-out motion-reduce:transition-none",
              slideIndex === index && !reduced ? "scale-105" : "scale-100",
            )}
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,16,0.72)_0%,rgba(28,20,16,0.12)_36%,rgba(28,20,16,0.08)_52%,rgba(28,20,16,0.9)_100%)]" />

      <button
        type="button"
        className="absolute inset-0 z-[1] cursor-pointer"
        onClick={() => go(index + 1)}
        aria-label="Next photograph"
      />

      <div className="pointer-events-none relative z-10 mx-auto grid w-full max-w-[1600px] gap-8 px-5 pb-24 pt-28 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-12 lg:pb-10">
        <div className="lg:col-span-7">
          <p className="label text-sand">{origin.place}</p>
          <h1 className="display-xl mt-4 max-w-[11ch] text-[clamp(3rem,8vw,6.6rem)]">
            Every bean has an origin.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-sand sm:text-lg">
            Arabica from {origin.village}. Bought from {origin.producer}. For sale green, and roasted.
          </p>

          <div className="pointer-events-auto mt-6 flex items-center gap-4">
            <div className="flex gap-2" role="tablist" aria-label="Photographs">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === index}
                  aria-label={`Photograph ${slideIndex + 1} of ${slides.length}`}
                  className={cn(
                    "h-11 w-8",
                    slideIndex === index ? "border-b-2 border-cream" : "border-b border-cream/35",
                  )}
                  onClick={() => go(slideIndex)}
                />
              ))}
            </div>
            {reduced ? null : (
              <button
                type="button"
                className="label ml-2 inline-flex h-11 items-center px-2 text-sand"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
              >
                {paused ? "Play" : "Pause"}
              </button>
            )}
          </div>
        </div>

        <div className="pointer-events-auto lg:col-span-5">
          <div className="border border-cream/25 bg-ink/45 backdrop-blur-md">
            {coffees.map((coffee, coffeeIndex) => (
              <Link
                key={coffee.slug}
                href={`/our-coffee/${coffee.slug}`}
                className={cn(
                  "flex min-h-[5.25rem] items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream/10 sm:px-6",
                  coffeeIndex > 0 && "border-t border-cream/20",
                )}
              >
                <span>
                  <span className="label text-sand">{coffee.kind}</span>
                  <span className="mt-1 block font-sans text-lg text-cream">{coffee.name}</span>
                </span>
                <span className="text-right">
                  <span className="block font-sans text-xl font-medium tabular-nums text-cream">{coffee.price}</span>
                  <span className="mt-1 block text-sm text-sand">{coffee.weight}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
