"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Accent, ProjectEntry } from "@/lib/types";
import { palette } from "@/lib/palette";
import { galaxyHref, getGalaxy } from "@/data/galaxies";
import WarpLink from "@/components/ui/WarpLink";
import { constellations } from "./constellations";

const accentChip: Record<Accent, string> = {
  coral: "border-coral/30 bg-coral/10 text-coral",
  denim: "border-denim/30 bg-denim/10 text-denim",
  sun: "border-sun/30 bg-sun/10 text-sun",
};

const accentGlow: Record<Accent, string> = {
  coral: palette.coral,
  denim: palette.denim,
  sun: palette.sun,
};

interface Props {
  project: ProjectEntry;
  /** Mirror the layout so chapters alternate sides. */
  flip: boolean;
}

/**
 * A pinned mini-scene: the viewport locks for ~one screen of scroll while
 * the constellation draws itself, its stars flare, and the project card
 * assembles piece by piece — then the pin releases.
 */
export default function ProjectChapter({ project, flip }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const Constellation = constellations[project.constellation];
  const galaxy = getGalaxy(project.id);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const lines = gsap.utils.toArray<SVGGeometryElement>(".c-line", section);
      const stars = gsap.utils.toArray<SVGCircleElement>(".c-star", section);
      const cardEls = gsap.utils.toArray<HTMLElement>("[data-card-el]", section);

      const mm = gsap.matchMedia();

      mm.add(
        {
          full: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (context) => {
          const { full, desktop } = context.conditions as {
            full: boolean;
            desktop: boolean;
          };

          if (!full) {
            // Reduced motion: constellation fully drawn, one gentle fade.
            gsap.from(section, {
              autoAlpha: 0,
              duration: 0.6,
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            });
            return;
          }

          // Prepare: lines undrawn, stars collapsed, card hidden.
          lines.forEach((el) => {
            const len = el.getTotalLength();
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          });
          gsap.set(stars, { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" });
          gsap.set(cardEls, { autoAlpha: 0, y: 40 });

          if (desktop) {
            // Pinned mini-scene, scrubbed by scroll.
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=120%",
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
              },
            });

            tl.to(lines, { strokeDashoffset: 0, stagger: 0.08, duration: 0.55 }, 0)
              .to(
                stars,
                {
                  scale: 1,
                  autoAlpha: 1,
                  stagger: 0.03,
                  duration: 0.3,
                  ease: "back.out(2.5)",
                },
                0.15,
              )
              .to(
                cardEls,
                {
                  autoAlpha: 1,
                  y: 0,
                  stagger: 0.07,
                  duration: 0.35,
                  ease: "power2.out",
                },
                0.4,
              )
              // hold the finished scene briefly before the pin releases
              .to({}, { duration: 0.25 });
          } else {
            // Small screens: stacked content can outgrow the viewport, so no
            // pin — the scene plays itself once as it scrolls into view.
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play none none none",
              },
            });

            tl.to(lines, {
                strokeDashoffset: 0,
                stagger: 0.09,
                duration: 0.9,
                ease: "power1.inOut",
              })
              .to(
                stars,
                {
                  scale: 1,
                  autoAlpha: 1,
                  stagger: 0.04,
                  duration: 0.45,
                  ease: "back.out(2.5)",
                },
                0.35,
              )
              .to(
                cardEls,
                {
                  autoAlpha: 1,
                  y: 0,
                  stagger: 0.09,
                  duration: 0.5,
                  ease: "power2.out",
                },
                0.7,
              );
          }
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={project.id}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16">
        {/* Constellation */}
        <div className={`relative ${flip ? "md:order-2" : ""}`}>
          <div
            className="absolute inset-0 mx-auto my-auto h-2/3 w-2/3 rounded-full opacity-20 blur-3xl"
            style={{
              background: `radial-gradient(circle, ${accentGlow[project.accent]} 0%, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <Constellation
            aria-hidden="true"
            className="relative mx-auto w-full max-w-[260px] md:max-w-md"
          />
        </div>

        {/* Project card */}
        <div
          className={`card-cosmic rounded-2xl border border-denim/15 p-6 backdrop-blur-md md:p-9 ${
            flip ? "md:order-1" : ""
          }`}
        >
          <p
            data-card-el
            className={`inline-block rounded-full border px-3 py-1 font-telemetry text-xs tracking-widest uppercase ${accentChip[project.accent]}`}
          >
            {project.period}
          </p>
          <h3
            data-card-el
            className="mt-4 font-display text-2xl font-bold text-white md:text-3xl"
          >
            {project.name}
          </h3>
          <p data-card-el className="mt-4 leading-relaxed text-stardust/85">
            {project.description}
          </p>
          {project.award && (
            <p
              data-card-el
              className="mt-3 font-telemetry text-xs tracking-wide text-sun/85"
            >
              ✦ {project.award}
            </p>
          )}
          <ul data-card-el className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-md border border-void-line bg-void/60 px-2.5 py-1 font-telemetry text-xs text-denim"
              >
                {t}
              </li>
            ))}
          </ul>
          <div data-card-el className="mt-7 flex flex-wrap items-center gap-3">
            {galaxy && (
              <WarpLink
                href={galaxyHref(project.id)}
                intensity="far"
                dive={{ tint: galaxy.tint }}
                className="group inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-display text-sm font-semibold text-void transition hover:brightness-110 hover:glow-coral"
              >
                Enter its galaxy
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </WarpLink>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-denim/50 px-5 py-2.5 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
