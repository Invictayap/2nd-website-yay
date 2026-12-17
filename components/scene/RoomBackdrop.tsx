import type { ReactNode } from "react";
import { GRID } from "@/lib/sections";
import { RUG } from "@/components/scene/sprites";
import { spriteRuns } from "@/components/ui/PixelSprite";

const WALL = "#ffefd9";
const WALL_STRIPE = "#ffe2c9";
const WALL_DOT = "#ffd6bd";
const BASEBOARD = "#f3c39c";
const BASEBOARD_SHADE = "#dba07a";
const FLOOR = "#d9a274";
const FLOOR_ALT = "#cf9466";
const FLOOR_SEAM = "#b47b53";
const WIRE = "#8b5e3c";
const BULB_COLORS = ["#ff8fa3", "#ffd97d", "#b9a7e0", "#7bc47f", "#8ecae6"] as const;

const WALL_BOTTOM = 24;
const STRIPE_XS = [4, 12, 20, 28, 36, 44, 52, 60];
const DOT_YS = [3, 8, 13, 19];
const BULB_XS = [1, 6, 11, 16, 21, 26, 31, 36, 41, 46, 51, 56, 61];
const FLOOR_JOINTS = [
  { y: 26, xs: [10, 26, 42, 58] },
  { y: 29, xs: [6, 22, 38, 54] },
  { y: 32, xs: [14, 30, 46, 60] },
];
const RUG_POSITION = { x: 20, y: 30 } as const;

/**
 * Static room background drawn directly in room-grid units: wallpapered wall,
 * string lights, baseboard, wooden floor planks and the rug. Objects are
 * rendered on top of this by `RoomScene`.
 */
export function RoomBackdrop(): ReactNode {
  const rugRuns = spriteRuns(RUG);

  return (
    <>
      {/* Wall + wallpaper */}
      <rect x={0} y={0} width={GRID.cols} height={WALL_BOTTOM} fill={WALL} />
      {STRIPE_XS.map((x) => (
        <rect key={`stripe-${x}`} x={x} y={0} width={2} height={WALL_BOTTOM} fill={WALL_STRIPE} />
      ))}
      {STRIPE_XS.map((x) =>
        DOT_YS.map((y) => (
          <rect key={`dot-${x}-${y}`} x={x + 4} y={y} width={1} height={1} fill={WALL_DOT} />
        )),
      )}

      {/* String lights */}
      <rect x={0} y={1} width={GRID.cols} height={1} fill={WIRE} />
      {BULB_XS.map((x, index) => (
        <rect
          key={`bulb-${x}`}
          x={x}
          y={2}
          width={2}
          height={2}
          fill={BULB_COLORS[index % BULB_COLORS.length]}
          className="twinkle"
          style={{ animationDelay: `${(index % 5) * 0.4}s` }}
        />
      ))}

      {/* Baseboard */}
      <rect x={0} y={WALL_BOTTOM} width={GRID.cols} height={1} fill={BASEBOARD} />
      <rect x={0} y={WALL_BOTTOM + 1} width={GRID.cols} height={1} fill={BASEBOARD_SHADE} />

      {/* Floor */}
      <rect x={0} y={26} width={GRID.cols} height={GRID.rows - 26} fill={FLOOR} />
      <rect x={0} y={29} width={GRID.cols} height={3} fill={FLOOR_ALT} />
      <rect x={0} y={35} width={GRID.cols} height={1} fill={FLOOR_ALT} />
      {FLOOR_JOINTS.map(({ y, xs }) =>
        xs.map((x) => (
          <rect key={`joint-${x}-${y}`} x={x} y={y + 1} width={1} height={2} fill={FLOOR_SEAM} />
        )),
      )}

      {/* Rug */}
      <g transform={`translate(${RUG_POSITION.x} ${RUG_POSITION.y})`}>
        {rugRuns.map((run, index) => (
          <rect key={index} x={run.x} y={run.y} width={run.width} height={1} fill={run.color} />
        ))}
      </g>
    </>
  );
}
