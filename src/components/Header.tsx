"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 border-b border-line bg-white pt-[env(safe-area-inset-top)]"
    >
      <div className="wrap grid h-[4.75rem] grid-cols-[1fr_auto_1fr] items-center sm:h-[5.5rem]">
        <div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="-ml-2 inline-flex min-h-11 items-center px-2 font-semibold lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav className="hidden gap-8 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "py-2 font-semibold underline-offset-8 hover:underline",
                  isCurrent(pathname, item.href) && "underline decoration-2",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <Link href="/" aria-label="Kofi Manji, home" onClick={() => setOpen(false)}>
          <Logo eager />
        </Link>
        <div className="flex justify-end">
          <Link href="/our-coffee" onClick={() => setOpen(false)} className="btn btn-dark min-h-11 px-4 sm:px-5">
            Order
          </Link>
        </div>
      </div>

      <div
        id="site-menu"
        hidden={!open}
        className="on-colour absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-basket text-white sm:h-[calc(100dvh-5.5rem)] lg:hidden"
      >
        <nav className="wrap py-8" aria-label="Mobile">
          <ul>
            {[...nav, { href: "/b2b", label: "For business" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className="flex min-h-16 items-center text-5xl font-bold tracking-tight"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
