"use client";

import { useState } from "react";
import Link from "next/link";
import { coffees } from "@/lib/content";
import { cn } from "@/lib/cn";
import { WhatsAppButton } from "@/components/Type";

const choices = [
  {
    id: "green",
    title: "Green, for a roastery",
    detail: `${coffees[0].weight}. ${coffees[0].price} ${coffees[0].priceNote}.`,
    product: `${coffees[0].name}, ${coffees[0].weight}`,
  },
  {
    id: "roasted",
    title: "Roasted, for the cup",
    detail: `${coffees[1].weight}. ${coffees[1].price} ${coffees[1].priceNote}.`,
    product: `${coffees[1].name}, ${coffees[1].weight}`,
  },
  {
    id: "question",
    title: "A question about the lot",
    detail: "The village, the process, or a sack that is not the standard size.",
    product: undefined,
  },
] as const;

export function OrderChoice() {
  const [picked, setPicked] = useState<(typeof choices)[number]["id"]>("roasted");
  const choice = choices.find((item) => item.id === picked) ?? choices[1];

  return (
    <div>
      <div className="divide-y divide-cream/15 border-y border-cream/15" role="radiogroup" aria-label="What you want">
        {choices.map((item) => {
          const selected = item.id === picked;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setPicked(item.id)}
              className={cn(
                "grid w-full min-h-[5.5rem] gap-2 py-6 text-left transition-colors sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-8",
                selected ? "text-cream" : "text-sand hover:text-cream",
              )}
            >
              <span className="display text-[clamp(1.7rem,3vw,2.4rem)]">{item.title}</span>
              <span className={cn("text-sm leading-relaxed sm:text-right", selected ? "text-sand" : "text-sand/70")}>
                {item.detail}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {choice.product ? (
          <WhatsAppButton product={choice.product} tone="light">
            Order on WhatsApp
          </WhatsAppButton>
        ) : (
          <Link
            href="/contact"
            className="label inline-flex min-h-12 w-full items-center justify-center bg-cream px-7 text-forest sm:w-auto"
          >
            Write to us
          </Link>
        )}
        <Link href="/our-coffee" className="label link-underline inline-flex min-h-11 items-center text-sand">
          See both coffees
        </Link>
      </div>
    </div>
  );
}
