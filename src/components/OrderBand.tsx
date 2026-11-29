import { WhatsAppButton } from "@/components/Type";

export function OrderBand() {
  return (
    <section className="bg-clay text-cream" aria-label="Order on WhatsApp">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="max-w-xl">
          <p className="label text-sand">Order</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">The lot is for sale.</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-sand">
            Green Arabica in a 30 kg sack, or roasted Arabica in a 250 g bag. Say which one on WhatsApp.
          </p>
        </div>
        <WhatsAppButton tone="light">Order on WhatsApp</WhatsAppButton>
      </div>
    </section>
  );
}
