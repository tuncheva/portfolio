"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

/** The closing beacon: send a signal into space. */
export default function ContactTransmission() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[85vh] flex-col items-center justify-center py-28"
    >
      <SectionHeading
        eyebrow="Open channel"
        title="Send a Transmission"
        sub="Have a project, an idea, or just want to say hi? My inbox is always in orbit."
      />

      {/* the beacon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mt-14 h-5 w-5"
      >
        <span className="absolute inset-0 rounded-full bg-sun glow-sun" />
        <span className="absolute inset-0 rounded-full bg-sun/60 animate-pulse-ring motion-reduce:animate-none" />
        <span
          className="absolute inset-0 rounded-full bg-sun/40 animate-pulse-ring motion-reduce:animate-none"
          style={{ animationDelay: "1.3s" }}
        />
      </motion.div>

      {/* one row, one hierarchy: email is the primary action */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href={`mailto:${site.email}`}
          className="rounded-full bg-coral px-6 py-2.5 font-telemetry text-sm font-bold text-void transition hover:brightness-110 hover:glow-coral"
        >
          {site.email}
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-denim/50 px-6 py-2.5 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
        >
          GitHub · {site.githubHandle}
        </a>
        <a
          href={site.workGithub}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-denim/50 px-6 py-2.5 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
        >
          Professional GitHub · {site.workGithubHandle}
        </a>
        <a
          href={site.cvPath}
          download
          className="rounded-full border border-coral/50 px-6 py-2.5 font-display text-sm font-semibold text-coral transition hover:border-coral hover:glow-coral"
        >
          Download CV
        </a>
      </motion.div>

      <p className="absolute bottom-8 px-6 text-center text-xs text-stardust/40">
        © 2026 {site.name} · Built with Next.js, GSAP &amp; a lot of love :&#41;.
      </p>
    </section>
  );
}
