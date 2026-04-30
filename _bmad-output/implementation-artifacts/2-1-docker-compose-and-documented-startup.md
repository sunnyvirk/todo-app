# Story 2.1: Docker Compose and documented startup

Status: done

## Story

As a **developer or reviewer**,  
I want **to start UI, API, and database together with one documented flow**,  
So that **anyone can run the full app (FR-020, NFR-INT-2 partial).**

## Acceptance Criteria

1. **Given** the repository  
   **When** I follow **README** instructions using **Docker Compose** (or documented substitute)  
   **Then** **all services needed for UI + API + DB** start together (**FR-020**).

2. **Given** compose services  
   **When** containers run  
   **Then** logs are **reachable** for troubleshooting (**NFR-INT-2**).

## Tasks / Subtasks

- [x] **Compose layout** (AC: #1)  
  - [x] Add or extend **`docker-compose.yml`** (repo root or `web/`—pick one and document) so **web** + **db** (and any deps) start together.  
  - [x] Wire **`DATABASE_URL`** for the app service to reach Postgres on the compose network.  
  - [x] Ensure migrations run or are documented as a one-time step before first use.
- [x] **README** (AC: #1, #2)  
  - [x] Single primary path: clone → env → **`docker compose up`** (or documented substitute) → URL to open.  
  - [x] How to view logs per service (`docker compose logs -f …`).
- [x] **Reconcile local scripts** (optional but recommended)  
  - [x] Align or supersede **`npm run dev:db`** with the compose-first story so contributors are not given conflicting instructions.

## Dev Notes

### Prerequisites

Epic 1 complete: Next.js app in **`web/`**, DB-only compose already existed for dev—this story formalizes **full stack** startup.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 2.1  
- PRD: FR-020; Architecture / NFR-INT-2  
- Epic 1 retro: reconcile one-command startup with this story.

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent)

### Debug Log References

### Completion Notes List

- Confirmed **`web/docker-compose.yml`** already defined **`db`** + **`web`** with `DATABASE_URL=postgresql://todo:todo@db:5432/todo`, `depends_on` + healthcheck, and **`web/docker-entrypoint.sh`** runs `prisma migrate deploy` before `next start`.
- **README** now leads with **`cd web && docker compose up --build`** → **http://localhost:3000**; documents **`docker compose logs -f db|web|all`**.
- **`scripts/dev-with-db.sh`** updated to **`docker compose up -d db`** only so host **`next dev`** does not conflict with the compose **`web`** service on port 3000; documented the port conflict in README.
- Added Vitest guard **`src/lib/deployment/docker-compose.config.test.ts`** for compose invariants (FR-020).

### File List

- `web/README.md` — compose-first quick start, logs, local dev vs full stack, `dev:db` behavior
- `web/scripts/dev-with-db.sh` — start `db` service only for hybrid local dev
- `web/src/lib/deployment/docker-compose.config.test.ts` — Vitest compose layout checks
- `README.md` (repo root) — one-line quick start via compose

## Senior Developer Review (AI)

**Review outcome:** Approve  
**Review date:** 2026-04-30  
**Summary:** Static review of story File List (workspace not a git repo — no unified diff). Acceptance criteria satisfied: compose runs **web** + **db** with in-network `DATABASE_URL`, migrations at container start, README primary path and log commands, `dev:db` limited to **db** to avoid port 3000 conflict.

### Action Items

- [x] No patch or decision items — clean review

## Change Log

- 2026-04-30: Story 2.1 — compose-first documentation, `dev:db` ↔ compose reconciliation, compose config test; story status → **review**
- 2026-04-30: Code review (CR) — Approve; status → **done**
