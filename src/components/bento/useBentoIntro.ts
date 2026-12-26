"use client";

import type { RefObject } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "@/lib/gsap";
import { returnPosition } from "@/lib/scrollMemory";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
}

/**
 * The start screen assembling itself: a distant star flares, becomes the
 * portrait, and the other tiles unfold from behind it. On small screens the
 * tiles rise one by one as they scroll into view instead.
 *
 * Markup contract, inside `rootRef`:
 *   [data-bento="core"] the portrait · [data-bento="tile"] everything else
 *   [data-flare] the star · [data-after] shown once the grid is in place
 *   [data-split] text revealed line by line · [data-rise] / [data-fade]
 *   [data-sun] spins up from nothing
 */
export function useBentoIntro(rootRef: RefObject<HTMLElement | null>, ready: boolean) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const core = root.querySelector<HTMLElement>('[data-bento="core"]');
      const tiles = gsap.utils.toArray<HTMLElement>('[data-bento="tile"]', root);
      const flare = root.querySelector<HTMLElement>("[data-flare]");
      const after = gsap.utils.toArray<HTMLElement>("[data-after]", root);
      if (!core || !flare) return;

      // Headed for a section further down (/#journey, or back to where they
      // left off): don't play the opening scene over it.
      if (ready && (window.location.hash || returnPosition("/") > 0)) return;

      gsap.matchMedia().add(
        {
          still: "(prefers-reduced-motion: reduce)",
          wide: "(min-width: 1024px)",
          narrow: "(max-width: 1023px)",
        },
        (context) => {
          const { still, wide } = context.conditions as {
            still: boolean;
            wide: boolean;
          };

          // Wait behind the preloader.
          if (!ready) {
            gsap.set([core, ...tiles, ...after], { autoAlpha: 0 });
            return;
          }
          if (still) {
            gsap.fromTo(
              [core, ...tiles, ...after],
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.5 },
            );
            return;
          }

          const splits: SplitText[] = [];

          /** What happens inside a tile once it has landed. */
          const reveal = (tile: HTMLElement) => {
            const tl = gsap.timeline();
            tile.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
              const split = SplitText.create(el, { type: "lines", mask: "lines" });
              splits.push(split);
              tl.from(
                split.lines,
                {
                  yPercent: 110,
                  duration: 0.8,
                  stagger: 0.09,
                  ease: "power3.out",
                  onComplete: () => split.revert(),
                },
                0,
              );
            });
            const rise = tile.querySelectorAll("[data-rise]");
            if (rise.length) {
              tl.from(
                rise,
                { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.045, ease: "power2.out" },
                0.05,
              );
            }
            const fade = tile.querySelectorAll("[data-fade]");
            if (fade.length) tl.from(fade, { autoAlpha: 0, duration: 0.9 }, 0);
            const sun = tile.querySelectorAll("[data-sun]");
            if (sun.length) {
              tl.from(
                sun,
                { scale: 0, rotation: -140, duration: 1.1, ease: "back.out(1.6)" },
                0.25,
              );
            }
            return tl;
          };

          const coreBox = core.getBoundingClientRect();
          const coreX = coreBox.left + coreBox.width / 2;
          const coreY = coreBox.top + coreBox.height / 2;
          // On wide screens the portrait first appears in the middle.
          const start = wide
            ? { x: window.innerWidth / 2 - coreX, y: window.innerHeight / 2 - coreY }
            : { x: 0, y: 0 };

          const tl = gsap.timeline();
          gsap.set(flare, { left: coreX + start.x, top: coreY + start.y });

          tl.fromTo(
            flare,
            { scale: 0, autoAlpha: 1 },
            { scale: 1, duration: 0.5, ease: "power2.in" },
          )
            .fromTo(
              core,
              { ...start, scale: 0.02, autoAlpha: 0 },
              { scale: wide ? 1.12 : 1, autoAlpha: 1, duration: 0.75, ease: "expo.out" },
              0.42,
            )
            .to(flare, { scale: 2.4, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 0.45);

          if (wide) {
            tl.addLabel("unfold", 1.05).to(
              core,
              { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.inOut" },
              "unfold",
            );
            tiles.forEach((tile, i) => {
              const box = tile.getBoundingClientRect();
              const at = `unfold+=${0.12 + i * 0.05}`;
              tl.fromTo(
                tile,
                {
                  x: coreX - (box.left + box.width / 2),
                  y: coreY - (box.top + box.height / 2),
                  scale: 0.12,
                },
                { x: 0, y: 0, scale: 1, duration: 0.9, ease: "back.out(1.15)" },
                at,
              )
                .fromTo(tile, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, at)
                .add(reveal(tile), `${at}+=0.5`);
            });
          } else {
            tiles.forEach((tile) => {
              gsap.set(tile, { autoAlpha: 0 });
              gsap
                .timeline({
                  // Tiles already on screen wait for the portrait.
                  delay: tile.getBoundingClientRect().top < window.innerHeight ? 0.75 : 0,
                  scrollTrigger: { trigger: tile, start: "top 92%", once: true },
                })
                .fromTo(
                  tile,
                  { y: 56, scale: 0.92, autoAlpha: 0 },
                  { y: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: "back.out(1.2)" },
                )
                .add(reveal(tile), 0.2);
            });
          }

          tl.fromTo(
            after,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.8 },
            wide ? "unfold+=1.3" : 1.2,
          );

          return () => splits.forEach((split) => split.revert());
        },
      );
    },
    { scope: rootRef, dependencies: [ready], revertOnUpdate: true },
  );
}
