"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Props {
  /** Placement in the grid. */
  className?: string;
  /** Extra classes for the glass surface itself. */
  tileClassName?: string;
  /** How far the tile leans towards the cursor, in degrees. */
  tilt?: number;
  /** The tile the others unfold from. */
  core?: boolean;
  children: ReactNode;
}

/**
 * One pane of the bento grid. The outer element is moved by the intro
 * animation, the inner one leans towards the cursor, so the two never
 * fight over the same transform.
 */
export default function BentoTile({
  className = "",
  tileClassName = "",
  tilt = 3,
  core = false,
  children,
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap
        .matchMedia()
        .add(
          "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          () => {
            const outer = outerRef.current;
            const tile = tileRef.current;
            if (!outer || !tile) return;

            const rotateX = gsap.quickTo(tile, "rotationX", {
              duration: 0.5,
              ease: "power3",
            });
            const rotateY = gsap.quickTo(tile, "rotationY", {
              duration: 0.5,
              ease: "power3",
            });

            const onMove = (e: PointerEvent) => {
              const box = outer.getBoundingClientRect();
              const x = e.clientX - box.left;
              const y = e.clientY - box.top;
              // The lit rim (.bento-tile::after) follows the cursor.
              tile.style.setProperty("--mx", `${x}px`);
              tile.style.setProperty("--my", `${y}px`);
              rotateY((x / box.width - 0.5) * 2 * tilt);
              rotateX((0.5 - y / box.height) * 2 * tilt);
            };
            const onLeave = () => {
              rotateX(0);
              rotateY(0);
            };

            outer.addEventListener("pointermove", onMove);
            outer.addEventListener("pointerleave", onLeave);
            return () => {
              outer.removeEventListener("pointermove", onMove);
              outer.removeEventListener("pointerleave", onLeave);
            };
          },
        );
    },
    { scope: outerRef, dependencies: [tilt] },
  );

  return (
    <div
      ref={outerRef}
      data-bento={core ? "core" : "tile"}
      className={`perspective-[1100px] ${core ? "z-10" : ""} ${className}`}
    >
      <div ref={tileRef} className={`bento-tile h-full ${tileClassName}`}>
        {children}
      </div>
    </div>
  );
}
