"use client";

import { motion } from "framer-motion";
import type { MilestoneEntry } from "@/lib/types";

/**
 * A career/education waypoint on the timeline river — a flaring node
 * with a centered card. Not pinned; drifts by with the scroll.
 */
export default function MilestoneNode({
  milestone,
}: {
  milestone: MilestoneEntry;
}) {
  return (
    <div id={milestone.id} className="relative px-6 py-10">
      {/* the node on the river */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="relative mx-auto h-4 w-4"
      >
        <span className="absolute inset-0 rounded-full bg-sun glow-sun" />
        <span className="absolute inset-0 rounded-full bg-sun/50 animate-pulse-ring motion-reduce:animate-none" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
        className="card-cosmic mx-auto mt-7 max-w-xl rounded-2xl border border-denim/15 p-6 text-center backdrop-blur-md md:p-8"
      >
        <p className="inline-block rounded-full border border-sun/30 bg-sun/10 px-3 py-1 font-telemetry text-xs tracking-widest text-sun uppercase">
          {milestone.period}
        </p>
        <h3 className="mt-4 font-display text-xl font-bold text-white md:text-2xl">
          {milestone.title}
          <span className="text-denim"> · {milestone.org}</span>
        </h3>
        {milestone.location && (
          <p className="mt-1 text-sm text-stardust/60">{milestone.location}</p>
        )}
        <p className="mt-3 leading-relaxed text-stardust/85">
          {milestone.description}
        </p>
        {milestone.status && (
          <p className="mt-2 text-sm text-stardust/60 italic">
            {milestone.status}
          </p>
        )}
        {milestone.status && (
          <p className="mt-4 inline-flex rounded-full border border-coral/30 bg-coral/10 px-3 py-1 font-telemetry text-xs tracking-[0.22em] text-coral uppercase">
            {milestone.status}
          </p>
        )}
      </motion.div>
    </div>
  );
}
