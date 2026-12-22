import Link from "next/link";
import { contact, nav } from "@/lib/content";
import { Logo } from "./Logo";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="on-colour bg-roast text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:py-20">
        <div>
          <Logo tone="white" className="h-24 sm:h-28" />
          <p className="mt-6 max-w-xs">Every bean has an origin. Every origin has a story.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {[...nav, { href: "/b2b", label: "For business" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          {contact.email ? (
            <li>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </li>
          ) : null}
          {contact.phone ? (
            <li>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={link}>
                {contact.phone}
              </a>
            </li>
          ) : null}
          {contact.social.map((channel) => (
            <li key={channel.href}>
              <a href={channel.href} className={link}>
                {channel.label}
              </a>
            </li>
          ))}
          <li className="flex min-h-11 items-center">{contact.city}</li>
          <li>
            <Link href="/privacy" className={link}>
              Privacy
            </Link>
          </li>
          <li>
            <Link href="/terms" className={link}>
              Terms
            </Link>
          </li>
        </ul>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-[0.95rem] text-white/75">
        <p>© 2026 Kofi Manji</p>
        <p>
          Designed by{" "}
          <a href="https://akhilmansoor.com" target="_blank" rel="noopener noreferrer" className="link">
            akhilmansoor.com
          </a>
        </p>
      </div>
    </footer>
  );
}
