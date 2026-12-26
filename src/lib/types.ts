export type ConstellationId =
  | "kairos"
  | "ambassadors"
  | "anomalies"
  | "matrix"
  | "hand"
  | "face"
  | "lifefi";

export type Accent = "coral" | "denim" | "sun";

export interface ProjectEntry {
  kind: "project";
  id: string;
  name: string;
  period: string;
  description: string;
  tech: string[];
  github: string;
  constellation: ConstellationId;
  /** Optional competition/award note shown quietly on the card. */
  award?: string;
}

/** A screenshot or photo with its intrinsic pixel size. */
export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalaxyFeature {
  title: string;
  text: string;
}

/** What a project's own galaxy page adds on top of its timeline entry. */
export interface GalaxyDetails {
  /** Two or three words shown next to the name on the start screen. */
  field: string;
  headline: string;
  overview: string;
  features: GalaxyFeature[];
  /** The galaxy's own light — stars, buttons and glow. */
  tint: string;
  /** Spiral parameters; every project gets a different galaxy. */
  shape: GalaxyShape;
  live?: string;
  shots?: Shot[];
}

export interface GalaxyShape {
  seed: number;
  arms: number;
  twist: number;
}

export type ProjectGalaxy = ProjectEntry & GalaxyDetails;

export interface MilestoneEntry {
  kind: "milestone";
  id: string;
  title: string;
  org: string;
  period: string;
  description: string;
  /** Marks the job held today; its card stands out. */
  current?: boolean;
  /** Things made along the way, fanned out next to the card. */
  images?: { src: string; alt: string }[];
  link?: { href: string; label: string };
}

export interface AchievementEntry {
  kind: "achievement";
  id: string;
  title: string;
  /** Shorter name for the start screen. */
  short: string;
  /** e.g. "2nd place" */
  placement: string;
  period: string;
  description: string;
  repo?: string;
  photo?: { src: string; alt: string; position?: string };
}

export type TimelineEntry = ProjectEntry | MilestoneEntry | AchievementEntry;

/* ── Design Galaxy ────────────────────────────────────── */

export interface DesignImage {
  src: string;
  alt: string;
  /** Intrinsic pixel size — required so the masonry grid never reflows. */
  width: number;
  height: number;
}

export type DesignCategory =
  | "poster"
  | "invitation"
  | "certificate"
  | "card"
  | "newspaper";

interface DesignBase {
  id: string;
  title: string;
  category: DesignCategory;
  period?: string;
  description?: string;
  accent: Accent;
}

/** One artwork, one image. */
export interface DesignSingle extends DesignBase {
  kind: "single";
  image: DesignImage;
}

/** A set of related artworks browsed inside the lightbox (e.g. card series). */
export interface DesignCollection extends DesignBase {
  kind: "collection";
  images: DesignImage[];
  /** Index of the image used as the gallery cover; defaults to 0. */
  cover?: number;
}

/** A multi-page piece opened with the page-flip viewer. */
export interface DesignNewspaper extends DesignBase {
  kind: "newspaper";
  pages: DesignImage[];
}

export type DesignItem = DesignSingle | DesignCollection | DesignNewspaper;

export type SkillCategory = "web" | "ai" | "tools";

/** One star on the skills map. */
export interface Skill {
  name: string;
  category: SkillCategory;
  /** Position on the map, in percent of the container. */
  x: number;
  y: number;
  /** Star size in px. */
  size: number;
  /** Names of skills this star is visually linked to. */
  links?: string[];
  /** Ids of the project galaxies it was used in. */
  usedIn?: string[];
  /** Where else it was used. */
  note?: string;
}

/** The full list for one field, including what is not on the map. */
export interface SkillGroup {
  title: string;
  category: SkillCategory;
  items: string[];
}
