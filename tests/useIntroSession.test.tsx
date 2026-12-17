import { act, renderHook, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { INTRO_STORAGE_KEY, useIntroSession } from "@/lib/hooks/useIntroSession";
import { stubMatchMedia } from "./setup";

describe("useIntroSession", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    // Reset to "no preference" so earlier tests cannot leak into later ones.
    delete (window as { matchMedia?: unknown }).matchMedia;
  });

  it("plays the intro on the first visit of a session", async () => {
    const { result } = renderHook(() => useIntroSession());

    await waitFor(() => expect(result.current.phase).toBe("intro"));
  });

  it("starts as pending during server rendering so HTML and hydration agree", () => {
    function Probe() {
      const { phase } = useIntroSession();
      return <span>{phase}</span>;
    }

    expect(renderToString(<Probe />)).toContain("pending");
  });

  it("remembers the intro for the rest of the session once finished", async () => {
    const { result } = renderHook(() => useIntroSession());
    await waitFor(() => expect(result.current.phase).toBe("intro"));

    act(() => result.current.finish());

    expect(result.current.phase).toBe("done");
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
  });

  it("skips the intro when it was already seen this session", async () => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");

    const { result } = renderHook(() => useIntroSession());

    await waitFor(() => expect(result.current.phase).toBe("done"));
  });

  it("skips the intro when the visitor prefers reduced motion", async () => {
    stubMatchMedia(true);

    const { result } = renderHook(() => useIntroSession());

    await waitFor(() => expect(result.current.phase).toBe("done"));
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });

  it("still plays when the visitor has no reduced-motion preference", async () => {
    const matchMedia = stubMatchMedia(false);

    const { result } = renderHook(() => useIntroSession());

    await waitFor(() => expect(result.current.phase).toBe("intro"));
    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
  });

  it("falls back to playing if sessionStorage throws", async () => {
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });

    const { result } = renderHook(() => useIntroSession());

    await waitFor(() => expect(result.current.phase).toBe("intro"));
    spy.mockRestore();
  });
});
