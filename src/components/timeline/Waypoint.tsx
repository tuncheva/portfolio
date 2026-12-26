"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { palette } from "@/lib/palette";
import type { AchievementEntry, MilestoneEntry } from "@/lib/types";
import BentoTile from "@/components/bento/BentoTile";
import { Arrow, coverLink } from "@/components/bento/tileLink";
import WarpLink from "@/components/ui/WarpLink";
import LineNode from "./LineNode";

type Entry = MilestoneEntry | AchievementEntry;

const POSES = [
  "-rotate-6",
  "-rotate-2 -translate-y-3",
  "rotate-2 -translate-y-1",
  "rotate-6 translate-y-2",
];

/** The other side of the line: a photo, the things I made, or just the date. */
function Picture({ entry }: { entry: Entry }) {
  if (entry.kind === "achievement" && entry.photo) {
    return (
      <div className="relative aspect-4/3 overflow-hidden rounded-[1.25rem]">
        <Image
          src={entry.photo.src}
          alt={entry.photo.alt}
          fill
          sizes="(min-width: 768px) 540px, 86vw"
          className="object-cover"
          style={{ objectPosition: entry.photo.position }}
        />
      </div>
    );
  }

  if (entry.kind === "milestone" && entry.images) {
    return (
      <ul className="flex justify-center py-4">
        {entry.images.map((image, i) => (
          <li
            key={image.src}
            className={`relative aspect-[5/7] w-[28%] shrink-0 overflow-hidden rounded-md shadow-xl shadow-black/60 transition duration-500 ease-out not-first:-ml-[6%] hover:z-10 hover:scale-105 ${POSES[i % POSES.length]}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 190px, 28vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    );
  }

  return null;
}

/**
 * School, jobs, awards and the student council: a star on the line, a card
 * on one side of it and a picture or the date on the other.
 */
export default function Waypoint({ entry, flip }: { entry: Entry; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: "top 68%", once: true },
          })
          .from("[data-node]", { scale: 0, duration: 0.5, ease: "back.out(3)" })
          .from("[data-thread]", { scaleX: 0, duration: 0.35, ease: "power2.out" }, 0.2)
          .from(
            "[data-card]",
            { autoAlpha: 0, y: 44, scale: 0.94, duration: 0.7, ease: "back.out(1.3)" },
            0.3,
          )
          .from(
            "[data-picture]",
            { autoAlpha: 0, y: 44, duration: 0.7, ease: "power2.out" },
            0.5,
          );
      });
    },
    { scope: ref },
  );

  const current = entry.kind === "milestone" && entry.current;
  const award = entry.kind === "achievement";
  const hasPicture = award ? Boolean(entry.photo) : Boolean(entry.images);
  const link = entry.kind === "milestone" ? entry.link : undefined;
  const repo = award ? entry.repo : undefined;

  return (
    <div
      ref={ref}
      id={entry.id}
      className="relative mx-auto grid max-w-6xl items-center gap-4 pr-3 pl-10 md:grid-cols-2 md:gap-24 md:px-6"
    >
      <LineNode color={award ? palette.coral : palette.sun} />
      <span
        data-thread
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-px w-12 md:block ${
          flip ? "left-1/2 origin-left" : "right-1/2 origin-right"
        }`}
        style={{ backgroundColor: award ? palette.coral : palette.sun }}
      />

      <div data-card className={flip ? "md:order-2" : ""}>
        <BentoTile tilt={2} tileClassName={current ? "bg-sun! bg-none!" : ""}>
          <div className="group p-6 md:p-8">
            <p
              className={`text-sm ${current ? "text-void/75" : "text-stardust/70"} ${
                hasPicture ? "" : "md:hidden"
              }`}
            >
              {entry.period}
            </p>
            {award && (
              <p
                className={`font-display text-3xl font-bold text-sun ${
                  hasPicture ? "mt-2" : "mt-2 md:mt-0"
                }`}
              >
                {entry.placement}
              </p>
            )}
            <h3
              className={`font-display leading-tight font-bold text-balance ${
                award
                  ? "mt-3 text-lg"
                  : `text-2xl lg:text-3xl ${hasPicture ? "mt-2" : "mt-2 md:mt-0"}`
              } ${current ? "text-void" : "text-white"}`}
            >
              {entry.title}
            </h3>
            {!award && (
              <p
                className={`mt-1.5 font-semibold ${current ? "text-void/80" : "text-denim"}`}
              >
                {entry.org}
              </p>
            )}
            <p
              className={`leading-relaxed text-pretty ${award ? "mt-2" : "mt-4"} ${
                current ? "text-void/85" : "text-stardust/85"
              }`}
            >
              {entry.description}
            </p>
            {link && (
              <WarpLink
                href={link.href}
                intensity="far"
                dive={{}}
                className={`mt-5 inline-block font-semibold text-white ${coverLink}`}
              >
                {link.label}
                {"\u00a0"}
                <Arrow className="text-nova" />
              </WarpLink>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-8 items-center gap-1.5 rounded-sm font-semibold text-white hover:text-sun"
              >
                See the code <Arrow />
              </a>
            )}
          </div>
        </BentoTile>
      </div>

      {hasPicture ? (
        <div data-picture>
          <Picture entry={entry} />
        </div>
      ) : (
        <p
          data-picture
          className={`hidden font-display text-3xl leading-tight font-bold text-balance text-white/90 md:block lg:text-4xl ${
            flip ? "text-right" : ""
          }`}
        >
          {entry.period}
        </p>
      )}
    </div>
  );
}
