import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Button, WhatsAppButton } from "@/components/Type";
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
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: coffee.price.replace(/\D/g, ""),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative min-h-[62svh] overflow-hidden bg-ink text-cream sm:min-h-[72vh]">
        <ViewTransition name={`coffee-${coffee.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
            <Image src={coffee.image} alt={coffee.alt} fill preload sizes="100vw" className="object-cover" />
          </div>
        </ViewTransition>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,16,0.55)_0%,rgba(28,20,16,0.15)_40%,rgba(28,20,16,0.88)_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[62svh] max-w-[1600px] flex-col justify-end px-5 pb-12 pt-32 sm:min-h-[72vh] sm:px-8 sm:pb-16 lg:px-12">
          <nav aria-label="Breadcrumb">
            <ol className="label flex flex-wrap items-center gap-3 text-sand">
              <li>
                <Link href="/our-coffee" className="link-underline">
                  The coffee
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-cream">{coffee.name}</li>
            </ol>
          </nav>
          <p className="label mt-8 text-sand">{coffee.kind}</p>
          <h1 className="display-xl mt-4 max-w-[12ch] text-[clamp(3rem,8vw,6rem)]">{coffee.name}</h1>
          <p className="mt-6 font-sans text-3xl font-medium tabular-nums sm:text-4xl">
            {coffee.price}
            <span className="ml-2 align-middle text-base font-normal text-sand">{coffee.priceNote}</span>
          </p>
        </div>
      </section>

      <article className="bg-cream">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-muted">{coffee.weight}</p>
            {coffee.cup ? <p className="mt-6 border-l-2 border-clay pl-4 text-[1.15rem] leading-relaxed">{coffee.cup}</p> : null}
            <p className="mt-8 text-[1.1rem] leading-relaxed">{coffee.detail}</p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">
              <WhatsAppButton product={`${coffee.name}, ${coffee.weight}`}>Order on WhatsApp</WhatsAppButton>
              <Button
                href={`/contact?intent=${coffee.slug === "green-arabica" ? "wholesale" : "product"}`}
                tone="outline"
              >
                Enquire about this coffee
              </Button>
            </div>
          </div>
          <dl className="border-t border-ink/15 lg:col-span-6 lg:col-start-7">
            {coffee.facts.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-1 gap-1 border-b border-ink/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <dt className="label text-muted">{label}</dt>
                <dd className="text-[1.02rem] leading-snug">{value}</dd>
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
      <Suspense fallback={<p className="px-5 pt-36 text-muted sm:px-8 lg:px-12">Loading the coffee…</p>}>
        <ProductBody params={params} />
      </Suspense>
    </main>
  );
}
