import "server-only";
import { cache } from "react";
import type { Route } from "next";
import { redirect, unstable_rethrow } from "next/navigation";
import { devAuthBypassEnabled, devSession } from "@/config/dev-auth";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { AppError } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/server-fetch";
import { logger } from "@/lib/observability/logger";
import { type Session, sessionSchema } from "./schemas";
import { type ScreenId, getScreen } from "@/config/routes";
import { requiredRolesFor } from "./guards";
import { type Role, hasAnyRole } from "./roles";

/**
 * The signed-in user for this request, from the backend (GET /auth/me), deduplicated
 * per render with React `cache`. null = not signed in. Role checks here are for UX;
 * the backend enforces permissions on every endpoint.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  if (devAuthBypassEnabled()) return devSession(); // local dev only — see src/config/dev-auth.ts
  try {
    return await serverFetch(ENDPOINTS.auth.me, { schema: sessionSchema });
  } catch (error) {
    unstable_rethrow(error); // let Next's internal signals (dynamic rendering, redirects) through untouched
    if (error instanceof AppError && error.kind === "unauthorized") return null;
    logger.error("session.fetch_failed", { cause: error });
    throw error;
  }
});

/** For layouts/pages: redirect to /login or /unauthorized when access is missing. */
export async function requireSession(
  allowed?: readonly Role[],
  nextPath?: string,
): Promise<Session> {
  const session = await getSession();
  if (!session) {
    redirect((nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login") as Route);
  }
  if (allowed && !hasAnyRole(session.roles, allowed)) redirect("/unauthorized");
  return session;
}

/**
 * First line of every protected page: `const session = await requireScreenAccess("admin.dashboard");`
 * Pages (unlike layouts) re-render on every navigation, so this is where per-route role
 * rules from src/config/routes.ts are applied. UX only — the backend is the authority.
 */
export async function requireScreenAccess(id: ScreenId): Promise<Session> {
  const screen = getScreen(id);
  return requireSession(screen.roles ?? requiredRolesFor(screen.path) ?? undefined, screen.path);
}
