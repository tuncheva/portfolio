"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useExperience } from "@/components/providers/ExperienceProvider";
import WarpLink from "@/components/ui/WarpLink";
import { site } from "@/data/site";
import { timeline } from "@/data/timeline";
import { palette } from "@/lib/palette";
import type { AchievementEntry } from "@/lib/types";
import BentoTile from "./BentoTile";
import GalaxyPicker from "./GalaxyPicker";
import { useBentoIntro } from "./useBentoIntro";

const SUN_RAYS = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);

const awards = timeline.filter(
  (e): e is AchievementEntry => e.kind === "achievement",
);

/** The three posters fanned out on the Design Galaxy tile, back to front. */
const POSTERS = [
  {
    src: "/images/designs/poster-mental-health.jpg",
    pose: "-rotate-12 -translate-x-[78%] group-hover:-translate-x-[98%] group-hover:-rotate-[16deg]",
  },
  {
    src: "/images/designs/valentines/valentine-06.jpg",
    pose: "rotate-12 -translate-x-[22%] group-hover:-translate-x-[2%] group-hover:rotate-[16deg]",
  },
  {
    src: "/images/designs/poster-christmas.jpg",
    pose: "-translate-x-1/2 group-hover:-translate-y-2",
  },
];

const PROFILES = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
];

const CVS = [
  { label: "CV", href: site.cvPath, lang: "en" },
  { label: "CV in Bulgarian", href: site.cvPathBg, lang: "bg" },
];

const quietLink =
  "rounded-sm text-sm text-stardust/75 transition hover:text-white";

/** next/link rather than <a>: plain hash links leave history entries Next.js
    can't return to, which breaks the back button. */
