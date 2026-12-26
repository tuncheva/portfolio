/**
 * Address of a file in /public. Next.js adds the site's base path to links
 * and scripts but not to these, so files used outside `next/link` need it.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
