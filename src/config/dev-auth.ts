import { mocksEnabled } from "@/config/env";
import { ROLES, type Role, isRole } from "@/lib/auth/roles";
import type { Session } from "@/lib/auth/schemas";

/**
 * Login bypass while the backend is being built: see every page without signing in.
 * TODO(backend): turn off (DEV_AUTH_BYPASS=false) once token-based auth is live.
 *
 *   DEV_AUTH_BYPASS=true                 → signed in as a dev user with ALL roles
 *   DEV_AUTH_ROLES=teacher               → …or only these roles (comma-separated), to check one role's view
 *
 * Works under `next dev`, and in builds only while MSW mocks answer the API (no real data).
 * A build connected to a real backend, or with NEXT_PUBLIC_APP_ENV=production, ignores it.
 * The server logs a warning at startup while it is on. Server-only env vars.
 */
export function devAuthBypassEnabled() {
  if (process.env.DEV_AUTH_BYPASS !== "true") return false;
  return process.env.NODE_ENV === "development" || mocksEnabled();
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
