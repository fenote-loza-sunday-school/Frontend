# Fenote Loza (ፍኖተ ሎዛ): frontend

Web frontend for the Fenote Loza Sunday school: the public site, the family portal
(parents and students), and the staff ERP (teachers, coordinators, admins).

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · TanStack Query ·
next-intl (Amharic and English) · zod · MSW · Vitest · Playwright

> **This repo is only the frontend.** It talks to the backend's REST API and nothing
> else: no database, no Supabase, no secrets. Until the backend is live, every API call
> is answered by mock data (see [Mock mode](#mock-mode)).

## Getting started

You need **Node 24** (see `.nvmrc`) and **pnpm 9**.

```bash
corepack enable            # gives you the pnpm version pinned in package.json
pnpm install
cp .env.example .env.local # the defaults work as they are: mocks on, login bypass on
pnpm dev
```

Open <http://localhost:3100>.

## Scripts

| Command                                      | What it does                                                          |
| -------------------------------------------- | --------------------------------------------------------------------- |
| `pnpm dev`                                   | Dev server on port 3100                                               |
| `pnpm build` / `pnpm start`                  | Production build, then serve it on port 3100                          |
| `pnpm lint` / `pnpm lint:fix`                | ESLint (no warnings allowed)                                          |
| `pnpm format` / `pnpm format:check`          | Prettier                                                              |
| `pnpm typecheck`                             | TypeScript                                                            |
| `pnpm test` / `pnpm test:watch`              | Unit and component tests (Vitest)                                     |
| `pnpm test:e2e:install` then `pnpm test:e2e` | End-to-end smoke tests (Playwright; builds and starts the app itself) |
| `pnpm tokens:contrast`                       | Colour-contrast report for the design tokens                          |
| `pnpm check`                                 | Everything CI runs, except E2E                                        |

## Environment

Every variable is documented in [`.env.example`](.env.example) and validated at startup
by [`src/config/env.ts`](src/config/env.ts). The main ones:

| Variable                             | Purpose                                                                                   |
| ------------------------------------ | ----------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_USE_MOCKS`              | `true` = mock data answers every API call. Refused when `NEXT_PUBLIC_APP_ENV=production`. |
| `API_BASE_URL`                       | The backend's base URL. Leave it empty while mocks are on. Needed at **build** time.      |
| `SESSION_COOKIE_NAME`                | Name of the backend's httpOnly session cookie (default `fl_session`).                     |
| `DEV_AUTH_BYPASS` / `DEV_AUTH_ROLES` | Open every page without logging in (dev, or builds using mocks).                          |

Never commit `.env.local`, and never put real secrets in `.env.example`.

## Mock mode

While the backend is being built, [MSW](https://mswjs.io) answers every request.

- Handlers live in [`src/tests/mocks/handlers/`](src/tests/mocks/handlers/) and sample data in
  [`src/tests/fixtures/`](src/tests/fixtures/).
- The same mocks are used in the browser, in unit tests and in E2E tests.
- When an endpoint goes live, set `API_BASE_URL`, turn `NEXT_PUBLIC_USE_MOCKS` off, and check
  that the real response matches the zod schema.

## Seeing every page without logging in

Until the backend's token-based auth is ready, `DEV_AUTH_BYPASS=true` signs you in as a fake user with every role. The
server logs a warning at startup while it is on. To see the app as one role, set for example
`DEV_AUTH_ROLES=teacher` or `DEV_AUTH_ROLES=parent`.

The bypass works under `pnpm dev`, and in builds only while `NEXT_PUBLIC_USE_MOCKS=true`. A build
that uses the real backend ignores it. Set `DEV_AUTH_BYPASS=false` to require login again.

## Security: the backend enforces permissions

- **Role checks in the UI are for user experience only.** They hide what a user can't use and
  redirect them away, but anyone can call the API directly. **The backend must check
  permissions on every request.**
- The session is an **httpOnly cookie set by the backend**. The frontend never sees or stores
  a token: nothing goes in `localStorage`.
- The proxy only checks that the session cookie exists. Pages then confirm the session and the
  user's role on the server.

## How the code is organised

```
src/
  app/            Pages, grouped by area: (public), (auth), (portal), (staff)
  features/       One folder per feature: API calls, queries, schemas, components
  components/     Shared UI (ui/), layouts (layout/), feedback (feedback/)
  config/         Env, routes/screen registry, constants
  lib/            API client, auth, dates (Ethiopian calendar), forms, utilities
  providers/      Theme, query, toast and mock providers
  i18n/           next-intl setup and the am/en message files
  styles/         Design tokens, themes (light/dark), surfaces
  tests/          Test setup, MSW mocks and fixtures
e2e/              Playwright smoke tests
docs/             Integration guide and architecture decisions (ADRs)
design/           Downloaded designs used as the reference
```

## Add a feature

1. **Register the screen** in [`src/config/routes.ts`](src/config/routes.ts) (`SCREENS`): id,
   path, area, feature and allowed roles. Routes, guards, navigation and smoke tests read it.
2. **Add the endpoint** to [`src/lib/api/endpoints.ts`](src/lib/api/endpoints.ts), with a zod
   schema for the response. Use only endpoints agreed with the backend team. Mark proposed
   ones `TODO(backend)` and list them in [`docs/INTEGRATION.md`](docs/INTEGRATION.md).
3. **Add a mock handler and fixture** so the page works before the backend does.
4. **Build the feature** in `src/features/<name>/` (api, queries, schemas, components).
5. **Replace the placeholder page** in `src/app/...`. Protected pages call
   `requireScreenAccess("<screen id>")`.
6. **Add text to both** `src/i18n/locales/am.json` and `en.json`. Amharic is the default
   language.
7. Add tests, then run `pnpm check`.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first change. In short:

- Branch from `dev`, open a pull request **into `dev`**, and wait for CI and review.
  Never push straight to `dev` or `main`.
- Only the maintainer merges `dev` into `main`.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org)
  (`feat:`, `fix:`, `docs:`, `chore:` …).
- Use design tokens (`bg-surface`, `text-heading` …), not raw colours.
- Every user-facing string goes through next-intl, in both languages.

## Documentation

- [docs/INTEGRATION.md](docs/INTEGRATION.md): how the frontend calls the backend, and the
  endpoints it expects.
- [docs/adr/](docs/adr/): architecture decisions. [ADR-0009](docs/adr/0009-frontend-consumes-backend-rest-api-only.md)
  explains the frontend/backend split.
