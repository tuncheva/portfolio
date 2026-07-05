import type { TimelineEntry } from "@/lib/types";

/**
 * The unified cosmic journey, oldest → newest.
 * Milestones and projects share one chronological river.
 */
export const timeline: TimelineEntry[] = [
  {
    kind: "milestone",
    id: "education",
    title: "Student",
    org: 'Professional High School of Computer Modeling and Computer Systems "Acad. Blagovest Sendov" (ITPG Varna)',
    period: "ongoing",
    location: "Studentska str. 1, Varna",
    description:
      "Currently in 11th grade, studying artificial intelligence — the launchpad for everything below.",
  },
  {
    kind: "achievement",
    id: "designweekend",
    title: "DesignWeekend",
    placement: "2nd place",
    period: "Nov 2025",
    description:
      "Took second place at the DesignWeekend competition — a sprint of concept, UI, and visual design work.",
    repo: "https://github.com/t1nat/DesignWeekend",
    photo: "/images/design.jpeg",
  },
  {
    kind: "gateway",
    id: "design-galaxy-gateway",
    title: "Design Experience",
    period: "Side quest · ongoing",
    description:
      "Alongside the code, I design the visuals for my school's events — posters, invitations, certificates, and card sets for the student council. They live in their own galaxy.",
    highlights: ["Posters", "Invitations", "Certificates", "Card sets"],
    href: "/designs",
    cta: "Warp to the Design Galaxy",
  },
  {
    kind: "project",
    id: "kairos",
    name: "KAIROS",
    period: "Nov 2025 – Mar 2026",
    description:
      "A focused project built around timely, intelligent actions, designed to turn ideas into practical outcomes when they matter most.",
    tech: ["Next.js", "TypeScript", "tRPC", "Drizzle ORM"],
    github: "https://github.com/t1nat/KAIROS",
    constellation: "kairos",
    accent: "sun",
    award: "2nd place — National IT Competition, Blagoevgrad, Mar 2026",
  },
  {
    kind: "milestone",
    id: "internship",
    title: "Intern",
    org: "Research Metrics",
    location: "Varna, Bulgaria",
    period: "Dec 2025 – May 2026",
    description:
      "First contact with production software — learning how real teams ship real products.",
  },
  {
    kind: "project",
    id: "ambassadors",
    name: "ITPG-Ambassadors",
    period: "Feb 2026",
    description:
      "A collaboration-driven repository for ambassador activities, resources, and initiatives that help grow community impact.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    github: "https://github.com/t1nat/itpg-ambassadors",
    constellation: "ambassadors",
    accent: "denim",
  },
  {
    kind: "project",
    id: "hand-tracking",
    name: "HandTrackingProjects",
    period: "Feb 2026",
    description:
      "A collection of real-time computer vision projects that use hand tracking to create interactive and gesture-based experiences.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/t1nat/HandTrackingProjects",
    constellation: "hand",
    accent: "coral",
  },
  {
    kind: "project",
    id: "facial-recognition",
    name: "Facial-Recognition",
    period: "Feb 2026",
    description:
      "An applied AI project exploring facial recognition workflows for detection, identification, and smart automation use cases.",
    tech: ["Python", "OpenCV"],
    github: "https://github.com/t1nat/Facial-Recognition",
    constellation: "face",
    accent: "denim",
  },
  {
    kind: "project",
    id: "matrix-calculator",
    name: "Matrix-Calculator",
    period: "Mar 2026",
    description:
      "A straightforward linear algebra utility for matrix operations, built for learning, experimentation, and fast computation.",
    tech: ["Linear Algebra", "Matrix Ops"],
    github: "https://github.com/t1nat/matrix-calculator",
    constellation: "matrix",
    accent: "sun",
  },
  {
    kind: "achievement",
    id: "national-it-competition",
    title: "National IT Competition, Blagoevgrad",
    placement: "2nd place",
    period: "Mar 2026",
    description:
      "Second place at the national IT competition in Blagoevgrad, presenting the KAIROS project.",
    repo: "https://github.com/t1nat/KAIROS",
    photo: "/images/blagoevgrad.jpeg",
  },
  {
    kind: "project",
    id: "anomalies-detector",
    name: "AnomaliesDetector",
    period: "May 2026",
    description:
      "A data-focused tool for detecting unusual patterns early, making it easier to catch issues before they escalate.",
    tech: ["Python"],
    github: "https://github.com/t1nat/AnomaliesDetector",
    constellation: "anomalies",
    accent: "coral",
  },
  {
    kind: "milestone",
    id: "junior-developer",
    title: "Junior Developer",
    org: "Research Metrics",
    location: "Varna, Bulgaria",
    period: "Jun 2026 – present",
    description:
      "From intern to teammate — building and shipping as part of the Research Metrics crew.",
    status: "Currently working there as a junior developer.",
  },
];
