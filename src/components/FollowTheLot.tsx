"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { coffees, origin } from "@/lib/content";
import { cn } from "@/lib/cn";
import { WhatsAppButton } from "@/components/Type";

type Instrument = "elevation" | "ferment" | "sun" | "moisture";

type Stage = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  src: string;
  alt: string;
  instrument?: Instrument;
};

/** Every figure here comes from the Origin Theory document. */
const stages: Stage[] = [
  {
    id: "elevation",
    kicker: "Elevation",
    title: `Under shade in ${origin.village}.`,
    body: `Arabica grows at about 1,400 metres in ${origin.block}, ${origin.district}, under silver oak, jackfruit, mango and fig. ${origin.producer} picks it by hand.`,
    src: "/images/origin/harvester.jpg",
    alt: "A picker working among shade-grown coffee trees.",
    instrument: "elevation",
  },
  {
    id: "ferment",
    kicker: "Ferment",
    title: "Pulped, then into the tank.",
    body: "The skin and pulp come off at the pulper. The coffee then ferments in tanks for 42 hours.",
    src: "/images/products/wash.jpg",
    alt: "Wet hands lifting coffee cherries from a tank of water.",
    instrument: "ferment",
  },
  {
    id: "sun",
    kicker: "Sun-dried",
    title: "Washed, then onto the yard.",
    body: "Washed to remove what is left of the mucilage, then dried in the sun on the yard for about 12 days.",
    src: "/images/hero/drying.jpg",
    alt: "Coffee spread on dark sheets across a red-earth drying yard.",
    instrument: "sun",
  },
  {
    id: "moisture",
    kicker: "Moisture",
    title: "Measured before it rests.",
    body: "Moisture is monitored to a target of 11.5%. The coffee is then stored in its parchment and hulled only when an order comes in.",
    src: "/images/products/moisture.jpg",
    alt: "A moisture meter held over drying parchment coffee.",
    instrument: "moisture",
  },
  {
    id: "choose",
    kicker: "The lot",
    title: "Then it is yours, two ways.",
    body: "Green for a roastery, hulled to order. Or roasted with a partner and bagged for the cup.",
    src: "/images/hero/beans.jpg",
    alt: "Green beans beside roasted beans on a wooden table.",
  },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
/** Rounded SVG coordinates, so server and browser render identical numbers. */
const rd = (n: number) => Math.round(n * 100) / 100;

/* Instruments ----------------------------------------------------------- */

function Elevation({ t }: { t: number }) {
  const metres = Math.round(ease(t) * 1400);
  const x = 20 + ease(t) * 240;
  const y = 150 - ease(t) * 112;
  return (
    <figure className="w-full max-w-[22rem]">
      <svg viewBox="0 0 280 170" className="w-full" role="img" aria-label="A hillside climbing to about 1,400 metres">
        <path d="M0 160 C 60 150, 90 130, 130 105 S 210 45, 280 34 L 280 170 L 0 170 Z" className="fill-forest/15" />
        <path
          d="M0 160 C 60 150, 90 130, 130 105 S 210 45, 280 34"
          className="fill-none stroke-forest"
          strokeWidth="2"
        />
        {[40, 80, 120].map((line) => (
          <line key={line} x1="0" x2="280" y1={rd(line)} y2={rd(line)} className="stroke-forest/10" strokeDasharray="2 5" />
        ))}
        <circle cx={rd(x)} cy={rd(y)} r="6" className="fill-clay" />
      </svg>
      <figcaption className="mt-3 font-sans text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-tight tabular-nums text-forest">
        {metres.toLocaleString("en-IN")}
        <span className="ml-2 align-top text-[0.34em] tracking-[0.06em] text-clay">m</span>
      </figcaption>
    </figure>
  );
}

function Ferment({ t }: { t: number }) {
  const hours = Math.round(ease(t) * 42);
  const r = 74;
  const circumference = 2 * Math.PI * r;
  return (
    <figure className="flex w-full max-w-[22rem] items-center gap-6">
      <svg viewBox="0 0 180 180" className="w-40 shrink-0" role="img" aria-label="A clock running to 42 hours">
        <circle cx="90" cy="90" r={r} className="fill-none stroke-forest/12" strokeWidth="10" />
        <circle
          cx="90"
          cy="90"
          r={r}
          className="fill-none stroke-clay"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ease(t))}
          transform="rotate(-90 90 90)"
        />
        {Array.from({ length: 42 }, (_, i) => {
          const angle = (i / 42) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={rd(90 + Math.cos(angle) * 56)}
              y1={rd(90 + Math.sin(angle) * 56)}
              x2={rd(90 + Math.cos(angle) * 60)}
              y2={rd(90 + Math.sin(angle) * 60)}
              className={i < hours ? "stroke-forest" : "stroke-forest/20"}
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
      <figcaption className="font-sans text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-tight tabular-nums text-forest">
        {hours}
        <span className="ml-2 align-top text-[0.34em] tracking-[0.06em] text-clay">hours</span>
      </figcaption>
    </figure>
  );
}

function Sun({ t }: { t: number }) {
  const run = t * 12;
  const day = Math.min(12, Math.floor(run) + 1);
  const within = t >= 1 ? 1 : run % 1;
  const angle = Math.PI - within * Math.PI;
  const sx = 140 + Math.cos(angle) * 110;
  const sy = 130 - Math.sin(angle) * 100;
  return (
    <figure className="w-full max-w-[22rem]">
      <svg viewBox="0 0 280 150" className="w-full" role="img" aria-label="The sun crossing the yard over 12 days">
        <path d="M30 130 A 110 100 0 0 1 250 130" className="fill-none stroke-forest/20" strokeDasharray="3 6" strokeWidth="1.5" />
        <line x1="10" x2="270" y1="130" y2="130" className="stroke-forest" strokeWidth="2" />
        <circle cx={rd(sx)} cy={rd(sy)} r="11" className="fill-clay" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={22 + i * 20}
            y="138"
            width="14"
            height="6"
            className={i < day ? "fill-forest" : "fill-forest/15"}
          />
        ))}
      </svg>
      <figcaption className="mt-3 font-sans text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-tight tabular-nums text-forest">
        {day}
        <span className="ml-2 align-top text-[0.34em] tracking-[0.06em] text-clay">{day === 1 ? "day" : "days"}</span>
      </figcaption>
    </figure>
  );
}

