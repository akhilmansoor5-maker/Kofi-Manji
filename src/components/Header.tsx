"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, nav } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

/** Pages that open on a full-bleed photograph, so the bar starts light. */
const DARK_HEROES = new Set(["/", "/about", "/our-story", "/our-coffee", "/contact"]);

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onDark =
    (DARK_HEROES.has(pathname) || pathname.startsWith("/our-coffee/")) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,color] duration-500",
          scrolled && !open
            ? "border-b border-ink/10 bg-cream/90 text-ink backdrop-blur-md"
            : "border-b border-transparent",
          onDark ? "text-cream" : "text-ink",
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-[1600px] items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:gap-8 sm:px-8 lg:h-20 lg:px-12">
          <Link href="/" aria-label="Kofi Manji, home" className="relative z-10 shrink-0">
            <Logo eager tone={onDark ? "light" : "ink"} />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "label link-underline py-1",
                  isCurrent(pathname, item.href) && "text-clay",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={
                contact.whatsapp
                  ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Kofi Manji, I would like to order coffee.")}`
                  : "/contact"
              }
              {...(contact.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "label hidden min-h-11 items-center border px-5 transition-colors sm:inline-flex",
                onDark
                  ? "border-cream/40 text-cream hover:bg-cream hover:text-forest"
                  : "border-forest/30 text-forest hover:bg-forest hover:text-cream",
              )}
            >
              Order
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="relative z-10 -mr-2 inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
            >
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-[3px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-[3px] -rotate-45",
                )}
              />
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-forest px-5 pb-10 pt-28 text-cream sm:px-8 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-cream/15">
                <Link
                  href={item.href}
                  className="display flex min-h-16 items-center py-4 text-5xl"
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label text-sage">Odisha, India</p>
          <a
            href={
              contact.whatsapp
                ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Kofi Manji, I would like to order coffee.")}`
                : "/contact"
            }
            {...(contact.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="label mt-5 inline-flex min-h-12 items-center bg-cream px-6 text-forest"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
