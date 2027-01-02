/**
 * EVERY backend endpoint the frontend calls, in one place.
 *
 * The frontend never talks to a database or BaaS directly — only to the backend
 * team's REST API. Paths here are relative to the API base:
 *   - browser:  "/api" + path  (Next rewrites /api/* → API_BASE_URL, see next.config.ts)
 *   - server:   API_BASE_URL + path  (src/lib/api/server-fetch.ts)
 *
 * STATUS: all entries are PROPOSED (`TODO(backend)`) — the shapes the UI needs,
 * written down so the backend team can confirm or change them. When the backend
 * publishes its contract (ideally OpenAPI), update the path here, the zod schema in
 * the feature's schemas.ts, the fixture in src/tests/fixtures and the MSW handler.
 * Nothing else in the app hard-codes a path. See docs/INTEGRATION.md.
 */
export const ENDPOINTS = {
  auth: {
    /** GET → Session | 401. The current user (from the backend's httpOnly session cookie). */
    me: "/auth/me",
    /** POST { email, password } → Session; sets the session cookie. */
    staffLogin: "/auth/staff/login",
    /** POST { phone, password } → Session; sets the session cookie. */
    parentLogin: "/auth/parent/login",
    /** POST { phone, password, parentName } → Session; creates the parent account and signs in. */
    parentRegister: "/auth/parent/register",
    /** POST { studentId, password } → Session; sets the session cookie. */
    studentLogin: "/auth/student/login",
    /** POST → 204; clears the session cookie. */
    logout: "/auth/logout",
  },
  students: {
    /** GET ?page&pageSize&search&class&year&sort&order → Paginated<Student> */
    list: "/students",
    /** GET → Student */
    detail: (id: string) => `/students/${encodeURIComponent(id)}` as const,
    /** GET → StudentAnnouncement[], newest first */
    announcements: (id: string) => `/students/${encodeURIComponent(id)}/announcements` as const,
  },
  classes: {
    /** GET → SchoolClass[] */
    list: "/classes",
  },
  attendance: {
    /** GET ?classId&date → AttendanceMark[]; PUT AttendanceMark → 204 (upsert one mark) */
    session: "/attendance",
  },
  dashboard: {
    /** GET → AdminSummary (counts for the admin dashboard stat cards) */
    admin: "/dashboard/admin",
  },
  registrations: {
    /** POST multipart (fields + photo) → RegistrationResult. Parent session required. */
    create: "/registrations",
  },
} as const;

/** A backend path (relative to the API base). */
export type ApiPath = `/${string}`;
