"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { galaxies, galaxyHref } from "@/data/galaxies";
import { constellations } from "@/components/timeline/constellations";
import WarpLink from "@/components/ui/WarpLink";

/**
 * The start screen's way into the project galaxies: pointing at a name swaps
 * the preview above the list, clicking it warps there.
 */
export default function GalaxyPicker() {
  const [activeId, setActiveId] = useState(galaxies[0].id);
  const viewRef = useRef<HTMLDivElement>(null);

  const active = galaxies.find((g) => g.id === activeId) ?? galaxies[0];
  const Constellation = constellations[active.constellation];
  const shot = active.shots?.[0];

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-view]", {
          autoAlpha: 0,
          scale: 1.06,
          duration: 0.45,
          ease: "power2.out",
        });
        const root = viewRef.current;
        gsap.utils.toArray<SVGGeometryElement>(".c-line", root).forEach((line, i) => {
          const length = line.getTotalLength();
          gsap.fromTo(
            line,
            { strokeDasharray: length, strokeDashoffset: length },
            { strokeDashoffset: 0, duration: 0.7, delay: i * 0.03, ease: "power2.out" },
          );
        });
        const stars = gsap.utils.toArray<SVGCircleElement>(".c-star", root);
        if (stars.length) {
          gsap.from(stars, {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.4,
            stagger: 0.015,
            delay: 0.1,
            ease: "back.out(2.5)",
          });
        }
      });
    },
    { scope: viewRef, dependencies: [activeId], revertOnUpdate: true },
  );

  return (
    <div className="flex h-full flex-col p-4 md:p-5">
      <h2 data-rise className="font-display text-sm font-semibold text-white">
        Project galaxies
      </h2>

      {/* Preview. The list below holds the same links, so this one stays
          out of the tab order and the accessibility tree. */}
      <WarpLink
        href={galaxyHref(active.id)}
        intensity="far"
        dive={{ tint: active.tint }}
        tabIndex={-1}
        aria-hidden="true"
        className="group relative mt-3 block min-h-40 flex-1 overflow-hidden rounded-xl bg-void md:min-h-72 lg:min-h-28"
      >
        <div ref={viewRef} data-fade className="absolute inset-0">
          <div
            data-view
            className="absolute inset-0"
            style={{
              background: `radial-gradient(75% 90% at 50% 50%, color-mix(in srgb, ${active.tint} 34%, transparent), transparent 75%)`,
            }}
          >
            {shot ? (
              <Image
                src={shot.src}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 1024px) 420px, 92vw"
                className="object-cover object-left-top"
              />
            ) : (
              <Constellation className="absolute inset-0 m-auto h-full max-w-full py-2" />
            )}
          </div>
        </div>
        <span
          className="absolute right-2.5 bottom-2.5 rounded-full px-3.5 py-1.5 font-display text-xs font-semibold text-void transition group-hover:brightness-110"
          style={{ backgroundColor: active.tint }}
        >
          Warp there <span aria-hidden="true">↗</span>
        </span>
      </WarpLink>

      <ul className="mt-2">
        {galaxies.map((galaxy) => {
          const isActive = galaxy.id === active.id;
          return (
            <li
              key={galaxy.id}
              data-rise
              className="border-b border-void-line/80 last:border-b-0"
            >
              <WarpLink
                href={galaxyHref(galaxy.id)}
                intensity="far"
                dive={{ tint: galaxy.tint }}
                onPointerEnter={() => setActiveId(galaxy.id)}
                onFocus={() => setActiveId(galaxy.id)}
                className="group flex min-h-11 items-center gap-3 rounded-md px-1 outline-offset-2 lg:min-h-0 lg:py-[clamp(0.35rem,1.05svh,0.7rem)]"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full transition duration-300 ${
                    isActive ? "scale-125" : "scale-75 opacity-55"
                  }`}
                  style={{
                    backgroundColor: galaxy.tint,
                    boxShadow: isActive ? `0 0 12px 2px ${galaxy.tint}` : undefined,
                  }}
                />
                <span
                  className={`truncate text-sm font-semibold transition ${
                    isActive ? "translate-x-0.5 text-white" : "text-stardust/80"
                  }`}
                >
                  {galaxy.name}
                </span>
                <span className="ml-auto shrink-0 text-xs text-stardust/60">
                  {galaxy.field}
                </span>
              </WarpLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