const SECTIONS = [
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/** Stretches a heading link over its whole tile. */
const coverLink =
  "after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-sun";

/** The start screen: a bento grid in front of the stars. */
export default function BentoHero() {
  const rootRef = useRef<HTMLElement>(null);
  const { ready } = useExperience();
  useBentoIntro(rootRef, ready);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-x-clip px-3 pt-3 pb-4 md:px-5"
    >
      {/* the star the portrait is born from */}
      <div
        data-flare
        aria-hidden="true"
        className="pointer-events-none invisible fixed z-20 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, #fff 0%, ${palette.sun} 9%, rgba(255,150,66,0.35) 26%, transparent 68%)`,
        }}
      />

      <div className="grid w-full max-w-[1640px] grid-cols-1 gap-3 md:grid-cols-6 lg:h-[clamp(620px,calc(100svh-76px),1000px)] lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1.3fr)_minmax(0,1fr)_auto]">
        {/* name bar */}
        <BentoTile tilt={0} className="md:col-span-6 lg:col-span-12">
          <div className="grid items-center gap-x-6 gap-y-1 px-5 py-4 text-center md:grid-cols-[1fr_auto_1fr] md:text-left">
            <p data-rise className="order-2 text-sm text-stardust/75 md:order-none">
              {site.role} in {site.location}
            </p>
            <h1
              data-split
              className="font-display text-2xl font-bold text-white md:text-[1.7rem]"
            >
              {site.name}
            </h1>
            <nav
              data-rise
              aria-label="Main"
              className="hidden justify-end gap-6 md:flex"
            >
              {SECTIONS.map((section) => (
                <Link key={section.href} href={section.href} className={quietLink}>
                  {section.label}
                </Link>
              ))}
            </nav>
          </div>
        </BentoTile>

        {/* portrait — the tile everything unfolds from */}
        <BentoTile
          core
          tilt={4}
          className="aspect-4/5 md:col-span-3 md:aspect-auto md:min-h-80 lg:col-span-3 lg:col-start-6 lg:row-start-2 lg:min-h-0"
        >
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 60vw, 130vw"
            className="origin-[48%_62%] scale-[1.45] object-cover object-[50%_62%]"
          />
        </BentoTile>

        {/* statement */}
        <BentoTile className="md:col-span-3 lg:col-span-5 lg:col-start-1 lg:row-start-2">
          <div className="flex h-full min-h-72 flex-col justify-between p-6 md:p-7 lg:min-h-0">
            <div data-sun className="h-16 w-16 self-end lg:h-20 lg:w-20">
              <svg
                viewBox="-50 -50 100 100"
                aria-hidden="true"
                className="h-full w-full animate-[spin_40s_linear_infinite] glow-sun motion-reduce:animate-none"
              >
                <circle r="17" fill={palette.sun} />
                {SUN_RAYS.map((angle, i) => (
                  <path
                    key={angle}
                    d={
                      i % 2
                        ? "M -4 -14 L 0 -38 L 4 -14 Z"
                        : "M -4.5 -14 L 0 -49 L 4.5 -14 Z"
                    }
                    fill={palette.sun}
                    transform={`rotate(${angle})`}
                  />
                ))}
              </svg>
            </div>
            <div>
              <p
                data-split
                className="font-display text-[1.6rem] leading-[1.22] font-semibold text-balance text-white xl:text-[2.1rem] 2xl:text-[2.75rem]"
              >
                I turn ideas into software you can{" "}
                <span className="text-coral">see working</span>.
              </p>
              <p
                data-rise
                className="mt-4 max-w-[36ch] text-pretty text-stardust/80 2xl:text-lg"
              >
                Real-time computer vision, AI agents and full-stack web apps.
              </p>
            </div>
          </div>
        </BentoTile>

        {/* project galaxies */}
        <BentoTile
          tilt={1.5}
          className="md:col-span-6 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-2"
        >
          <GalaxyPicker />
        </BentoTile>

        {/* about */}
        <BentoTile className="md:col-span-3 lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-3">
          <div className="group flex h-full flex-col justify-between gap-6 p-5">
            <div>
              <h2
                data-rise
                className="font-display text-lg font-semibold text-white"
              >
                <WarpLink href="/about" dive={{}} className={coverLink}>
                  About me{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block text-coral transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </WarpLink>
              </h2>
              <p
                data-rise
                className="mt-2 text-sm leading-relaxed text-stardust/80"
              >
                AI student at ITPG Varna and junior developer at {site.company}.
              </p>
            </div>
            <ul className="space-y-2.5">
              {awards.map((award) => (
                <li key={award.id} data-rise className="text-sm leading-snug">
                  <span className="font-semibold text-sun">{award.placement}</span>
                  <span className="block text-stardust/75">{award.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </BentoTile>

        {/* design galaxy */}
        <BentoTile
          tilt={5}
          className="md:col-span-3 lg:col-span-3 lg:col-start-4 lg:row-span-2 lg:row-start-3"
        >
          <div
            className="group flex h-full min-h-64 flex-col p-5 lg:min-h-0"
            style={{
              background: `radial-gradient(110% 80% at 50% 100%, color-mix(in srgb, ${palette.nova} 30%, transparent), transparent 75%)`,
            }}
          >
            <h2
              data-rise
              className="font-display text-lg font-semibold text-white"
            >
              <WarpLink
                href="/designs"
                intensity="far"
                dive={{ tint: palette.nova }}
                className={coverLink}
              >
                Design Galaxy{" "}
                <span
                  aria-hidden="true"
                  className="inline-block text-nova transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </WarpLink>
            </h2>
            <div data-fade className="relative mt-[13%] flex-1" aria-hidden="true">
              {POSTERS.map((poster) => (
                <div
                  key={poster.src}
                  className={`absolute top-0 left-1/2 aspect-[5/7] h-[118%] overflow-hidden rounded-md shadow-xl shadow-black/60 transition duration-500 ease-out ${poster.pose}`}
                >
                  <Image
                    src={poster.src}
                    alt=""
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </BentoTile>

        {/* contact */}
        <BentoTile
          tilt={5}
          className="md:col-span-6 lg:col-span-2 lg:col-start-7 lg:row-span-2 lg:row-start-3"
          tileClassName="bg-coral! bg-none!"
        >
          <a
            href={`mailto:${site.email}`}
            aria-label={`Contact me at ${site.email}`}
            className="group flex h-full min-h-32 flex-col justify-between p-5 text-void outline-offset-[-6px] outline-void"
          >
            <span
              data-rise
              aria-hidden="true"
              className="self-end text-2xl leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              ↗
            </span>
            <span
              data-split
              className="font-display text-xl leading-tight font-bold xl:text-2xl"
            >
              Contact me
            </span>
          </a>
        </BentoTile>

        {/* profiles and CV */}
        <BentoTile
          tilt={0}
          className="md:col-span-6 lg:col-span-4 lg:col-start-9 lg:row-start-4"
        >
          <ul className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-2.5">
            {PROFILES.map((profile) => (
              <li key={profile.label} data-rise>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${quietLink} inline-flex min-h-8 items-center`}
                >
                  {profile.label}
                </a>
              </li>
            ))}
            {CVS.map((cv) => (
              <li key={cv.lang} data-rise>
                <a
                  href={cv.href}
                  hrefLang={cv.lang}
                  download
                  className={`${quietLink} inline-flex min-h-8 items-center`}
                >
                  {cv.label}
                </a>
              </li>
            ))}
          </ul>
        </BentoTile>
      </div>

      <Link
        data-after
        href="#journey"
        className="mt-4 flex items-center gap-2 text-sm text-stardust/65 transition hover:text-sun"
      >
        Or take the long way through the journey
        <span aria-hidden="true">↓</span>
      </Link>
    </section>
  );
}
