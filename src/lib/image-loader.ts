/**
 * Static export skips the image optimizer, and in that mode Next leaves
 * `/images/...` unprefixed. GitHub Pages serves this site from /Kofi-Manji,
 * so public files have to include that folder.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("//")) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  const withBase = !base || base === "/" || path.startsWith(`${base}/`) ? path : `${base}${path}`;
  // Static export serves originals; width is part of Next's loader contract.
  return `${withBase}?w=${width}`;
}
