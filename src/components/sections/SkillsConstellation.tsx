"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getGalaxy, galaxyHref } from "@/data/galaxies";
import { skillGroups, skills } from "@/data/skills";
import type { Skill, SkillCategory } from "@/lib/types";
import BentoHeading from "@/components/bento/BentoHeading";
import BentoTile from "@/components/bento/BentoTile";
import { useBentoReveal } from "@/components/bento/useBentoReveal";
import WarpLink from "@/components/ui/WarpLink";

/** Borrowed from the project galaxies, so the fields are easy to tell apart. */
const FIELD_COLOR: Record<SkillCategory, string> = {
  web: "#7FA6E8",
  ai: "#FF9642",
  tools: "#6FC3BC",
};

const byName = new Map(skills.map((skill) => [skill.name, skill]));

const lines = skills.flatMap((from) =>
  (from.links ?? []).flatMap((name) => {
    const to = byName.get(name);
    return to ? [{ from, to }] : [];
  }),
);

/** What the chosen star was used for. */
function SkillDetails({ skill }: { skill: Skill }) {
  const projects = (skill.usedIn ?? []).flatMap((id) => getGalaxy(id) ?? []);

  return (
    <div className="grid gap-x-8 gap-y-2 md:grid-cols-[14rem_1fr]" aria-live="polite">
      <p
        className="font-display text-xl leading-tight font-bold"
        style={{ color: FIELD_COLOR[skill.category] }}
      >
        {skill.name}
      </p>
      <div className="min-h-21 space-y-1 text-stardust/85">
        {projects.length > 0 && (
          <p>
            Used in{" "}
            {projects.map((project, i) => (
              <span key={project.id}>
                {i > 0 && (i === projects.length - 1 ? " and " : ", ")}
                <WarpLink
                  href={galaxyHref(project.id)}
                  intensity="far"
                  dive={{ tint: project.tint }}
                  className="rounded-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                >
                  {project.name}
                </WarpLink>
              </span>
            ))}
            .
          </p>
        )}
        {skill.note && <p>{skill.note}</p>}
      </div>
    </div>
  );
}

/** The map: pick a star to see where the skill was used. */
function SkillMap() {
  const [active, setActive] = useState<Skill>(byName.get("LLM agents") ?? skills[0]);
  const reduceMotion = useReducedMotion();

  const touches = (line: (typeof lines)[number]) =>
    line.from === active || line.to === active;
  const near = new Set([
    active,
    ...lines.filter(touches).flatMap((line) => [line.from, line.to]),
  ]);

  return (
    <div className="flex h-full flex-col">
      <motion.div
        className="relative min-h-[34rem] flex-1"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {lines.map((line) => {
            const { from, to } = line;
            const end = { x2: to.x, y2: to.y };
            return (
              <motion.line
                key={`${from.name}-${to.name}`}
                x1={from.x}
                y1={from.y}
                stroke={FIELD_COLOR[from.category]}
                strokeWidth={touches(line) ? 2 : 1}
                strokeOpacity={touches(line) ? 0.95 : 0.35}
                vectorEffect="non-scaling-stroke"
                className="transition-[stroke-opacity,stroke-width] duration-300"
                variants={{
                  hidden: reduceMotion ? end : { x2: from.x, y2: from.y },
                  show: end,
                }}
                transition={{ duration: 1.1, delay: 0.3, ease: "easeInOut" }}
              />
            );
          })}
        </svg>

        {skills.map((skill, i) => {
          const isActive = skill === active;
          return (
            <motion.div
              key={skill.name}
              className="absolute"
              style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
              variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1 } }}
              transition={{ delay: 0.03 * i, type: "spring", stiffness: 240, damping: 18 }}
            >
              {/* centred on the star itself, so the lines meet it */}
              <button
                type="button"
                aria-pressed={isActive}
                onPointerEnter={() => setActive(skill)}
                onFocus={() => setActive(skill)}
                onClick={() => setActive(skill)}
                className="group absolute flex -translate-x-1/2 -translate-y-5 cursor-pointer flex-col items-center rounded-lg px-2 pb-1 focus-visible:outline-2 focus-visible:outline-sun"
              >
                <span className="grid h-10 w-10 place-items-center">
                  <span
                    className="rounded-full transition duration-300 group-hover:scale-125"
                    style={{
                      width: skill.size,
                      height: skill.size,
                      backgroundColor: FIELD_COLOR[skill.category],
                      boxShadow: `0 0 ${isActive ? 34 : 14}px ${isActive ? 6 : 1}px color-mix(in srgb, ${FIELD_COLOR[skill.category]} 60%, transparent)`,
                      transform: isActive ? "scale(1.45)" : undefined,
                    }}
                  />
                </span>
                <span
                  className={`-mt-1 text-[0.95rem] leading-tight whitespace-nowrap transition [text-shadow:0_0_4px_#140d09,0_0_8px_#140d09] ${
                    isActive
                      ? "font-semibold text-white"
                      : near.has(skill)
                        ? "text-white"
                        : "text-stardust/75 group-hover:text-white"
                  }`}
                >
                  {skill.name}
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="border-t border-white/8 bg-black/20 px-7 py-5">
        <SkillDetails skill={active} />
      </div>
    </div>
  );
}

/** The skills: a map of the main ones and the full list by field. */
export default function SkillsConstellation() {
  const gridRef = useRef<HTMLDivElement>(null);
  useBentoReveal(gridRef);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-[1640px] px-3 py-16 md:px-5 md:py-24"
    >
      <BentoHeading
        id="skills-title"
        title="Skills"
        text={
          <>
            The technologies I navigate by.{" "}
            <span className="hidden md:inline">
              Pick a star to see where I used it.
            </span>
          </>
        }
      />

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-3 md:mt-14 md:grid-cols-2 lg:grid-cols-12"
      >
        {/* on phones the names would collide, and the lists say it all */}
        <BentoTile
          tilt={0}
          className="hidden md:col-span-2 md:block lg:col-span-8 lg:row-span-3"
        >
          <SkillMap />
        </BentoTile>

        {skillGroups.map((group) => (
          <BentoTile
            key={group.title}
            tilt={2}
            className={`lg:col-span-4 ${group.category === "tools" ? "md:col-span-2" : ""}`}
          >
            <div
              className="h-full p-6"
              style={{
                background: `radial-gradient(90% 90% at 100% 0%, color-mix(in srgb, ${FIELD_COLOR[group.category]} 20%, transparent), transparent 75%)`,
              }}
            >
              <h3
                className="font-display text-lg font-semibold"
                style={{ color: FIELD_COLOR[group.category] }}
              >
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-stardust/90">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </BentoTile>
        ))}
      </div>
    </section>
  );
}
