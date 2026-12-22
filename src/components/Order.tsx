import Link from "next/link";
import { contact } from "@/lib/content";
import { cn } from "@/lib/cn";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.86-.38h.62c.2 0 .46-.07.72.55.26.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.22-.16.35-.31.54-.16.19-.33.42-.47.56-.16.16-.32.33-.14.64.19.32.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.22.8-.93 1.01-1.25.22-.32.42-.26.7-.16.28.1 1.78.84 2.08.99.3.15.5.22.58.35.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

export function whatsappHref(message: string) {
  return contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    : null;
}

/**
 * Opens WhatsApp with the order written out. Until a number is set in
 * content.ts it goes to the enquiry form and says so.
 */
export function OrderButton({
  product,
  tone = "dark",
  className,
}: {
  product?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const href = whatsappHref(
    product ? `Hello Kofi Manji, I would like to buy ${product}.` : "Hello Kofi Manji, I would like to buy your coffee.",
  );
  const classes = cn("btn", tone === "light" ? "btn-light" : "btn-dark", className);

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        <WhatsAppIcon />
        Order on WhatsApp
      </a>
    );
  }
  return (
    <Link href="/contact" className={classes}>
      Order this coffee
    </Link>
  );
}
