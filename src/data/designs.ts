import type { DesignItem } from "@/lib/types";

/**
 * The Design Galaxy (/designs). Add new artworks by appending items —
 * the gallery and lightbox adapt automatically.
 *
 * kinds: "single" (one image) · "collection" (browsable set, e.g. cards)
 *        · "newspaper" (multi-page, opens with the page-flip viewer)
 * width/height = intrinsic pixels of the file (keeps the grid stable).
 */

export const designGalaxy = {
  title: "The Design Galaxy",
  intro:
    "Every design has its place. Browse with the arrows or tap to open.",
} as const;

export const designs: DesignItem[] = [
  {
    kind: "newspaper",
    id: "school-newspaper",
    title: "“Изгубените герои” — School Magazine",
    category: "newspaper",
    period: "Jan 2024",
    description:
      "An electronic student magazine about the lost heroes of history and who preserves their memory — six pages, designed cover to cover. Tap to flip through it.",
    accent: "sun",
    pages: Array.from({ length: 6 }, (_, i) => ({
      src: `/images/designs/newspaper/page-${String(i + 1).padStart(2, "0")}.jpg`,
      alt: `“Изгубените герои” school magazine, page ${i + 1} of 6`,
      width: 1273,
      height: 1800,
    })),
  },
  {
    kind: "single",
    id: "poster-christmas",
    title: "Christmas Bazaar Poster",
    category: "poster",
    period: "Dec 2025",
    description:
      "Poster for the school's charity Christmas bazaar — proceeds went to a good cause.",
    accent: "coral",
    image: {
      src: "/images/designs/poster-christmas.jpg",
      alt: "Watercolor Christmas poster inviting students to the school Christmas bazaar",
      width: 1273,
      height: 1800,
    },
  },
  {
    kind: "single",
    id: "poster-mental-health",
    title: "World Mental Health Day",
    category: "poster",
    period: "Oct 2025",
    description:
      "Awareness poster for World Mental Health Day — \"You are not alone.\"",
    accent: "denim",
    image: {
      src: "/images/designs/poster-mental-health.jpg",
      alt: "Black-and-white op-art poster for World Mental Health Day with the message 'There is someone to help you — you are not alone'",
      width: 1273,
      height: 1800,
    },
  },
  {
    kind: "single",
    id: "invitation-talents",
    title: "“Magic Evening of Talents” Invitation",
    category: "invitation",
    period: "Jun 2026",
    description:
      "Invitation to the annual school concert at the Otets Paisiy community center.",
    accent: "denim",
    image: {
      src: "/images/designs/invitation-talents.jpg",
      alt: "Elegant blue-ornament invitation to the annual school concert 'Magic Evening of Talents'",
      width: 1800,
      height: 1277,
    },
  },
  {
    kind: "collection",
    id: "valentine-cards",
    title: "Valentine's Day Cards",
    category: "card",
    period: "Feb 2026",
    description:
      "A set of nine Valentine's cards designed for the school card exchange — browse the whole series.",
    accent: "coral",
    cover: 5,
    images: Array.from({ length: 9 }, (_, i) => ({
      src: `/images/designs/valentines/valentine-${String(i + 1).padStart(2, "0")}.jpg`,
      alt: `Valentine's Day card design ${i + 1} of 9`,
      width: 645,
      height: 900,
    })),
  },
  {
    kind: "single",
    id: "certificate-christmas",
    title: "Christmas Certificate",
    category: "certificate",
    period: "Dec 2025",
    description: "Award certificate for the school's Christmas events.",
    accent: "coral",
    image: {
      src: "/images/designs/certificate-christmas.jpg",
      alt: "Christmas-themed award certificate for school events",
      width: 1800,
      height: 1273,
    },
  },
  {
    kind: "single",
    id: "certificate-science-day",
    title: "“Natural Sciences Expert” Award",
    category: "certificate",
    period: "Mar 2025",
    description:
      "Award certificate for the school's Day of Natural Sciences, made for the student council.",
    accent: "sun",
    image: {
      src: "/images/designs/certificate-science-day.jpg",
      alt: "Green certificate awarding the title 'Natural Sciences Expert' for the school science day",
      width: 1800,
      height: 1273,
    },
  },
  {
    kind: "single",
    id: "certificate-earth-day",
    title: "Earth Day Certificate",
    category: "certificate",
    period: "Apr 2024",
    description:
      "Participation certificate for the school games held for Earth Day.",
    accent: "denim",
    image: {
      src: "/images/designs/certificate-earth-day.jpg",
      alt: "Illustrated Earth Day certificate with hands reaching around a globe",
      width: 1272,
      height: 1800,
    },
  },
];
