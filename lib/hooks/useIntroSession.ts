"use client";

import { useCallback, useEffect, useState } from "react";

/** sessionStorage key remembering that the intro already played this session. */
export const INTRO_STORAGE_KEY = "rose-intro-seen";

export type IntroPhase =
  /** Before hydration: we do not know yet whether to play the intro. */
  | "pending"
  /** The rose intro is on screen. */
  | "intro"
  /** No intro: already seen this session, or reduced motion is requested. */
  | "done";

export interface IntroSession {
  phase: IntroPhase;
  /** Called when the intro finishes or is skipped; remembers it for the session. */
  finish: () => void;
}

function hasReducedMotion(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function wasIntroSeen(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    // Private mode or blocked storage: play the intro rather than crash.
    return false;
  }
}

function rememberIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Ignore storage failures; the intro simply plays again next reload.
  }
}

/**
 * Decides whether the rose intro should play.
 * - plays once per browser session (`sessionStorage`)
 * - skipped entirely when the visitor prefers reduced motion
 * - starts as `pending` so the server HTML and first client render agree
 */
export function useIntroSession(): IntroSession {
  const [phase, setPhase] = useState<IntroPhase>("pending");

  useEffect(() => {
    // sessionStorage and matchMedia only exist on the client, so this decision
    // can only be made after hydration (one extra render). That is deliberate.
    const nextPhase: IntroPhase = wasIntroSeen() || hasReducedMotion() ? "done" : "intro";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only detection after hydration
    setPhase(nextPhase);
  }, []);

  const finish = useCallback(() => {
    rememberIntroSeen();
    setPhase("done");
  }, []);

  return { phase, finish };
}
