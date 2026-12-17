import type { ReactNode } from "react";
import type { Hobby } from "@/lib/types";

interface HobbiesPanelProps {
  hobbies: Hobby[];
}

/** Grid of icon + label cards, one per hobby. */
export function HobbiesPanel({ hobbies }: HobbiesPanelProps): ReactNode {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {hobbies.map((hobby) => (
        <li
          key={hobby.label}
          className="flex items-start gap-3 border-4 border-plum bg-cream p-3 shadow-pixel-sm"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            {hobby.icon}
          </span>
          <div>
            <p className="text-base font-extrabold">{hobby.label}</p>
            <p className="mt-0.5 text-sm leading-snug text-plum/70">{hobby.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
