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
    photo: { src: "/images/design.jpeg", width: 2730, height: 1536 },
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
      "One workspace for coordinating teams, running projects and publishing events, with AI agents that draft changes and wait for your approval.",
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
      "The web app of my school's ambassador program: ambassadors, mentors, student projects and live voting.",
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
      "Real-time hand tracking in practice: draw in the air, count fingers and control the volume with a pinch.",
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
      "A real-time attendance system that recognises faces through a webcam and logs who was there.",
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
    github: "https://github.com/tuncheva/matrix-calculator",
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
    photo: { src: "/images/blagoevgrad.jpeg", width: 1500, height: 2000 },
  },
  {
    kind: "project",
    id: "anomalies-detector",
    name: "AnomaliesDetector",
    period: "May 2026",
    description:
      "Simulates network traffic and catches what does not belong: DDoS behaviour, port scans and unusual packet sizes.",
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
  {
    kind: "project",
    id: "life-fi",
    name: "Life-Fi",
    period: "Oct – Nov 2026",
    description:
      "A team project that senses people through Wi-Fi instead of a camera: an ESP32 reads how the signal bends around a room and turns it into presence and breathing.",
    tech: ["ESP32", "ESP-IDF", "Python", "Next.js"],
    github: "https://github.com/tuncheva/Life-Fi",
    constellation: "lifefi",
    accent: "denim",
  },
];
