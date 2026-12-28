import type { Route } from "next";

/**
 * Registration groups of the Sunday school, in age order. Drives the home cards, the
 * "Registration" nav dropdown, the programme pages and /register?group=….
 * Text lives in i18n under `groups.<key>`.
 */
export const GROUP_KEYS = ["kids", "tadagi", "wetat", "golmasa"] as const;
export type GroupKey = (typeof GROUP_KEYS)[number];

export interface GroupDefinition {
  key: GroupKey;
  /** Card photo under /public. To change it, add the file and update this path. */
  image: string;
  /** CSS object-position: which part of the photo stays visible when cropped. */
  imagePosition: string;
  /** Age range from the school; omitted = not confirmed yet, max omitted = no upper limit. */
  ages?: { min: number; max?: number };
  /** true = people register for one of several programmes, listed at /programs/<key>. */
  hasPrograms: boolean;
}

// TODO(content): the school has not sent class photos yet; the two site photos stand in for them.
export const GROUPS: readonly GroupDefinition[] = [
  {
    key: "kids",
    image: "/images/home-hero.png",
    imagePosition: "52% center",
    hasPrograms: false,
  },
  {
    key: "tadagi",
    image: "/images/home-church.png",
    imagePosition: "center 20%",
    ages: { min: 16, max: 17 },
    hasPrograms: false,
  },
  {
    key: "wetat",
    image: "/images/home-hero.png",
    imagePosition: "25% center",
    ages: { min: 18 },
    hasPrograms: true,
  },
  {
    key: "golmasa",
    image: "/images/home-church.png",
    imagePosition: "center 90%",
    hasPrograms: true,
  },
];

export function findGroup(key: string | null | undefined): GroupDefinition | undefined {
  return GROUPS.find((g) => g.key === key);
}

/** Registration form of a group, optionally for one of its programmes. */
export function registerHref(group: GroupKey, program?: string): Route {
  if (group === "kids") return "/register";
  const query = new URLSearchParams({ group, ...(program ? { program } : {}) });
  return `/register?${query}` as Route;
}

/** Where "register" starts for a group: its programme list if it has one, else the form. */
export function groupHref(group: GroupDefinition): Route {
  return group.hasPrograms ? (`/programs/${group.key}` as Route) : registerHref(group.key);
}
