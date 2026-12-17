import { describe, expect, it } from "vitest";
import { content } from "@/data/content";
import type { GameTier } from "@/lib/types";

const TIERS: readonly GameTier[] = [
  "bronze",
  "silver",
  "gold",
  "platinum",
  "diamond",
  "master",
  "unranked",
];

/**
 * Guards for the hand-edited content file: if an edit breaks the shape the
 * components rely on, these fail with a clear message before the site does.
 */
describe("data/content.ts", () => {
  it("has a name, tagline and at least one bio paragraph", () => {
    expect(content.about.name.trim()).not.toBe("");
    expect(content.about.tagline.trim()).not.toBe("");
    expect(content.about.bio.length).toBeGreaterThan(0);
    for (const paragraph of content.about.bio) {
      expect(paragraph.trim()).not.toBe("");
    }
  });

  it("has skills with levels between 1 and 5", () => {
    expect(content.skills.length).toBeGreaterThan(0);
    for (const group of content.skills) {
      expect(group.items.length).toBeGreaterThan(0);
      for (const skill of group.items) {
        expect(skill.name.trim()).not.toBe("");
        expect(Number.isInteger(skill.level)).toBe(true);
        expect(skill.level).toBeGreaterThanOrEqual(1);
        expect(skill.level).toBeLessThanOrEqual(5);
      }
    }
  });

  it("has hobbies, each with an icon, label and note", () => {
    expect(content.hobbies.length).toBeGreaterThan(0);
    for (const hobby of content.hobbies) {
      expect(hobby.icon).not.toBe("");
      expect(hobby.label.trim()).not.toBe("");
      expect(hobby.note.trim()).not.toBe("");
    }
  });

  it("has games whose tier is one of the known badge tiers", () => {
    expect(content.games.length).toBeGreaterThan(0);
    for (const game of content.games) {
      expect(game.name.trim()).not.toBe("");
      expect(game.rank.trim()).not.toBe("");
      expect(TIERS).toContain(game.tier);
    }
  });

  it("has at least four Q&A cards and they can grow freely", () => {
    expect(content.qa.length).toBeGreaterThanOrEqual(4);
    for (const item of content.qa) {
      expect(item.question.trim()).not.toBe("");
      expect(item.answer.trim()).not.toBe("");
    }
    expect(new Set(content.qa.map((item) => item.question)).size).toBe(content.qa.length);
  });

  it("has contact links that are either mailto: or https:// URLs", () => {
    expect(content.contact.length).toBeGreaterThan(0);
    for (const link of content.contact) {
      expect(link.label.trim()).not.toBe("");
      expect(link.href).toMatch(/^(mailto:|https:\/\/)/);
    }
  });
});
