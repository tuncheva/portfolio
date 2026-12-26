"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import {
  forgetScroll,
  markTraversal,
  rememberScroll,
  returnPosition,
} from "@/lib/scrollMemory";
import {
  makeStreaks,
  drawWarp,
  type WarpPoint,
  type WarpStreak,
} from "@/lib/warp";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type WarpIntensity = "standard" | "far";

/**
 * standard: page-to-page hop.
 * far: "fast forward to another galaxy" — denser, longer streaks,
 * harder acceleration, and a beat of black before arrival.
 */
const WARP_PRESETS = {
  standard: { streaks: 140, accel: 0.75, ease: "power2.in", hold: 0, stretch: 1, fadeOut: 0.45 },
  far: { streaks: 260, accel: 1.4, ease: "power3.in", hold: 0.35, stretch: 1.6, fadeOut: 0.7 },
} as const;

type WarpPreset = (typeof WARP_PRESETS)[WarpIntensity];

export interface WarpOptions {
  intensity?: WarpIntensity;
  /** Screen point the jump opens from, e.g. where the visitor clicked. */
  origin?: WarpPoint;
  /** Colour of the galaxy the jump leads to. */
  tint?: string;
}

interface WarpApi {
  /** Navigate to an internal route through a hyperspace jump. */
  warpTo: (href: string, opts?: WarpOptions) => void;
}

const WarpContext = createContext<WarpApi>({ warpTo: () => {} });

export function useWarp() {
  return useContext(WarpContext);
}

type Phase = "idle" | "leaving" | "arriving";

/**
 * Full-screen warp overlay for page transitions: star streaks accelerate
 * into hyperspace, the route swaps behind the black, then the streaks
 * decelerate and the new page is revealed.
 */
export function WarpTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();

  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<Phase>("idle");
  const progressRef = useRef({ value: 0 });
  const streaksRef = useRef<WarpStreak[] | null>(null);
  const presetRef = useRef<WarpPreset>(WARP_PRESETS.standard);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const failsafeRef = useRef(0);
  const originRef = useRef<WarpPoint | null>(null);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !streaksRef.current) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const progress = progressRef.current.value;
    const origin = originRef.current ?? { x: w / 2, y: h / 2 };
    // The vanishing point glides from the click to the middle of the screen.
    const glide = Math.min(progress * 1.6, 1);
    drawWarp(ctx, streaksRef.current, progress, w, h, presetRef.current.stretch, {
      x: origin.x + (w / 2 - origin.x) * glide,
      y: origin.y + (h / 2 - origin.y) * glide,
    });
  }, []);

  const reset = useCallback(() => {
    phaseRef.current = "idle";
    window.clearTimeout(failsafeRef.current);
    // killTweensOf(progress) would not cancel the timeline's .call().
    tlRef.current?.kill();
    tlRef.current = null;
    gsap.killTweensOf(progressRef.current);
    progressRef.current.value = 0;
    presetRef.current = WARP_PRESETS.standard;
    if (overlayRef.current) {
      gsap.set(overlayRef.current, {
        autoAlpha: 0,
        pointerEvents: "none",
        clearProps: "clipPath",
      });
    }
    originRef.current = null;
  }, []);

  const warpTo = useCallback(
    (href: string, opts?: WarpOptions) => {
      if (href === pathname || phaseRef.current !== "idle") return;
      rememberScroll(pathname);
      const overlay = overlayRef.current;
      if (!overlay) {
        router.push(href);
        return;
      }

      const preset = WARP_PRESETS[opts?.intensity ?? "standard"];
      presetRef.current = preset;
      phaseRef.current = "leaving";
      originRef.current = opts?.origin ?? null;
      // GSAP's ticker (like rAF) freezes in hidden tabs, so tween callbacks
      // may never fire. Whatever happens, finish the jump and never leave
      // the site stuck behind the overlay. Armed before any GSAP call.
      failsafeRef.current = window.setTimeout(
        () => {
          if (phaseRef.current === "leaving") router.push(href);
          reset();
        },
        (preset.accel + preset.hold) * 1000 + 3000,
      );

      if (reducedMotion) {
        gsap.set(overlay, { pointerEvents: "auto" });
        gsap.to(overlay, {
          autoAlpha: 1,
          duration: 0.25,
          onComplete: () => router.push(href),
        });
        return;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      streaksRef.current = makeStreaks(
        preset.streaks,
        Math.hypot(window.innerWidth / 2, window.innerHeight / 2),
        opts?.tint,
      );
      draw();

      gsap.set(overlay, { pointerEvents: "auto" });
      if (opts?.origin) {
        // Space opens as a circle from the point that was clicked.
        const { x, y } = opts.origin;
        const radius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );
        gsap.set(overlay, { autoAlpha: 1 });
        gsap.fromTo(
          overlay,
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          {
            clipPath: `circle(${radius}px at ${x}px ${y}px)`,
            duration: 0.55,
            ease: "power2.in",
          },
        );
      } else {
        gsap.to(overlay, { autoAlpha: 1, duration: 0.2, ease: "none" });
      }
      tlRef.current = gsap
        .timeline()
        .to(progressRef.current, {
          value: 1,
          duration: preset.accel,
          ease: preset.ease,
          onUpdate: draw,
        })
        // a beat of black — the space between galaxies
        .to({}, { duration: preset.hold })
        .call(() => router.push(href));
    },
    [pathname, reducedMotion, router, draw, reset],
  );

  useEffect(() => {
    window.addEventListener("popstate", markTraversal);
    return () => window.removeEventListener("popstate", markTraversal);
  }, []);

  // Back/forward returns to the spot the visitor left from; a #section in the
  // address goes to that section. Both need the pinned chapters in place, as
  // they add several screens to the page's height. Waiting a frame lets the new
  // page finish mounting (Strict Mode mounts it twice, dropping the pins between).
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const remembered = returnPosition(pathname);
      const section = document.getElementById(window.location.hash.slice(1));
      forgetScroll(pathname);
      if (!remembered && !section) return;

      ScrollTrigger.refresh();
      const top =
        remembered ||
        (section ? section.getBoundingClientRect().top + window.scrollY : 0);
      window.scrollTo({ top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // Once the route flips, keep the outward streak as the only warp pass
  // and just fade the overlay away instead of replaying the stars in reverse.
  useEffect(() => {
    if (phaseRef.current !== "leaving") return;
    phaseRef.current = "arriving";

    const overlay = overlayRef.current;
    if (!overlay) {
      reset();
      return;
    }

    if (reducedMotion || !streaksRef.current) {
      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.3,
        delay: 0.1,
        onComplete: reset,
      });
      return;
    }

    gsap.to(overlay, {
      autoAlpha: 0,
      duration: presetRef.current.fadeOut,
      delay: 0.1,
      ease: "power1.inOut",
      onComplete: reset,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const api = useMemo(() => ({ warpTo }), [warpTo]);

  return (
    <WarpContext.Provider value={api}>
      {children}
      <div
        ref={overlayRef}
        className="pointer-events-none invisible fixed inset-0 z-[45] bg-void opacity-0"
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>
    </WarpContext.Provider>
  );
}
