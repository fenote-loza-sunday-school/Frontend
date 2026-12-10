# ADR-0005: Session in httpOnly cookies; the browser never holds tokens

- Status: **Superseded by [ADR-0009](0009-frontend-consumes-backend-rest-api-only.md)** (2026-12-10: the frontend no longer talks to Supabase; a separate backend team owns data and auth). Kept for history.
- Date: 2026-12-10

## Context

v1 returns `access_token`/`refresh_token` in JSON to the browser and calls `supabase.auth.setSession()`. `@supabase/ssr` stores the session in cookies **readable by JavaScript**, so any XSS can exfiltrate a refresh token. Phone/ID logins already run on the server.

## Options

1. **v1 model.** Browser supabase client + readable cookies + RLS. Simplest, and the client can query PostgREST directly. Weaker XSS posture.
2. **httpOnly (chosen).** All auth runs in route handlers/Server Actions; `@supabase/ssr` server client sets cookies with `httpOnly`, `secure`, `sameSite=lax`. `middleware.ts` refreshes the session once per request (Supabase's refresh is single-flight). The browser has **no** Supabase session; client queries call our route handlers / Server Actions, which use the cookie session so RLS still applies.

## Decision

Option 2. No tokens in `localStorage`/`sessionStorage`, ever. Logout clears cookies server-side and redirects to `/login`. A failed refresh → middleware clears the session and redirects with `?reason=expired`.

## Consequences

- - Tokens are not reachable by injected scripts; one refresh point.
- - RLS still enforces data access (requests run as the user).
- − Every client-side data need requires a server endpoint/action (more code than direct PostgREST from the browser).
- − Realtime subscriptions (if ever needed) would need a short-lived token handed out deliberately (future ADR).
- UI role checks are **UX only**; Postgres RLS + `SECURITY DEFINER` RPCs are the authority.
