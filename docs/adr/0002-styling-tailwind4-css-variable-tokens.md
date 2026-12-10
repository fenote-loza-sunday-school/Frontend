# ADR-0002: Tailwind v4 driven by CSS-variable design tokens

- Status: Proposed
- Date: 2026-12-10

## Context

v1 uses Tailwind v4 but mostly hand-written global CSS (~3,650 lines) with a few `:root` variables. Figma has no variables, so tokens come from the logo (pending) plus repeated Figma values.

## Decision

- `src/styles/tokens.css` defines every token as a CSS custom property: palette scales (`--primary-50…900`, …), **semantic aliases** (`--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-focus`, …), type scale, spacing, radii, shadows, z-index and motion.
- Tailwind's `@theme` maps utilities to those variables (e.g. `--color-surface: var(--color-surface)`), so there is one source of truth.
- Components may use **semantic aliases only**. Raw palette steps are allowed only inside `tokens.css`/themes. A lint rule forbids hex/rgb literals and arbitrary colour values in `src/**` outside `styles/`.
- The logo palette overrides Figma where they conflict; the logo asset itself is never modified.

## Consequences

- - Re-theming (logo arrival, dark mode later) is a token change only.
- - Familiar utility workflow for the team.
- − Discipline needed: arbitrary values (`bg-[#...]`) are blocked by lint.
