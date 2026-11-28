import type { Metadata } from "next";
import { PhotoHero } from "@/components/PhotoHero";
import { StoryReel } from "@/components/StoryReel";
import { ArrowLink } from "@/components/Type";
import { origin, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "The origin",
  `Origin Theory is Arabica from ${origin.place}, bought as cherry from ${origin.producer} and processed by Kofi Manji.`,
  "/our-story",
);

export default function OurStoryPage() {
  return (
    <main id="main">
      <PhotoHero
        compact
        src="/images/hero/cherry.jpg"
        alt="A hand holding one ripe coffee cherry above a hillside of coffee trees."
        eyebrow={origin.collection}
        title={origin.producer}
        lede={origin.place}
      />
      <StoryReel />
      <section className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-20">
        <p className="display max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] text-forest">{origin.line}</p>
        <ArrowLink href="/our-coffee">See the green and the roasted</ArrowLink>
      </section>
    </main>
  );
}
