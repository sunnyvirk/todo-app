# Course rubric → BMAD mapping

This document ties the coursework track (build with embedded QA, Docker, quality gates, documentation) to **this repo’s BMAD artifacts and stories**. Use it for traceability in reviews and deliverables.

**Stack note:** The implementation plan imagines separate frontend/backend folders; the [architecture](../_bmad-output/planning-artifacts/architecture.md) standardizes on **one Next.js app** (e.g. `web/`) with **Route Handlers** for the API. Same rubric intent; one codebase.

---

## Primary artifacts (index)

| What | Where |
|------|--------|
| Master implementation checklist | [implementation-plan.md](implementation-plan.md) |
| PRD (course + BMAD) | [prd.md](../prd.md), [_bmad-output/planning-artifacts/prd.md](../_bmad-output/planning-artifacts/prd.md) |
| Architecture | [_bmad-output/planning-artifacts/architecture.md](../_bmad-output/planning-artifacts/architecture.md) |
| Epics + QA strategy narrative | [_bmad-output/planning-artifacts/epics.md](../_bmad-output/planning-artifacts/epics.md) (see **QA and test-first approach**) |
| Sprint / story status | [_bmad-output/implementation-artifacts/sprint-status.yaml](../_bmad-output/implementation-artifacts/sprint-status.yaml) |
| Story specs (Epic 1) | [_bmad-output/implementation-artifacts/](../_bmad-output/implementation-artifacts/) — `1-1-*.md` … `1-5-*.md` |
| Story specs (Epic 2) | Same folder — `2-1-*.md` … `2-5-*.md` (see also [epics.md](../_bmad-output/planning-artifacts/epics.md) Epic 2 section) |
| AI integration log (BMAD ↔ build narrative) | [ai-integration-log.md](ai-integration-log.md) |

---

## Step 2 — Build the application (QA from day one)

### Project setup

| Course expectation | BMAD / repo |
|--------------------|-------------|
| Project structure (frontend + backend + tests) | **Story 1.1** — scaffold, Prisma, first API, **Vitest + Testing Library + Playwright** + `package.json` scripts; see [1-1-foundation-database-prisma-and-list-todos-api.md](../_bmad-output/implementation-artifacts/1-1-foundation-database-prisma-and-list-todos-api.md) |
| Test infra immediately (unit + E2E commands) | Same; [epics.md](../_bmad-output/planning-artifacts/epics.md) QA table row **Project setup** |

### Backend (API)

| Course expectation | BMAD / repo |
|--------------------|-------------|
| CRUD API + validation + errors | **Stories 1.1–1.3** — list → create → update/delete; integration tests per endpoint in story tasks |
| Integration tests per endpoint | [epics.md](../_bmad-output/planning-artifacts/epics.md) — **Backend (API)** row; stories **1.1**, **1.2**, **1.3** |
| Optional Postman / contract tools | Stories allow **optional** manual checks; **automated tests** are the CI contract (see 1.1 AC #8, epic QA table) |

### Frontend (UI)

| Course expectation | BMAD / repo |
|--------------------|-------------|
| UI + state per specs | **Stories 1.2–1.4** — list UI, mutations, error states |
| Component tests as you build | [epics.md](../_bmad-output/planning-artifacts/epics.md) — **Frontend** row; story tasks in **1.2–1.4** |
| DevTools / MCP while building | Called out in epics as **DevTools** or **MCP if available** — not every AC names a specific MCP |

### E2E (Playwright)

| Course expectation | BMAD / repo |
|--------------------|-------------|
| Journeys: create, complete, delete, empty, error (+ reload trust) | **Story 1.5** (reload, keyboard, narrow, E2E expansion); **Epic 2** story **2.4** tightens suite + CI |
| ≥ 5 passing Playwright tests (course gate) | [implementation-plan.md](implementation-plan.md) success criteria; [epics.md](../_bmad-output/planning-artifacts/epics.md) additional requirements (~≥5 scenarios); **2.4** for CI-level enforcement |

---

## Step 3 — Docker Compose

| Course expectation | BMAD / repo |
|--------------------|-------------|
| Dockerfiles (multi-stage, non-root, health-oriented) | **Story 2.1** — [epics.md](../_bmad-output/planning-artifacts/epics.md) §Story 2.1; [implementation-plan.md](implementation-plan.md) Step 3 |
| `docker-compose` (app + DB, networking, volumes, env) | **Story 2.1** |
| Health checks + logs | **Story 2.2**; NFR-INT-2 / FR-020–FR-021 in [epics.md](../_bmad-output/planning-artifacts/epics.md) |
| Dev/test env (profiles, `.env.example`) | **Story 2.1** + plan Step 3.4 |

*Epic 2 story files under `implementation-artifacts/` may be created via **Create Story (CS)** when you start that epic; definitions live in epics until then.*

---

## Step 4 — Quality assurance activities

| Course QA task | BMAD / planned output |
|----------------|------------------------|
| Coverage (≥ ~70% meaningful) | **Story 2.3**; success criteria in [implementation-plan.md](implementation-plan.md); optional report: `docs/qa-coverage-report.md` per plan |
| Performance | NFR-PERF-* in epics; [implementation-plan.md](implementation-plan.md) §4.2 |
| Accessibility (WCAG AA, zero critical) | **Story 1.5** (axe/Playwright baseline); NFR-A11Y-*; optional `docs/qa-accessibility-report.md` |
| Security review | NFR-SEC-* across stories; optional `docs/qa-security-review.md` per plan |

---

## Deliverables checklist (rubric alignment)

| Deliverable | Where it lives / when it is produced |
|-------------|-------------------------------------|
| BMAD: brief, PRD, architecture, stories + AC | `_bmad-output/planning-artifacts/`; brief optional per plan |
| Working todo app (full CRUD, UI + API) | **Implementation** — complete Epic 1 stories in order (app under `web/` per architecture) |
| Unit + integration + E2E suites | Stories **1.1–1.5** establish and expand; **2.3–2.4** add CI/coverage/E2E gates |
| Dockerfiles + `docker-compose up` | Stories **2.1–2.2** |
| QA reports (coverage, a11y, security) | **Step 4** — create under `docs/` as in [implementation-plan.md](implementation-plan.md) |
| README (setup, test, docker, env) | **Story 2.5** + root/`web` README as you standardize |
| **BMAD guidance** (how specs drove work) | **Story 2.5**; may be `docs/bmad-guidance.md` or README section |
| **AI integration log** | Create/maintain [ai-integration-log.md](ai-integration-log.md) (template sections in [implementation-plan.md](implementation-plan.md)) |

---

## Success criteria (quick reference)

| Criterion | Target | Trace |
|-----------|--------|--------|
| Working application | Full CRUD + UI | Epic 1 stories; FR-001–FR-005, FR-014–FR-018 |
| Test coverage | ≥ ~70% meaningful | Plan + **Story 2.3** |
| E2E tests | ≥ 5 passing Playwright | Plan + **1.5** + **2.4** |
| Docker | `docker-compose up` works | **2.1** |
| Accessibility | Zero critical violations | **1.5** + NFR-A11Y-4 |
| Documentation | README + AI log + BMAD note | **2.5** + `docs/ai-integration-log.md` |

---

## Optional

| Item | Where |
|------|--------|
| Framework comparison | [implementation-plan.md](implementation-plan.md) — end section |

---

## Maintaining this file

Update row notes when **sprint-status** or story filenames change, or when Epic 2 story files are added next to `1-1-*.md`.
