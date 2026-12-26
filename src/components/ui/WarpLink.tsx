"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import {
  useWarp,
  type WarpIntensity,
} from "@/components/providers/WarpTransitionProvider";

interface Props extends Omit<ComponentProps<typeof Link>, "href" | "onClick"> {
  href: string;
  /** "far" plays the long intergalactic jump instead of the standard hop. */
  intensity?: WarpIntensity;
  /** Open space from the point of the click, optionally in a galaxy's colour. */
  dive?: { tint?: string };
}

/** An internal link that travels through the warp overlay. */
export default function WarpLink({ href, intensity, dive, children, ...rest }: Props) {
  const { warpTo } = useWarp();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let new-tab / modified clicks behave like normal links.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();

    let origin: { x: number; y: number } | undefined;
    if (dive) {
      const box = e.currentTarget.getBoundingClientRect();
      // detail 0 = keyboard activation, which has no pointer position.
      origin =
        e.detail === 0
          ? { x: box.left + box.width / 2, y: box.top + box.height / 2 }
          : { x: e.clientX, y: e.clientY };
    }
    warpTo(href, { intensity, origin, tint: dive?.tint });
  };

  return (
    <Link href={href} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
