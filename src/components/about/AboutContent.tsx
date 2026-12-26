"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { palette } from "@/lib/palette";
import WarpLink from "@/components/ui/WarpLink";
import SectionHeading from "@/components/ui/SectionHeading";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const accentCard = {
  denim: "border-denim/30 hover:border-denim/60",
  coral: "border-coral/30 hover:border-coral/60",
  sun: "border-sun/30 hover:border-sun/60",
} as const;

const accentTitle = {
  denim: "text-denim",
  coral: "text-coral",
  sun: "text-sun",
} as const;

export default function AboutContent() {
  const portraitRef = useRef<HTMLDivElement>(null);

  // Subtle scroll parallax on the portrait — it floats against the stars.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        portraitRef.current,
        { y: -20 },
        {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: portraitRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    });
  }, []);

  return (
    <div className="relative px-6 py-24 md:py-28">
      {/* return route */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-14 w-full max-w-5xl"
      >
        <WarpLink
          href="/"
          className="group inline-flex items-center gap-2 font-telemetry text-xs tracking-[0.25em] text-stardust/60 uppercase transition hover:text-sun"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          Back to the journey
        </WarpLink>
      </motion.div>

      <SectionHeading
        eyebrow={about.eyebrow}
        title={about.title}
        sub={about.intro}
      />

      {/* portrait + bio */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto mt-20 grid w-full max-w-5xl items-center gap-14 md:grid-cols-[minmax(0,340px)_1fr] md:gap-20"
      >
        <motion.div variants={item} className="relative mx-auto w-60 md:w-full md:max-w-[300px]">
          <div ref={portraitRef} className="relative aspect-square">
            {/* orbit ring with a satellite star */}
            <div
              className="absolute -inset-7 rounded-full border border-dashed border-sun/25 animate-[spin_45s_linear_infinite] motion-reduce:animate-none"
              aria-hidden="true"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sun glow-sun" />
            </div>
            <div
              className="absolute -inset-12 rounded-full opacity-20 blur-3xl"
              style={{
                background: `radial-gradient(circle, ${palette.coral} 0%, ${palette.denim} 60%, transparent 75%)`,
              }}
              aria-hidden="true"
            />
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width={600}
              height={800}
              sizes="300px"
              className="relative h-full w-full rounded-full border-2 border-void-line object-cover object-[50%_28%]"
            />
          </div>
        </motion.div>

        <div className="space-y-5">
          {about.bio.map((paragraph, i) => (
            <motion.p
              key={i}
              variants={item}
              className="leading-relaxed text-stardust/85 md:text-lg"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </motion.div>

      {/* focus areas */}
      <div className="mx-auto mt-28 w-full max-w-5xl">
        <SectionHeading
          eyebrow="Specialization"
          title="What I Work With"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {about.focus.map((focus, i) => (
            <motion.article
              key={focus.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
              className={`card-cosmic rounded-2xl border p-6 backdrop-blur-md transition ${accentCard[focus.accent]}`}
            >
              <h3
                className={`font-display text-xl font-bold ${accentTitle[focus.accent]}`}
              >
                {focus.title}
              </h3>
              <p className="mt-3 leading-relaxed text-stardust/85">
                {focus.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* professional record */}
      <div className="mx-auto mt-28 w-full max-w-5xl">
        <SectionHeading
          eyebrow={about.professional.eyebrow}
          title={about.professional.title}
          sub={about.professional.intro}
        />
        <div className="mt-12 space-y-6">
          {about.professional.groups.map((group, gi) => (
            <motion.section
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: gi * 0.08 }}
              className={`card-cosmic rounded-2xl border p-6 backdrop-blur-md md:p-8 ${accentCard[group.accent]}`}
            >
              <h3
                className={`font-display text-lg font-bold md:text-xl ${accentTitle[group.accent]}`}
              >
                {group.title}
              </h3>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="font-semibold text-white">{item.name}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-stardust/75">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.section>
          ))}

          {/* working style */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="card-cosmic rounded-2xl border border-denim/15 p-6 backdrop-blur-md md:p-8"
          >
            <h3 className="font-telemetry text-xs tracking-[0.3em] text-sun uppercase">
              How I work
            </h3>
            <ul className="mt-5 space-y-4">
              {about.professional.workingStyle.map((line) => (
                <li key={line} className="flex gap-3 leading-relaxed text-stardust/85">
                  <span aria-hidden="true" className="text-sun">
                    ✦
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>
      </div>

      {/* closing CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mt-28 flex w-full max-w-5xl flex-wrap items-center justify-center gap-4"
      >
        <a
          href={`mailto:${site.email}`}
          className="rounded-full bg-coral px-7 py-3 font-display text-sm font-semibold text-void transition hover:brightness-110 hover:glow-coral"
        >
          Send a Transmission
        </a>
        <WarpLink
          href="/"
          className="rounded-full border border-denim/50 px-7 py-3 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
        >
          Return to the Journey
        </WarpLink>
      </motion.div>
    </div>
  );
}
