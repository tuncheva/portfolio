"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The line of light the journey runs along: in the middle, or at the left edge
 * on phones. It fills up with the scroll, and a star rides at the end of it.
 */
export default function TimelinePath() {
  const lineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: 0.5,
          // Measured last, once the pinned chapters have added their height.
          refreshPriority: -1,
        },
      })
      .fromTo(fillRef.current, { scaleY: 0 }, { scaleY: 1 }, 0)
      .fromTo(starRef.current, { top: "0%" }, { top: "100%" }, 0);
  }, []);

  return (
    <div
      ref={lineRef}
      className="pointer-events-none absolute inset-y-0 left-4 w-0.5 -translate-x-1/2 bg-void-line md:left-1/2"
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className="absolute inset-0 origin-top bg-linear-to-b from-denim via-coral to-sun"
      />
      <div
        ref={starRef}
        data-line-star
        className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun glow-sun"
      />
    </div>
  );
}
