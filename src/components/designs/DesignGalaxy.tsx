"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { designGalaxy } from "@/data/designs";
import type { DesignItem } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";
import WarpLink from "@/components/ui/WarpLink";
import DesignNebula from "./DesignNebula";
import DesignCarousel from "./DesignCarousel";
import Lightbox from "./Lightbox";
import NewspaperViewer from "./NewspaperViewer";

interface ViewerState {
  item: DesignItem;
  index: number;
}

function imagesOf(item: DesignItem) {
  if (item.kind === "single") return [item.image];
  if (item.kind === "collection") return item.images;
  return item.pages;
}

/** The Design Galaxy: her artwork, one warp away from the code. */
export default function DesignGalaxy() {
  const [viewer, setViewer] = useState<ViewerState | null>(null);

  return (
    <div className="relative px-6 py-24 md:py-28">
      <DesignNebula />

      {/* return route */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative mx-auto mb-14 w-full max-w-6xl"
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
          Back to the home galaxy
        </WarpLink>
      </motion.div>

      <div className="relative">
        <SectionHeading
          title={designGalaxy.title}
          sub={designGalaxy.intro}
        />

        {/* the orbit: designs circulate, the front one shows whole */}
        <DesignCarousel
          onOpen={(item) =>
            setViewer({
              item,
              index: item.kind === "collection" ? (item.cover ?? 0) : 0,
            })
          }
        />

        {/* closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-24 flex flex-wrap items-center justify-center gap-4"
        >
          <WarpLink
            href="/"
            className="rounded-full bg-coral px-7 py-3 font-display text-sm font-semibold text-void transition hover:brightness-110 hover:glow-coral"
          >
            Return to the Journey
          </WarpLink>
          <WarpLink
            href="/about"
            className="rounded-full border border-denim/50 px-7 py-3 font-display text-sm font-semibold text-denim transition hover:border-denim hover:glow-denim"
          >
            About Me
          </WarpLink>
        </motion.div>
      </div>

      <AnimatePresence>
        {viewer &&
          (viewer.item.kind === "newspaper" ? (
            <NewspaperViewer
              key="viewer"
              item={viewer.item}
              onClose={() => setViewer(null)}
            />
          ) : (
            <Lightbox
              key="viewer"
              title={viewer.item.title}
              images={imagesOf(viewer.item)}
              index={viewer.index}
              onIndexChange={(index) => setViewer({ ...viewer, index })}
              onClose={() => setViewer(null)}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}
