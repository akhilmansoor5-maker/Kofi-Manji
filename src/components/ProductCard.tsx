import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Coffee } from "@/lib/content";
import { OrderButton } from "./Order";

export function ProductCard({ coffee }: { coffee: Coffee }) {
  const green = coffee.slug === "green-arabica";
  return (
    <article
      className={`on-colour grid overflow-hidden rounded-3xl text-white sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[auto_1fr] ${
        green ? "bg-leaf" : "bg-court"
      }`}
    >
      <Link
        href={`/our-coffee/${coffee.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/3] sm:aspect-auto lg:aspect-[16/10]"
      >
        <ViewTransition name={`coffee-${coffee.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
            <Image src={coffee.image} alt="" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
          </div>
        </ViewTransition>
      </Link>
      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
        <div>
          <h3 className="title-lg">
            <Link href={`/our-coffee/${coffee.slug}`} className="hover:underline">
              {coffee.name}
            </Link>
          </h3>
          <p className="mt-4 max-w-md">{coffee.summary}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-5">
          <p className="text-xl font-semibold">{coffee.weight}</p>
          <OrderButton tone="light" product={`${coffee.name}, ${coffee.weight}`} />
        </div>
      </div>
    </article>
  );
}
