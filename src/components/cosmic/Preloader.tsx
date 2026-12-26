"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { makeStreaks, drawWarp } from "@/lib/warp";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { site } from "@/data/site";

const WARP_MS = 2000;
const STREAK_COUNT = 150;

/** Warp-speed loading screen: stars streak outward, then decelerate into the hero. */
export default function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const finishRef = useRef<(animate: boolean) => void>(null);
  const [done, setDone] = useState(false);
  const { markReady } = useExperience();
  const reducedMotion = usePrefersReducedMotion();

  // Lock page scroll while the preloader is up.
  useEffect(() => {
    if (done) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      // The scrollbar is back and the page a bit narrower: measure the pinned
      // chapters again, or they sit a few pixels off the journey's line.
      ScrollTrigger.refresh();
    };
  }, [done]);

  useEffect(() => {
    if (done) return;

    let raf = 0;
    let finished = false;
    let fadeTween: gsap.core.Tween | undefined;
    let nameTween: gsap.core.Tween | undefined;

    const complete = () => {
      setDone(true);
      markReady();
    };

    const finish = (animate: boolean) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      if (!animate || !overlayRef.current) {
        complete();
        return;
      }
      fadeTween = gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.inOut",
        onComplete: complete,
      });
    };
    finishRef.current = finish;

    // Failsafe: rAF (and GSAP's ticker) is throttled to zero in hidden or
    // backgrounded tabs. Never leave the page behind a locked preloader —
    // if the deadline passes while hidden, dismiss without animation.
    const failsafe = window.setTimeout(
      () => finish(document.visibilityState === "visible"),
      WARP_MS + 3000,
    );

    // Any key skips the warp (click is handled on the overlay).
    const onKeyDown = () => finish(true);
    window.addEventListener("keydown", onKeyDown);

    const teardown = () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
      window.removeEventListener("keydown", onKeyDown);
      fadeTween?.kill();
      nameTween?.kill();
    };

    if (reducedMotion) {
      const timer = window.setTimeout(() => finish(true), 500);
      return () => {
        clearTimeout(timer);
        teardown();
      };
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      finish(false);
      return teardown;
    }

    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const streaks = makeStreaks(STREAK_COUNT, Math.hypot(w / 2, h / 2));
    const start = performance.now();

    const frame = (now: number) => {
      const t = Math.min((now - start) / WARP_MS, 1);
      // Ease-in warp: slow ignition, hard acceleration at the end.
      drawWarp(ctx, streaks, t * t * t, w, h);

      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        finish(true);
      }
    };
    raf = requestAnimationFrame(frame);

    nameTween = gsap.fromTo(
      nameRef.current,
      { autoAlpha: 0, letterSpacing: "0.6em" },
      {
        autoAlpha: 1,
        letterSpacing: "0.25em",
        duration: 1.1,
        ease: "power2.out",
      },
    );

    return teardown;
  }, [reducedMotion, done, markReady]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      onClick={() => finishRef.current?.(true)}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-void"
      role="status"
      aria-label="Loading"
    >
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
      <p
        ref={nameRef}
        className="relative z-10 font-display text-sm tracking-[0.25em] text-stardust/80 uppercase select-none"
      >
        {site.name}
      </p>
    </div>
  );
}
