# How to work on this repo

Read this before your first change. Setup (Node, pnpm, `.env.local`) is in the
[README](README.md#getting-started).

## The two long-lived branches

| Branch | What it is                                       | Who merges into it                       |
| ------ | ------------------------------------------------ | ---------------------------------------- |
| `dev`  | Where all work comes together. Branch from here. | Anyone, through a reviewed pull request. |
| `main` | What is released. Only ever updated from `dev`.  | The maintainer only (`dev` → `main`).    |

**Never push straight to `dev` or `main`, and never open a pull request into `main`.**
Every change goes into `dev` through a pull request. The maintainer moves `dev` into
`main` when it is ready to release.

```
main  ●───────────────────────●──────────   (maintainer merges dev → main)
       \                     /
dev     ●────●────●────●────●────────────   (your PRs land here)
              \       /
feat/xyz       ●──●──●                       (your work)
```

## Step by step

### 1. Start from an up-to-date `dev`

```bash
git switch dev
git pull
git switch -c feat/short-description
```

### 2. Name your branch by what it does

| Prefix      | Use for                                 | Example                      |
| ----------- | --------------------------------------- | ---------------------------- |
| `feat/`     | A new feature or page                   | `feat/attendance-report`     |
| `fix/`      | A bug fix                               | `fix/login-redirect-loop`    |
| `style/`    | Visual or formatting changes only       | `style/staff-sidebar-colors` |
| `refactor/` | Code changes that don't change behavior | `refactor/api-client`        |
| `docs/`     | Documentation only                      | `docs/integration-endpoints` |
| `chore/`    | Tooling, dependencies, CI               | `chore/bump-next`            |
| `test/`     | Tests only                              | `test/student-form`          |

Use lowercase words separated by hyphens. Keep one topic per branch.

### 3. Commit in small steps

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat(staff): add the attendance report page
fix(auth): stop the login redirect loop
style(tokens): darken the muted text colour
```

The part in brackets is optional and names the area you changed.

### 4. Check your work before you push

```bash
pnpm check
```

This runs formatting, lint, typecheck, unit tests and a build: the same checks CI runs.
Fix everything it reports. `pnpm format` and `pnpm lint:fix` fix most issues for you.

### 5. Keep your branch up to date with `dev`

If `dev` has moved on while you were working:

```bash
git fetch origin
git rebase origin/dev
# fix any conflicts, then:
git push --force-with-lease
```

Only force-push your own feature branch, never `dev` or `main`.

### 6. Open a pull request into `dev`

```bash
git push -u origin feat/short-description
```

On GitHub, open a pull request and **set the base branch to `dev`** (not `main`).
In the description, say:

- what changed and why,
- how you tested it,
- screenshots for any visual change (light and dark, desktop and mobile if relevant).

### 7. Review and merge

- CI must pass.
- The maintainer (or a reviewer they name) approves the pull request.
- Use **Squash and merge** so each pull request becomes one commit on `dev`.
- Delete your branch after it is merged.

## Rules for the code

- Use design tokens (`bg-surface`, `text-heading` …), not raw colours.
- Every user-facing string goes through next-intl, in **both** Amharic and English.
- This repo is the frontend only: no database, no secrets. Never commit `.env.local`.
- Role checks in the UI are for user experience only; the backend enforces permissions.
- Add or update tests for what you change.

## Releasing (maintainer only)

1. Make sure CI is green on `dev`.
2. Open a pull request from `dev` into `main`.
3. Merge it with **Create a merge commit**, so `main` and `dev` keep the same history.

## Need help?

Ask in the team chat or open a draft pull request early and ask there. A draft pull
request is a good way to get feedback before the work is finished.
