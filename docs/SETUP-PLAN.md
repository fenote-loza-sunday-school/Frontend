# Fenote Loza (ፍኖተ ሎዛ) v2: setup plan

> **Update 2026-12-10: frontend/backend split.** v2 is a pure frontend that calls the backend team's REST API ([ADR-0009](adr/0009-frontend-consumes-backend-rest-api-only.md)). Supabase mentions below describe **v1** or the original plan (ADR-0004/0005, now superseded). The current contract is in [INTEGRATION.md](INTEGRATION.md).

Status: **Phase 1, waiting for approval.** Branch `v2` (from `main` @ `747aed1`). Nothing outside `v2/` has been touched.

---

## 1. v1 facts

| Area                   | v1 (as found)                                                                                                                                                                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shape                  | pnpm monorepo: `apps/family-portal` (port 3000), `apps/staff-portal` (port 3001), `packages/{supabase,types,ui,utils}`, `supabase/migrations/001–015`                                                                                                                                                    |
| Framework              | **Next.js `^15.3.4`** (App Router), React 19                                                                                                                                                                                                                                                             |
| Language               | TypeScript 5.9 (`strict`, `noUncheckedIndexedAccess`), path alias `@/*` → `src/*`                                                                                                                                                                                                                        |
| Build tool             | Next.js (Turbopack/webpack via `next build`)                                                                                                                                                                                                                                                             |
| Package manager        | **pnpm 9.0.0** (`packageManager` field, `pnpm-lock.yaml` v9)                                                                                                                                                                                                                                             |
| Node                   | `engines.node >=20`; no `.nvmrc`; this machine has Node 24.13                                                                                                                                                                                                                                            |
| Styling                | **Tailwind CSS v4** (`@tailwindcss/postcss`) plus ~3,650 lines of hand-written global CSS (`globals.css` in each app); tokens in `:root` (`--navy`, `--blue`, `--gold`, …)                                                                                                                               |
| Fonts                  | `"Noto Sans Ethiopic", "Nyala", "Abyssinica SIL", Arial` + Georgia for display (not self-hosted)                                                                                                                                                                                                         |
| i18n                   | **None.** Amharic strings hard-coded in components; `<html lang="am">`                                                                                                                                                                                                                                   |
| Backend / "API client" | **Supabase** (Postgres + PostgREST + Auth + Storage) via `@supabase/supabase-js ^2.119` and `@supabase/ssr ^0.12.7`. There is no custom REST API.                                                                                                                                                        |
| Server routes          | `family-portal/src/app/api/`: `health`, `parent-auth` (phone register/login), `student-login` (ID+password), `register` (multipart student registration with photos). These use the **service-role key** on the server.                                                                                  |
| Auth                   | Supabase Auth email+password. Parents: phone → synthetic email `parent-<sha256(phone)>@parents.invalid`. Students: synthetic `<uuid>@students.invalid`, login via student ID (`^(KG\|G[1-5])-\d{4}-\d{4,}$`). Staff: direct email+password.                                                              |
| Token handling         | Server route returns `{access_token, refresh_token}` in JSON, then the browser calls `supabase.auth.setSession()`. `@supabase/ssr` stores the session in **cookies that are not httpOnly** (the browser client must read them). Refresh is handled by supabase-js (auto-refresh).                        |
| Role guards            | `middleware.ts` in each app: `auth.getUser()` then a `user_roles` query (`is_active = true`). Family: `parent\|student`; staff: `teacher\|coordinator\|admin\|super_admin`. RLS in Postgres enforces data access (migration 007). A custom access-token hook (010) adds `app_metadata.roles` to the JWT. |
| DB roles enum          | `student, parent, teacher, coordinator, admin, super_admin`. Note: **`parent`, not `family`**.                                                                                                                                                                                                           |
| Nav                    | `staff-portal/src/app/navigation.ts`: role→items with emoji icons. Admin and super-admin share one list.                                                                                                                                                                                                 |
| Tests                  | **None** (no unit, E2E or CI). No `.github/`.                                                                                                                                                                                                                                                            |
| Logo                   | **None.** The README says "official school/EOTC logos … are not present". The Figma frames also use a dashed "ሎጎ" placeholder.                                                                                                                                                                           |
| Reusable logic         | `lib/ethiopian-calendar.ts` (JDN-based Gregorian↔Ethiopian, month names), `lib/phone.ts` (Ethiopian phone normalisation), `packages/types` (Student, Staff, Class, Attendance), `packages/utils/date.ts` (`getAge`)                                                                                      |

