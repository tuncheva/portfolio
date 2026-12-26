import { timeline } from "@/data/timeline";
import BentoHeading from "@/components/bento/BentoHeading";
import ProjectChapter from "./ProjectChapter";
import TimelinePath from "./TimelinePath";
import Waypoint from "./Waypoint";

/** School, jobs, awards and projects, one after another along a line of light. */
export default function CosmicTimeline() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="pt-24 pb-12 md:pt-32">
      <div className="mx-auto max-w-[1640px] px-3 md:px-5">
        <BentoHeading
          id="journey-title"
          title="The Journey"
          text="Follow the line: school, work, awards, and a constellation for every project."
        />
      </div>

      {/* the line only spans the entries, so it never crosses the heading */}
      <div className="relative mt-14 md:mt-20">
        <TimelinePath />
        <div className="relative space-y-20 py-6 md:space-y-32 md:py-16">
          {timeline.map((entry, i) =>
            entry.kind === "project" ? (
              <ProjectChapter key={entry.id} project={entry} flip={i % 2 === 1} />
            ) : (
              <Waypoint key={entry.id} entry={entry} flip={i % 2 === 1} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
