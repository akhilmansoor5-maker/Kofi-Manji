"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Appears once the visitor has scrolled past most of the first screen, so it
 * never sits on top of the hero, its price card or the header's own Order button.
 */
export function WhatsAppDock() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const text = "Hello Kofi Manji, I would like to order coffee.";
  const href = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
    : "/contact";
  const className = cn(
    "label fixed right-4 z-40 inline-flex min-h-12 items-center gap-2 bg-forest px-4 text-cream shadow-lg transition-[background-color,opacity,transform] duration-300 hover:bg-coffee bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-6 sm:px-5 motion-reduce:transition-none",
    shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
  );

  const inner = (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.86-.38h.62c.2 0 .46-.07.72.55.26.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.22-.16.35-.31.54-.16.19-.33.42-.47.56-.16.16-.32.33-.14.64.19.32.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.22.8-.93 1.01-1.25.22-.32.42-.26.7-.16.28.1 1.78.84 2.08.99.3.15.5.22.58.35.07.13.07.75-.17 1.43z" />
      </svg>
      WhatsApp
    </>
  );

  if (contact.whatsapp) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={{ viewTransitionName: "whatsapp-dock" }} tabIndex={shown ? undefined : -1} aria-hidden={shown ? undefined : true}>
        {inner}
      </a>
    );
  }

  return (
    <a href={href} className={className} style={{ viewTransitionName: "whatsapp-dock" }} tabIndex={shown ? undefined : -1} aria-hidden={shown ? undefined : true}>
      {inner}
    </a>
  );
}
