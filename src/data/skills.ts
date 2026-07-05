import type { Skill } from "@/lib/types";

/**
 * Skills laid out as a constellation map.
 * x/y are percentages of the container; links draw lines between stars.
 */
export const skills: Skill[] = [
  // ── Web cluster (denim) — upper left ────────────────
  { name: "TypeScript", category: "web", x: 22, y: 22, size: 14, links: ["React", "Next.js"] },
  { name: "React", category: "web", x: 34, y: 38, size: 12, links: ["Next.js"] },
  { name: "Next.js", category: "web", x: 16, y: 48, size: 13, links: ["Tailwind CSS"] },
  { name: "Tailwind CSS", category: "web", x: 30, y: 62, size: 10, links: [] },
  { name: "Supabase", category: "web", x: 44, y: 24, size: 9, links: ["TypeScript"] },

  // ── AI / CV cluster (coral) — right side ────────────
  { name: "Python", category: "ai", x: 74, y: 26, size: 14, links: ["OpenCV", "MediaPipe", "LLM Agents"] },
  { name: "LLM Agents", category: "ai", x: 60, y: 12, size: 12, links: ["Prompt Engineering"] },
  { name: "Prompt Engineering", category: "ai", x: 80, y: 8, size: 10, links: [] },
  { name: "OpenCV", category: "ai", x: 84, y: 44, size: 12, links: ["MediaPipe"] },
  { name: "MediaPipe", category: "ai", x: 68, y: 52, size: 10, links: [] },
  { name: "Data Analysis", category: "ai", x: 88, y: 66, size: 9, links: ["OpenCV"] },

  // ── Tools cluster (sun) — lower middle ──────────────
  { name: "Git & GitHub", category: "tools", x: 50, y: 78, size: 11, links: ["VS Code", "Testing"] },
  { name: "VS Code", category: "tools", x: 62, y: 88, size: 9, links: [] },
  { name: "SQL", category: "tools", x: 38, y: 88, size: 9, links: ["Git & GitHub"] },
  { name: "Testing", category: "tools", x: 66, y: 70, size: 9, links: [] },

  // ── Design (web/denim) — lower left ─────────────────
  { name: "UI / UX Design", category: "web", x: 14, y: 76, size: 11, links: ["Tailwind CSS"] },
];
