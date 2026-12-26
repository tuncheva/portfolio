"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { DesignNewspaper } from "@/lib/types";
import { asset } from "@/lib/asset";
import { useViewerChrome } from "./viewerChrome";

interface Props {
  item: DesignNewspaper;
  onClose: () => void;
}

const navButton =
  "rounded-full border border-void-line bg-void/70 px-4 py-2 font-telemetry text-sm text-stardust/85 transition hover:border-denim hover:text-white";

/**
 * Page-flip viewer for newspaper-style pieces: each page turns over in 3D
 * like a real broadsheet. Reduced-motion users get a plain crossfade
 * (MotionConfig reducedMotion="user" strips the rotation automatically).
 */
export default function NewspaperViewer({ item, onClose }: Props) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const many = item.pages.length > 1;

  const go = (dir: 1 | -1) => {
    if (!many) return;
    setDirection(dir);
    setPage((p) => (p + dir + item.pages.length) % item.pages.length);
  };

  const dialogRef = useViewerChrome({
    onClose,
    onPrev: many ? () => go(-1) : undefined,
    onNext: many ? () => go(1) : undefined,
  });
  const current = item.pages[page];

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-void/90 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        aria-label="Close viewer"
        onClick={onClose}
        className={`absolute top-4 right-4 ${navButton}`}
      >
        ✕
      </button>

      <figure
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full flex-col items-center"
        style={{ perspective: 1600 }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={current.src}
            custom={direction}
            src={asset(current.src)}
            alt={current.alt}
            width={current.width}
            height={current.height}
            variants={{
              // the incoming page swings in like paper being turned
              enter: (d: number) => ({ rotateY: d >= 0 ? 70 : -70, opacity: 0.4 }),
              center: { rotateY: 0, opacity: 1 },
              exit: (d: number) => ({ rotateY: d >= 0 ? -80 : 80, opacity: 0.3 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{
              transformOrigin: direction >= 0 ? "left center" : "right center",
              backfaceVisibility: "hidden",
            }}
            // tapping the page turns it too — just like a newspaper
            onClick={() => go(1)}
            className={`h-auto max-h-[80vh] w-auto max-w-[92vw] rounded-sm border border-void-line object-contain ${
              many ? "cursor-pointer" : ""
            }`}
          />
        </AnimatePresence>
        <figcaption className="mt-4 flex items-center gap-4 font-telemetry text-xs text-stardust/70">
          <span>{item.title}</span>
          {many && (
            <span aria-live="polite">
              page {page + 1} / {item.pages.length}
            </span>
          )}
        </figcaption>
      </figure>

      {many && (
        <div
          className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" aria-label="Previous page" onClick={() => go(-1)} className={navButton}>
            ←
          </button>
          <button type="button" aria-label="Next page" onClick={() => go(1)} className={navButton}>
            →
          </button>
        </div>
      )}
    </motion.div>,
    document.body,
  );
}
