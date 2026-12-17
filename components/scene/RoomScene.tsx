"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ScenePlacement, SectionId } from "@/lib/types";
import { GRID, SCENE_PLACEMENTS, SECTION_BY_ID, cellToPercent } from "@/lib/sections";
import { PixelSprite } from "@/components/ui/PixelSprite";
import { RoomBackdrop } from "@/components/scene/RoomBackdrop";
import { ROOM_SPRITES } from "@/components/scene/sprites";

interface RoomSceneProps {
  onOpen: (section: SectionId) => void;
}

/** CSS box for an object placed on the 64 × 36 room grid. */
function placementStyle(placement: ScenePlacement): CSSProperties {
  return {
    left: cellToPercent(placement.x, GRID.cols),
    top: cellToPercent(placement.y, GRID.rows),
    width: cellToPercent(placement.w, GRID.cols),
    height: cellToPercent(placement.h, GRID.rows),
  };
}

/**
 * The interactive room: backdrop SVG plus one absolutely-positioned hotspot
 * button per clickable object. Hotspots are only active from the `md`
 * breakpoint up; on phones the scene is decorative and `MobileSectionRow`
 * provides the buttons instead.
 */
export function RoomScene({ onOpen }: RoomSceneProps): ReactNode {
  return (
    <section aria-label="My pixel room" className="w-full max-w-5xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-4 border-plum bg-cream shadow-pixel">
        <svg
          viewBox={`0 0 ${GRID.cols} ${GRID.rows}`}
          className="absolute inset-0 h-full w-full"
          shapeRendering="crispEdges"
          aria-hidden="true"
          focusable="false"
        >
          <RoomBackdrop />
        </svg>

        {/*
          Decorative copy of every object, shown on phones only. There the
          hotspots below are hidden and the scene is just a cozy illustration;
          on `md` and up the interactive hotspots replace this layer.
        */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 md:hidden">
          {SCENE_PLACEMENTS.map((placement) => (
            <div
              key={placement.section}
              data-scene-object={placement.section}
              className="absolute"
              style={placementStyle(placement)}
            >
              <PixelSprite map={ROOM_SPRITES[placement.section]} className="scene-object" />
            </div>
          ))}
        </div>

        {SCENE_PLACEMENTS.map((placement) => {
          const meta = SECTION_BY_ID[placement.section];
          return (
            <button
              key={placement.section}
              type="button"
              onClick={() => onOpen(placement.section)}
              aria-label={meta.actionLabel}
              data-object={placement.objectName}
              className="scene-hotspot group absolute hidden cursor-pointer md:block"
              style={placementStyle(placement)}
            >
              <span className="sr-only">{meta.label}</span>
              <PixelSprite map={ROOM_SPRITES[placement.section]} className="scene-object" />
              <span
                aria-hidden="true"
                className="hotspot-label pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 border-2 border-plum bg-plum px-1.5 py-1 font-pixel text-[8px] leading-none whitespace-nowrap text-cloud"
              >
                {meta.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
