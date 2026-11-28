import Image from "next/image";
import Link from "next/link";
import { Bean, BeanField } from "@/components/BeanField";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ArrowLink, WhatsAppButton } from "@/components/Type";
import { coffees, origin } from "@/lib/content";

const figures = [
  { num: "1,400", unit: "m", kicker: "Elevation", label: "At Kudubgram, under shade." },
  { num: "42", unit: "hours", kicker: "Ferment", label: "After the cherry is pulped." },
  { num: "12", unit: "days", kicker: "Drying", label: "On the yard, in the sun." },
  { num: "11.5", unit: "%", kicker: "Moisture", label: "Before the coffee is stored." },
];

export default function HomePage() {
  return (
    <main id="main">
      <HeroCarousel />

      <section className="relative overflow-hidden bg-cream">
        <BeanField />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-28 lg:px-24 lg:py-44">
          <p className="label text-clay">Kofi Manji</p>
          <h2 className="display mt-10 max-w-[16ch] text-[clamp(2.6rem,5.2vw,5rem)] text-forest">
            One company. One village. Two coffees.
          </h2>
          <div className="mt-16 grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-20">
            <p className="text-[1.2rem] leading-[1.7] text-ink">
              Kofi Manji buys Arabica cherry from {origin.producer} in {origin.village},{" "}
              {origin.block}, {origin.district}. The trees stand at about 1,400 metres, under
              silver oak, jackfruit, mango and fig.
            </p>
            <p className="text-[1.2rem] leading-[1.7] text-ink">
              The fruit is washed, fermented and dried at Kofi Manji’s own facility. You can
              buy it green, hulled when you order, or roasted with a partner roastery. The
              collection is called {origin.collection}.
            </p>
          </div>
          <div className="mt-16">
            <ArrowLink href="/about">About the company</ArrowLink>
          </div>
        </div>
      </section>

      <section className="bg-forest-deep text-cream" aria-label="The lot in four figures">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <p className="label text-clay">The lot</p>
          <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.2rem,4vw,3.6rem)]">
            Four figures. The rest is on the sack.
          </h2>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {figures.map((figure, index) => (
              <li
                key={figure.kicker}
                className="relative flex min-h-[17rem] flex-col justify-between overflow-hidden bg-cream px-5 py-6 text-ink transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[19rem] sm:px-6 sm:py-7"
              >
                <Bean className="absolute bottom-16 right-4 w-14 rotate-[16deg] text-clay/25" />
                <div className="relative flex items-center justify-between">
                  <p className="label text-clay">{figure.kicker}</p>
                  <p className="label text-muted">0{index + 1}</p>
                </div>
                <p className="relative font-sans text-[clamp(3.5rem,4.6vw,4.75rem)] font-medium leading-[0.85] tracking-[-0.05em] text-forest tabular-nums">
                  {figure.num}
                  <span className="ml-2 align-top text-[0.34em] font-medium tracking-[0.06em] text-clay">
                    {figure.unit}
                  </span>
                </p>
                <p className="relative max-w-[16rem] text-[1.02rem] leading-snug text-muted">{figure.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream">
        <BeanField />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="max-w-3xl">
            <p className="label text-clay">{origin.collection}</p>
            <h2 className="display mt-6 whitespace-nowrap text-[clamp(1.7rem,4.2vw,4.4rem)] text-forest">
              Two ways to buy it.
            </h2>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-muted">
              The same Koraput lot. Green if you roast it yourself. Roasted if you want it ready for the cup.
            </p>
          </div>

          <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-12">
            {coffees.map((coffee) => (
              <article key={coffee.slug} className="flex flex-col">
                <Link href={`/our-coffee/${coffee.slug}`} className="group block">
                  <div className="relative aspect-[5/4] overflow-hidden bg-sand">
                    <Image
                      src={coffee.image}
                      alt={coffee.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <p className="label mt-8 text-clay">{coffee.kind}</p>
                  <h3 className="display mt-3 text-[clamp(2.2rem,3vw,3.2rem)] text-forest">{coffee.name}</h3>
                  <p className="mt-4 max-w-md text-[1.08rem] leading-relaxed text-muted">{coffee.summary}</p>
                  <span className="label mt-6 inline-flex min-h-11 items-center gap-2 text-forest">
                    Open this coffee
                    <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </span>
                </Link>
                <div className="mt-6">
                  <WhatsAppButton product={coffee.name}>Order on WhatsApp</WhatsAppButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
