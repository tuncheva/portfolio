"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { galaxies, galaxyHref } from "@/data/galaxies";
import type { ProjectGalaxy as Galaxy } from "@/lib/types";
import BentoTile from "@/components/bento/BentoTile";
import { constellations } from "@/components/timeline/constellations";
import WarpLink from "@/components/ui/WarpLink";

const GalaxySpiral = dynamic(() => import("./GalaxySpiral"), { ssr: false });

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

/** Lets names like HandTrackingProjects wrap between their words. */
function BreakableName({ name }: { name: string }) {
  return name.split(/(?<=-)|(?<=[a-z])(?=[A-Z])/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

/** One project's galaxy: its spiral of stars, then the details as a bento. */
export default function ProjectGalaxy({ galaxy }: { galaxy: Galaxy }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const Constellation = constellations[galaxy.constellation];
  const [firstShot, ...moreShots] = galaxy.shots ?? [];

  const index = galaxies.findIndex((g) => g.id === galaxy.id);
  const next = galaxies[(index + 1) % galaxies.length];
  const NextConstellation = constellations[next.constellation];

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const grid = gridRef.current;
        if (!grid) return;
        const gridBox = grid.getBoundingClientRect();

        gsap.utils.toArray<HTMLElement>("[data-bento]", grid).forEach((tile) => {
          const box = tile.getBoundingClientRect();
          // Tiles fan out from the middle of the grid.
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

        gsap.utils
          .toArray<SVGGeometryElement>("[data-draw] .c-line", grid)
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
                scrollTrigger: {
                  trigger: line.closest("[data-draw]"),
                  start: "top 80%",
                  once: true,
                },
              },
            );
          });
      });
    },
    { scope: gridRef },
  );

  return (
    <div className="relative" style={{ "--tint": galaxy.tint } as CSSProperties}>
      {/* nebula in the galaxy's own light */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute top-[4%] left-1/2 h-[46vh] w-[130vw] -translate-x-1/2 -rotate-6 bg-[linear-gradient(90deg,transparent,var(--tint)_35%,var(--tint)_70%,transparent)] opacity-[0.09] blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(circle,var(--tint),transparent_70%)] opacity-[0.1] blur-3xl" />
      </div>

      <section className="relative flex min-h-svh flex-col overflow-hidden px-5 py-7 md:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[66svh] [mask-image:linear-gradient(#000_60%,transparent)] md:inset-y-0 md:right-[-20%] md:left-auto md:h-auto md:w-[88%] md:[mask-image:linear-gradient(90deg,transparent_8%,#000_34%),linear-gradient(#000_72%,transparent)] md:[mask-composite:intersect]"
        >
          <GalaxySpiral shape={galaxy.shape} tint={galaxy.tint} />
        </div>

        <div className="relative mx-auto w-full max-w-6xl">
          <WarpLink
            href="/"
            intensity="far"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-stardust/75 transition hover:text-white"
          >
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-1"
            >
              ←
            </span>
            Home galaxy
          </WarpLink>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative mx-auto mt-auto w-full max-w-6xl pb-6 md:my-auto md:pb-0"
        >
          <motion.h1
            variants={item}
            className="max-w-[9.5em] font-display text-[clamp(1.75rem,7.6vw,3rem)] leading-[1.1] font-bold text-white md:text-[clamp(2.6rem,5vw,4.5rem)]"
          >
            <BreakableName name={galaxy.name} />
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 max-w-[32ch] text-lg leading-relaxed text-pretty text-stardust md:text-xl"
          >
            {galaxy.headline}
          </motion.p>
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {galaxy.live && (
              <a
                href={galaxy.live}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-(--tint) px-6 py-3 font-display text-sm font-semibold text-void transition hover:brightness-110"
              >
                Open the live site
              </a>
            )}
            <a
              href={galaxy.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-6 py-3 font-display text-sm font-semibold transition ${
                galaxy.live
                  ? "border border-stardust/35 bg-void/40 text-white hover:border-white"
                  : "bg-(--tint) text-void hover:brightness-110"
              }`}
            >
              View on GitHub
            </a>
          </motion.div>
        </motion.div>
      </section>

      <div
        ref={gridRef}
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-3 px-3 pb-24 md:grid-cols-6 md:px-5"
      >
        <BentoTile tilt={1.5} className="md:col-span-4">
          <div className="flex h-full flex-col justify-between gap-10 p-6 md:p-8">
            <p className="max-w-[58ch] text-lg leading-relaxed text-pretty text-stardust md:text-xl">
              {galaxy.overview}
            </p>
            <div>
              {galaxy.award && (
                <p className="mb-4 text-sm font-semibold text-sun">{galaxy.award}</p>
              )}
              <ul className="flex flex-wrap gap-2" aria-label="Built with">
                {galaxy.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-void-line bg-void/60 px-2.5 py-1 text-sm text-stardust"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-stardust/70">{galaxy.period}</p>
            </div>
          </div>
        </BentoTile>

        <BentoTile tilt={4} className="md:col-span-2">
          <div
            data-draw
            className="flex h-full min-h-64 items-center justify-center bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--tint)_26%,transparent),transparent_70%)] p-4"
          >
            <Constellation aria-hidden="true" className="w-full max-w-72" />
          </div>
        </BentoTile>

        {firstShot && (
          <BentoTile tilt={1} className="md:col-span-6">
            <Image
              {...firstShot}
              alt={firstShot.alt}
              loading="eager"
              sizes="(min-width: 1152px) 1112px, 96vw"
              className="h-auto w-full"
            />
          </BentoTile>
        )}

        {galaxy.features.map((feature) => (
          <BentoTile key={feature.title} className="md:col-span-2">
            <div className="h-full p-6">
              <h2 className="font-display text-base leading-snug font-semibold text-white">
                {feature.title}
              </h2>
              <p className="mt-3 leading-relaxed text-stardust/80">{feature.text}</p>
            </div>
          </BentoTile>
        ))}

        {moreShots.map((shot) => (
          <BentoTile key={shot.src} tilt={1} className="md:col-span-6">
            <Image
              {...shot}
              alt={shot.alt}
              sizes="(min-width: 1152px) 1112px, 96vw"
              className="h-auto w-full"
            />
          </BentoTile>
        ))}

        {/* the door to the next one */}
        <BentoTile tilt={1.5} className="md:col-span-6">
          <WarpLink
            href={galaxyHref(next.id)}
            intensity="far"
            dive={{ tint: next.tint }}
            className="group flex items-center justify-between gap-6 p-6 outline-offset-[-6px] md:p-8"
            style={{
              background: `radial-gradient(70% 160% at 88% 50%, color-mix(in srgb, ${next.tint} 34%, transparent), transparent 75%)`,
            }}
          >
            <span>
              <span className="block text-sm text-stardust/75">Next galaxy</span>
              <span className="mt-2 block font-display text-xl font-bold text-white md:text-3xl">
                <BreakableName name={next.name} />{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
            </span>
            <NextConstellation
              aria-hidden="true"
              className="-my-4 w-24 shrink-0 transition-transform duration-500 group-hover:scale-110 md:w-36"
            />
          </WarpLink>
        </BentoTile>
      </div>
    </div>
  );
}
