/**
 * Everything on the /about page lives here — edit freely, the layout
 * adapts to more or fewer paragraphs, focus areas, and passions.
 */

export const about = {
  eyebrow: "Study focus",
  title: "About Me",
  intro:
    "The person I really am – what I build, what I'm passionate about, and why I love building it.",

  /** Bio paragraphs shown next to the photo. */
  bio: [
    "I'm Tina - an 11th-grader studying Artificial intelligence in ITPG - Varna, and a junior developer at Research Metrics. I started as an intern in December 2025 and joined the team properly in June 2026.",
    "I like working on both ends of the spectrum: full-stack web apps with Next.js and TypeScript, and computer vision experiments in Python - hand tracking, facial recognition, anomaly detection. The common thread is turning something abstract into something you can actually see working.",
    "Outside of the code itself, I'm interested in the questions around it - AI ethics, psychology, and cybersecurity. I'd like to study cybersecurity at university, because building the thing is only half the problem; understanding how it should behave and how people actually respond to it is the other half.",
  ],

  /** Deeper skill write-ups, grouped like the constellation on the home page. */
  focus: [
    {
      title: "Web Engineering",
      accent: "denim" as const,
      text: "Next.js, React, TypeScript, Tailwind CSS, Supabase and Drizzle — I build full-stack apps end to end, from the schema to the pixels. KAIROS and ITPG-Ambassadors are both built this way.",
    },
    {
      title: "AI & Computer Vision",
      accent: "coral" as const,
      text: "Python, OpenCV and MediaPipe. Real-time hand tracking, facial recognition workflows, and anomaly detection in data — I love code that perceives the world.",
    },
    {
      title: "Studies & Interests",
      accent: "sun" as const,
      text: "Studying artificial intelligence at school, with a focus on the specialization behind the field. I’m especially interested in AI ethics, psychology, and cybersecurity.",
    },
    {
      title: "Design",
      accent: "denim" as const,
      text: "UI/UX and visual design — interfaces that are as considered as the code behind them. DesignWeekend was one of the places where I got to put that into practice.",
    },
  ],

  /** Skills shown in the professional section. */
  professional: {
    eyebrow: "Core strengths",
    title: "What I Bring",
    intro:
      "A skills-first snapshot of the tools, patterns, and habits I bring to a team.",
    groups: [
      {
        title: "AI / LLM Systems",
        accent: "coral" as const,
        items: [
          {
            name: "Agent orchestration",
            detail:
              "Designing multi-step agent flows that stay organized, traceable, and easy to extend.",
          },
          {
            name: "LLM integration",
            detail:
              "Connecting model calls to real applications with structured outputs, logging, and predictable behavior.",
          },
          {
            name: "Prompt engineering",
            detail:
              "Writing and refining prompts for complex workflows so the system stays useful instead of vague.",
          },
          {
            name: "Computer-use workflows",
            detail:
              "Building browser-driven automation for navigation, extraction, and repeatable task execution.",
          },
        ],
      },
      {
        title: "Backend / Python",
        accent: "denim" as const,
        items: [
          {
            name: "Modular architecture",
            detail:
              "Structuring Python code into clear modules with maintainable boundaries and configuration handling.",
          },
          {
            name: "Data pipelines",
            detail:
              "Working with queued processing, routing, ingestion, and worker coordination for reliable flows.",
          },
          {
            name: "Scraping & extraction",
            detail:
              "Collecting and normalizing web data with extraction logic that handles real-world edge cases.",
          },
          {
            name: "Data modeling",
            detail:
              "Keeping models, fields, and schemas aligned so data stays consistent across the stack.",
          },
        ],
      },
      {
        title: "Engineering Practice",
        accent: "sun" as const,
        items: [
          {
            name: "Refactoring",
            detail:
              "Turning messy or duplicated code into one clearer path that is easier to maintain.",
          },
          {
            name: "Testing",
            detail:
              "Using unit, CLI, end-to-end, and compatibility tests to keep changes safe.",
          },
          {
            name: "Documentation",
            detail:
              "Explaining systems clearly through notes, guides, and technical analysis.",
          },
        ],
      },
    ],
    workingStyle: [
      "I work across the full lifecycle — spec, implementation, debugging, refactor, and documentation.",
      "I like building conventions, templates, and standards that other people can keep using.",
    ],
  },

  /** Passion cards. */
  passions: [
    {
      emoji: "👁️",
      title: "Code that sees",
      text: "Computer vision feels like giving software senses. Watching a program recognize a hand or a face for the first time never gets old.",
    },
    {
      emoji: "🌌",
      title: "Creative frontend",
      text: "Interfaces that feel alive — animation, particles, and little details that make people want to scroll one more screen.",
    },
    {
      emoji: "🧩",
      title: "Puzzles & math",
      text: "From matrix operations to debugging a stubborn edge case — the moment a hard problem clicks is my favorite feeling in engineering.",
    },
    {
      emoji: "🚀",
      title: "Learning fast",
      text: "From first internship to junior developer in six months. I collect new tools and techniques the way other people collect stickers.",
    },
  ],
} as const;
