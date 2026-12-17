"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { SECTION_BY_ID } from "@/lib/sections";
import type { SectionId, SiteContent } from "@/lib/types";
import { content } from "@/data/content";
import { PixelButton } from "@/components/ui/PixelButton";
import { AboutPanel } from "@/components/panels/AboutPanel";
import { SkillsPanel } from "@/components/panels/SkillsPanel";
import { HobbiesPanel } from "@/components/panels/HobbiesPanel";
import { GamesPanel } from "@/components/panels/GamesPanel";
import { QaPanel } from "@/components/panels/QaPanel";
import { ContactPanel } from "@/components/panels/ContactPanel";

interface PanelHostProps {
  /** Which panel is open, or `null` when the room is unobstructed. */
  openSection: SectionId | null;
  onClose: () => void;
}

function renderPanel(section: SectionId, data: SiteContent): ReactNode {
  switch (section) {
    case "about":
      return <AboutPanel about={data.about} />;
    case "skills":
      return <SkillsPanel groups={data.skills} />;
    case "hobbies":
      return <HobbiesPanel hobbies={data.hobbies} />;
    case "games":
      return <GamesPanel games={data.games} />;
    case "qa":
      return <QaPanel items={data.qa} />;
    case "contact":
      return <ContactPanel links={data.contact} />;
  }
}

/**
 * Accessible modal panel for the open section. One panel at a time; the room
 * stays mounted (dimmed) behind the backdrop. Closes via the ✕ button, the
 * Escape key, or a click on the backdrop.
 */
export function PanelHost({ openSection, onClose }: PanelHostProps): ReactNode {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openSection) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [openSection, onClose]);

  if (!openSection) {
    return null;
  }

  const meta = SECTION_BY_ID[openSection];
  const titleId = `panel-title-${openSection}`;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-plum/60 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="panel-pop flex max-h-[85dvh] w-full max-w-lg flex-col border-4 border-plum bg-cloud shadow-pixel outline-none"
      >
        <header className="flex items-center justify-between gap-3 border-b-4 border-plum bg-lavender px-4 py-3">
          <h2
            id={titleId}
            className="flex items-center gap-2 font-pixel text-[11px] leading-5 text-plum sm:text-xs"
          >
            <span aria-hidden="true" className="font-body text-base leading-none">
              {meta.icon}
            </span>
            {meta.label}
          </h2>
          <PixelButton
            variant="secondary"
            onClick={onClose}
            aria-label="Close panel"
            className="px-2.5 py-2 text-[10px] leading-none"
          >
            ✕
          </PixelButton>
        </header>
        <div className="overflow-y-auto p-5 font-body text-plum sm:p-6">
          {renderPanel(openSection, content)}
        </div>
      </div>
    </div>
  );
}
