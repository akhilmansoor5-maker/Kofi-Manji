import Image from "next/image";
import { WhatsAppButton } from "@/components/Type";

export function OrderBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream" aria-label="Order on WhatsApp">
      <Image
        src="/images/hero/beans.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/55" />
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="label text-sand">Order</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">The lot is for sale.</h2>
          <p className="mt-5 max-w-lg text-[1.08rem] leading-relaxed text-sand">
            Green Arabica in a 30 kg sack, or roasted Arabica in a 250 g bag. Say which one on WhatsApp.
          </p>
        </div>
        <WhatsAppButton tone="light">Order on WhatsApp</WhatsAppButton>
      </div>
    </section>
  );
}
