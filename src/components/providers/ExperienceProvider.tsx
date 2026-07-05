"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

interface ExperienceState {
  /** True once the warp-in preloader has finished (or was skipped). */
  ready: boolean;
  markReady: () => void;
}

const ExperienceContext = createContext<ExperienceState>({
  ready: false,
  markReady: () => {},
});

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const value = useMemo(() => ({ ready, markReady }), [ready, markReady]);

  return (
    <ExperienceContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  return useContext(ExperienceContext);
}
