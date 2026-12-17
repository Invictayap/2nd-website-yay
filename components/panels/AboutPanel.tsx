import type { ReactNode } from "react";
import type { AboutContent } from "@/lib/types";

interface AboutPanelProps {
  about: AboutContent;
}

/** Bio panel: avatar, name, tagline and paragraphs. */
export function AboutPanel({ about }: AboutPanelProps): ReactNode {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center border-4 border-plum bg-blush text-3xl shadow-pixel-sm"
        >
          {about.avatarEmoji}
        </div>
        <div>
          <p className="font-pixel text-sm leading-6">{about.name}</p>
          <p className="mt-1 text-sm text-plum/70">{about.tagline}</p>
        </div>
      </div>
      {about.bio.map((paragraph, index) => (
        <p key={index} className="text-base leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