function Moisture({ t }: { t: number }) {
  const scaleMax = 25;
  const value = scaleMax - ease(t) * (scaleMax - 11.5);
  const angle = Math.PI - (value / scaleMax) * Math.PI;
  const nx = 140 + Math.cos(angle) * 92;
  const ny = 140 - Math.sin(angle) * 92;
  const shown = t >= 0.999 ? "11.5" : value.toFixed(1);
  return (
    <figure className="w-full max-w-[22rem]">
      <svg viewBox="0 0 280 160" className="w-full" role="img" aria-label="A moisture gauge settling at 11.5 percent">
        <path d="M30 140 A 110 110 0 0 1 250 140" className="fill-none stroke-forest/15" strokeWidth="12" />
        {Array.from({ length: 26 }, (_, i) => {
          const a = Math.PI - (i / scaleMax) * Math.PI;
          const long = i % 5 === 0;
          return (
            <line
              key={i}
              x1={rd(140 + Math.cos(a) * (long ? 96 : 100))}
              y1={rd(140 - Math.sin(a) * (long ? 96 : 100))}
              x2={rd(140 + Math.cos(a) * 104)}
              y2={rd(140 - Math.sin(a) * 104)}
              className="stroke-forest/50"
              strokeWidth={long ? 1.5 : 1}
            />
          );
        })}
        <line x1="140" y1="140" x2={rd(nx)} y2={rd(ny)} className="stroke-clay" strokeWidth="3" strokeLinecap="round" />
        <circle cx="140" cy="140" r="7" className="fill-forest" />
      </svg>
      <figcaption className="mt-1 font-sans text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-tight tabular-nums text-forest">
        {shown}
        <span className="ml-2 align-top text-[0.34em] tracking-[0.06em] text-clay">% target</span>
      </figcaption>
    </figure>
  );
}

function InstrumentFor({ kind, t }: { kind: Instrument; t: number }) {
  if (kind === "elevation") return <Elevation t={t} />;
  if (kind === "ferment") return <Ferment t={t} />;
  if (kind === "sun") return <Sun t={t} />;
  return <Moisture t={t} />;
}

