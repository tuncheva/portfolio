"use client";

import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { DesignImage } from "@/lib/types";
import { asset } from "@/lib/asset";
import { useViewerChrome } from "./viewerChrome";

interface Props {
  title: string;
  images: DesignImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const navButton =
  "rounded-full border border-void-line bg-void/70 px-4 py-2 font-telemetry text-sm text-stardust/85 transition hover:border-denim hover:text-white";

/** Fullscreen artwork viewer with optional paging through a collection. */
export default function Lightbox({
  title,
  images,
  index,
  onIndexChange,
  onClose,
}: Props) {
  const many = images.length > 1;
  const prev = () => many && onIndexChange((index - 1 + images.length) % images.length);
  const next = () => many && onIndexChange((index + 1) % images.length);
  const dialogRef = useViewerChrome({
    onClose,
    onPrev: many ? prev : undefined,
    onNext: many ? next : undefined,
  });
  const image = images[index];

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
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

      <motion.figure
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.97 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex max-h-full flex-col items-center"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={image.src}
            src={asset(image.src)}
            alt={image.alt}
            width={image.width}
            height={image.height}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="h-auto max-h-[80vh] w-auto max-w-[92vw] rounded-xl border border-void-line object-contain"
          />
        </AnimatePresence>
        <figcaption className="mt-4 flex items-center gap-4 font-telemetry text-xs text-stardust/70">
          <span>{title}</span>
          {many && (
            <span aria-live="polite">
              {index + 1} / {images.length}
            </span>
          )}
        </figcaption>
      </motion.figure>

      {many && (
        <div
          className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" aria-label="Previous design" onClick={prev} className={navButton}>
            ←
          </button>
          <button type="button" aria-label="Next design" onClick={next} className={navButton}>
            →
          </button>
        </div>
      )}
    </motion.div>,
    document.body,
  );
}
