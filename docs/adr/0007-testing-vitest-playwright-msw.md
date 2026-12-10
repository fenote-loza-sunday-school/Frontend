# ADR-0007: Vitest + Testing Library, Playwright, MSW

- Status: Proposed
- Date: 2026-12-10

## Context

v1 has no tests or CI.

## Decision

- **Vitest** (jsdom) + **@testing-library/react** + `user-event` for units and components; coverage via v8.
- **Playwright** for E2E (Chromium in CI; a smoke test that loads `/`), plus **@axe-core/playwright** accessibility checks on key routes.
- **MSW** handlers per feature in `src/tests/mocks/handlers/` shared by unit tests and, optionally, dev (`NEXT_PUBLIC_USE_MOCKS=true`, dev only and blocked in production builds).
- Contract tests: zod schemas vs fixtures (ADR-0004).

## Consequences

- - Fast unit loop; real-browser E2E; frontend work not blocked on backend.
- − Playwright browsers add CI time (cached).
