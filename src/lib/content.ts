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
export const contact = {
  email: null as string | null,
  phone: null as string | null,
  /** International format, e.g. "+91 ...". While null, every Order button opens the contact page. */
  whatsapp: null as string | null,
  city: "Koraput, Odisha",
  social: [] as Array<{ label: string; href: string }>,
};

/**
 * The partner roastery. Kofi Manji does not run one. Leave null until the
 * partner is confirmed and agrees to be named; the site then says "a partner roastery".
 */
export const roaster = null as { name: string; place: string } | null;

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
  /** Cup note from a real cupping. Null hides it everywhere. */
  cup: string | null;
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
      "The lot stays in parchment until you ask for it. A larger sack is hulled by machine. A smaller one is hulled by hand, so the obvious defects can come out.",
    price: "₹820",
    priceNote: "per kg",
    weight: "30 kg sack",
    cup: null,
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
    summary: "The same Koraput lot, roasted with a partner and bagged at 250 g.",
    detail:
      "Roasted with a partner roastery. Kofi Manji does not run one. The bag is whole bean. Light, medium and dark profiles are being developed; ask on WhatsApp which is available.",
    price: "₹540",
    priceNote: "per 250 g bag",
    weight: "250 g, whole bean",
    cup: null,
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Roast", "Whole bean. Profiles in development"],
      ["Roasting", "Partner roastery"],
      ["Pack", "250 g"],
      ["Price", "₹540"],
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
