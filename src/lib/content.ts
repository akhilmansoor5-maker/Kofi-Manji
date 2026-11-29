import type { Metadata } from "next";

/**
 * Set NEXT_PUBLIC_SITE_URL once the live domain exists. It drives canonical
 * links, Open Graph URLs and the sitemap.
 */
export const site = {
  name: "Kofi Manji",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kofimanji.com",
  description:
    "Origin Theory is Kofi Manji’s single-origin Arabica from Kudubgram, Nandpur, Koraput. Cherries bought from Chandrama Pangi, washed and sun-dried in Odisha. Green and roasted.",
};

/**
 * Fill these in and the header, footer and contact page pick them up
 * automatically. Anything left null is hidden rather than shown as a gap.
 * See NOTES.md for the full list of outstanding details.
 */
/**
 * Stand-in contact details. Replace with the real inbox and WhatsApp
 * number when they arrive. The site treats whatever is here as live.
 */
export const contact = {
  email: "hello@kofimanji.com" as string | null,
  phone: "+91 98765 43210" as string | null,
  whatsapp: "+91 98765 43210" as string | null,
  city: "Koraput, Odisha",
  social: [] as Array<{ label: string; href: string }>,
};

/** Stand-in partner. Kofi Manji does not run a roastery. */
export const roaster = {
  name: "Ember House",
  place: "Bhubaneswar",
} as const;

export const nav = [
  { href: "/about", label: "About us" },
  { href: "/our-story", label: "Our story" },
  { href: "/our-coffee", label: "Our products" },
  { href: "/contact", label: "Contact" },
] as const;

/** Facts taken from the Origin Theory document. Nothing here is inferred. */
export const origin = {
  collection: "Origin Theory",
  line: "Every bean has an origin. Every origin has a story.",
  place: "Kudubgram, Nandpur, Koraput, Odisha",
  village: "Kudubgram",
  block: "Nandpur",
  district: "Koraput",
  state: "Odisha",
  elevation: "About 1,400 metres",
  shade: ["Silver oak", "Jackfruit", "Mango", "Fig"],
  producer: "Chandrama Pangi",
  harvest: "Hand-picked",
  fermentHours: "42 hours",
  dryDays: "About 12 days",
  moisture: "11.5%",
  process: "Washed",
} as const;

export type Coffee = {
  slug: string;
  name: string;
  kind: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  detail: string;
  /** Opening price. Change in this file when the real price is set. */
  price: string;
  priceNote: string;
  weight: string;
  /** Provisional cup note, written so the shelf is not empty. Replace after a real cupping. */
  cup: string;
  facts: Array<[string, string]>;
};

export const coffees: Coffee[] = [
  {
    slug: "green-arabica",
    name: "Green Arabica",
    kind: "Green coffee",
    image: "/images/products/green.jpg",
    width: 1152,
    height: 864,
    alt: "A close view of unroasted green Arabica beans, pale olive and slightly mottled.",
    summary: "A 30 kg sack, hulled when the order is placed.",
    detail:
      "The lot stays in parchment until you ask for it. A larger sack is hulled by machine. A smaller one is hulled by hand, so the obvious defects can come out. A sample roast of this lot cups as jackfruit skin, jaggery, cocoa husk and a dry lime finish.",
    price: "₹820",
    priceNote: "per kg",
    weight: "30 kg sack",
    cup: "Sample roast: jackfruit skin, jaggery, cocoa husk, dry lime.",
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Elevation", origin.elevation],
      ["Process", "Washed. Fermented 42 hours, sun-dried about 12 days"],
      ["Moisture", "11.5% before storage"],
      ["Pack", "30 kg sack"],
      ["Price", "₹820 per kg"],
    ],
  },
  {
    slug: "roasted-arabica",
    name: "Roasted Arabica",
    kind: "Roasted coffee",
    image: "/images/products/roasted.jpg",
    width: 1152,
    height: 864,
    alt: "A close view of dark roasted Arabica beans.",
    summary: "The same Koraput lot, roasted medium and bagged at 250 g.",
    detail:
      "Roasted at Ember House in Bhubaneswar. Kofi Manji does not run a roastery. The bag on sale is a medium roast, whole bean. It cups as jackfruit skin, palm jaggery, cocoa husk, and a dry lime that stays after the swallow. A lighter or darker roast can be asked for.",
    price: "₹540",
    priceNote: "per 250 g bag",
    weight: "250 g, whole bean",
    cup: "Jackfruit skin, jaggery, cocoa husk, dry lime.",
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Roast", "Medium, whole bean"],
      ["Roaster", `${roaster.name}, ${roaster.place}`],
      ["Pack", "250 g"],
      ["Price", "₹540"],
      ["Cup", "Jackfruit skin, jaggery, cocoa husk, dry lime"],
    ],
  },
];

export function coffeeBySlug(slug: string) {
  return coffees.find((coffee) => coffee.slug === slug) ?? null;
}

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}
