import { palette } from "@/lib/palette";

/**
 * The light of a different galaxy: stronger washes than home, tinted
 * with the nova violet-rose that appears nowhere else on the site, plus
 * a tilted galactic band across the sky. Purely decorative.
 */
export default function DesignNebula() {
  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden="true">
      <div
        className="absolute top-[6%] left-1/2 h-[42vh] w-[130vw] -translate-x-1/2 -rotate-6 opacity-[0.11] blur-3xl"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${palette.nova} 30%, ${palette.denim} 55%, ${palette.nova} 75%, transparent 100%)`,
        }}
      />
      <div
        className="absolute top-1/3 -left-1/4 h-[60vh] w-[60vw] rounded-full opacity-[0.1] blur-3xl"
        style={{
          background: `radial-gradient(circle, ${palette.nova} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute -right-1/4 bottom-0 h-[55vh] w-[55vw] rounded-full opacity-[0.08] blur-3xl"
        style={{
          background: `radial-gradient(circle, ${palette.denim} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
