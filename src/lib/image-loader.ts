/**
 * Static export skips the image optimizer, and in that mode Next leaves
 * `/images/...` unprefixed. GitHub Pages serves this site from /Kofi-Manji,
 * so public files have to include that folder.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("//")) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  if (!base || base === "/" || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
