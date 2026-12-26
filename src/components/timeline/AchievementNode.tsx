"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { AchievementEntry } from "@/lib/types";

/**
 * A competition/award waypoint — stated as plain fact on the journey.
 * A diamond node instead of the milestones' circle, optional photo and
 * repo link, same quiet card language as everything else.
 */
export default function AchievementNode({
  achievement,
}: {
  achievement: AchievementEntry;
}) {
  return (
    <div id={achievement.id} className="relative px-6 py-10">
      {/* diamond node on the river */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="relative mx-auto h-4 w-4 rotate-45"
      >
        <span className="absolute inset-0 rounded-[3px] bg-coral glow-coral" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
        className="card-cosmic mx-auto mt-7 max-w-2xl rounded-2xl border border-denim/15 p-6 backdrop-blur-md md:p-8"
      >
        <div
          className={`grid items-center gap-6 ${
            achievement.photo ? "md:grid-cols-[200px_1fr]" : ""
          }`}
        >
          {achievement.photo && (
            <Image
              src={achievement.photo.src}
              width={achievement.photo.width}
              height={achievement.photo.height}
              sizes="240px"
              alt={`${achievement.title} — ${achievement.placement}`}
              className="mx-auto h-auto w-full max-w-[240px] rounded-xl border border-void-line object-cover md:max-w-none"
            />
          )}

          <div className="text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-block rounded-full border border-coral/30 bg-coral/10 px-3 py-1 font-telemetry text-xs tracking-widest text-coral uppercase">
                {achievement.placement}
              </span>
              <span className="inline-block rounded-full border border-sun/30 bg-sun/10 px-3 py-1 font-telemetry text-xs tracking-widest text-sun uppercase">
                {achievement.period}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white md:text-2xl">
              {achievement.title}
            </h3>
            <p className="mt-3 leading-relaxed text-stardust/85">
              {achievement.description}
            </p>
            {achievement.repo && (
              <a
                href={achievement.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-2 rounded-full border border-denim/50 px-5 py-2 font-display text-xs font-semibold text-denim transition hover:border-denim hover:glow-denim"
              >
                View repository
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