## 2. Stack proposal for v2

| Concern                | Proposal                                                                                                                                                                              | Why                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework              | **Next.js 16** (App Router, React 19), one app                                                                                                                                        | Same framework the team already uses. A fresh app should start on the current major (16.5.x); 15 is the previous line. v2 **needs a server**: registration, student-ID login and parent phone auth require the service-role key, which must never reach the browser. A Vite SPA would need a separate backend for these. → ADR-0001 |
| One app instead of two | Public site + family/student portal + staff portal **in one Next app** using route groups and layouts                                                                                 | The brief describes one app with `PublicLayout`, `PortalLayout` and `StaffShell`. Sharing a session cookie domain removes v1's cross-portal URL juggling (`NEXT_PUBLIC_STAFF_PORTAL_URL`). → ADR-0001                                                                                                                               |
| Language               | TypeScript 5.9, `strict` + `noUncheckedIndexedAccess` (same as v1)                                                                                                                    |                                                                                                                                                                                                                                                                                                                                     |
| Package manager        | **pnpm 9** (same as v1), pinned with `packageManager` + corepack                                                                                                                      | No switch for the team                                                                                                                                                                                                                                                                                                              |
| Node                   | **Node 24 LTS** (`.nvmrc` = `24`)                                                                                                                                                     | Active LTS in Dec 2026 and already installed here; v1's `>=20` still holds                                                                                                                                                                                                                                                          |
| Styling                | **Tailwind v4** (as v1) with `@theme` mapped to CSS custom properties in `src/styles/tokens.css` (single source of truth); no hand-written page CSS                                   | → ADR-0002                                                                                                                                                                                                                                                                                                                          |
| Server state           | Server Components for first render; **TanStack Query v5** on the client (query-key factories per feature)                                                                             | → ADR-0003                                                                                                                                                                                                                                                                                                                          |
| API typing             | `supabase gen types typescript` → `src/lib/api/generated/database.types.ts` (`pnpm api:generate`), plus **zod** at the boundary for auth/session, student and payment shapes          | Supabase has no OpenAPI-first contract; DB-generated types are the standard and more precise. → ADR-0004                                                                                                                                                                                                                            |
| Auth storage           | **httpOnly cookies** set by the server (`@supabase/ssr` server client); the browser never holds tokens; data access goes through Server Components, Server Actions and route handlers | → ADR-0005 (trade-off flagged as an open question)                                                                                                                                                                                                                                                                                  |
| i18n                   | **next-intl** (App Router native; ICU messages; `am` default, `en` secondary; cookie-persisted, no locale prefix in URLs)                                                             | → ADR-0006                                                                                                                                                                                                                                                                                                                          |
| Tests                  | **Vitest + Testing Library** (unit), **Playwright** (E2E; v1 has none, and Playwright is the Next default), **MSW** (mocks), **axe** via `@axe-core/playwright`                       | → ADR-0007                                                                                                                                                                                                                                                                                                                          |
| Lint/format            | ESLint 9 flat config (`eslint-config-next` + `jsx-a11y` + `i18next/no-literal-string`-style rule), Prettier 3                                                                         |                                                                                                                                                                                                                                                                                                                                     |

### Isolation inside the existing pnpm workspace

Root `pnpm-workspace.yaml` lists `apps/*` and `packages/*`; `v2/` is **not** a member. To make `v2/` fully standalone **without touching the root**, v2 gets its **own `v2/pnpm-workspace.yaml`** (pnpm stops at the nearest one), so `cd v2 && pnpm install` creates `v2/pnpm-lock.yaml` and `v2/node_modules`. I'll verify this at the start of Phase 2. If pnpm still resolves to the root, I'll stop and ask.

## 3. Reuse vs copy (v2 never imports from v1)

**Copy and modernise into `v2/src/`:**

