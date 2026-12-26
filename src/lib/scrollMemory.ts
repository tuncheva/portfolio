/**
 * Remembers how far down a page was when the visitor warped away, so the
 * browser's back button returns them to that spot. The browser can't do it
 * alone: it restores the scroll before GSAP has added the pinned chapters'
 * extra height.
 */
const positions = new Map<string, number>();
let traversing = false;

/** Call right before leaving `path` through a link. */
export function rememberScroll(path: string): void {
  positions.set(path, window.scrollY);
  traversing = false;
}

/** Call on popstate: the next page is reached with back or forward. */
export function markTraversal(): void {
  traversing = true;
}

/** Where to put the visitor on `path`; 0 unless they came back to it. */
export function returnPosition(path: string): number {
  return traversing ? (positions.get(path) ?? 0) : 0;
}

/** Call once the position has been restored. */
export function forgetScroll(path: string): void {
  positions.delete(path);
  traversing = false;
}
