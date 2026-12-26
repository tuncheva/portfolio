import { asset } from "@/lib/asset";

export const site = {
  name: "Tina Tuncheva",
  role: "Junior Developer",
  company: "Research Metrics",
  location: "Varna, Bulgaria",
  tagline:
    "I turn ideas into software you can see working — from real-time computer vision to full-stack web apps.",
  email: "tinatuncheva1@gmail.com",
  github: "https://github.com/tuncheva",
  githubHandle: "tuncheva",
  linkedin: "https://www.linkedin.com/in/tina-tuncheva-a768ba41b/",
  cvPath: asset("/cv/tina-tuncheva-cv.pdf"),
  cvPathBg: asset("/cv/tina-tuncheva-cv-bg.pdf"),
  portrait: "/images/tina.jpeg",
} as const;
