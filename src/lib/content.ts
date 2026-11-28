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
  whatsapp: null as string | null,
  city: "Koraput, Odisha",
  social: [] as Array<{ label: string; href: string }>,
};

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
    summary: "Held in parchment until an order arrives, then hulled and graded.",
    detail:
      "Dried beans stay in their parchment. Moisture and the store are watched. The parchment comes off when an order is placed — by machine for a larger lot, by hand when the quantity is small, so defective beans can be taken out.",
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Elevation", origin.elevation],
      ["Process", "Washed. Fermented 42 hours, sun-dried about 12 days"],
      ["Moisture", "11.5% before storage"],
      ["Form", "Green, hulled to order"],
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
    summary: "The same Koraput coffee, roasted with a partner. Kofi Manji does not run its own roastery.",
    detail:
      "Roasting is done at an external commercial facility. Three profiles are being developed: a light roast for people who want the origin left in the cup, a medium roast for a balanced cup, and a dark roast for a deeper one. Cup notes and pack sizes are not published yet.",
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Roasting", "Partner roastery. No in-house roasting unit"],
      ["Profiles in development", "Light, medium, dark"],
      ["Process", "Washed"],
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
