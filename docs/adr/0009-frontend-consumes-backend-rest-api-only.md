# ADR-0009: The frontend consumes the backend REST API only

- Status: Accepted (decided by the project owner, 2026-12-10)
- Date: 2026-12-10
- Supersedes: ADR-0004 (Supabase generated types), ADR-0005 (Supabase httpOnly session in Next)
- Amends: ADR-0008 (cutover)

## Context

v1 talks to Supabase directly from Next.js (browser client, route handlers with the service-role key, RLS).
For v2 the project is split: a separate **backend team** builds a REST API, and this app is a pure frontend.
The backend endpoints are being built now and are not published yet.

## Decision

1. **No direct data access from the frontend.** No Supabase/Firebase/DB clients, keys or SQL in v2.
   ESLint (`no-restricted-imports`) blocks `@supabase/*`, `firebase`, `pg`, Prisma and Drizzle.
2. **One way to call the backend:**
   - Client components: `apiFetch(ENDPOINTS.x)` → same-origin `/api/x` → Next **rewrite** → `API_BASE_URL/x`.
   - Server Components: `serverFetch(ENDPOINTS.x)` → `API_BASE_URL/x`, forwarding the user's cookies and `x-request-id`.
   - Both share one core (`sendRequest`): timeout, cancellation, request id, `AppError` mapping, zod validation.
3. **Every path lives in `src/lib/api/endpoints.ts`.** Today every entry is _proposed_ (`TODO(backend)`):
   the shapes the UI needs, for the backend team to confirm or change. See `docs/INTEGRATION.md`.
4. **Auth is owned by the backend.** It sets and clears an **httpOnly session cookie** (name from
   `SESSION_COOKIE_NAME`). The frontend never sees a token. `GET /auth/me` returns the session
   (user + roles).
   - `src/proxy.ts` only checks that the cookie _exists_, for a fast redirect to `/login`.
   - Protected layouts call `requireSession()`. Each protected page calls `requireScreenAccess(id)`
     (per-route roles from `src/config/routes.ts`), because pages re-render on every navigation and layouts don't.
   - These checks are **UX only**; the backend enforces permissions on every endpoint.
5. **Contract safety without the backend:** zod schemas per feature, fixtures in `src/tests/fixtures`,
   MSW mocks in `src/tests/mocks` (same handlers in dev, unit tests and E2E), and a contract test that
   fails when fixtures and schemas disagree. When an endpoint ships, replace its fixture with a recorded real response.

## Why the same-origin rewrite (not calling the backend from the browser)

- The session cookie stays first-party on the frontend's domain (no third-party-cookie or `SameSite=None` issues).
- No CORS configuration needed for browser traffic.
- `API_BASE_URL` is server-only, so the backend's address is not in the client bundle.
- Cost: rewrites are compiled at build time, so `API_BASE_URL` must be set in the build environment.
  If the backend team prefers direct calls, only `apiFetch`/`uploadForm` change.

## Consequences

- Pro: the frontend can be built and tested fully against mocks before the backend exists.
- Pro: swapping or versioning the backend touches `endpoints.ts`, schemas, fixtures and handlers, and nothing else.
- Con: until the backend publishes a contract, the proposed shapes may change. Keep feature code calling
  through the feature's `api.ts`/`queries.ts` so changes stay local.
- Requests to the backend team: an OpenAPI document (then we generate types instead of hand-writing
  zod), the error body format below, and the session cookie name. See `docs/INTEGRATION.md`.
