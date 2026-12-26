import { asset } from "@/lib/asset";

/**
 * GitHub Pages can't resize images on request, so the workflow makes the
 * copies ahead of time (scripts/pages-images.mjs) and this picks one of them.
 */
export default function pagesImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  return asset(src.replace(/\.\w+$/, `-${width}.webp`));
}
