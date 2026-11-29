import type { Metadata } from "next";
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
      price: coffee.slug === "green-arabica" ? "820" : "540",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 lg:px-12">
        <ol className="label flex flex-wrap items-center gap-3 text-muted">
          <li>
            <Link href="/our-coffee" className="link-underline">
              The coffee
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-forest">{coffee.name}</li>
        </ol>
      </nav>

      <article className="mx-auto grid max-w-[1400px] items-start gap-12 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
        <div className="group relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[4/5] lg:col-span-7">
          <Image
            src={coffee.image}
            alt={coffee.alt}
            fill
            preload
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="label text-clay">{coffee.kind}</p>
          <h1 className="display mt-4 text-[clamp(2.8rem,5vw,4.6rem)] text-forest">{coffee.name}</h1>
          <p className="mt-6 font-sans text-4xl font-medium tabular-nums text-forest">
            {coffee.price}
            <span className="ml-2 align-middle text-base font-normal text-muted">{coffee.priceNote}</span>
          </p>
          <p className="mt-2 text-muted">{coffee.weight}</p>
          <p className="mt-6 border-l-2 border-clay pl-4 text-[1.08rem] leading-relaxed">{coffee.cup}</p>
          <p className="mt-6 text-[1.125rem] leading-relaxed">{coffee.detail}</p>
          <dl className="mt-10 border-t border-ink/15">
            {coffee.facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-1 gap-1 border-b border-ink/15 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="label text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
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
      </article>
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<Params> }) {
  return (
    <main id="main">
      <Suspense
        fallback={<p className="px-5 pt-36 text-muted sm:px-8 lg:px-12">Loading the coffee…</p>}
      >
        <ProductBody params={params} />
      </Suspense>
    </main>
  );
}
