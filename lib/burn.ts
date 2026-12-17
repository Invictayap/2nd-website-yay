/**
 * Pure timing logic for the burning-rose intro. Kept free of DOM/canvas code
 * so it can be unit tested and reasoned about on its own.
 */

export const POP_MS = 700;
export const BURN_MS = 1500;
export const EMBER_TAIL_MS = 400;
export const TOTAL_MS = POP_MS + BURN_MS + EMBER_TAIL_MS;
export const SKIP_FADE_MS = 150;
export const NATURAL_FADE_MS = 500;

/** Colours a burning pixel cycles through, from hottest to dying ember. */
export const FIRE_COLORS = ["#fff3b0", "#ffd166", "#ff9f43", "#ff5e3a", "#7a2e2e"] as const;

export interface BurnCell {
  x: number;
  y: number;
  color: string;
  /** Milliseconds from the start of the intro until this pixel catches fire. */
  igniteAt: number;
  /** How long the pixel stays as flame before turning to nothing. */
  burnFor: number;
}

export interface RoseCell {
  x: number;
  y: number;
  color: string;
}

/**
 * Extract every visible cell of a sprite grid (same rules as `spriteRuns`:
 * characters missing from the palette are transparent).
 */
export function roseCells(
  rows: readonly string[],
  palette: Readonly<Record<string, string>>,
): RoseCell[] {
  const cells: RoseCell[] = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const color = palette[row[x]];
      if (color) {
        cells.push({ x, y, color });
      }
    }
  });
  return cells;
}

/**
 * Give every pixel a fire start time. Fire creeps from the bottom of the rose
 * (the stem) upward, with a little randomness so edges crackle unevenly.
 *
 * @param random Injectable RNG (0..1) so tests get a deterministic timeline.
 */
export function createBurnTimeline(
  rows: readonly string[],
  palette: Readonly<Record<string, string>>,
  random: () => number = Math.random,
): BurnCell[] {
  const height = rows.length;
  return roseCells(rows, palette).map((cell) => {
    const fromBottom = (height - 1 - cell.y) / height; // 0 at the base, ~1 at the bloom
    const igniteAt = POP_MS + fromBottom * BURN_MS * 0.7 + random() * BURN_MS * 0.22;
    const burnFor = 380 + random() * 220;
    return { ...cell, igniteAt, burnFor };
  });
}

/** Latest moment any pixel is still burning (capped at the total). */
export function burnEndsAt(cells: readonly BurnCell[]): number {
  return cells.reduce((latest, cell) => Math.max(latest, cell.igniteAt + cell.burnFor), 0);
}

/** Colour of a pixel that has been burning for `progress` (0..1). */
export function flameColor(progress: number): string {
  if (progress < 0.25) return FIRE_COLORS[0];
  if (progress < 0.5) return FIRE_COLORS[1];
  if (progress < 0.72) return FIRE_COLORS[2];
  if (progress < 0.88) return FIRE_COLORS[3];
  return FIRE_COLORS[4];
}

/** Overshooting ease-out used for the rose "pop in". */
export function easeOutBack(progress: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const p = Math.min(Math.max(progress, 0), 1);
  return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
