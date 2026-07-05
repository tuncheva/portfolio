"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { palette } from "@/lib/palette";

/** Companion offset so the star sits beside the OS arrow, never under it. */
const OFFSET_X = 12;
const OFFSET_Y = 14;
/** Follow strength — higher hugs the cursor tighter, lower drifts dreamier. */
const FOLLOW = 10;

/**
 * A single small star that glides after the cursor — smooth lag, gentle
 * twinkle, slow shimmer rotation. Desktop (fine-pointer) only.
 */
export default function StarCursor() {
  const starRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = starRef.current;
    if (!el) return;

    let raf = 0;
    let last = performance.now();
    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let seen = false;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX + OFFSET_X;
      targetY = e.clientY + OFFSET_Y;
      if (!seen) {
        // First contact: appear in place instead of flying in from a corner.
        seen = true;
        x = targetX;
        y = targetY;
        el.style.opacity = "1";
      }
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    const onEnter = () => {
      if (seen) el.style.opacity = "1";
    };
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Frame-rate-independent easing toward the cursor.
      const k = 1 - Math.exp(-FOLLOW * dt);
      x += (targetX - x) * k;
      y += (targetY - y) * k;

      const t = now / 1000;
      const pulse = 1 + 0.08 * Math.sin(t * 2.4);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${(t * 9) % 360}deg) scale(${pulse})`;

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={starRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 hidden opacity-0 transition-opacity duration-300 md:block"
      style={{ willChange: "transform" }}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill={palette.sun}
        style={{ filter: "drop-shadow(0 0 4px rgba(244, 210, 122, 0.9))" }}
      >
        <path d="M12 0 C13.2 7.8 16.2 10.8 24 12 C16.2 13.2 13.2 16.2 12 24 C10.8 16.2 7.8 13.2 0 12 C7.8 10.8 10.8 7.8 12 0 Z" />
      </svg>
    </div>
  );
}
