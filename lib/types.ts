/**
 * Shared domain types for the pixel room site.
 * Every piece of copy the site shows lives in `data/content.ts` and is typed by
 * the interfaces below, so the compiler catches missing or misshapen content.
 */

export type SectionId = "about" | "skills" | "games" | "qa" | "hobbies" | "contact";

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export type GameTier =
  "bronze" | "silver" | "gold" | "platinum" | "diamond" | "master" | "unranked";

export interface SectionMeta {
  id: SectionId;
  /** Human name shown on buttons, tooltips and panel titles. */
  label: string;
  /** Emoji shown on mobile buttons and panel headers. */
  icon: string;
  /** Accessible name for the clickable object in the room scene. */
  actionLabel: string;
}

export interface ScenePlacement {
  section: SectionId;
  /** Cell coordinates on the 64 × 36 room grid. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** What the clickable thing is, for docs and tests. */
  objectName: string;
}

export interface AboutContent {
  name: string;
  tagline: string;
  avatarEmoji: string;
  bio: string[];
}

export interface Skill {
  name: string;
  /** 1 (curious) to 5 (confident). */
  level: SkillLevel;
}

export interface SkillGroup {
  group: string;
  items: Skill[];
}

export interface Hobby {
  icon: string;
  label: string;
  note: string;
}

export interface Game {
  icon: string;
  name: string;
  /** Free-form rank label, e.g. "Gold II" or "AR 55". */
  rank: string;
  /** Controls the badge colour. */
  tier: GameTier;
  note?: string;
}

export interface QaItem {
  question: string;
  answer: string;
}

export interface ContactLink {
  icon: string;
  label: string;
  /** `mailto:` or `https://` URL. */
  href: string;
  hint: string;
}

export interface SiteContent {
  siteTitle: string;
  about: AboutContent;
  skills: SkillGroup[];
  hobbies: Hobby[];
  games: Game[];
  qa: QaItem[];
  contact: ContactLink[];
  footer: string;
  sceneHint: string;
  skipHint: string;
}
