import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForms } from "@/components/ContactForms";
import { contact, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Contact",
  "Order Koraput Arabica, or ask Kofi Manji about café supply and green coffee.",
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
    <main id="main" className="wrap grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:pb-28">
      <div>
        <h1 className="title-xl">Say hello</h1>
        <p className="lede mt-6 max-w-md">Order a bag, ask for a sack of green coffee, or just ask us something.</p>
        <dl className="mt-10 space-y-5">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="font-semibold">{detail.label}</dt>
              <dd>
                <a href={detail.href} className="link">
                  {detail.value}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="font-semibold">Where we are</dt>
            <dd>{contact.city}</dd>
          </div>
        </dl>
      </div>
      <div className="rounded-3xl bg-mist p-5 sm:p-10">
        <Suspense fallback={<p>Loading the form…</p>}>
          <ContactForms />
        </Suspense>
      </div>
    </main>
  );
}
