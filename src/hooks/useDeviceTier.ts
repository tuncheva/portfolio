"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "high" | "low";

/**
 * Rough performance tier used to scale particle counts and pin durations.
 * Defaults to "low" until measured so weak devices never get the heavy pass.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("low");

  useEffect(() => {
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const memory =
      (navigator as { deviceMemory?: number }).deviceMemory ?? 8;

    setTier(smallScreen || coarsePointer || memory < 4 ? "low" : "high");
  }, []);

  return tier;
}
