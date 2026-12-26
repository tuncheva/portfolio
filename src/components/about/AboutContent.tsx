"use client";

import { useRef } from "react";
import Image from "next/image";
import { about } from "@/data/about";
import { site } from "@/data/site";
import BentoHeading from "@/components/bento/BentoHeading";
import BentoTile from "@/components/bento/BentoTile";
import { Arrow, coverLink } from "@/components/bento/tileLink";
import { useBentoReveal } from "@/components/bento/useBentoReveal";
import { constellations } from "@/components/timeline/constellations";
import WarpLink from "@/components/ui/WarpLink";

const tileTitle = "font-display text-base font-semibold text-white";
const wrapper = "mx-auto max-w-[1640px] px-3 md:px-5";

function StrengthTile({ strength }: { strength: (typeof about.strengths)[number] }) {
  const { title, text, picture, link } = strength;
  const Constellation =
    "constellation" in picture ? constellations[picture.constellation] : null;

  return (
    <div className="group flex h-full flex-col">
      <div
        data-draw={Constellation ? "" : undefined}
        className="relative h-52 shrink-0 overflow-hidden"
        style={
          "tint" in picture
            ? {
                background: `radial-gradient(75% 85% at 50% 50%, color-mix(in srgb, ${picture.tint} 30%, transparent), transparent 75%)`,
              }
            : undefined
        }
      >
        {Constellation && (
          <Constellation
            aria-hidden="true"
            className="absolute inset-0 m-auto h-full max-w-full py-3"
          />
        )}
        {"src" in picture && (
          <Image
            src={picture.src}
            alt={picture.alt}
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 50vw, 96vw"
            className="object-cover"
            style={{ objectPosition: picture.position ?? "50% 0%" }}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight font-bold text-white">{title}</h3>
        <p className="mt-3 leading-relaxed text-pretty text-stardust/85">{text}</p>
        {link && (
          <p className="mt-auto pt-4">
            <WarpLink
              href={link.href}
              intensity="far"
              dive={{}}
              className={`font-semibold text-white ${coverLink}`}
            >
              {link.label} <Arrow />
            </WarpLink>
          </p>
        )}
      </div>
    </div>
  );
}

export default function AboutContent() {
  const introRef = useRef<HTMLDivElement>(null);
  const strengthsRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);
  useBentoReveal(introRef);
  useBentoReveal(strengthsRef);
  useBentoReveal(factsRef);

  const [lead, ...bio] = about.bio;

  return (
    <div className="py-8 md:py-10">
      <div className={wrapper}>
        <WarpLink
          href="/"
          className="group mb-8 inline-flex min-h-10 items-center gap-2 px-2 text-stardust/75 transition hover:text-white md:px-3"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          Home galaxy
        </WarpLink>
        <BentoHeading as="h1" title={about.title} text={about.intro} />

        {/* portrait, story and the quick facts */}
        <div
          ref={introRef}
          className="mt-10 grid grid-cols-1 gap-3 md:mt-14 md:grid-cols-6 lg:grid-cols-12"
        >
          <BentoTile
            tilt={4}
            className="aspect-4/5 md:col-span-3 md:aspect-auto md:min-h-104 lg:col-span-4 lg:row-span-2"
          >
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 50vw, 96vw"
              className="object-cover object-[50%_40%]"
            />
          </BentoTile>
          <BentoTile
            tilt={1.5}
            className="md:col-span-6 md:row-start-2 lg:col-span-8 lg:row-start-auto"
          >
            <div className="space-y-4 p-6 md:p-8">
              <p className="max-w-[34ch] font-display text-xl leading-snug font-semibold text-white md:text-2xl">
                {lead}
              </p>
              {bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[68ch] leading-relaxed text-pretty text-stardust/85 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </BentoTile>
          <div className="grid gap-3 md:col-span-3 lg:col-span-8 lg:grid-cols-2">
            <BentoTile tilt={3}>
              <div className="p-6">
                <h2 className={tileTitle}>Interests</h2>
                <ul className="mt-3 space-y-1.5 text-stardust/85">
                  {about.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
            </BentoTile>
            <BentoTile tilt={3}>
              <div className="p-6">
                <h2 className={tileTitle}>Languages</h2>
                <dl className="mt-3 space-y-1.5">
                  {about.languages.map((language) => (
                    <div key={language.name}>
                      <dt className="inline font-semibold text-sun">{language.name}</dt>{" "}
                      <dd className="inline text-stardust/85">{language.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </BentoTile>
          </div>
        </div>
      </div>

      <section aria-labelledby="strengths-title" className={`${wrapper} mt-20 md:mt-28`}>
        <BentoHeading id="strengths-title" title="What I bring" />
        <div
          ref={strengthsRef}
          className="mt-8 grid grid-cols-1 gap-3 md:mt-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {about.strengths.map((strength) => (
            <BentoTile key={strength.title} tilt={3}>
              <StrengthTile strength={strength} />
            </BentoTile>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="certificates-title"
        className={`${wrapper} mt-20 md:mt-28`}
      >
        <BentoHeading id="certificates-title" title="Certificates" />
        <div
          ref={factsRef}
          className="mt-8 grid grid-cols-1 gap-3 md:mt-12 lg:grid-cols-12"
        >
          <BentoTile tilt={1} className="lg:col-span-8">
            <ul className="divide-y divide-white/8 px-6 py-3 md:px-8">
              {about.certificates.map((certificate) => (
                <li
                  key={certificate.name}
                  className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[1fr_auto]"
                >
                  <div>
                    <p className="font-semibold text-white md:text-lg">{certificate.name}</p>
                    <p className="text-stardust/75">{certificate.from}</p>
                  </div>
                  <p className="text-sun">{certificate.date}</p>
                </li>
              ))}
            </ul>
          </BentoTile>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <BentoTile tilt={4} tileClassName="bg-coral! bg-none!">
              <a
                href={`mailto:${site.email}`}
                aria-label={`Contact me at ${site.email}`}
                className="group flex h-full min-h-40 flex-col justify-between p-6 text-void outline-offset-[-6px] outline-void"
              >
                <Arrow className="self-end text-2xl leading-none" />
                <span className="font-display text-2xl leading-tight font-bold">
                  Contact me
                </span>
              </a>
            </BentoTile>
            <BentoTile tilt={4}>
              <WarpLink
                href="/#journey"
                className="group flex h-full min-h-40 flex-col justify-between p-6 text-white outline-offset-[-6px] outline-sun"
              >
                <Arrow className="self-end text-2xl leading-none text-coral" />
                <span className="font-display text-2xl leading-tight font-bold">
                  See the journey
                </span>
              </WarpLink>
            </BentoTile>
          </div>
        </div>
      </section>
    </div>
  );
}
