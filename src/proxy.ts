import { type NextRequest, NextResponse } from "next/server";
import { devAuthBypassEnabled } from "@/config/dev-auth";
import { requiredRolesFor } from "@/lib/auth/guards";
import { REQUEST_ID_HEADER } from "@/lib/api/request-id";

const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME || "fl_session";

/**
 * Runs before every page request (Next 16 "proxy", formerly middleware):
 * 1. stamps an x-request-id (forwarded to the backend by serverFetch);
 * 2. fast UX redirect: a protected route without the backend's session cookie → /login?next=…
 *
 * It does NOT verify the session or check roles — it cannot, the backend owns auth.
 * Protected layouts call GET /auth/me (requireSession) for that, and the backend
 * enforces permissions on every endpoint regardless of what the UI shows.
 */
export function proxy(request: NextRequest) {
  const requestId = request.headers.get(REQUEST_ID_HEADER) ?? crypto.randomUUID();
  request.headers.set(REQUEST_ID_HEADER, requestId);

  const { pathname, search } = request.nextUrl;
  if (
    !devAuthBypassEnabled() &&
    requiredRolesFor(pathname) !== null &&
    !request.cookies.has(SESSION_COOKIE_NAME)
  ) {
    const target = request.nextUrl.clone();
    target.pathname = "/login";
    target.search = "";
    target.searchParams.set("next", pathname + search);
    const redirect = NextResponse.redirect(target);
    redirect.headers.set(REQUEST_ID_HEADER, requestId);
    return redirect;
  }

  const response = NextResponse.next({ request });
  response.headers.set(REQUEST_ID_HEADER, requestId);
  return response;
}

export const config = {
  // /api/* is rewritten to the backend (next.config.ts) and is not guarded here.
  matcher: [
    "/((?!api/|_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|brand/|mockServiceWorker.js|fonts/).*)",
  ],
};
