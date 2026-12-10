import { ROLES, type Role, isRole } from "@/lib/auth/roles";
import type { Session } from "@/lib/auth/schemas";

/**
 * Local-development login bypass: see every page without signing in.
 *
 *   DEV_AUTH_BYPASS=true                 → signed in as a dev user with ALL roles
 *   DEV_AUTH_ROLES=teacher               → …or only these roles (comma-separated), to check one role's view
 *
 * Hard-limited to `next dev` (NODE_ENV=development): it is ignored in every build, so it can
 * never reach staging or production. A banner shows while it is on. Server-only env vars.
 */
export function devAuthBypassEnabled() {
  return process.env.NODE_ENV === "development" && process.env.DEV_AUTH_BYPASS === "true";
}

export function devAuthRoles(): Role[] {
  const requested = (process.env.DEV_AUTH_ROLES ?? "")
    .split(",")
    .map((role) => role.trim())
    .filter(isRole);
  return requested.length > 0 ? requested : [...ROLES];
}

export function devSession(): Session {
  const roles = devAuthRoles();
  return {
    userId: "dev-user",
    firstName: "Dev",
    lastName: "User",
    roles,
    studentId: roles.includes("student") ? "stu-0001" : null,
  };
}
