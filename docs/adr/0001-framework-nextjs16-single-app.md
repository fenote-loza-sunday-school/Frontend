# ADR-0001: Next.js 16, one app for public site, portal and staff

- Status: Proposed
- Date: 2026-12-10

## Context

v1 is two Next.js 15 apps (family portal, staff portal) in a pnpm monorepo, on Supabase. Three critical flows (parent phone auth, student-ID login, student registration with photo upload) need the Supabase **service-role key**, so they must run on a server. The v2 design covers a public site, a family/student portal and a role-based staff ERP. The team already knows Next.js + pnpm.

## Decision

- One **Next.js 16** (App Router, React 19, TypeScript strict) app in `v2/`, with route groups `(public)`, `(auth)`, `(portal)`, `(staff)`, each with its own layout.
- pnpm 9, Node 24 LTS. v2 has its own `pnpm-workspace.yaml`, so it is independent of the root workspace.
- Privileged operations live in route handlers / Server Actions under `features/*/server/` and import `server-only`.

## Consequences

- - Same framework and tooling as v1; no new runtime for the team.
- - One session cookie domain; no cross-app redirects or `*_PORTAL_URL` variables.
- - A fresh major avoids an early 15→16 migration.
- − One bigger app: role boundaries must be enforced in `middleware.ts` + RLS, not by deployment separation.
- − Next 16 changes (async request APIs, caching defaults) mean v1 code can't be pasted verbatim. That's intended: we copy and modernise.
