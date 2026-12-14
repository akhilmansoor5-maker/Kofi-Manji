import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForms } from "@/components/ContactForms";
import { InView } from "@/components/InView";
import { PhotoHero } from "@/components/PhotoHero";
import { contact, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Contact",
  "Talk to Kofi Manji about Indian Arabica, café supply and wholesale coffee. Send an enquiry and we will come back to you.",
  "/contact",
);

export default function ContactPage() {
  const details = [
    contact.email ? { label: "Email", value: contact.email, href: `mailto:${contact.email}` } : null,
    contact.phone ? { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` } : null,
    contact.whatsapp
      ? { label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` }
      : null,
  ].filter((detail) => detail !== null);

  return (
    <main id="main">
      <PhotoHero
        compact
        src="/images/hero/drying.jpg"
        alt="Green coffee spread on black sheets in a sunlit drying yard."
        eyebrow="Contact"
        title="Say hello."
        lede="Green coffee, a roast profile, or a question about the lot. All of it starts the same way."
      />

      <InView as="section" className="bg-cream">
        <div className="relative mx-auto grid max-w-[1600px] gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-28">
          <div className="fade-up lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <dl className="space-y-9">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="label text-muted">{detail.label}</dt>
                  <dd className="display mt-3 text-2xl text-forest sm:text-3xl">
                    <a href={detail.href} className="link-underline">
                      {detail.value}
                    </a>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="label text-muted">Where we are</dt>
                <dd className="display mt-3 text-2xl text-forest sm:text-3xl">{contact.city}</dd>
              </div>
              {contact.social.length > 0 ? (
                <div>
                  <dt className="label text-muted">Follow</dt>
                  <dd className="mt-3 flex flex-wrap gap-5">
                    {contact.social.map((channel) => (
                      <a key={channel.href} href={channel.href} className="label link-underline text-forest">
                        {channel.label}
                      </a>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>

            <p className="mt-12 max-w-xs border-t border-forest/15 pt-6 text-[0.95rem] leading-relaxed text-muted">
              Buying for a café, a shelf or a hotel? Use the business form — volumes, grind and delivery
              are quicker to settle in one go.
            </p>
          </div>

          <div className="fade-up border border-ink/10 bg-paper/60 px-5 py-8 sm:px-8 sm:py-10 lg:col-span-7 lg:col-start-6" style={{ ["--d" as string]: "120ms" }}>
            <Suspense fallback={<p className="text-muted">Loading the form…</p>}>
              <ContactForms />
            </Suspense>
          </div>
        </div>
      </InView>
    </main>
  );
}
