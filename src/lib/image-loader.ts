/**
 * Static export skips the image optimizer, and in that mode Next leaves
 * `/images/...` unprefixed. GitHub Pages serves this site from /Kofi-Manji,
 * so public files have to include that folder.
 *
 * Every photograph in public/images has two WebP companions made from the
 * original JPEG: `name.webp` at full size and `name-w640.webp` for small
 * screens. Make both when you add a photo, e.g.
 *   ffmpeg -i x.jpg -c:v libwebp -quality 80 x.webp
 *   ffmpeg -i x.jpg -vf scale=640:-2 -c:v libwebp -quality 78 x-w640.webp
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
  let path = src.startsWith("/") ? src : `/${src}`;
  if (path.startsWith("/images/") && path.endsWith(".jpg")) {
    path = path.replace(/\.jpg$/, width <= 640 ? "-w640.webp" : ".webp");
  }
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  const withBase = !base || base === "/" || path.startsWith(`${base}/`) ? path : `${base}${path}`;
  // Static files ignore the query; Next requires the URL to vary with width.
  return `${withBase}?w=${width}`;
}
