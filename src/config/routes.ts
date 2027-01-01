import type { Route } from "next";
import type { Role } from "@/lib/auth/roles";

/**
 * Registry of every screen in the Figma file. Routes, guards, placeholders,
 * nav and the e2e smoke tests all read from here: add a screen HERE first.
 */
export type RouteGroup = "public" | "auth" | "portal" | "staff";

export interface ScreenDefinition {
  /** stable id; i18n title key is `screens.<id>` */
  id: string;
  path: string;
  group: RouteGroup;
  feature: string;
  /** Figma node ids (desktop first; `mobile` for a dedicated mobile frame) */
  figma: { desktop?: string; mobile?: string };
  /** omitted = public */
  roles?: readonly Role[];
}

const ADMIN: readonly Role[] = ["admin", "super_admin"];
const STAFF: readonly Role[] = ["teacher", "coordinator", "admin", "super_admin"];
const PORTAL: readonly Role[] = ["parent", "student"];

export const SCREENS = [
  // ── Public ──
  {
    id: "public.home",
    path: "/",
    group: "public",
    feature: "public-site",
    figma: { desktop: "114:2", mobile: "114:279" },
  },
  {
    id: "public.about",
    path: "/about",
    group: "public",
    feature: "public-site",
    figma: { desktop: "12:291" },
  },
  {
    id: "public.curriculum",
    path: "/curriculum",
    group: "public",
    feature: "public-site",
    figma: { desktop: "12:512" },
  },
  {
    id: "public.programs",
    path: "/programs/[group]",
    group: "public",
    feature: "public-site",
    figma: {}, // requested by the school; no Figma frame
  },
  {
    id: "public.hymns",
    path: "/hymns",
    group: "public",
    feature: "public-site",
    figma: { desktop: "12:788" },
  },
  {
    id: "public.newsEvents",
    path: "/news-events",
    group: "public",
    feature: "cms",
    figma: { desktop: "12:1506" },
  },
  {
    id: "public.contact",
    path: "/contact",
    group: "public",
    feature: "public-site",
    figma: { desktop: "12:1677" },
  },
  {
    id: "public.newsList",
    path: "/news",
    group: "public",
    feature: "cms",
    figma: { desktop: "12:1878" },
  },
  {
    id: "public.newsDetail",
    path: "/news/[slug]",
    group: "public",
    feature: "cms",
    figma: { desktop: "12:1984" },
  },
  {
    id: "public.gallery",
    path: "/gallery",
    group: "public",
    feature: "cms",
    figma: { desktop: "12:2055" },
  },
  // ── Auth ──
  {
    id: "auth.login",
    path: "/login",
    group: "auth",
    feature: "auth",
    figma: { desktop: "12:2164" },
  },
  {
    id: "auth.register",
    path: "/register",
    group: "auth",
    feature: "auth",
    figma: { desktop: "12:2243" },
  },
  {
    id: "auth.forgotFamily",
    path: "/forgot-password/family",
    group: "auth",
    feature: "auth",
    figma: { desktop: "12:2731" },
  },
  {
    id: "auth.forgotStaff",
    path: "/forgot-password/staff",
    group: "auth",
    feature: "auth",
    figma: { desktop: "12:2805" },
  },
  // ── Family / student portal ──
  {
    id: "family.home",
    path: "/family",
    group: "portal",
    feature: "family",
    figma: { desktop: "12:2352" },
    roles: PORTAL,
  },
  {
    id: "family.addChild",
    path: "/family/children/new",
    group: "portal",
    feature: "family",
    figma: { desktop: "12:2474" },
    roles: ["parent"],
  },
  {
    id: "family.student",
    path: "/students/[studentId]",
    group: "portal",
    feature: "students",
    figma: { desktop: "12:2587" },
    roles: PORTAL,
  },
  {
    id: "family.idCard",
    path: "/students/[studentId]/id-card",
    group: "portal",
    feature: "students",
    figma: { desktop: "12:4892" },
    roles: PORTAL,
  },
  {
    id: "family.account",
    path: "/family/account",
    group: "portal",
    feature: "settings",
    figma: {}, // no Figma frame
    roles: PORTAL,
  },
  // ── All staff ──
  {
    id: "staff.account",
    path: "/account",
    group: "staff",
    feature: "settings",
    figma: {}, // no Figma frame
    roles: STAFF,
  },
  // ── Admin ──
  {
    id: "admin.dashboard",
    path: "/admin",
    group: "staff",
    feature: "reports",
    figma: { desktop: "42:2" },
    roles: ADMIN,
  },
  {
    id: "admin.students",
    path: "/admin/students",
    group: "staff",
    feature: "students",
    figma: { desktop: "42:217" },
    roles: ADMIN,
  },
  {
    id: "admin.studentList",
    path: "/admin/students/list",
    group: "staff",
    feature: "students",
    figma: { desktop: "12:3126" },
    roles: ADMIN,
  },
  {
    id: "admin.classes",
    path: "/admin/classes",
    group: "staff",
    feature: "classes",
    figma: { desktop: "42:2139" },
    roles: ADMIN,
  },
  {
    id: "admin.teachers",
    path: "/admin/teachers",
    group: "staff",
    feature: "staff",
    figma: { desktop: "42:673" },
    roles: ADMIN,
  },
  {
    id: "admin.staffAssignment",
    path: "/admin/staff-assignment",
    group: "staff",
    feature: "staff",
    figma: { desktop: "12:3300" },
    roles: ADMIN,
  },
  {
    id: "admin.attendance",
    path: "/admin/attendance",
    group: "staff",
    feature: "attendance",
    figma: { desktop: "42:1409" },
    roles: ADMIN,
  },
  {
    id: "admin.messages",
    path: "/admin/messages",
    group: "staff",
    feature: "messages",
    figma: { desktop: "42:1616" },
    roles: ADMIN,
  },
  {
    id: "admin.finance",
    path: "/admin/finance",
    group: "staff",
    feature: "finance",
    figma: { desktop: "42:1730" },
    roles: ADMIN,
  },
  {
    id: "admin.schedules",
    path: "/admin/schedules",
    group: "staff",
    feature: "schedules",
    figma: { desktop: "42:1859" },
    roles: ADMIN,
  },
  {
    id: "admin.property",
    path: "/admin/property",
    group: "staff",
    feature: "property",
    figma: { desktop: "42:2011" },
    roles: ADMIN,
  },
  {
    id: "admin.reports",
    path: "/admin/reports",
    group: "staff",
    feature: "reports",
    figma: { desktop: "42:2381" },
    roles: ADMIN,
  },
  {
    id: "admin.cms",
    path: "/admin/cms",
    group: "staff",
    feature: "cms",
    figma: { desktop: "12:4776" },
    roles: ADMIN,
  },
  // ── Teacher ──
  {
    id: "teacher.dashboard",
    path: "/teacher",
    group: "staff",
    feature: "classes",
    figma: { desktop: "12:3950" },
    roles: ["teacher"],
  },
  {
    id: "teacher.classes",
    path: "/teacher/classes",
    group: "staff",
    feature: "classes",
    figma: { desktop: "12:3768" },
    roles: ["teacher", "coordinator"],
  },
  {
    id: "teacher.exams",
    path: "/teacher/exams",
    group: "staff",
    feature: "exams",
    figma: { desktop: "42:493" },
    roles: STAFF,
  },
  // ── Coordinator ──
  {
    id: "coordinator.dashboard",
    path: "/coordinator",
    group: "staff",
    feature: "reports",
    figma: { desktop: "12:4101" },
    roles: ["coordinator"],
  },
  {
    id: "coordinator.monthlyReport",
    path: "/coordinator/monthly-report",
    group: "staff",
    feature: "reports",
    figma: { desktop: "12:4401" },
    roles: ["coordinator", "admin", "super_admin"],
  },
  {
    id: "coordinator.teacherEvaluation",
    path: "/coordinator/teacher-evaluation",
    group: "staff",
    feature: "staff",
    figma: { desktop: "12:4503" },
    roles: ["coordinator", "admin", "super_admin"],
  },
  // ── Super admin ──
  {
    id: "superAdmin.dashboard",
    path: "/super-admin",
    group: "staff",
    feature: "reports",
    figma: { desktop: "12:4265" },
    roles: ["super_admin"],
  },
  {
    id: "superAdmin.staffRoles",
    path: "/super-admin/staff-roles",
    group: "staff",
    feature: "staff",
    figma: { desktop: "12:3574" },
    roles: ["super_admin"],
  },
  {
    id: "superAdmin.activityLog",
    path: "/super-admin/activity-log",
    group: "staff",
    feature: "activity-log",
    figma: { desktop: "12:4659" },
    roles: ["super_admin"],
  },
  {
    id: "superAdmin.settings",
    path: "/super-admin/settings",
    group: "staff",
    feature: "settings",
    figma: { desktop: "42:2481" },
    roles: ["super_admin"],
  },
  // ── Staff mobile ──
  {
    id: "staffMobile.attendance",
    path: "/m/attendance",
    group: "staff",
    feature: "attendance",
    figma: { mobile: "42:2588" },
    roles: STAFF,
  },
  {
    id: "staffMobile.dashboard",
    path: "/m/dashboard",
    group: "staff",
    feature: "reports",
    figma: { mobile: "42:2646" },
    roles: STAFF,
  },
  {
    id: "staffMobile.students",
    path: "/m/students",
    group: "staff",
    feature: "students",
    figma: { mobile: "42:2950" },
    roles: STAFF,
  },
] as const satisfies readonly ScreenDefinition[];

export type ScreenId = (typeof SCREENS)[number]["id"];

export function getScreen(id: ScreenId): ScreenDefinition {
  const screen = SCREENS.find((s) => s.id === id);
  if (!screen) throw new Error(`Unknown screen ${id}`);
  return screen;
}

/** Build a concrete href from a route pattern, e.g. href("/students/[studentId]", { studentId }). */
export function href(pattern: string, params: Record<string, string> = {}): Route {
  return pattern.replace(/\[(\w+)\]/g, (_, key: string) =>
    encodeURIComponent(params[key] ?? key),
  ) as Route;
}

/** Turns a route pattern into a RegExp matching concrete paths. */
function patternToRegExp(pattern: string) {
  const escaped = pattern
    .replace(/[.*+?^${}()|\\]/g, "\\$&")
    .replace(/\\\[\w+\\\]|\[\w+\]/g, "[^/]+");
  return new RegExp(`^${escaped}/?$`);
}

const COMPILED = SCREENS.map((s) => ({
  screen: s as ScreenDefinition,
  re: patternToRegExp(s.path),
}));

export function findScreenByPath(pathname: string): ScreenDefinition | undefined {
  return COMPILED.find(({ re }) => re.test(pathname))?.screen;
}
