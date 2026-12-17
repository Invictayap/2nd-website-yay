import { describe, expect, it } from "vitest";
import { ALL_ROOM_SPRITES, ROOM_SPRITES, ROSE_MAP } from "@/components/scene/sprites";
import { GRID, SCENE_PLACEMENTS, SECTIONS } from "@/lib/sections";
import { spriteRuns, type SpriteMap } from "@/components/ui/PixelSprite";

const allSprites: Array<[string, SpriteMap]> = [
  ...Object.entries(ALL_ROOM_SPRITES),
  ["ROSE_MAP", ROSE_MAP],
];

describe("pixel sprite maps", () => {
  it.each(allSprites)("%s is a non-empty rectangle", (_name, map) => {
    expect(map.rows.length).toBeGreaterThan(0);
    const width = map.rows[0]?.length ?? 0;
    expect(width).toBeGreaterThan(0);
    for (const row of map.rows) {
      expect(row).toHaveLength(width);
    }
  });

  it.each(allSprites)("%s only uses characters from its palette", (_name, map) => {
    for (const row of map.rows) {
      for (const char of row) {
        if (char !== ".") {
          expect(map.palette[char], `missing palette entry for "${char}"`).toBeDefined();
        }
      }
    }
  });
});

describe("scene placements", () => {
  it("cover every section exactly once", () => {
    const placed = SCENE_PLACEMENTS.map((placement) => placement.section).sort();
    const expected = SECTIONS.map((section) => section.id).sort();
    expect(placed).toEqual(expected);
  });

  it.each(SCENE_PLACEMENTS)("$section fits the room grid and matches its sprite", (placement) => {
    const sprite = ROOM_SPRITES[placement.section];
    expect(sprite.rows[0]).toHaveLength(placement.w);
    expect(sprite.rows).toHaveLength(placement.h);
    expect(placement.x).toBeGreaterThanOrEqual(0);
    expect(placement.y).toBeGreaterThanOrEqual(0);
    expect(placement.x + placement.w).toBeLessThanOrEqual(GRID.cols);
    expect(placement.y + placement.h).toBeLessThanOrEqual(GRID.rows);
  });
});

describe("spriteRuns", () => {
  it("merges horizontal runs of the same colour and skips transparent cells", () => {
    const runs = spriteRuns({
      rows: ["aab.", ".bb."],
      palette: { a: "#aaa", b: "#bbb" },
    });

    expect(runs).toEqual([
      { x: 0, y: 0, width: 2, color: "#aaa" },
      { x: 2, y: 0, width: 1, color: "#bbb" },
      { x: 1, y: 1, width: 2, color: "#bbb" },
    ]);
  });
});
