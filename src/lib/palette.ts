/**
 * Central JS-side palette for canvas, WebGL, and inline-style colors.
 * Keep in sync with the @theme block in src/app/globals.css.
 *
 * Slot names are kept from the original vintage-sunset palette so data
 * files and class names stay stable across palette swaps:
 *   coral = primary / CTA · denim = secondary / links · sun = stars / glow
 * Current values: "Supernova" (amber / rose / gold on warm near-black).
 */
export const palette = {
  void: "#0C0806",
  voidSoft: "#1A120D",
  voidLine: "#322520",
  stardust: "#D8CCC4",
  coral: "#FF9642",
  denim: "#F8B07D",
  sun: "#F4D27A",
  /** Alien light used only in the Design Galaxy (/designs). */
  nova: "#C793C2",
} as const;
