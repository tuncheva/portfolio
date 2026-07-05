"use client";

import { useRef } from "react";
import { timeline } from "@/data/timeline";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelinePath from "./TimelinePath";
import ProjectChapter from "./ProjectChapter";
import MilestoneNode from "./MilestoneNode";
import AchievementNode from "./AchievementNode";
import GatewayNode from "./GatewayNode";

/**
 * The unified cosmic journey: education → internship → junior developer,
 * with the six project constellations interleaved chronologically.
 */
export default function CosmicTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Alternate project chapters left/right as the river flows.
  let projectIndex = 0;

  return (
    <div id="journey" className="relative py-24">
      <SectionHeading
        eyebrow="Mission log"
        title="The Journey"
        sub="Scroll through the waypoints — every constellation is a project, every flare a milestone."
      />

      {/* The river only spans the entries, so it never crosses the heading. */}
      <div ref={containerRef} className="relative mt-16">
        <TimelinePath containerRef={containerRef} />

        <div className="relative space-y-16 md:space-y-24">
          {timeline.map((entry) =>
            entry.kind === "project" ? (
              <ProjectChapter
                key={entry.id}
                project={entry}
                flip={projectIndex++ % 2 === 1}
              />
            ) : entry.kind === "achievement" ? (
              <AchievementNode key={entry.id} achievement={entry} />
            ) : entry.kind === "gateway" ? (
              <GatewayNode key={entry.id} gateway={entry} />
            ) : (
              <MilestoneNode key={entry.id} milestone={entry} />
            ),
          )}
        </div>
      </div>
    </div>
  );
}
