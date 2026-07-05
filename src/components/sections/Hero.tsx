"use client";

import { motion, type Variants } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";
import WarpLink from "@/components/ui/WarpLink";
import { site } from "@/data/site";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export default function Hero() {
  const { ready } = useExperience();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div
        variants={container}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="flex flex-col items-center"
      >
        <motion.p
          variants={item}
          className="rounded-full border border-denim/30 bg-denim/10 px-4 py-1.5 font-telemetry text-xs tracking-[0.25em] text-denim uppercase"
        >
          {site.location}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-7 font-display text-4xl font-bold text-white text-glow-sun sm:text-5xl md:text-7xl"
        >
          {site.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-lg leading-relaxed text-stardust/80 md:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={site.cvPath}
            download
            className="rounded-full bg-coral px-7 py-3 font-display text-sm font-semibold text-void transition hover:brightness-110 hover:glow-coral"
          >
            Download CV
          </a>
          <WarpLink
            href="/about"
            className="rounded-full border border-sun/50 px-7 py-3 font-display text-sm font-semibold text-sun transition hover:border-sun hover:glow-sun"
          >
            About Me
          </WarpLink>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-denim/50 px-7 py-3 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
          >
            GitHub · {site.githubHandle}
          </a>
        </motion.div>
      </motion.div>

      {/* scroll invitation */}
      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-stardust/50 transition hover:text-sun"
      >
        <span className="font-telemetry text-[0.65rem] tracking-[0.3em] uppercase">
          Begin the journey
        </span>
        <span aria-hidden="true" className="animate-drift motion-reduce:animate-none">
          ↓
        </span>
      </motion.a>
    </section>
  );
}
