import Link from "next/link";
import { contact, nav } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  const hasDetails = Boolean(contact.email || contact.phone || contact.whatsapp);

  return (
    <footer className="bg-forest-deep pb-20 text-cream">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="border-b border-cream/15 pb-14">
          <p className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">Every bean has an origin.</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" className="h-16" />
            <p className="mt-8 max-w-xs text-lg leading-snug text-sand">
              Every origin has a story. Origin Theory starts in Kudubgram.
            </p>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer">
            <p className="label text-sage">Pages</p>
            <ul className="mt-6 space-y-1">
              {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline inline-flex min-h-10 items-center text-[0.95rem]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="label text-sage">Get in touch</p>
            <ul className="mt-6 space-y-1 text-[0.95rem]">
              {contact.email ? (
                <li>
                  <a href={`mailto:${contact.email}`} className="link-underline inline-flex min-h-10 items-center">
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="link-underline inline-flex min-h-10 items-center"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              <li>
                <Link href="/contact" className="link-underline inline-flex min-h-10 items-center">
                  {hasDetails ? "Send an enquiry" : "Enquiries and wholesale"}
                </Link>
              </li>
              <li>
                <Link href="/b2b" className="link-underline inline-flex min-h-10 items-center">
                  Café and retail supply
                </Link>
              </li>
            </ul>

            {contact.social.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-5">
                {contact.social.map((channel) => (
                  <li key={channel.href}>
                    <a href={channel.href} className="label link-underline inline-flex min-h-10 items-center">
                      {channel.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="label mt-8 text-sage">{contact.city}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="label text-sage">© 2026 Kofi Manji</p>
          <p className="label text-sage">
            Designed by{" "}
            <a
              href="https://akhilmansoor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-cream"
            >
              akhilmansoor.com
            </a>
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="label link-underline inline-flex min-h-10 items-center text-sage">
              Privacy
            </Link>
            <Link href="/terms" className="label link-underline inline-flex min-h-10 items-center text-sage">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
