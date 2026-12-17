import type { ScenePlacement, SectionId, SectionMeta } from "@/lib/types";

/** The room backdrop and every object are drawn on a 64 × 36 pixel grid. */
export const GRID = { cols: 64, rows: 36 } as const;

/** Order here is the order of the mobile button row. */
export const SECTIONS: readonly SectionMeta[] = [
  { id: "about", label: "About me", icon: "🖼️", actionLabel: "Open About me" },
  { id: "skills", label: "Skills", icon: "📚", actionLabel: "Open Skills" },
  { id: "games", label: "Games & ranks", icon: "🎮", actionLabel: "Open Games and ranks" },
  { id: "qa", label: "Q&A", icon: "📔", actionLabel: "Open Q&A" },
  { id: "hobbies", label: "Hobbies", icon: "🪴", actionLabel: "Open Hobbies" },
  { id: "contact", label: "Contact", icon: "✉️", actionLabel: "Open Contact" },
];

export const SECTION_BY_ID = Object.fromEntries(
  SECTIONS.map((section) => [section.id, section]),
) as Record<SectionId, SectionMeta>;

/**
 * Where each clickable object sits on the room grid.
 * The order matters: later entries are rendered on top, so the diary (Q&A) is
 * listed after the desk and receives clicks where the two hotspots overlap.
 * Each object's sprite map has exactly `w` × `h` cells.
 */
export const SCENE_PLACEMENTS: readonly ScenePlacement[] = [
  { section: "about", objectName: "framed photo", x: 20, y: 2, w: 11, h: 11 },
  { section: "skills", objectName: "bookshelf", x: 2, y: 12, w: 15, h: 20 },
  { section: "games", objectName: "desk with computer", x: 24, y: 16, w: 22, h: 16 },
  { section: "qa", objectName: "pink diary", x: 39, y: 19, w: 6, h: 6 },
  { section: "hobbies", objectName: "potted plant", x: 48, y: 17, w: 11, h: 17 },
  { section: "contact", objectName: "mailbox with envelope", x: 49, y: 5, w: 11, h: 10 },
];

/** Convert a cell offset/size to a CSS percentage of the room box. */
export function cellToPercent(value: number, total: number): string {
  return `${(value / total) * 100}%`;
}
