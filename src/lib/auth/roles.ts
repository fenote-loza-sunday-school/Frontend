/**
 * Role strings as the backend sends them in the session (`roles: Role[]`).
 * The brief's "family" role is `parent` (shown in the UI as ቤተሰብ).
 * TODO(backend): confirm these exact strings. Never invent new ones here.
 */
export const ROLES = [
  "student",
  "parent",
  "teacher",
  "coordinator",
  "admin",
  "super_admin",
] as const;
export type Role = (typeof ROLES)[number];
export const PORTAL_ROLES = ["parent", "student"] as const satisfies readonly Role[];
export const STAFF_ROLES = [
  "teacher",
  "coordinator",
  "admin",
  "super_admin",
] as const satisfies readonly Role[];

/** Highest privilege first — decides the default home and nav for multi-role users. */
export const ROLE_PRIORITY: readonly Role[] = [
  "super_admin",
  "admin",
  "coordinator",
  "teacher",
  "parent",
  "student",
];

export const ROLE_LABEL_KEYS: Record<Role, `roles.${Role}`> = {
  student: "roles.student",
  parent: "roles.parent",
  teacher: "roles.teacher",
  coordinator: "roles.coordinator",
  admin: "roles.admin",
  super_admin: "roles.super_admin",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function primaryRole(roles: readonly Role[]): Role | null {
  return ROLE_PRIORITY.find((r) => roles.includes(r)) ?? null;
}

export function hasAnyRole(roles: readonly Role[], allowed: readonly Role[]) {
  return roles.some((r) => allowed.includes(r));
}

export function isStaff(roles: readonly Role[]) {
  return hasAnyRole(roles, STAFF_ROLES);
}
