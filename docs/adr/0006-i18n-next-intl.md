# ADR-0006: next-intl, Amharic default, no locale in URL

- Status: Proposed
- Date: 2026-12-10

## Context

v1 hard-codes Amharic in JSX. v2 needs Amharic (default) and English, persisted, with Ge'ez-safe formatting.

## Decision

- **next-intl** with `locales: ['am','en']`, `defaultLocale: 'am'`, locale stored in a `NEXT_LOCALE` cookie (no `/en/...` prefix: shared links stay stable, and the staff app has no SEO need). `<html lang>` follows the locale.
- Messages live in `src/i18n/locales/{am,en}.json`, namespaced by feature (`auth.login.title`). Amharic is written first; English must have the same keys (a test checks key parity).
- Lint: none. `eslint-plugin-i18next` was removed because it flagged translated `t("…")` calls as literal strings; review copy for hard-coded text instead.
- Server errors map to i18n keys (`errors.<code>`); raw server text is never shown.
- Dates use our Ethiopian formatter (`lib/date`), not `Intl` alone.

## Consequences

- - Works with RSC and client components; typed message keys.
- − No per-locale URLs (acceptable; revisit if the public site needs English SEO).
