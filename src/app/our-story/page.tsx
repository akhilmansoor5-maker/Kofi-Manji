import type { Metadata } from "next";
import { InView } from "@/components/InView";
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
      <InView as="section" className="bg-forest-deep text-cream">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-28">
          <p className="fade-up display max-w-[16ch] text-[clamp(2.2rem,4.5vw,3.8rem)]">{origin.line}</p>
          <div className="fade-up" style={{ ["--d" as string]: "120ms" }}>
            <ArrowLink href="/our-coffee" className="text-cream">
              See the green and the roasted
            </ArrowLink>
          </div>
        </div>
      </InView>
    </main>
  );
}
