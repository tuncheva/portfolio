"use client";

import { useEffect, useRef } from "react";

interface ViewerChromeOptions {
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Shared dialog plumbing for the fullscreen viewers (Lightbox and
 * NewspaperViewer): body scroll lock, Escape/arrow keys, and focus
 * capture + restore. The scroll unlock is an effect cleanup, so it can
 * never be left stuck by an interrupted animation.
 */
export function useViewerChrome({ onClose, onPrev, onNext }: ViewerChromeOptions) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Keep the latest handlers without re-binding listeners every render.
  const handlers = useRef({ onClose, onPrev, onNext });
  handlers.current = { onClose, onPrev, onNext };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const previouslyFocused = document.activeElement as HTMLElement | null;
    // Focus the first button (the close control renders first).
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handlers.current.onClose();
      } else if (e.key === "ArrowRight") {
        handlers.current.onNext?.();
      } else if (e.key === "ArrowLeft") {
        handlers.current.onPrev?.();
      } else if (e.key === "Tab") {
        // Minimal focus trap: cycle through the dialog's buttons.
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button, a[href]",
        );
        if (!focusables || focusables.length === 0) return;
        const list = Array.from(focusables);
        const idx = list.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey
          ? (idx - 1 + list.length) % list.length
          : (idx + 1) % list.length;
        list[next].focus();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  return dialogRef;
}
