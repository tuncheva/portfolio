/**
 * Shared hyperspace-streak math, used by the Preloader (warp-in on first
 * load) and the WarpTransitionProvider (warp between pages).
 */
import { palette } from "@/lib/palette";

export interface WarpStreak {
  angle: number;
  dist: number;
  speed: number;
  width: number;
  color: string;
}

export interface WarpPoint {
  x: number;
  y: number;
}

const STREAK_COLORS = ["#ffffff", palette.sun, palette.denim, "#ffffff", "#ffffff"];

/** Pass `tint` to colour the jump like the galaxy it leads to. */
export function makeStreaks(count: number, maxR: number, tint?: string): WarpStreak[] {
  const colors = tint ? ["#ffffff", tint, tint, "#ffffff", palette.sun] : STREAK_COLORS;
  return Array.from({ length: count }, () => ({
    angle: Math.random() * Math.PI * 2,
    dist: 20 + Math.random() * maxR * 0.5,
    speed: 0.4 + Math.random() * 0.9,
    width: 0.6 + Math.random() * 1.6,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

/**
 * Draw one frame. `warp` runs 0 (still stars) → 1 (full hyperspace).
 * `stretch` scales streak travel and length — >1 reads as a longer,
 * faster jump (used by the far-warp to another galaxy).
 * `center` is the vanishing point; it defaults to the middle of the screen.
 */
export function drawWarp(
  ctx: CanvasRenderingContext2D,
  streaks: WarpStreak[],
  warp: number,
  w: number,
  h: number,
  stretch = 1,
  center: WarpPoint = { x: w / 2, y: h / 2 },
): void {
  const { x: cx, y: cy } = center;
  const maxR = Math.hypot(w / 2, h / 2);

  ctx.clearRect(0, 0, w, h);
  for (const s of streaks) {
    const d = s.dist + warp * maxR * 1.6 * s.speed * stretch;
    if (d > maxR * 1.4) continue;
    const len = 2 + warp * 160 * s.speed * stretch;
    const x1 = cx + Math.cos(s.angle) * d;
    const y1 = cy + Math.sin(s.angle) * d;
    const x2 = cx + Math.cos(s.angle) * (d + len);
    const y2 = cy + Math.sin(s.angle) * (d + len);

    ctx.globalAlpha = 0.25 + warp * 0.75;
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
