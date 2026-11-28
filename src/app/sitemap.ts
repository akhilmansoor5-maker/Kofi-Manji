import type { MetadataRoute } from "next";
import { coffees, site } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/our-story",
    "/our-coffee",
    ...coffees.map((coffee) => `/our-coffee/${coffee.slug}`),
    "/b2b",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: new Date("2026-11-27"),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
