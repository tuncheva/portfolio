"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";
import type { Skill } from "@/lib/types";
import { palette } from "@/lib/palette";
import SectionHeading from "@/components/ui/SectionHeading";

const categoryColor: Record<Skill["category"], string> = {
  web: palette.denim,
  ai: palette.coral,
  tools: palette.sun,
};

const categoryGlow: Record<Skill["category"], string> = {
  web: "glow-denim",
  ai: "glow-coral",
  tools: "glow-sun",
};

const LEGEND: Array<{ label: string; category: Skill["category"] }> = [
  { label: "Web", category: "web" },
  { label: "AI / Computer Vision", category: "ai" },
  { label: "Tools", category: "tools" },
];

/** The skill map: technologies as an interactive constellation. */
export default function SkillsConstellation() {
  const byName = new Map(skills.map((s) => [s.name, s]));
  // MotionConfig covers transforms, but pathLength is a "drawing" motion —
  // gate it explicitly for reduced-motion users.
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-28">
      <SectionHeading
        eyebrow="Star charts"
        title="Skills Constellation"
        sub="The technologies I navigate by — hover a star to see it flare."
      />

      <div className="relative mx-auto mt-14 aspect-[4/3] w-full max-w-3xl px-6">
        {/* connection lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {skills.flatMap((s) =>
            (s.links ?? []).map((target) => {
              const t = byName.get(target);
              if (!t) return null;
              return (
                <motion.line
                  key={`${s.name}-${target}`}
                  x1={s.x}
                  y1={s.y}
                  x2={t.x}
                  y2={t.y}
                  stroke={categoryColor[s.category]}
                  strokeWidth="0.25"
                  initial={reduceMotion ? { pathLength: 1, opacity: 0 } : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.45 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: reduceMotion ? 0.4 : 1.1, ease: "easeInOut" }}
                />
              );
            }),
          )}
        </svg>

        {/* stars */}
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              delay: 0.08 * i,
              type: "spring",
              stiffness: 240,
              damping: 16,
            }}
          >
            <motion.div
              whileHover={{ scale: 1.45 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
              className={`mx-auto rounded-full ${categoryGlow[skill.category]} animate-twinkle motion-reduce:animate-none`}
              style={{
                width: skill.size,
                height: skill.size,
                backgroundColor: categoryColor[skill.category],
              }}
            />
            <p className="mt-2 text-center font-telemetry text-[0.65rem] tracking-wider whitespace-nowrap text-stardust/60 transition group-hover:text-white">
              {skill.name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* legend */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 px-6">
        {LEGEND.map(({ label, category }) => (
          <span
            key={category}
            className="flex items-center gap-2 text-xs text-stardust/60"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: categoryColor[category] }}
            />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
