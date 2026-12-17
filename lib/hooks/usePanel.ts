"use client";

import { useCallback, useState } from "react";
import type { SectionId } from "@/lib/types";

export interface PanelController {
  /** Currently open panel, or `null`. */
  openSection: SectionId | null;
  open: (section: SectionId) => void;
  close: () => void;
}

/** Tiny state machine for "which panel, if any, is open". */
export function usePanel(): PanelController {
  const [openSection, setOpenSection] = useState<SectionId | null>(null);
  const open = useCallback((section: SectionId) => setOpenSection(section), []);
  const close = useCallback(() => setOpenSection(null), []);

  return { openSection, open, close };
}
