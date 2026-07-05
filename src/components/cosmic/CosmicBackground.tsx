"use client";

import dynamic from "next/dynamic";
import ShootingStars from "./ShootingStars";
import { palette } from "@/lib/palette";

// WebGL scene is client-only; never render it on the server.
const Starfield = dynamic(() => import("./Starfield"), { ssr: false });

/**
 * The layered deep-space backdrop, fixed behind all content:
 *   1. R3F GPU starfield (three parallax depth bands)
 *   2. Soft nebula tints in the brand colors
 *   3. 2D canvas shooting stars
 */
export default function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* dimmed so foreground cards and text always win the contrast fight */}
      <div className="absolute inset-0 opacity-75">
        <Starfield />
      </div>

      {/* Nebula tints — barely-there washes of denim, coral and sun */}
      <div
        className="absolute -top-1/4 -left-1/4 h-[70vh] w-[70vw] rounded-full opacity-[0.07] blur-3xl"
        style={{
          background: `radial-gradient(circle, ${palette.denim} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute -right-1/4 top-1/3 h-[60vh] w-[60vw] rounded-full opacity-[0.05] blur-3xl"
        style={{
          background: `radial-gradient(circle, ${palette.coral} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute -bottom-1/4 left-1/4 h-[50vh] w-[50vw] rounded-full opacity-[0.04] blur-3xl"
        style={{
          background: `radial-gradient(circle, ${palette.sun} 0%, transparent 70%)`,
        }}
      />

      <ShootingStars />
    </div>
  );
}
