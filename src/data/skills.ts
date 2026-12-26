import type { Skill, SkillGroup } from "@/lib/types";

/** Everything I work with, by field. Shown in full next to the map. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Web",
    category: "web",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "tRPC",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "GSAP",
      "Socket.IO",
      "Zod",
      "PostgreSQL",
      "SQLite",
      "Supabase",
      "Drizzle ORM",
      "UI/UX design",
    ],
  },
  {
    title: "AI and Python",
    category: "ai",
    items: [
      "Python",
      "LLM agents",
      "Prompt engineering",
      "Tool calling",
      "MCP",
      "OpenCV",
      "MediaPipe",
      "scikit-learn",
      "NumPy",
      "pandas",
      "Matplotlib",
      "Jupyter",
      "Flask",
    ],
  },
  {
    title: "Testing and tools",
    category: "tools",
    items: ["Appium", "Xcode", "Vitest", "Testing Library", "Git", "GitHub", "VS Code"],
  },
];

/**
 * The map: the main skills as stars. x/y are percentages of the map; links
 * draw lines between stars; usedIn holds project ids from galaxies.ts.
 */
export const skills: Skill[] = [
  // ── Web — left ──────────────────────────────────────
  { name: "TypeScript", category: "web", x: 20, y: 13, size: 16, links: ["React", "Next.js"], usedIn: ["kairos", "ambassadors"] },
  { name: "React", category: "web", x: 34, y: 27, size: 14, links: ["Next.js", "UI/UX design"], usedIn: ["kairos", "ambassadors"] },
  { name: "Next.js", category: "web", x: 13, y: 35, size: 15, links: ["Tailwind CSS", "Node.js"], usedIn: ["kairos", "ambassadors"] },
  { name: "UI/UX design", category: "web", x: 45, y: 11, size: 12, usedIn: ["kairos", "ambassadors"] },
  { name: "Tailwind CSS", category: "web", x: 31, y: 49, size: 12, usedIn: ["kairos", "ambassadors"] },
  { name: "Node.js", category: "web", x: 8, y: 57, size: 12, links: ["tRPC"], usedIn: ["kairos"] },
  { name: "tRPC", category: "web", x: 20, y: 66, size: 11, links: ["PostgreSQL"], usedIn: ["kairos"] },
  { name: "PostgreSQL", category: "web", x: 11, y: 83, size: 13, links: ["Supabase"], usedIn: ["kairos"] },
  { name: "Supabase", category: "web", x: 28, y: 85, size: 12, usedIn: ["ambassadors"] },

  // ── AI and Python — right ───────────────────────────
  {
    name: "Python",
    category: "ai",
    x: 71,
    y: 32,
    size: 17,
    links: ["LLM agents", "OpenCV", "scikit-learn", "NumPy"],
    usedIn: ["hand-tracking", "facial-recognition", "anomalies-detector", "matrix-calculator"],
    note: "Also at Research Metrics, for AI agents and back ends.",
  },
  {
    name: "LLM agents",
    category: "ai",
    x: 61,
    y: 13,
    size: 15,
    links: ["MCP"],
    usedIn: ["kairos"],
    note: "Also at Research Metrics, since my internship.",
  },
  {
    name: "MCP",
    category: "ai",
    x: 76,
    y: 10,
    size: 12,
    links: ["Prompt engineering"],
    note: "I built an MCP agent during my internship at Research Metrics.",
  },
  { name: "Prompt engineering", category: "ai", x: 87, y: 17, size: 12, usedIn: ["kairos"] },
  { name: "OpenCV", category: "ai", x: 87, y: 38, size: 14, links: ["MediaPipe"], usedIn: ["hand-tracking", "facial-recognition"] },
  { name: "MediaPipe", category: "ai", x: 92, y: 57, size: 12, usedIn: ["hand-tracking"] },
  { name: "scikit-learn", category: "ai", x: 76, y: 55, size: 12, usedIn: ["facial-recognition"] },
  { name: "NumPy", category: "ai", x: 61, y: 47, size: 12, usedIn: ["facial-recognition", "hand-tracking", "matrix-calculator"] },

  // ── Testing and tools — lower middle ────────────────
  { name: "Vitest", category: "tools", x: 47, y: 66, size: 12, links: ["Appium", "Git and GitHub"], usedIn: ["kairos"] },
  {
    name: "Appium",
    category: "tools",
    x: 63,
    y: 71,
    size: 14,
    links: ["Xcode"],
    note: "Automated tests for mobile apps at Research Metrics.",
  },
  {
    name: "Xcode",
    category: "tools",
    x: 80,
    y: 79,
    size: 12,
    note: "Automated tests for mobile apps at Research Metrics.",
  },
  {
    name: "Git and GitHub",
    category: "tools",
    x: 49,
    y: 87,
    size: 13,
    note: "Every project on this site is on GitHub.",
  },
];
