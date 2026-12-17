"use client";

import type { ReactNode } from "react";
import type { SectionId } from "@/lib/types";
import { SECTIONS } from "@/lib/sections";
import { PixelButton } from "@/components/ui/PixelButton";

interface MobileSectionRowProps {
  onOpen: (section: SectionId) => void;
}

/**
 * Phone-sized replacement for the room hotspots: the same six sections as a
 * grid of chunky pixel buttons. Hidden from `md` up.
 */
export function MobileSectionRow({ onOpen }: MobileSectionRowProps): ReactNode {
  return (
    <nav aria-label="Sections" className="mt-5 grid w-full max-w-5xl grid-cols-2 gap-3 md:hidden">
      {SECTIONS.map((section) => (
        <PixelButton
          key={section.id}
          variant="secondary"
          onClick={() => onOpen(section.id)}
          className="px-3 py-4 text-[10px]"
        >
          <span aria-hidden="true" className="text-base leading-none">
            {section.icon}
          </span>
          {section.label}
        </PixelButton>
      ))}
    </nav>
  );
}