function Choices() {
  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      {coffees.map((coffee) => (
        <div key={coffee.slug} className="flex flex-col justify-between gap-6 border border-forest/20 bg-cream p-5">
          <div>
            <p className="label text-clay">{coffee.kind}</p>
            <p className="display mt-2 text-3xl text-forest">{coffee.name}</p>
            <p className="mt-3 font-sans text-xl font-medium tabular-nums text-forest">
              {coffee.price} <span className="text-sm font-normal text-muted">{coffee.priceNote}</span>
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <WhatsAppButton product={`${coffee.name}, ${coffee.weight}`}>Order</WhatsAppButton>
            <Link href={`/our-coffee/${coffee.slug}`} className="label inline-flex min-h-11 items-center text-forest">
              The details →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Static version: no JavaScript, reduced motion, and the first paint ------ */

function StaticLot() {
  return (
    <ol className="mx-auto grid max-w-[1600px] gap-px bg-ink/10">
      {stages.map((stage, index) => (
        <li key={stage.id} className="grid bg-cream lg:grid-cols-2">
          <div className="relative min-h-[18rem] bg-sand lg:min-h-[28rem]">
            <Image src={stage.src} alt={stage.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-6 px-5 py-12 sm:px-8 lg:px-14">
            <p className="label text-clay">
              0{index + 1} · {stage.kicker}
            </p>
            <h3 className="display text-[clamp(2rem,3.4vw,3rem)] text-forest">{stage.title}</h3>
            <p className="max-w-md text-[1.05rem] leading-relaxed text-muted">{stage.body}</p>
            {stage.instrument ? <InstrumentFor kind={stage.instrument} t={1} /> : <Choices />}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* Scroll-driven version --------------------------------------------------- */

export function FollowTheLot() {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAnimated(!media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!animated) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const next = travel > 0 ? clamp(-rect.top / travel) : 0;
      setProgress(Math.round(next * 1000) / 1000);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [animated]);

  const span = progress * stages.length;
  const active = Math.min(stages.length - 1, Math.floor(span));
  // Each stage animates over its first 70% of scroll, then holds.
  const local = progress >= 1 ? 1 : clamp((span - active) / 0.7);
  const stage = stages[active] ?? stages[0];

  return (
    <section aria-labelledby="lot-heading" className="border-t border-ink/10 bg-cream">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <p className="label text-clay">Follow the lot</p>
        <h2 id="lot-heading" className="display mt-4 max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.8rem)] text-forest">
          From the branch to your order, in four numbers.
        </h2>
      </div>

      {!animated ? (
        <div className="mt-12">
          <StaticLot />
        </div>
      ) : (
        <div ref={ref} className="relative mt-12" style={{ height: `${stages.length * 110}svh` }}>
          <div className="sticky top-0 grid h-[100svh] overflow-hidden lg:grid-cols-2">
            <div className="relative h-[42svh] bg-ink lg:h-full">
              {stages.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.src}
                  alt={index === active ? item.alt : ""}
                  aria-hidden={index !== active}
                  loading="eager"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-700",
                    index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                  )}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
              <ol className="absolute inset-x-5 bottom-5 flex gap-2 sm:inset-x-8 lg:inset-x-12 lg:bottom-10" aria-hidden="true">
                {stages.map((item, index) => (
                  <li key={item.id} className="flex-1">
                    <span className="block h-[2px] w-full bg-cream/25">
                      <span
                        className="block h-full bg-cream"
                        style={{ width: `${index < active ? 100 : index === active ? local * 100 : 0}%` }}
                      />
                    </span>
                    <span className="label mt-2 hidden whitespace-nowrap text-[0.6rem] text-cream/80 sm:block">{item.kicker}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative flex flex-col justify-center gap-6 px-5 py-8 sm:px-8 lg:gap-8 lg:px-14">
              <p className="label text-clay">
                0{active + 1} / 0{stages.length} · {stage.kicker}
              </p>
              <div key={stage.id} className="lot-swap flex flex-col gap-5">
                <h3 className="display text-[clamp(1.9rem,3.4vw,3.2rem)] text-forest">{stage.title}</h3>
                <p className="max-w-md text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">{stage.body}</p>
              </div>
              {stage.instrument ? <InstrumentFor kind={stage.instrument} t={local} /> : <Choices />}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
