"use client";

import type { ReactNode } from "react";
import { content } from "@/data/content";
import { useIntroSession } from "@/lib/hooks/useIntroSession";
import { usePanel } from "@/lib/hooks/usePanel";
import { RoseIntro } from "@/components/intro/RoseIntro";
import { RoomScene } from "@/components/scene/RoomScene";
import { MobileSectionRow } from "@/components/scene/MobileSectionRow";
import { PanelHost } from "@/components/panels/PanelHost";

/**
 * The whole experience as one client component:
 * intro overlay (optional) → header + interactive room → panels on top.
 * The room and header are always rendered underneath the intro, so when the
 * overlay fades out the scene is already there.
 */
export function HomeExperience(): ReactNode {
  const { phase, finish } = useIntroSession();
  const { openSection, open, close } = usePanel();

  return (
    <main className="room-backdrop relative flex min-h-dvh flex-col items-center px-4 py-6 sm:py-10">
      <header className="mb-5 text-center sm:mb-7">
        <h1 className="font-pixel text-lg leading-8 text-plum sm:text-2xl sm:leading-10">
          {content.about.name}
        </h1>
        <p className="mt-3 font-body text-base text-plum/80 sm:text-lg">{content.about.tagline}</p>
      </header>

      <RoomScene onOpen={open} />
      <MobileSectionRow onOpen={open} />

      <p className="mt-5 hidden font-pixel text-[9px] text-plum/70 md:block">{content.sceneHint}</p>

      <footer className="mt-auto pt-8 pb-1 text-center font-body text-xs text-plum/60">
        {content.footer}
      </footer>

      <PanelHost openSection={openSection} onClose={close} />

      {phase === "pending" ? (
        <div data-testid="intro-cover" className="fixed inset-0 z-50 bg-night" aria-hidden="true" />
      ) : null}
      {phase === "intro" ? <RoseIntro skipHint={content.skipHint} onDone={finish} /> : null}
    </main>
  );
}
