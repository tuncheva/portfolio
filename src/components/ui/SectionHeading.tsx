"use client";

import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  sub?: string;
}

export default function SectionHeading({ eyebrow, title, sub }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mx-auto max-w-2xl px-6 text-center"
    >
      {eyebrow && (
        <p className="font-telemetry text-xs tracking-[0.35em] text-sun uppercase text-glow-sun">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-stardust/75">{sub}</p>}
    </motion.header>
  );
}
