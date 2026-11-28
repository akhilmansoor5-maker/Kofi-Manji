import Link from "next/link";
import { contact } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index?: string;
}) {
  return (
    <p className={cn("label flex items-center gap-4", className)}>
      {index ? <span className="text-clay">{index}</span> : null}
      <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group label inline-flex min-h-11 items-center gap-3", className)}>
      <span className="link-underline">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </Link>
  );
}

export function Button({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light" | "outline" | "outlineLight";
  className?: string;
}) {
  const tones = {
    dark: "bg-forest text-cream hover:bg-coffee",
    light: "bg-cream text-forest hover:bg-sand",
    outline: "border border-forest/35 text-forest hover:bg-forest hover:text-cream",
    outlineLight: "border border-cream/40 text-cream hover:bg-cream hover:text-forest",
  } as const;

  return (
    <Link
      href={href}
      className={cn(
        "label inline-flex min-h-12 w-full items-center justify-center px-7 transition-colors duration-300 sm:w-auto",
        tones[tone],
        className,
      )}
    >
      {children}
    </Link>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.86-.38h.62c.2 0 .46-.07.72.55.26.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.22-.16.35-.31.54-.16.19-.33.42-.47.56-.16.16-.32.33-.14.64.19.32.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.22.8-.93 1.01-1.25.22-.32.42-.26.7-.16.28.1 1.78.84 2.08.99.3.15.5.22.58.35.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

export function WhatsAppButton({
  children,
  product,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  product?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const text = product
    ? `Hello Kofi Manji, I would like to buy ${product}.`
    : "Hello Kofi Manji, I would like to buy your coffee.";
  const external = Boolean(contact.whatsapp);
  const href = external
    ? `https://wa.me/${contact.whatsapp!.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
    : "/contact";
  const classes = cn(
    "label inline-flex min-h-12 w-full items-center justify-center gap-3 px-7 transition-colors duration-300 sm:w-auto",
    tone === "light" ? "bg-cream text-forest hover:bg-sand" : "bg-forest text-cream hover:bg-coffee",
    className,
  );
  const inner = (
    <>
      <WhatsAppIcon />
      {children}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
