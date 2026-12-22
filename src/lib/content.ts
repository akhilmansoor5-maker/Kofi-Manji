import type { Metadata } from "next";
import { photos } from "./photos";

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
  { href: "/our-coffee", label: "Coffee" },
  { href: "/our-story", label: "Koraput" },
  { href: "/about", label: "About" },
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
    image: photos.green.src,
    width: photos.green.width,
    height: photos.green.height,
    alt: photos.green.alt,
    summary: "For people who roast. We hull it after you order, so it leaves us fresh out of its parchment.",
    detail:
      "We keep this coffee in its parchment until you order. Larger orders are hulled and graded by machine. Smaller ones are sorted by hand, so we can take out the defects.",
    weight: "30 kg sack",
    cup: null,
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Elevation", origin.elevation],
      ["Process", "Washed. Fermented 42 hours, sun-dried about 12 days"],
      ["Moisture", "11.5% before storage"],
      ["Pack", "30 kg sack"],
    ],
  },
  {
    slug: "roasted-arabica",
    name: "Roasted Arabica",
    kind: "Roasted coffee",
    image: photos.roasted.src,
    width: photos.roasted.width,
    height: photos.roasted.height,
    alt: photos.roasted.alt,
    summary: "The same coffee, roasted by a partner roastery and packed as whole beans.",
    detail:
      "The same coffee from Kudubgram, roasted by a partner roastery and packed as whole beans. Light, medium and dark roasts are still being worked out, so ask us which one is ready.",
    weight: "250 g, whole bean",
    cup: null,
    facts: [
      ["Variety", "Arabica"],
      ["Origin", origin.place],
      ["Roast", "Whole bean. Profiles in development"],
      ["Roasting", "Partner roastery"],
      ["Pack", "250 g"],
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

/** Regional history, from "The Origin of Koraput Coffee". */
export const history = [
  {
    when: "1930s and 40s",
    text: "Coffee is first planted in Koraput, in small experimental plantations during the Jeypore royal period.",
  },
  {
    when: "1958",
    text: "The Odisha Government plants coffee around the Machkund reservoir to hold the soil and protect the watershed.",
  },
  {
    when: "Since then",
    text: "Government support, private growers and local farming families carry it further. Coffee is now an important cash crop for tribal communities in the hills.",
  },
] as const;
