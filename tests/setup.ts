import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
});

// jsdom does not implement canvas rendering. The intro component treats a
// missing 2D context as "no canvas" and skips itself, which is exactly what we
// want in component tests; stubbing avoids jsdom's noisy "Not implemented" log.
HTMLCanvasElement.prototype.getContext = vi.fn(
  () => null,
) as unknown as typeof HTMLCanvasElement.prototype.getContext;

/** Build a `window.matchMedia` stub for the given query result. */
export function stubMatchMedia(matches: boolean) {
  const listeners = { addEventListener: vi.fn(), removeEventListener: vi.fn() };
  const matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
    ...listeners,
  }));
  window.matchMedia = matchMedia as unknown as typeof window.matchMedia;
  return matchMedia;
}
