"use client";

import { useState, type ReactNode } from "react";
import type { QaItem } from "@/lib/types";

interface QaPanelProps {
  items: QaItem[];
}

/**
 * Stacked question cards. Clicking a question expands its answer; several
 * cards can be open at once and the list grows with whatever is in
 * `content.qa`.
 */
export function QaPanel({ items }: QaPanelProps): ReactNode {
  const [openIndices, setOpenIndices] = useState<ReadonlySet<number>>(() => new Set());

  const toggle = (index: number) => {
    setOpenIndices((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <ul className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndices.has(index);
        const answerId = `qa-answer-${index}`;

        return (
          <li key={item.question} className="border-[3px] border-plum bg-cream shadow-pixel-sm">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggle(index)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-3 text-left text-base font-extrabold hover:bg-sun/40 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-lavender"
            >
              <span>{item.question}</span>
              <span aria-hidden="true" className="shrink-0 font-pixel text-xs text-pink">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={answerId}
              hidden={!isOpen}
              className="border-t-[3px] border-plum px-3 py-3 text-base leading-relaxed"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
