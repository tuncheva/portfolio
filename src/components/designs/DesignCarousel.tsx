"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { designs } from "@/data/designs";
import type { Accent, DesignItem } from "@/lib/types";
import { asset } from "@/lib/asset";

const accentChip: Record<Accent, string> = {
  coral: "border-coral/30 bg-coral/10 text-coral",
  denim: "border-denim/30 bg-denim/10 text-denim",
  sun: "border-sun/30 bg-sun/10 text-sun",
};

const navButton =
  "rounded-full border border-void-line bg-void/70 px-4 py-2 font-telemetry text-sm text-stardust/85 transition hover:border-denim hover:text-white";

function coverOf(item: DesignItem) {
  if (item.kind === "single") return item.image;
  if (item.kind === "collection") return item.images[item.cover ?? 0];
  return item.pages[0];
}

interface Props {
  onOpen: (item: DesignItem) => void;
}

/**
 * The design orbit: every artwork travels a circle. The front one shows
 * whole — full artwork, natural aspect, no cropping — while the rest
 * circulate behind it. Arrows, swipe, side-clicks, or the dots bring
 * the next design around; tapping the front one opens the viewer.
 */
export default function DesignCarousel({ onOpen }: Props) {
  const n = designs.length;
  const step = 360 / n;
  // Unbounded counter so the orbit can keep turning in one direction
  // forever without a snap-back at the wrap point.
  const [active, setActive] = useState(0);
  const mod = ((active % n) + n) % n;
  const current = designs[mod];

  const go = (dir: 1 | -1) => setActive((a) => a + dir);
  const goTo = (i: number) =>
    setActive((a) => {
      const m = ((a % n) + n) % n;
      let k = i - m;
      // take the short way around the circle
      if (k > n / 2) k -= n;
      if (k < -n / 2) k += n;
      return a + k;
    });

  return (
    <div className="relative mx-auto mt-10 w-full max-w-6xl">
      {/* the orbit stage */}
      <motion.div
        role="group"
        aria-roledescription="carousel"
        aria-label="Design orbit"
        className="relative flex h-[64vh] min-h-[420px] items-center justify-center overflow-hidden"
        onPanEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {designs.map((item, i) => {
          const phi = ((i - active) * step * Math.PI) / 180;
          const depth = (Math.cos(phi) + 1) / 2; // 1 = front, 0 = back
          const isFront = (((i - active) % n) + n) % n === 0;
          const cover = coverOf(item);

          return (
            <motion.div
              key={item.id}
              className="absolute"
              style={{ zIndex: Math.round(depth * 100) }}
              animate={{
                x: `${Math.sin(phi) * 32}vw`,
                y: `${(1 - depth) * -4}vh`,
                scale: 0.4 + 0.6 * depth,
                opacity: 0.25 + 0.75 * depth,
              }}
              transition={{ type: "spring", stiffness: 110, damping: 20, mass: 0.9 }}
            >
              <button
                type="button"
                onClick={() => (isFront ? onOpen(item) : goTo(i))}
                aria-label={
                  isFront
                    ? `View ${item.title}`
                    : `Bring ${item.title} to the front`
                }
                tabIndex={isFront ? 0 : -1}
                className="block cursor-pointer"
              >
                <img
                  src={asset(cover.src)}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  decoding="async"
                  draggable={false}
                  className="h-auto max-h-[56vh] w-auto max-w-[82vw] rounded-xl border border-void-line object-contain shadow-2xl select-none md:max-w-[36vw]"
                />
              </button>
            </motion.div>
          );
        })}

        {/* side controls */}
        <button
          type="button"
          aria-label="Previous design"
          onClick={() => go(-1)}
          className={`absolute left-1 z-[110] md:left-3 ${navButton}`}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next design"
          onClick={() => go(1)}
          className={`absolute right-1 z-[110] md:right-3 ${navButton}`}
        >
          →
        </button>
      </motion.div>

      {/* the front design's story */}
      <div className="relative z-[110] mx-auto mt-8 max-w-2xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-telemetry text-[0.65rem] tracking-widest uppercase ${accentChip[current.accent]}`}
              >
                {current.category}
              </span>
              {current.period && (
                <span className="font-telemetry text-[0.65rem] tracking-wider text-stardust/60">
                  {current.period}
                </span>
              )}
              {current.kind === "collection" && (
                <span className="font-telemetry text-[0.65rem] text-stardust/60">
                  · {current.images.length} designs
                </span>
              )}
              {current.kind === "newspaper" && (
                <span className="font-telemetry text-[0.65rem] text-stardust/60">
                  · {current.pages.length} pages
                </span>
              )}
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-white md:text-2xl">
              {current.title}
            </h3>
            {current.description && (
              <p className="mt-3 leading-relaxed text-stardust/85">
                {current.description}
              </p>
            )}

            <button
              type="button"
              onClick={() => onOpen(current)}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-void-line bg-void/40 px-5 py-2 font-display text-sm font-medium text-stardust/80 transition hover:border-stardust/35 hover:bg-void/55 hover:text-white"
            >
              View artwork
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>
          </motion.div>
        </AnimatePresence>

        {/* orbit dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {designs.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to ${item.title}`}
              aria-current={i === mod ? "true" : undefined}
              onClick={() => goTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === mod
                  ? "bg-sun glow-sun"
                  : "bg-void-line hover:bg-denim/60"
              }`}
            />
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          {current.title}, design {mod + 1} of {n}
        </p>
      </div>
    </div>
  );
}
