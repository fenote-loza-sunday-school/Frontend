# ADR-0003: Server Components first, TanStack Query for client server-state

- Status: Proposed
- Date: 2026-12-10

## Context

Staff screens are interactive (filters, attendance marking, pagination); public pages are mostly static. v1 has no data layer.

## Decision

- Initial data is read in **Server Components** (with the user's cookie session, so RLS applies).
- Interactive client state uses **TanStack Query v5**:
  - query-key factories per feature (`features/<f>/queries.ts`);
  - default `staleTime` 30 s for lists and 5 min for reference data (classes, academic years);
  - `AbortSignal` passed through to fetches;
  - retries only for GET/idempotent queries (max 2, never on 4xx);
  - mutations invalidate their feature keys;
  - optimistic updates **only** for attendance marking, with rollback.
- Mutations go through Server Actions or route handlers (see ADR-0005).
- Global client stores are limited to session summary, UI (sidebar, toasts) and locale.

## Consequences

- - Fast first paint, cache-aware interactivity, predictable invalidation.
- − Two data paths (RSC and Query); the convention in ARCHITECTURE.md explains which to use when.
