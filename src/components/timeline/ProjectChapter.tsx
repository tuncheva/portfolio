"use client";

import { useRef } from "react";
import { galaxyHref, getGalaxy } from "@/data/galaxies";
import { gsap, useGSAP } from "@/lib/gsap";
import type { ProjectEntry } from "@/lib/types";
import BentoTile from "@/components/bento/BentoTile";
import { Arrow } from "@/components/bento/tileLink";
import BreakableName from "@/components/ui/BreakableName";
import WarpLink from "@/components/ui/WarpLink";
import { constellations } from "./constellations";
import LineNode from "./LineNode";

/**
 * A pinned mini-scene: the viewport locks for about one screen of scroll while
 * the constellation draws itself, its stars flare, and the project card
 * assembles piece by piece — then the pin releases.
 */
export default function ProjectChapter({
  project,
  flip,
}: {
  project: ProjectEntry;
  /** Mirror the layout so the journey alternates sides. */
  flip: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const Constellation = constellations[project.constellation];
  const tint = getGalaxy(project.id)?.tint ?? "var(--color-coral)";

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const lines = gsap.utils.toArray<SVGGeometryElement>(".c-line", section);
      const stars = gsap.utils.toArray<SVGCircleElement>(".c-star", section);
      const card = section.querySelector("[data-card]");
      const cardEls = gsap.utils.toArray<HTMLElement>("[data-card-el]", section);
      const node = section.querySelector("[data-node]");

      gsap.matchMedia().add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { desktop } = context.conditions as { desktop: boolean };

          lines.forEach((line) => {
            const length = line.getTotalLength();
            gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
          });
          gsap.set(stars, { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" });
          gsap.set(card, { autoAlpha: 0, y: 40 });
          gsap.set(cardEls, { autoAlpha: 0, y: 28 });

          if (desktop) {
            // The scene is scrubbed by the scroll while the section is pinned.
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "+=120%",
                  pin: true,
                  scrub: 0.6,
                  anticipatePin: 1,
                },
              })
              .from(node, { scale: 0, duration: 0.12, ease: "back.out(3)" }, 0)
              .to(lines, { strokeDashoffset: 0, stagger: 0.08, duration: 0.55 }, 0)
              .to(
                stars,
                { scale: 1, autoAlpha: 1, stagger: 0.03, duration: 0.3, ease: "back.out(2.5)" },
                0.15,
              )
              .to(card, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.35)
              .to(
                cardEls,
                { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.35, ease: "power2.out" },
                0.45,
              )
              // hold the finished scene briefly before the pin releases
              .to({}, { duration: 0.25 });
            return;
          }

          // Phones: the stacked scene can outgrow the screen, so there is no
          // pin; it plays itself once as it scrolls into view.
          gsap
            .timeline({
              scrollTrigger: { trigger: section, start: "top 70%", once: true },
            })
            .from(node, { scale: 0, duration: 0.5, ease: "back.out(3)" }, 0)
            .to(
              lines,
              { strokeDashoffset: 0, stagger: 0.09, duration: 0.9, ease: "power1.inOut" },
              0,
            )
            .to(
              stars,
              { scale: 1, autoAlpha: 1, stagger: 0.04, duration: 0.45, ease: "back.out(2.5)" },
              0.35,
            )
            .to(card, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.6)
            .to(
              cardEls,
              { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.5, ease: "power2.out" },
              0.7,
            );
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={project.id}
      className="relative flex items-center overflow-hidden md:min-h-screen"
    >
      <LineNode color={tint} />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 pr-3 pl-10 md:grid-cols-2 md:gap-24 md:px-6 md:py-16">
        <div
          className={flip ? "" : "md:order-2"}
          style={{
            background: `radial-gradient(closest-side, color-mix(in srgb, ${tint} 26%, transparent), transparent)`,
          }}
        >
          <Constellation
            aria-hidden="true"
            className="mx-auto w-full max-w-[250px] md:max-w-md"
          />
        </div>

        <div data-card className={flip ? "md:order-2" : ""}>
          <BentoTile tilt={2}>
            <div className="p-6 md:p-8">
              <p data-card-el className="text-sm text-stardust/70">
                {project.period}
              </p>
              <h3
                data-card-el
                className="mt-2 font-display text-2xl leading-tight font-bold text-white lg:text-3xl"
              >
                <BreakableName name={project.name} />
              </h3>
              <p
                data-card-el
                className="mt-4 leading-relaxed text-pretty text-stardust/85"
              >
                {project.description}
              </p>
              {project.award && (
                <p data-card-el className="mt-3 font-semibold text-sun">
                  {project.award}
                </p>
              )}
              <p data-card-el className="mt-4 text-sm text-stardust/70">
                {project.tech.join(", ")}
              </p>
              <div data-card-el className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <WarpLink
                  href={galaxyHref(project.id)}
                  intensity="far"
                  dive={{ tint }}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-display text-sm font-semibold text-void transition hover:brightness-110"
                  style={{ backgroundColor: tint }}
                >
                  Enter its galaxy <Arrow className="text-void" />
                </WarpLink>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm font-semibold text-white hover:text-sun"
                >
                  GitHub <Arrow />
                </a>
              </div>
            </div>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}
