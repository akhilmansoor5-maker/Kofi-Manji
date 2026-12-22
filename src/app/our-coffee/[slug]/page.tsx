import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderButton } from "@/components/Order";
import { coffeeBySlug, coffees, pageMeta, site } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return coffees.map((coffee) => ({ slug: coffee.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const coffee = coffeeBySlug(slug);
  if (!coffee) return { title: "Coffee" };
  return pageMeta(coffee.name, coffee.summary, `/our-coffee/${coffee.slug}`);
}

async function ProductBody({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const coffee = coffeeBySlug(slug);
  if (!coffee) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Kofi Manji ${coffee.name}`,
    description: coffee.detail,
    image: new URL(coffee.image, site.url).toString(),
    brand: { "@type": "Brand", name: "Kofi Manji" },
    category: coffee.kind,
    countryOfOrigin: "IN",
  };

  const green = coffee.slug === "green-arabica";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="wrap grid gap-10 pb-20 pt-6 sm:pt-10 lg:grid-cols-2 lg:gap-16 lg:pb-28">
        <ViewTransition name={`coffee-${coffee.slug}`} share="morph" default="none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist lg:aspect-square">
            <Image src={coffee.image} alt={coffee.alt} fill preload sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
          </div>
        </ViewTransition>
        <div>
          <Link href="/our-coffee" className="link inline-flex min-h-11 items-center">
            All coffee
          </Link>
          <h1 className="title-xl mt-3 lg:text-[clamp(3rem,5vw,4.75rem)]">{coffee.name}</h1>
          <p className="mt-4 text-xl font-semibold">{coffee.weight}</p>
          {coffee.cup ? <p className="lede mt-6">{coffee.cup}</p> : null}
          <p className="lede mt-6">{coffee.detail}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OrderButton product={`${coffee.name}, ${coffee.weight}`} />
            <Link href={`/contact?intent=${green ? "wholesale" : "product"}`} className="btn btn-line">
              Ask a question
            </Link>
          </div>
          <dl className="mt-12 border-t border-line">
            {coffee.facts.map(([label, value]) => (
              <div key={label} className="grid gap-x-4 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<Params> }) {
  return (
    <main id="main">
      <Suspense fallback={<p className="wrap py-20">Loading the coffee…</p>}>
        <ProductBody params={params} />
      </Suspense>
    </main>
  );
}
