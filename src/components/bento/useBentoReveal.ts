"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Tiles further down a page: each one unfolds from the middle of its grid as
 * it scrolls into view, and constellations marked [data-draw] draw themselves.
 */
export function useBentoReveal(gridRef: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const grid = gridRef.current;
        if (!grid) return;
        const gridBox = grid.getBoundingClientRect();

        gsap.utils.toArray<HTMLElement>("[data-bento]", grid).forEach((tile) => {
          const box = tile.getBoundingClientRect();
          const x =
            (gridBox.left + gridBox.width / 2 - (box.left + box.width / 2)) * 0.45;
          gsap.from(tile, {
            x,
            y: 70,
            scale: 0.8,
            autoAlpha: 0,
            duration: 0.9,
            ease: "back.out(1.15)",
            scrollTrigger: { trigger: tile, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-draw]", grid).forEach((drawing) => {
          gsap.utils
            .toArray<SVGGeometryElement>(".c-line", drawing)
            .forEach((line, i) => {
              const length = line.getTotalLength();
              gsap.fromTo(
                line,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                  strokeDashoffset: 0,
                  duration: 1.3,
                  delay: 0.35 + i * 0.07,
                  ease: "power2.inOut",
                  scrollTrigger: { trigger: drawing, start: "top 80%", once: true },
                },
              );
            });
        });
      });
    },
    { scope: gridRef },
  );
}
