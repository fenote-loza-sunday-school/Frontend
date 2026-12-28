import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GROUPS, findGroup, groupHref, registerHref } from "@/config/groups";
import { CIRCLES } from "./about";
import { isAdEffectActive } from "./advertisement";
import { ANNOUNCEMENTS, DEFAULT_NEWS_IMAGE } from "./announcements";
import { CONTACT } from "./contact";
import { PROGRAMS, programsFor } from "./programs";

const inPublic = (path: string) => existsSync(join(process.cwd(), "public", path));

describe("advertisement effect", () => {
  const ranges = [{ from: "2027-01-07", to: "2027-01-19" }];
  it.each([
    ["2027-01-06", false],
    ["2027-01-07", true],
    ["2027-01-19", true],
    ["2027-01-20", false],
  ])("on %s is %s", (day, expected) => {
    expect(isAdEffectActive(new Date(`${day}T00:00:00Z`), ranges)).toBe(expected);
  });
});

describe("groups and programmes", () => {
  it("sends groups with programmes to their list and the rest to the form", () => {
    expect(GROUPS.map(groupHref)).toEqual([
      "/register",
      "/register?group=tadagi",
      "/programs/wetat",
      "/programs/golmasa",
    ]);
    expect(registerHref("wetat", "faith")).toBe("/register?group=wetat&program=faith");
    expect(findGroup("nope")).toBeUndefined();
  });

  it("has programmes for exactly the groups that say so, with unique ids", () => {
    for (const g of GROUPS) {
      const ids = programsFor(g.key).map((p) => p.id);
      expect(ids.length > 0, g.key).toBe(g.hasPrograms);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(PROGRAMS.every((p) => findGroup(p.group))).toBe(true);
  });

  it("only uses photos that exist", () => {
    for (const g of GROUPS) expect(inPublic(g.image), g.image).toBe(true);
  });
});

describe("about page", () => {
  it("only uses photos that exist", () => {
    for (const { src } of CIRCLES.flatMap((c) => c.photos)) expect(inPublic(src), src).toBe(true);
  });
});

describe("contact page", () => {
  it("has a valid email and https map links, or none yet", () => {
    if (CONTACT.email !== null) expect(CONTACT.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    if (CONTACT.map !== null) {
      for (const url of [CONTACT.map.url, CONTACT.map.embedUrl("am"), CONTACT.map.embedUrl("en")])
        expect(new URL(url).protocol).toBe("https:");
    }
  });
});

describe("news", () => {
  it("has unique URL-safe ids, newest first, with photos that exist", () => {
    const ids = ANNOUNCEMENTS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
    const dates = ANNOUNCEMENTS.map((a) => a.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const a of ANNOUNCEMENTS) expect(inPublic(a.image ?? DEFAULT_NEWS_IMAGE)).toBe(true);
  });
});
