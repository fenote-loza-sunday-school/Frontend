import type { IconName } from "@/components/ui/icon";
import { type Role, primaryRole } from "./roles";

/**
 * ONE navigation config drives Sidebar and BottomNav for every role.
 * To add an item: add the screen to src/config/routes.ts, then add an entry
 * here with its i18n label key (and both am/en strings in i18n/locales).
 */
export interface NavItem {
  labelKey: string;
  href: string;
  icon: IconName;
  /** show in the mobile BottomNav (max 5 per role) */
  mobile?: boolean;
}

export interface NavGroup {
  /** null = ungrouped (e.g. Dashboard at the top) */
  labelKey: string | null;
  items: NavItem[];
}

const STAFF_ACCOUNT: NavItem = { labelKey: "nav.account", href: "/account", icon: "badge" };
const PORTAL_ACCOUNT: NavItem = {
  labelKey: "nav.account",
  href: "/family/account",
  icon: "badge",
  mobile: true,
};

const ADMIN_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.dashboard", href: "/admin", icon: "dashboard", mobile: true },
      STAFF_ACCOUNT,
    ],
  },
  {
    labelKey: "nav.groups.studentsClasses",
    items: [
      { labelKey: "nav.students", href: "/admin/students", icon: "students", mobile: true },
      { labelKey: "nav.yearsClasses", href: "/admin/classes", icon: "calendar" },
      { labelKey: "nav.teachers", href: "/admin/teachers", icon: "teacher" },
      { labelKey: "nav.staffAssignment", href: "/admin/staff-assignment", icon: "badge" },
    ],
  },
  {
    labelKey: "nav.groups.education",
    items: [
      {
        labelKey: "nav.attendanceReport",
        href: "/admin/attendance",
        icon: "attendance",
        mobile: true,
      },
      { labelKey: "nav.examsResults", href: "/teacher/exams", icon: "exam" },
    ],
  },
  {
    labelKey: "nav.groups.administration",
    items: [
      { labelKey: "nav.finance", href: "/admin/finance", icon: "wallet", mobile: true },
      { labelKey: "nav.property", href: "/admin/property", icon: "archive" },
      { labelKey: "nav.reports", href: "/admin/reports", icon: "chart" },
    ],
  },
  {
    labelKey: "nav.groups.communication",
    items: [
      { labelKey: "nav.events", href: "/admin/schedules", icon: "event" },
      { labelKey: "nav.messages", href: "/admin/messages", icon: "mail", mobile: true },
      { labelKey: "nav.cms", href: "/admin/cms", icon: "web" },
    ],
  },
];

const SUPER_ADMIN_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.dashboard", href: "/super-admin", icon: "dashboard", mobile: true },
      STAFF_ACCOUNT,
    ],
  },
  ...ADMIN_NAV.slice(1),
  {
    labelKey: "nav.groups.system",
    items: [
      { labelKey: "nav.staffRoles", href: "/super-admin/staff-roles", icon: "shield" },
      { labelKey: "nav.activityLog", href: "/super-admin/activity-log", icon: "history" },
      { labelKey: "nav.settings", href: "/super-admin/settings", icon: "settings" },
    ],
  },
];

const TEACHER_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.dashboard", href: "/teacher", icon: "dashboard", mobile: true },
      { labelKey: "nav.myClasses", href: "/teacher/classes", icon: "class", mobile: true },
      { labelKey: "nav.attendance", href: "/m/attendance", icon: "attendance", mobile: true },
      { labelKey: "nav.examsResults", href: "/teacher/exams", icon: "exam", mobile: true },
      STAFF_ACCOUNT,
    ],
  },
];

const COORDINATOR_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.dashboard", href: "/coordinator", icon: "dashboard", mobile: true },
      { labelKey: "nav.myClasses", href: "/teacher/classes", icon: "class", mobile: true },
      { labelKey: "nav.examsResults", href: "/teacher/exams", icon: "exam" },
      STAFF_ACCOUNT,
    ],
  },
  {
    labelKey: "nav.groups.coordination",
    items: [
      {
        labelKey: "nav.monthlyReport",
        href: "/coordinator/monthly-report",
        icon: "chart",
        mobile: true,
      },
      {
        labelKey: "nav.teacherEvaluation",
        href: "/coordinator/teacher-evaluation",
        icon: "star",
        mobile: true,
      },
    ],
  },
];

const FAMILY_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.familyHome", href: "/family", icon: "home", mobile: true },
      { labelKey: "nav.addChild", href: "/family/children/new", icon: "personAdd", mobile: true },
      PORTAL_ACCOUNT,
    ],
  },
];

const STUDENT_NAV: NavGroup[] = [
  {
    labelKey: null,
    items: [
      { labelKey: "nav.familyHome", href: "/family", icon: "home", mobile: true },
      PORTAL_ACCOUNT,
    ],
  },
];

export const NAV_BY_ROLE: Record<Role, NavGroup[]> = {
  super_admin: SUPER_ADMIN_NAV,
  admin: ADMIN_NAV,
  coordinator: COORDINATOR_NAV,
  teacher: TEACHER_NAV,
  parent: FAMILY_NAV,
  student: STUDENT_NAV,
};

export function navFor(roles: readonly Role[]): NavGroup[] {
  const role = primaryRole(roles);
  return role ? NAV_BY_ROLE[role] : [];
}

export function mobileNavFor(roles: readonly Role[]): NavItem[] {
  return navFor(roles)
    .flatMap((g) => g.items)
    .filter((i) => i.mobile)
    .slice(0, 5);
}

/** Active if exact match, or a deeper path under a non-root item. */
export function isNavItemActive(itemHref: string, pathname: string) {
  if (pathname === itemHref) return true;
  const isRootDashboard = [
    "/admin",
    "/super-admin",
    "/teacher",
    "/coordinator",
    "/family",
  ].includes(itemHref);
  return !isRootDashboard && pathname.startsWith(`${itemHref}/`);
}
