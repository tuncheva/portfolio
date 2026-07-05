"use client";

import { motion } from "framer-motion";
import type { GatewayEntry } from "@/lib/types";
import WarpLink from "@/components/ui/WarpLink";

/**
 * A portal on the timeline river: not a waypoint of the journey itself,
 * but a jump gate to another galaxy (an internal route reached via the
 * long-distance warp).
 */
export default function GatewayNode({ gateway }: { gateway: GatewayEntry }) {
  return (
    <div id={gateway.id} className="relative px-6 py-10">
      {/* wormhole node on the river */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="relative mx-auto h-5 w-5"
      >
        <span className="absolute inset-1 rounded-full bg-sun glow-sun" />
        <span
          className="absolute -inset-1.5 rounded-full border border-dashed border-denim/50 animate-[spin_14s_linear_infinite] motion-reduce:animate-none"
          aria-hidden="true"
        />
        <span className="absolute inset-0 rounded-full bg-sun/50 animate-pulse-ring motion-reduce:animate-none" />
      </motion.div>

      {/* portal panel: gradient edge around the cosmic card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
        className="mx-auto mt-7 max-w-2xl rounded-2xl bg-gradient-to-r from-denim/40 via-coral/40 to-sun/40 p-px"
      >
        <div className="card-cosmic rounded-[15px] p-6 text-center backdrop-blur-md md:p-8">
          <p className="inline-block rounded-full border border-denim/30 bg-denim/10 px-3 py-1 font-telemetry text-xs tracking-widest text-denim uppercase">
            {gateway.period}
          </p>
          <h3 className="mt-4 font-display text-xl font-bold text-white md:text-2xl">
            {gateway.title}
          </h3>
          <p className="mt-3 leading-relaxed text-stardust/85">
            {gateway.description}
          </p>

          {gateway.highlights && (
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {gateway.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-md border border-void-line bg-void/60 px-2.5 py-1 font-telemetry text-xs text-denim"
                >
                  {h}
                </li>
              ))}
            </ul>
          )}

          <WarpLink
            href={gateway.href}
            intensity="far"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-2.5 font-display text-sm font-semibold text-void transition hover:brightness-110 hover:glow-coral"
          >
            {gateway.cta}
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </WarpLink>
        </div>
      </motion.div>
    </div>
  );
}
