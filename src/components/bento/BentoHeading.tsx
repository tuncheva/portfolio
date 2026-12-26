"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Title of a section made of bento tiles: big on the left, a line on the right. */
export default function BentoHeading({
  as: Heading = "h2",
  id,
  title,
  text,
}: {
  as?: "h1" | "h2";
  id?: string;
  title: string;
  text?: ReactNode;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 px-2 md:px-3"
    >
      <Heading
        id={id}
        className="font-display text-[clamp(1.9rem,5.2vw,4.25rem)] leading-[1.05] font-bold text-balance text-white"
      >
        {title}
      </Heading>
      {text && (
        <p className="max-w-[38ch] text-pretty text-stardust/80 md:pb-2 md:text-lg">
          {text}
        </p>
      )}
    </motion.header>
  );
}
