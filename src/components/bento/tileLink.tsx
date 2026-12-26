/** Stretches a heading link over its whole tile. */
export const coverLink =
  "after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-sun";

/** The arrow after a tile's link; it moves when the surrounding .group is hovered. */
export function Arrow({ className = "text-coral" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}
    >
      ↗
    </span>
  );
}
