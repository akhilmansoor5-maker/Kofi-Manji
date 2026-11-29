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
      <div className="grid gap-3 md:grid-cols-3" role="radiogroup" aria-label="What you want">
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
                "min-h-28 border px-5 py-5 text-left transition-colors",
                selected ? "border-forest bg-forest text-cream" : "border-ink/15 bg-cream text-ink hover:border-clay",
              )}
            >
              <span className="display block text-2xl">{item.title}</span>
              <span className={cn("mt-2 block text-sm leading-relaxed", selected ? "text-sand" : "text-muted")}>
                {item.detail}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {choice.product ? (
          <WhatsAppButton product={choice.product}>Order on WhatsApp</WhatsAppButton>
        ) : (
          <Link href="/contact" className="label inline-flex min-h-12 w-full items-center justify-center bg-forest px-7 text-cream sm:w-auto">
            Write to us
          </Link>
        )}
        <Link href="/our-coffee" className="label link-underline inline-flex min-h-11 items-center">
          See both coffees
        </Link>
      </div>
    </div>
  );
}