- `ethiopian-calendar.ts` → `lib/date/ethiopian.ts`: keep the JDN algorithm and add formatting (`እሑድ ኅዳር 19, 2019 ዓ.ም`), weekday names, the season helper and tests. The month-13 spelling is ጳጉሜን in v1 and ጷጉሜ in the brief (see questions).
- `phone.ts` → `lib/utils/phone.ts` (+ tests).
- `packages/types/*` → `types/` (re-derived from the generated DB types, not hand-copied).
- Server flows `parent-auth`, `student-login`, `register` → `features/auth/server/*` and `features/family/server/register.ts`. Same behaviour and RPCs (`ensure_my_profile`, `register_student_for_parent`), same origin checks, image sniffing and size limits; errors move to `AppError` codes plus i18n keys instead of inline Amharic strings.
- Middleware role-guard logic → `lib/auth/guards.ts` + `middleware.ts` (single app; role → route-group matrix).
- Staff nav labels and role titles (`navigation.ts`) → `lib/auth/nav-config.ts`, restructured to the Figma groups.
- Amharic UI strings that already exist in v1 → `i18n/locales/am.json` (with English equivalents).

**Rewrite:** all layouts and pages, all CSS (v1's `globals.css` is not ported), UI primitives (v1 has only an unstyled `Button`), and env handling (zod-validated).

**Logo:** nothing to copy. `public/logo.*` stays a placeholder slot until you supply the file (see questions).

## 4. Theme sources and proposed palette

**Logo colours:** none available (no logo in v1 or Figma). The "logo palette wins" rule cannot be applied yet. The palette below is **provisional**: once you send the logo I'll sample it, and any logo colour replaces the matching role.

**Figma ↔ v1:** they agree. The Figma header is literally named "ROYAL NAVY TOP BAR (Legacy Identity …)" and reuses v1's `--navy #062b55`, `--blue #0b4c87`, `--gold #d6a83a`, `--cream #fbf8ef`, `--ink #12233a`, `--danger #b3261e`.

| Role                        | Base                                                                                   | Source          | Notes                                                                                             |
| --------------------------- | -------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------- |
| `primary` (navy)            | `#062b55`                                                                              | Figma home + v1 | Header, footer, headings, primary buttons                                                         |
| `primary-600` (royal blue)  | `#0b4c87`                                                                              | Figma home + v1 | Hero gradient end, chips on navy                                                                  |
| `secondary` (gold)          | `#d6a83a`                                                                              | Figma + v1      | Fills/borders only (CTA bg, active nav pill, accents)                                             |
| `secondary-700` (gold text) | `#8a6414`                                                                              | Figma           | **All gold _text_ on light backgrounds**                                                          |
| `accent`                    | _proposal:_ `#0b4c87` scale (or a logo colour)                                         | —               | Figma has no third brand hue; I'd leave `accent` as an alias of royal blue until the logo arrives |
| `neutral` (warm)            | text `#12233a` · muted `#5f5b55` · border `#e6e2dc` · bg `#fbf8ef` · surface `#ffffff` | Figma           |                                                                                                   |
| `success`                   | `#166534`                                                                              | Figma 42:2      | v1's `#15945b` fails AA as text (3.88) → replaced                                                 |
| `danger`                    | `#b3261e`                                                                              | Figma + v1      |                                                                                                   |
| `warning` / `info`          | to generate (amber-800 / `#0b4c87`)                                                    | —               | Not in the two frames                                                                             |

### Conflicts to resolve

1. **Staff navy `#233d5b` (42:2) vs public navy `#062b55` (114:2).** Proposal: keep **one** primary scale; `#233d5b` becomes the closest scale step (≈ `primary-700`) and is used through a semantic alias `--color-nav-active-bg`. Visually almost identical, one palette.
2. **Text `#12233a` (public, cool) vs `#22201c` / `#1a1814` (staff, warm).** Proposal: a single `--color-text` (`#12233a`). Alternative: keep warm text in the staff shell through a scoped alias.
3. **Background `#fbf8ef` vs `#faf8f5`**, and **border `#e6e2dc` vs `#e5dec9`.** Proposal: unify to `#fbf8ef` and `#e6e2dc`.
4. **v1 success `#15945b`** fails AA; use Figma's `#166534`.

### Contrast (WCAG 2.x, AA = 4.5 normal text, 3.0 large/UI)

| Pair                           | Ratio           | Verdict                                                                                              |
| ------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------- |
| white on `#062b55`             | 14.15           | ✅ AAA                                                                                               |
| `#d6a83a` on `#062b55`         | 6.41            | ✅ AA                                                                                                |
| `#e2e8f0` on `#062b55`         | 11.48           | ✅ AAA                                                                                               |
| `#12233a` on `#d6a83a` (CTA)   | 7.17            | ✅ AAA                                                                                               |
| white on `#0b4c87`             | 8.76            | ✅ AAA                                                                                               |
| `#d6a83a` on `#0b4c87`         | 3.97            | ⚠️ large text / UI only                                                                              |
| **white on `#d6a83a`**         | **2.21**        | ❌ never use                                                                                         |
| **`#d6a83a` on white / cream** | **2.21 / 2.08** | ❌ text never; borders/decoration only. Use `#8a6414`                                                |
| `#8a6414` on white / `#fbf8ef` | 5.37 / 5.05     | ✅ AA                                                                                                |
| `#062b55` on `#fbf8ef`         | 13.32           | ✅ AAA                                                                                               |
| `#12233a` on `#fbf8ef`         | 14.90           | ✅ AAA                                                                                               |
| `#5f5b55` on white / `#fbf8ef` | 6.74 / 6.35     | ✅ AA                                                                                                |
| white on `#233d5b`             | 11.11           | ✅ AAA                                                                                               |
| `#b3261e` ↔ white              | 6.54            | ✅ AA                                                                                                |
| `#166534` on white             | 7.13            | ✅ AAA                                                                                               |
| `#15945b` on white (v1)        | 3.88            | ❌ for text                                                                                          |
| `#e6e2dc` border on white      | 1.29            | ⚠️ decorative only; input borders need ≥3:1 → use a darker `--color-border-strong` for form controls |

**Typography:** Noto Sans Ethiopic (UI/body) + **Noto Serif Ethiopic** (headings, per Figma; replaces v1's Georgia). Both are self-hosted via `next/font/google` (Ethiopic + Latin subsets). Figma line-heights are ~1.4–1.65; the base will be 1.6 for body and ≥1.3 for headings so Ge'ez glyphs don't clip.

**Layout constants from Figma:** container 1280, gutter 24 (public) / 32 (staff), sidebar 260, staff header ≈ 69, public header ≈ 70, radii 8 / 12 / 16 / full, controls min-h 44 (touch target), 12-col grid with 32 gap.

**Dark theme:** not proposed now (no Figma source). I'll add it only if you approve.

## 5. Folder tree (Next.js 16 App Router conventions)

```
v2/
├── README.md  CONTRIBUTING.md  CHANGELOG.md
├── package.json  pnpm-lock.yaml  pnpm-workspace.yaml  tsconfig.json  next.config.ts
├── .nvmrc  .editorconfig  .npmrc  .prettierrc  eslint.config.mjs  vitest.config.ts  playwright.config.ts
├── .env.example  .env.development.example  .env.staging.example
├── .vscode/ (extensions.json, settings.json)
├── docs/ SETUP-PLAN.md ARCHITECTURE.md DESIGN-TOKENS.md INTEGRATION.md CUTOVER.md adr/ repo/ ci-v2.yml
├── design/figma/<node-id>/          # cache (reference only)
├── public/                          # favicon, logo slot, og image
├── e2e/                             # Playwright specs
└── src/
    ├── app/                         # Next routing ONLY (thin files that render feature pages)
    │   ├── layout.tsx providers.tsx global-error.tsx not-found.tsx
    │   ├── (public)/  …home, about, curriculum, hymns, news, events, contact, gallery
    │   ├── (auth)/    login, register, forgot-password/{family,staff}
    │   ├── (portal)/  family, family/children/new, students/[id], students/[id]/id-card
    │   ├── (staff)/   admin/*, teacher/*, coordinator/*, super-admin/*, m/* (staff mobile)
    │   ├── _styleguide/ (dev-only)
    │   └── api/       health, auth/*, register (route handlers)
    ├── middleware.ts                # session refresh + role guard
    ├── assets/  styles/{tokens.css,base.css,themes/light.css}
    ├── config/ (env.ts, constants.ts, help-lines.ts)
    ├── i18n/ (request.ts, config.ts, locales/am.json, en.json)
    ├── lib/ api/{client,server,errors,upload,generated/} auth/ date/ utils/ observability/
    ├── components/ ui/ layout/
    ├── features/<feature>/ pages/ components/ api.ts queries.ts server/ schemas.ts types.ts index.ts
    ├── stores/ (session, ui, locale; small Zustand-free React context unless needed)
    ├── types/
    └── tests/ (setup.ts, mocks/handlers/<feature>.ts, fixtures/)
```

Feature folders: `public-site, auth, family, students, classes, attendance, exams, staff, finance, schedules, property, reports, cms, messages, settings, activity-log`.

## 6. Integration audit (v1 ↔ backend)

| Topic                                                    | Finding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend stack                                            | Supabase-hosted Postgres 15+ / PostgREST / GoTrue / Storage; business logic in SQL (RLS policies, triggers, `SECURITY DEFINER` RPCs)                                                                                                                                                                                                                                                                                                                                                                                        |
| Base URLs                                                | One project: `NEXT_PUBLIC_SUPABASE_URL` (prod value is committed in root `.env.example`). **No separate dev/staging projects** and no local Supabase CLI config.                                                                                                                                                                                                                                                                                                                                                            |
| OpenAPI                                                  | No custom API. PostgREST exposes an OpenAPI doc at `<url>/rest/v1/` (needs the anon key), but the better contract is `supabase gen types` (needs project ref + access token, or a local DB). → question                                                                                                                                                                                                                                                                                                                     |
| Endpoints actually used                                  | Tables: `user_roles`, `profiles`, `students` (via admin). RPCs: `ensure_my_profile`, `register_student_for_parent`. Storage: `student-private-photos` (private, 10 MB, jpeg/png/webp). Next routes: `POST /api/parent-auth`, `POST /api/student-login`, `POST /api/register` (multipart), `GET /api/health`.                                                                                                                                                                                                                |
| Schema available but unused by v1 UI                     | `classes`, `academic_years`, `class_assignments`, `class_enrollments`, `attendance_records` (present/absent/excused/late), `teacher_evaluations`, `program_quality_reports` + `submit_program_quality_report`, `student_private_notes`, `audit_log`, `parent_student_relationships`; RPCs `grant_role`, `revoke_role`                                                                                                                                                                                                       |
| **Not in backend at all** (Figma screens with no tables) | exams/results, finance/payments, schedules, property, messages, CMS/news/events/gallery/hymns, settings, staff applications. v2 will build placeholders only; **no invented endpoints.**                                                                                                                                                                                                                                                                                                                                    |
| Auth flow                                                | Login → (server route) `signInWithPassword` → tokens to browser → `setSession` → cookies. JWT access token (~1h) + refresh token, auto-refreshed by supabase-js. Logout = `auth.signOut()` (`sign-out-button.tsx`). Password recovery: **unavailable** (no SMS, synthetic emails).                                                                                                                                                                                                                                          |
| CORS / proxy                                             | Not needed: browser→Supabase is CORS-enabled by Supabase, and the custom routes are same-origin. v2 dev proxy is unnecessary unless we add a BFF to another origin.                                                                                                                                                                                                                                                                                                                                                         |
| Error shape                                              | PostgREST: `{ code, message, details, hint }` (e.g. `PGRST116`, `23505`). Auth: `AuthError { status, code, message }`. v1 routes: `{ error: "<Amharic text>" }` + HTTP status (400/401/403/409/413/422/500/503).                                                                                                                                                                                                                                                                                                            |
| Pagination / filter / sort                               | PostgREST conventions: `.range(from,to)` + `count: 'exact'`, `.eq/.ilike/.in`, `.order()`. v1 defines `PaginatedResponse<T>` but never uses it.                                                                                                                                                                                                                                                                                                                                                                             |
| Uploads                                                  | Server-side only in v1 (multipart → route → service-role upload). Magic-byte sniffing, 10 MB/photo, 22 MB/request. No CMS media upload exists.                                                                                                                                                                                                                                                                                                                                                                              |
| Hard-coded values / secrets                              | (1) Root `.env.example` commits the **real project URL** `https://gdlhytogmenrdtmlyiym.supabase.co` and the **publishable anon key**. The anon key is designed to be public, but committing it to the example file is poor hygiene; v2's `.env.example` will use placeholders. (2) Fallbacks `"http://localhost:3001"` / `localhost` in `access-screen.tsx`, `public-home.tsx`, `portal-shell.tsx`. (3) `/api/health` echoes `supabaseUrl` publicly. (4) No service-role key is committed. ✅ None of these will be copied. |
| Correlation ID                                           | Supabase does not honour a custom request-ID header end-to-end; v2 adds `x-request-id` on its own route handlers and logs it.                                                                                                                                                                                                                                                                                                                                                                                               |

## 7. ADRs written (status: Proposed)

- `adr/0001-framework-nextjs16-single-app.md`
- `adr/0002-styling-tailwind4-css-variable-tokens.md`
- `adr/0003-data-fetching-rsc-plus-tanstack-query.md`
- `adr/0004-api-typing-supabase-gen-types-and-zod.md`
- `adr/0005-auth-httponly-cookie-session.md`
- `adr/0006-i18n-next-intl.md`
- `adr/0007-testing-vitest-playwright-msw.md`
- `adr/0008-v1-to-v2-cutover.md`

## 8. Mapping the brief onto Supabase (deviations to approve)

- "HTTP client with interceptors / single-flight refresh": supabase-js already does single-flight refresh. With ADR-0005, refresh happens **server-side in `middleware.ts`** (one place, per request). v2 still gets one `apiFetch` wrapper for its own route handlers (timeout, `x-request-id`, `AppError` normalisation), and `lib/api/supabase.ts` wraps PostgREST errors into `AppError`.
- "Endpoint modules copied from v1": the real surface is small (section 6), so v2's `features/*/api.ts` will cover those 4 tables/RPCs/routes plus typed queries for the existing tables above. Everything else gets placeholder types marked `// TODO(backend)`.
- Role `family` in the brief = DB role `parent`. v2 uses DB values internally and shows "ቤተሰብ" in the UI.

## 9. Open questions

1. **Logo:** received (Semur Designs, 2015). Files live in `public/brand/` (badge, blue, white, blue-on-white) and the brand sheet in `docs/brand/brand-guide.png` (blue `#10509B`, Bahnschrift + Ethiopic Sadiss). The palette now uses the sheet blue as `primary-800` (replacing navy `#062b55`) and `accent-500`; fonts are not yet aligned.
2. **Framework:** OK with **Next.js 16** (vs staying on 15.x like v1)?
3. **Auth storage (ADR-0005):** server-only httpOnly sessions (more secure; every client data call goes through our server) **or** the v1 model (supabase-js in the browser with readable cookies; simpler, relies on RLS)? I recommend httpOnly.
4. **Palette conflicts** in section 4 (unify staff navy `#233d5b`, warm vs cool text, bg/border): approve the "unify" proposals?
5. **Dark theme:** skip for now?
6. **Public nav:** Figma shows `መነሻ · ገጾች · መመሪያ · ክፍሎች · አድራሻ`; the brief says `መነሻ · ስለ እኛ · መርሐ ግብሮች · ዝግጅቶች · ዜና · የፎቶ ማዕከል · አድራሻ`. Which wins? I'd follow the brief, since it matches the list of public screens.
7. **Season boundary:** the brief puts መስከረም in both seasons (የበጋ = መስከረም–ግንቦት, የክረምት = ሰኔ–ጷጉሜ/መስከረም). Is early መስከረም (before a cut-off day?) still የክረምት? Which day?
8. **Month 13 spelling:** ጳጉሜን (v1) or ጷጉሜ (brief)?
9. **Type generation:** can you provide a Supabase project ref + access token (as an env var on your machine, never committed), or should I generate types from the SQL migrations with a local Supabase via Docker? Is Docker available?
10. **Environments:** is there (or will there be) a separate staging/dev Supabase project? Today only one URL exists.
11. **Git hooks:** husky needs `core.hooksPath` set in your **local** `.git/config` (no tracked file outside `v2/` changes), and hooks would run on v1 commits too (they no-op unless `v2/` files are staged). OK, or skip hooks?
12. **CODEOWNERS:** your GitHub handle for `v2/`, and any other owners?
13. **Hosting:** where are v1 apps deployed (Vercel?) and which domain, for the cutover plan (subdomain such as `v2.<domain>`)?
