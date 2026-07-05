"use client";

import { useRef, type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The glowing river running down the center of the journey.
 * The gradient fill grows with scroll progress through the timeline.
 */
export default function TimelinePath({
  containerRef,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !fillRef.current) return;

      gsap.fromTo(
        fillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 85%",
            scrub: 0.5,
          },
        },
      );
    },
    { dependencies: [containerRef] },
  );

  return (
    <div
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 md:block"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-void-line/60" />
      <div
        ref={fillRef}
        className="absolute inset-0 bg-gradient-to-b from-denim via-coral to-sun"
        style={{ boxShadow: "0 0 14px rgba(253, 230, 138, 0.45)" }}
      />
    </div>
  );
}
