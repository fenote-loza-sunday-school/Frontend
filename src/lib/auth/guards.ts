import type { Route } from "next";
import { findScreenByPath } from "@/config/routes";
import { type Role, hasAnyRole, primaryRole } from "./roles";

/**
 * Route-level access rules (UX only — the backend enforces permissions on every endpoint).
 * A path is protected if its screen declares `roles`, or if it lives under a
 * protected prefix (so future sub-pages are safe by default).
 */
const PROTECTED_PREFIXES: ReadonlyArray<{ prefix: string; roles: readonly Role[] }> = [
  { prefix: "/super-admin", roles: ["super_admin"] },
  { prefix: "/admin", roles: ["admin", "super_admin"] },
  { prefix: "/coordinator", roles: ["coordinator", "admin", "super_admin"] },
  { prefix: "/teacher", roles: ["teacher", "coordinator", "admin", "super_admin"] },
  { prefix: "/m", roles: ["teacher", "coordinator", "admin", "super_admin"] },
  { prefix: "/account", roles: ["teacher", "coordinator", "admin", "super_admin"] },
  { prefix: "/family", roles: ["parent", "student"] },
  { prefix: "/students", roles: ["parent", "student"] },
];

export function requiredRolesFor(pathname: string): readonly Role[] | null {
  const screen = findScreenByPath(pathname);
  if (screen?.roles) return screen.roles;
  const match = PROTECTED_PREFIXES.find(
    ({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  return match?.roles ?? null;
}

export type AccessDecision =
  { allow: true } | { allow: false; redirect: Route; reason: "unauthenticated" | "forbidden" };

export function decideAccess(pathname: string, roles: readonly Role[] | null): AccessDecision {
  const required = requiredRolesFor(pathname);
  if (!required) return { allow: true };
  if (!roles) return { allow: false, redirect: "/login", reason: "unauthenticated" };
  if (!hasAnyRole(roles, required))
    return { allow: false, redirect: "/unauthorized", reason: "forbidden" };
  return { allow: true };
}

/** Where to send a user after login. */
export function homeFor(roles: readonly Role[]): Route {
  switch (primaryRole(roles)) {
    case "super_admin":
      return "/super-admin";
    case "admin":
      return "/admin";
    case "coordinator":
      return "/coordinator";
    case "teacher":
      return "/teacher";
    case "parent":
    case "student":
      return "/family";
    default:
      return "/unauthorized";
  }
}

/** Only allow same-site relative redirects (prevents open redirects via ?next=). */
export function safeNextPath(next: string | null | undefined): Route | null {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return null;
  return next as Route;
}
