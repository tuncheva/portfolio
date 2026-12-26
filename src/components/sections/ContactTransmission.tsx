"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import BentoTile from "@/components/bento/BentoTile";
import { Arrow } from "@/components/bento/tileLink";
import { useBentoReveal } from "@/components/bento/useBentoReveal";

const LINKS = [
  { title: "GitHub", text: site.githubHandle, href: site.github },
  { title: "LinkedIn", text: site.name, href: site.linkedin },
  { title: "CV", text: "PDF in English", href: site.cvPath, lang: "en" },
  { title: "CV in Bulgarian", text: "PDF", href: site.cvPathBg, lang: "bg" },
];

/** The closing beacon: send a signal into space. */
export default function ContactTransmission() {
  const gridRef = useRef<HTMLDivElement>(null);
  useBentoReveal(gridRef);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[1640px] px-3 pt-16 pb-8 md:px-5 md:pt-24"
    >
      <div ref={gridRef} className="grid grid-cols-2 gap-3 lg:grid-cols-12">
        <BentoTile
          tilt={1.5}
          className="col-span-2 lg:col-span-8 lg:row-span-2"
          tileClassName="bg-coral! bg-none!"
        >
          <a
            href={`mailto:${site.email}`}
            className="group relative flex h-full min-h-88 flex-col justify-between gap-12 overflow-hidden p-6 text-void outline-offset-[-6px] outline-void md:p-9"
          >
            {/* the signal, spreading from the corner */}
            <span
              aria-hidden="true"
              className="absolute top-8 right-8 h-6 w-6 md:top-20 md:right-20"
            >
              {["0s", "0.85s", "1.7s"].map((delay) => (
                <span
                  key={delay}
                  className="animate-signal absolute inset-0 rounded-full border border-void motion-reduce:animate-none"
                  style={{ animationDelay: delay }}
                />
              ))}
              <span className="absolute inset-0 rounded-full bg-void" />
            </span>

            <p className="relative max-w-[30ch] pr-14 text-lg md:pr-0 leading-relaxed font-medium">
              Have a project, an idea, or just want to say hi? My inbox is always in orbit.
            </p>
            <div className="relative">
              <h2
                id="contact-title"
                className="font-display text-[clamp(1.9rem,5.2vw,4.25rem)] leading-[1.05] font-bold text-balance"
              >
                Send a transmission
              </h2>
              <span className="mt-4 inline-block text-lg font-semibold break-all underline decoration-void/40 underline-offset-4 transition group-hover:decoration-void md:text-xl">
                {site.email}
              </span>
            </div>
          </a>
        </BentoTile>

        {LINKS.map((link) => (
          <BentoTile key={link.title} tilt={5} className="lg:col-span-2">
            <a
              href={link.href}
              {...(link.lang
                ? { hrefLang: link.lang, download: true }
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex h-full min-h-40 flex-col justify-between p-5 outline-offset-[-6px] outline-sun"
            >
              {link.lang ? (
                <span
                  aria-hidden="true"
                  className="self-end text-xl leading-none text-coral transition-transform group-hover:translate-y-1"
                >
                  ↓
                </span>
              ) : (
                <Arrow className="self-end text-xl leading-none text-coral" />
              )}
              <span>
                <span className="block font-display text-lg leading-tight font-semibold text-white">
                  {link.title}
                </span>
                <span className="mt-1 block text-stardust/75">{link.text}</span>
              </span>
            </a>
          </BentoTile>
        ))}
      </div>

      <p className="mt-10 px-2 text-center text-sm text-stardust/60">
        © 2026 {site.name} · Built with Next.js, GSAP &amp; a lot of love :&#41;.
      </p>
    </section>
  );
}
