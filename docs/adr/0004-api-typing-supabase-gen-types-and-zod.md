# ADR-0004: API contract from `supabase gen types` + zod at the boundary

- Status: **Superseded by [ADR-0009](0009-frontend-consumes-backend-rest-api-only.md)** (2026-12-10: the frontend no longer talks to Supabase; a separate backend team owns data and auth). Kept for history.
- Date: 2026-12-10

## Context

The backend is Supabase (PostgREST + RPCs + Storage) defined by SQL migrations. There is no OpenAPI-first contract. v1's hand-written types drift from the DB (e.g. staff role lacks `super_admin`; attendance lacks `late`).

## Decision

- `pnpm api:generate` runs `supabase gen types typescript` (remote project via `SUPABASE_PROJECT_ID` + `SUPABASE_ACCESS_TOKEN`, or `--local`) into `src/lib/api/generated/database.types.ts`. This file is never hand-edited and is committed so CI does not need DB access.
- Domain types in `src/types/` are derived from the generated `Tables<'students'>` etc. and mapped to camelCase in one place per feature.
- **zod** schemas validate critical responses at the boundary: session/roles, student, registration result, and later payments. A failure raises `AppError{kind:'contract'}`.
- A contract test runs the zod schemas against recorded fixtures in `src/tests/fixtures/` in CI.
- Our own route handlers have their request/response zod schemas in `features/*/schemas.ts`.

## Consequences

- - Types track the real schema; drift fails CI in one place.
- − Generation needs credentials or Docker (open question). Until then, a type file generated from the migrations is checked in with a TODO.
- Backend request: keep migrations as the source of truth, and add CI that applies them to a disposable DB.
