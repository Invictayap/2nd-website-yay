import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { HomeExperience } from "@/components/HomeExperience";
import { content } from "@/data/content";
import { INTRO_STORAGE_KEY } from "@/lib/hooks/useIntroSession";
import { SECTIONS } from "@/lib/sections";
import { stubMatchMedia } from "./setup";

/** Render the page as a returning visitor (intro already seen this session). */
function renderRoom() {
  window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  return render(<HomeExperience />);
}

describe("HomeExperience — intro", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    delete (window as { matchMedia?: unknown }).matchMedia;
  });

  it("plays the rose intro on a first visit, then reveals the room", async () => {
    render(<HomeExperience />);

    // No canvas in jsdom, so the intro finishes immediately.
    await waitFor(() => {
      expect(screen.queryByTestId("rose-intro")).not.toBeInTheDocument();
    });
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.getByRole("heading", { level: 1, name: content.about.name })).toBeVisible();
  });

  it("skips the intro for visitors who prefer reduced motion", async () => {
    stubMatchMedia(true);
    render(<HomeExperience />);

    await waitFor(() => {
      expect(screen.queryByTestId("intro-cover")).not.toBeInTheDocument();
    });
    expect(screen.queryByTestId("rose-intro")).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });
});

describe("HomeExperience — room & panels", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("shows the header, the six room hotspots and the footer", () => {
    renderRoom();

    expect(screen.getByRole("heading", { level: 1, name: content.about.name })).toBeInTheDocument();
    for (const section of SECTIONS) {
      expect(screen.getByRole("button", { name: section.actionLabel })).toBeInTheDocument();
    }
    expect(screen.getByText(content.footer)).toBeInTheDocument();
  });

  it("still draws every room object on phones, where the hotspots are hidden", () => {
    const { container } = renderRoom();

    const decorativeObjects = container.querySelectorAll("[data-scene-object]");
    expect(decorativeObjects).toHaveLength(SECTIONS.length);
    expect(
      Array.from(decorativeObjects).map((node) => node.getAttribute("data-scene-object")),
    ).toEqual(expect.arrayContaining(SECTIONS.map((section) => section.id)));
  });

  it("opens the matching panel when a room object is clicked", async () => {
    const user = userEvent.setup();
    renderRoom();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open Skills" }));

    const dialog = screen.getByRole("dialog", { name: /Skills/i });
    expect(dialog).toBeInTheDocument();
    for (const group of content.skills) {
      expect(within(dialog).getByText(group.group)).toBeInTheDocument();
      for (const skill of group.items) {
        expect(within(dialog).getByText(skill.name)).toBeInTheDocument();
      }
    }
  });

  it("shows the About bio and lets the visitor close the panel with the ✕ button", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open About me" }));
    const dialog = screen.getByRole("dialog", { name: /About me/i });
    for (const paragraph of content.about.bio) {
      expect(within(dialog).getByText(paragraph)).toBeInTheDocument();
    }

    await user.click(screen.getByRole("button", { name: "Close panel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the panel with the Escape key", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Hobbies" }));
    expect(screen.getByRole("dialog", { name: /Hobbies/i })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the panel when the dimmed backdrop is clicked", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Games and ranks" }));
    const dialog = screen.getByRole("dialog", { name: /Games & ranks/i });
    for (const game of content.games) {
      expect(within(dialog).getByText(game.name)).toBeInTheDocument();
      expect(within(dialog).getByText(game.rank)).toBeInTheDocument();
    }

    await user.click(dialog.parentElement as HTMLElement);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens only one panel at a time", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Skills" }));
    expect(screen.getByRole("dialog", { name: /Skills/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open Contact" }));
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(screen.getByRole("dialog", { name: /Contact/i })).toBeInTheDocument();
  });

  it("reveals Q&A answers on click and hides them again on a second click", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Q&A" }));
    const dialog = screen.getByRole("dialog", { name: /Q&A/i });

    const first = content.qa[0];
    const questionButton = within(dialog).getByRole("button", { name: first.question });
    const answer = within(dialog).getByText(first.answer);

    expect(questionButton).toHaveAttribute("aria-expanded", "false");
    expect(answer).not.toBeVisible();

    await user.click(questionButton);
    expect(questionButton).toHaveAttribute("aria-expanded", "true");
    expect(answer).toBeVisible();

    await user.click(questionButton);
    expect(questionButton).toHaveAttribute("aria-expanded", "false");
    expect(answer).not.toBeVisible();
  });

  it("lists every Q&A card, so the list can grow from the data file", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Q&A" }));
    const dialog = screen.getByRole("dialog", { name: /Q&A/i });

    for (const item of content.qa) {
      expect(within(dialog).getByRole("button", { name: item.question })).toBeInTheDocument();
    }
  });

  it("renders contact links, opening web links in a new tab", async () => {
    const user = userEvent.setup();
    renderRoom();

    await user.click(screen.getByRole("button", { name: "Open Contact" }));
    const dialog = screen.getByRole("dialog", { name: /Contact/i });

    for (const link of content.contact) {
      const anchor = within(dialog).getByRole("link", { name: new RegExp(link.label, "i") });
      expect(anchor).toHaveAttribute("href", link.href);
      if (link.href.startsWith("http")) {
        expect(anchor).toHaveAttribute("target", "_blank");
        expect(anchor).toHaveAttribute("rel", "noreferrer");
      } else {
        expect(anchor).not.toHaveAttribute("target");
      }
    }
  });

  it("offers the same six sections as buttons on phones", async () => {
    const user = userEvent.setup();
    renderRoom();

    const nav = screen.getByRole("navigation", { name: "Sections" });
    const buttons = within(nav).getAllByRole("button");
    expect(buttons).toHaveLength(SECTIONS.length);

    await user.click(within(nav).getByRole("button", { name: new RegExp(SECTIONS[0].label, "i") }));
    expect(
      screen.getByRole("dialog", { name: new RegExp(SECTIONS[0].label, "i") }),
    ).toBeInTheDocument();
  });
});
