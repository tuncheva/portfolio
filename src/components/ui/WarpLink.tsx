"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import {
  useWarp,
  type WarpIntensity,
} from "@/components/providers/WarpTransitionProvider";

interface Props {
  href: string;
  className?: string;
  /** "far" plays the long intergalactic jump instead of the standard hop. */
  intensity?: WarpIntensity;
  children: ReactNode;
}

/** An internal link that travels through the warp overlay. */
export default function WarpLink({ href, className, intensity, children }: Props) {
  const { warpTo } = useWarp();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let new-tab / modified clicks behave like normal links.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    warpTo(href, { intensity });
  };

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
