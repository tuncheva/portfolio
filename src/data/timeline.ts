import type { TimelineEntry } from "@/lib/types";

/**
 * The journey along the line, oldest → newest. Projects also get their own
 * page (see galaxies.ts), and every achievement shows up in the "About me"
 * tile on the start screen.
 */
export const timeline: TimelineEntry[] = [
  {
    kind: "milestone",
    id: "education",
    title: "Student",
    org: "ITPG Varna",
    period: "Graduating in 2027",
    description:
      "I'm in 12th grade at the Professional High School of Computer Modeling and Computer Systems “Acad. Blagovest Sendov”, studying Artificial Intelligence Programming.",
  },
  {
    kind: "milestone",
    id: "student-council",
    title: "Chair of the Student Council",
    org: "ITPG Varna",
    period: "2024 – 2026",
    description:
      "I organised a charity Christmas bazaar, the Day of Natural Sciences, Earth Day, debates, quizzes and stage performances for Vasil Levski Day. For the “Magic Evening of Talents” I organised the theatre production, edited scripts and played the lead role.",
    images: [
      {
        src: "/images/designs/certificate-earth-day.jpg",
        alt: "Certificate I designed for Earth Day",
      },
      {
        src: "/images/designs/poster-mental-health.jpg",
        alt: "Poster I designed for World Mental Health Day",
      },
      {
        src: "/images/designs/poster-christmas.jpg",
        alt: "Poster I designed for the charity Christmas bazaar",
      },
      {
        src: "/images/designs/invitation-talents.jpg",
        alt: "Invitation I designed for the Magic Evening of Talents",
      },
    ],
    link: { href: "/designs", label: "See what I designed for the events" },
  },
  {
    kind: "achievement",
    id: "essay",
    title: "National essay contest",
    short: "National essay contest",
    placement: "1st place",
    period: "Jun 2024",
    description: "For my essay in the contest “The Security I Dream Of!”.",
  },
  {
    kind: "achievement",
    id: "designweekend",
    title: "Design Weekend, Plovdiv",
    short: "Design Weekend",
    placement: "2nd place",
    period: "Nov 2025",
    description: "Our team designed and built a website for a robotics academy.",
    repo: "https://github.com/tuncheva/DesignWeekend",
    photo: {
      src: "/images/design.jpeg",
      alt: "Our team on stage at Design Weekend with the certificates",
    },
  },
  {
    kind: "project",
    id: "kairos",
    name: "KAIROS",
    period: "Nov 2025 – present",
    description:
      "One workspace for coordinating teams, running projects and publishing events, with AI agents that draft changes and wait for your approval. It is also my diploma project.",
    tech: ["Next.js", "TypeScript", "tRPC", "Drizzle ORM"],
    github: "https://github.com/tuncheva/KAIROS",
    constellation: "kairos",
    award: "2nd place, National IT Competition, Blagoevgrad, Mar 2026",
  },
  {
    kind: "milestone",
    id: "internship",
    title: "Intern",
    org: "Research Metrics",
    period: "Dec 2025 – May 2026",
    description:
      "I learned to build AI agents with Python: a support bot, a research agent and an MCP agent. I also worked on the company's real projects, as part of a team.",
  },
  {
    kind: "project",
    id: "ambassadors",
    name: "ITPG-Ambassadors",
    period: "Jan – Feb 2026",
    description:
      "The web app of my school's ambassador program: ambassadors, mentors, student projects and live voting.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    github: "https://github.com/tuncheva/itpg-ambassadors",
    constellation: "ambassadors",
  },
  {
    kind: "project",
    id: "hand-tracking",
    name: "HandTrackingProjects",
    period: "Jan – Feb 2026",
    description:
      "Real-time hand tracking in practice: draw in the air, count fingers and control the volume with a pinch.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/tuncheva/HandTrackingProjects",
    constellation: "hand",
  },
  {
    kind: "project",
    id: "facial-recognition",
    name: "Facial-Recognition",
    period: "Jan – Feb 2026",
    description:
      "A real-time attendance system that recognises faces through a webcam and logs who was there.",
    tech: ["Python", "OpenCV"],
    github: "https://github.com/tuncheva/Facial-Recognition",
    constellation: "face",
  },
  {
    kind: "achievement",
    id: "national-it-competition",
    title: "National IT Competition, Blagoevgrad",
    short: "National IT Competition",
    placement: "2nd place",
    period: "Mar 2026",
    description: "With KAIROS.",
    photo: {
      src: "/images/blagoevgrad.jpeg",
      alt: "Holding the diplomas and the cup at the National IT Competition in Blagoevgrad",
      position: "50% 60%",
    },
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
  },
  {
    kind: "project",
    id: "anomalies-detector",
    name: "AnomaliesDetector",
    period: "May 2026",
    description:
      "Simulates network traffic and catches what does not belong: DDoS behaviour, port scans and unusual packet sizes.",
    tech: ["Python"],
    github: "https://github.com/tuncheva/AnomaliesDetector",
    constellation: "anomalies",
  },
  {
    kind: "milestone",
    id: "junior-developer",
    title: "Junior Developer",
    org: "Research Metrics",
    period: "Jun 2026 – present",
    description:
      "Mostly testing, including automated tests for Android and iOS. I also work on AI agents, language model integrations, Python back ends, web development and documentation, on the company's real projects and as part of a team.",
    current: true,
  },
  {
    kind: "achievement",
    id: "srebarna",
    title: "Literary contest, Srebarna 2026",
    short: "Srebarna literary contest",
    placement: "2nd place",
    period: "Jun 2026",
    description: "At the International Ecological Forum.",
  },
  {
    kind: "project",
    id: "life-fi",
    name: "Life-Fi",
    period: "Oct – Nov 2026",
    description:
      "A team project that senses people through Wi-Fi instead of a camera: an ESP32 reads how the signal bends around a room and turns it into presence and breathing. My part is the research, the documentation and preparing the data.",
    tech: ["ESP32", "ESP-IDF", "Python", "Next.js"],
    github: "https://github.com/tuncheva/Life-Fi",
    constellation: "lifefi",
  },
];
