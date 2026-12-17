import { describe, expect, it } from "vitest";
import {
  BURN_MS,
  EMBER_TAIL_MS,
  POP_MS,
  TOTAL_MS,
  burnEndsAt,
  createBurnTimeline,
  easeOutBack,
  flameColor,
  roseCells,
} from "@/lib/burn";

const palette = { a: "#aaa", b: "#bbb" } as const;

describe("roseCells", () => {
  it("keeps only visible cells", () => {
    expect(roseCells(["a.", ".b", ".."], palette)).toEqual([
      { x: 0, y: 0, color: "#aaa" },
      { x: 1, y: 1, color: "#bbb" },
    ]);
  });
});

describe("createBurnTimeline", () => {
  const rows = ["a", "a", "a"];
  const timeline = createBurnTimeline(rows, palette, () => 0.5);

  it("creates one burn cell per visible pixel", () => {
    expect(timeline).toHaveLength(3);
  });

  it("never ignites before the pop-in phase ends", () => {
    for (const cell of timeline) {
      expect(cell.igniteAt).toBeGreaterThanOrEqual(POP_MS);
      expect(cell.burnFor).toBeGreaterThanOrEqual(380);
      expect(cell.burnFor).toBeLessThanOrEqual(600);
      expect(cell.igniteAt + cell.burnFor).toBeLessThanOrEqual(TOTAL_MS);
    }
  });

  it("burns from the bottom of the sprite upward", () => {
    const bottom = timeline.find((cell) => cell.y === 2)!;
    const middle = timeline.find((cell) => cell.y === 1)!;
    const top = timeline.find((cell) => cell.y === 0)!;
    expect(bottom.igniteAt).toBeLessThan(middle.igniteAt);
    expect(middle.igniteAt).toBeLessThan(top.igniteAt);
  });
});

describe("burnEndsAt", () => {
  it("returns the latest moment any pixel is still burning", () => {
    expect(
      burnEndsAt([
        { x: 0, y: 0, color: "#000", igniteAt: 100, burnFor: 200 },
        { x: 0, y: 1, color: "#000", igniteAt: 150, burnFor: 400 },
      ]),
    ).toBe(550);
  });
});

describe("flameColor", () => {
  it("starts hot (yellow) and cools toward ember", () => {
    expect(flameColor(0)).toBe("#fff3b0");
    expect(flameColor(0.99)).toBe("#7a2e2e");
    expect(flameColor(0.3)).not.toBe(flameColor(0));
    expect(flameColor(0.99)).not.toBe(flameColor(0.3));
  });
});

describe("easeOutBack", () => {
  it("starts at 0, ends at 1 and overshoots in between", () => {
    expect(easeOutBack(0)).toBeCloseTo(0);
    expect(easeOutBack(1)).toBeCloseTo(1);
    expect(Math.max(easeOutBack(0.6), easeOutBack(0.7))).toBeGreaterThan(1);
  });
});

describe("timing constants", () => {
  it("add up to the total intro length", () => {
    expect(TOTAL_MS).toBe(POP_MS + BURN_MS + EMBER_TAIL_MS);
  });
});
