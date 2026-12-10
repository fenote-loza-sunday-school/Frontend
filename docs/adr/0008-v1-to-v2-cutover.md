# ADR-0008: v1 → v2 cutover: side-by-side deploy, same Supabase project

- Status: Proposed
- Date: 2026-12-10

> **Amended by [ADR-0009](0009-frontend-consumes-backend-rest-api-only.md):** v2 does not connect to Supabase. It talks only to the new backend REST API. Whether that backend reads the same database as v1 during the transition is the backend team's decision.

## Context

v1 is live for registration. v2 is a rewrite in `v2/`; nothing in v1 may be deleted during this work.

## Decision

- v2 deploys as a **separate project** on a separate host (e.g. `v2.<domain>`), against the **same Supabase project**. Schema changes stay backward-compatible with v1 until v1 is archived.
- Screens go live in waves: (1) public site, (2) auth + family/student portal (incl. registration), (3) teacher + attendance, (4) coordinator, (5) admin/super-admin ERP.
- After each wave the matching v1 route redirects to v2 (a v1-side change made **only** with owner approval at that time).
- Rollback = remove the redirect; v1 is untouched and still deployed.
- v1 is archived (read-only tag `v1-final`, apps removed from deploy) only after all waves have been stable for 30 days. Details in `docs/CUTOVER.md`.

## Consequences

- - Zero-downtime and reversible at every step.
- − Two deployments to run during the transition; Supabase Auth redirect URLs must include both hosts.
