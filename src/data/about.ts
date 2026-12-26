import type { ConstellationId } from "@/lib/types";

interface Strength {
  title: string;
  text: string;
  /** What the tile shows above the text. */
  picture:
    | { constellation: ConstellationId; tint: string }
    | { src: string; alt: string; position?: string };
  link?: { href: string; label: string };
}

const strengths: Strength[] = [
  {
    title: "AI agents",
    text: "At Research Metrics I learned to build them with Python: a support bot, a research agent and an MCP agent. In KAIROS, my diploma project, five agents draft changes and wait for approval.",
    picture: {
      src: "/images/projects/kairos-approve.jpg",
      alt: "A KAIROS agent showing a draft that waits for approval",
      position: "50% 60%",
    },
    link: { href: "/projects/kairos", label: "Visit KAIROS" },
  },
  {
    title: "Testing",
    text: "Most of my work at Research Metrics is testing, including automated tests for Android and iOS. I also write tests for my own projects, such as KAIROS.",
    picture: { constellation: "anomalies", tint: "#6FC3BC" },
  },
  {
    title: "Leading a team",
    text: "I was Chair of the Student Council, and Project Manager at Research Metrics and on a school project: I kept the deadlines, knew each person's role and kept track of the development.",
    picture: {
      src: "/images/design.jpeg",
      alt: "Our team on stage at Design Weekend",
      position: "50% 45%",
    },
  },
  {
    title: "Web engineering",
    text: "Next.js, React, TypeScript and Tailwind CSS: full-stack apps from the database to the pixels. KAIROS and ITPG-Ambassadors are both built this way.",
    picture: { constellation: "ambassadors", tint: "#7FA6E8" },
  },
  {
    title: "Computer vision",
    text: "Python, OpenCV and MediaPipe: real-time hand tracking and an attendance system that recognises faces.",
    picture: { constellation: "hand", tint: "#FF9642" },
  },
  {
    title: "Design",
    text: "UI/UX and graphic design. I make the posters, invitations and certificates for our school events.",
    picture: {
      src: "/images/designs/invitation-talents.jpg",
      alt: "Invitation I designed for the Magic Evening of Talents",
    },
    link: { href: "/designs", label: "Warp to the Design Galaxy" },
  },
];

/** Everything on the /about page lives here. */
export const about = {
  title: "About me",
  intro:
    "The person I really am – what I build, what I'm passionate about, and why I love building it.",

  /** Shown next to the photo; the first paragraph is set large. */
  bio: [
    "I'm Tina, a 12th-grader studying Artificial Intelligence Programming at ITPG Varna, and a junior developer at Research Metrics.",
    "I started there as an intern in December 2025 and joined the team as a junior developer in June 2026.",
    "I like working on both ends of the spectrum: full-stack web apps with Next.js and TypeScript, and Python projects such as hand tracking, facial recognition and network anomaly detection. The common thread is turning something abstract into something you can actually see working.",
    "I'd like to study cybersecurity at university, because building the thing is only half the problem; understanding how it should behave and how people actually respond to it is the other half.",
  ],

  interests: ["Cybersecurity", "Artificial intelligence", "Psychology"],

  languages: [
    { name: "Bulgarian", level: "Native" },
    { name: "English", level: "B2 with a Cambridge certificate, currently taking a C1 course" },
  ],

  strengths,

  /** Newest first. */
  certificates: [
    {
      name: "Playwriting workshop",
      from: "International Black Sea Theatre Festival, Varna",
      date: "Sept 2026",
    },
    {
      name: "AquaSense IoT Hackathon, “Digital Twin of a Body of Water”",
      from: "Burgas",
      date: "May 2026",
    },
    {
      name: "European Parliament Ambassador Schools seminar",
      from: "Brussels",
      date: "Mar 2026",
    },
    {
      name: "National AI Competition, participant",
      from: "Plovdiv",
      date: "Mar 2026",
    },
    {
      name: "Cambridge English Preliminary, Grade A",
      from: "Level B2",
      date: "Jun 2023",
    },
  ],
};
