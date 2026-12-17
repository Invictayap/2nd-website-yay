import type { ReactNode } from "react";

/**
 * A sprite is a rectangular grid of single-character pixels plus a palette.
 * Characters missing from the palette (and anything not in the grid) are
 * transparent, which makes `.` the universal "empty" cell.
 */
export interface SpriteMap {
  readonly rows: readonly string[];
  readonly palette: Readonly<Record<string, string>>;
}

export interface PixelRun {
  x: number;
  y: number;
  width: number;
  color: string;
}

/**
 * Flatten a sprite into horizontal runs of one colour. Drawing one `<rect>`
 * per run instead of per pixel keeps the DOM small enough for a single page.
 */
export function spriteRuns(map: SpriteMap): PixelRun[] {
  const runs: PixelRun[] = [];

  map.rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const char = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === char) {
        end += 1;
      }
      const color = map.palette[char];
      if (color) {
        runs.push({ x, y, width: end - x, color });
      }
      x = end;
    }
  });

  return runs;
}

interface PixelSpriteProps {
  map: SpriteMap;
  className?: string;
  /** When provided the sprite is exposed as an image with this label. */
  title?: string;
}

/** Renders a `SpriteMap` as a crisp, scalable SVG using the map's own grid. */
export function PixelSprite({ map, className, title }: PixelSpriteProps): ReactNode {
  const cols = map.rows[0]?.length ?? 0;
  const rows = spriteRuns(map);
  const labelled = Boolean(title);

  return (
    <svg
      viewBox={`0 0 ${cols} ${map.rows.length}`}
      width="100%"
      height="100%"
      className={className}
      shapeRendering="crispEdges"
      preserveAspectRatio="xMidYMid meet"
      role={labelled ? "img" : undefined}
      aria-label={title}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {rows.map((run, index) => (
        <rect key={index} x={run.x} y={run.y} width={run.width} height={1} fill={run.color} />
      ))}
    </svg>
  );
}
