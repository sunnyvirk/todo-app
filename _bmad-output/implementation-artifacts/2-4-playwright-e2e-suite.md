# Story 2.4: Playwright E2E suite

Status: done

## Story

As a **maintainer**,  
I want **at least five passing E2E scenarios**,  
So that **core journeys stay stable (PRD / implementation plan).**

## Acceptance Criteria

1. **Given** Playwright is configured against the running app  
   **When** the suite runs  
   **Then** **≥ 5** distinct scenarios pass covering **create**, **complete**, **delete**, **empty**, and **error** paths (aligned with PRD / implementation plan success criteria).

2. **Given** CI runs on **push** and **pull_request**  
   **When** the pipeline completes  
   **Then** the **E2E** job runs **after** dependencies succeed (or in parallel where safe) and **fails** the workflow if Playwright fails — **Story 2.3** already ships lint + Vitest + coverage; **this story** adds **browser E2E** with a **real Postgres** backing the app (same trust boundary as local **`npm run test:e2e`**).

## Tasks / Subtasks

- [x] **Coverage map vs paths** (AC: #1)  
  - [x] Inventory **`web/e2e/*.spec.ts`** and list which files/tests satisfy **create**, **complete**, **delete**, **empty**, **error** (one row per path; a single test may cover more than one path if documented).  
  - [x] Ensure **≥ 5** **`test(...)`** scenarios remain **passing** locally with Postgres up (`DATABASE_URL` matching **`playwright.config.ts`** default or `.env`).  
  - [x] **Gap-fill:** If **empty** or **error** is not covered by any scenario, add focused specs (e.g. empty list copy when DB has zero rows; list/API error UI when DB unreachable or requests blocked — align with existing components **`ListFetchError`**, **`MutationErrorBanner`** patterns). Use stable **`getByRole` / `getByLabel`** selectors consistent with accessibility work in Epic **1.5**.

- [x] **CI: Postgres + Playwright** (AC: #2)  
  - [x] Extend **`.github/workflows/ci.yml`** with an **`e2e`** job (or merge into a multi-job workflow) that:  
    - [x] Runs on **`ubuntu-latest`**.  
    - [x] Starts **PostgreSQL** via **`services:`** (e.g. **Postgres 16**, credentials aligned with **`web/docker-compose.yml`** — **`todo` / `todo` / database `todo`**).  
    - [x] Exposes a **`DATABASE_URL`** to subsequent steps that matches the **mapped host port** (runner connects to **`localhost`** — typical pattern: map **`5432:5432`** and use `postgresql://todo:todo@127.0.0.1:5432/todo`, **or** map **`5433:5432`** to mirror local **`.env.example`** — pick **one** and use it consistently in the job `env`).  
    - [x] Before **`npm run test:e2e`**, apply migrations from **`web/`**: e.g. **`npx prisma migrate deploy`** (needs **`DATABASE_URL`**). Ensures schema matches **`web/prisma/migrations`**.  
    - [x] Install browsers: **`npx playwright install chromium`** (add **`--with-deps`** if required on Ubuntu runners per Playwright docs).  
    - [x] Run **`npm run test:e2e`** from **`web/`** (same as local). **`forbidOnly`** is already **`!!process.env.CI`** in **`playwright.config.ts`** — keep **`.only`** out of committed specs.  
  - [x] Wire workflow **dependency** so **`e2e`** runs when appropriate (common: **`needs: [lint-test-coverage]`** so unit gates pass first; or **`e2e`** parallel to save time if team prefers — document choice in README).

- [x] **Documentation** (AC: #1, #2)  
  - [x] Update **`web/README.md`**: CI section — E2E job describes Postgres + Playwright; link to **`playwright.config.ts`** (**port 3002**, **`webServer`** command).  
  - [x] Document **`DATABASE_URL`** requirement for E2E (local **5433** vs CI port — one sentence).

## Dev Notes

### Current baseline (do not assume “done” without verification)

- **`web/playwright.config.ts`**: **`baseURL`** **`http://127.0.0.1:3002`**, **`webServer`** runs **`npm run build && npx next start -p 3002`**, default **`DATABASE_URL`** fallback **`postgresql://todo:todo@127.0.0.1:5433/todo`**.  
- **Existing specs** (partial inventory — re-verify during dev): **`create-todo.spec.ts`**, **`toggle-delete.spec.ts`**, **`reload-trust.spec.ts`**, **`home.spec.ts`**, **`api-todos.spec.ts`**, **`keyboard-flow.spec.ts`**, **`narrow-viewport.spec.ts`**, **`a11y-axe.spec.ts`**. Map these to the five **required paths**; add specs if **empty** / **error** are missing.  
- **Scripts:** **`npm run test:e2e`**, **`npm run test:e2e:a11y`** in **`web/package.json`**.

### Architecture compliance

- **CI:** Lint + unit + integration + **E2E** on push/PR [Source: `_bmad-output/planning-artifacts/architecture.md` — Infrastructure → CI].  
- **E2E:** **`e2e/`** directory, Playwright [Source: architecture.md — Structure Patterns].  
- **Success criteria:** Implementation plan — **≥ 5** E2E scenarios [Source: `docs/implementation-plan.md`].

### Previous story intelligence

- **2.3:** **`.github/workflows/ci.yml`** lives at **repo root** with **`defaults.run.working-directory: web`** — **extend** this file; keep Vitest job intact.  
- **2.2:** Health on **3002** for Playwright server — optional **`curl`** smoke before **`test:e2e`** in CI is a stretch goal, not required for AC **#1**.

### Guardrails

- **Do not** remove or weaken Vitest coverage thresholds from Story **2.3**.  
- **Do not** commit **`test.only`** / **`describe.only`**.  
- Prefer **Chromium-only** in CI to keep runtime predictable (`playwright.config.ts` already uses **chromium** project).  
- If E2E flakes: use Playwright **`retries`** (already **2** in CI per config) before loosening assertions.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 2.4  
- CI baseline: `.github/workflows/ci.yml`  
- Playwright: `web/playwright.config.ts`, `web/e2e/`  
- Implementation plan: `docs/implementation-plan.md`

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent)

### Debug Log References

### Completion Notes List

- **Path map:** **create** — `e2e/create-todo.spec.ts`; **complete + delete** — `e2e/toggle-delete.spec.ts`; **empty** — `e2e/empty-and-error-paths.spec.ts` (GET stub → `{ todos: [] }`, parallel-safe); **error** — same file (GET abort → list **`ListFetchError`**; POST abort → **`MutationErrorBanner`** text). Other specs (reload, keyboard, viewport, axe, home, api) add regression depth; **12** tests total.  
- **CI:** **`e2e`** job **`needs: lint-test-coverage`**, Postgres **16** service **5432**, **`prisma migrate deploy`**, **`playwright install chromium --with-deps`**, **`npm run test:e2e`**.  
- **`web/README.md`:** split CI doc (**lint-test-coverage** vs **e2e**), **`DATABASE_URL`** **5432** (CI) vs **5433** (local default), E2E path map line.

### File List

- `.github/workflows/ci.yml`
- `web/e2e/empty-and-error-paths.spec.ts`
- `web/README.md`

## Senior Developer Review (AI)

**Review outcome:** Approve  
**Review date:** 2026-04-30  
**Summary:** **≥ 5** paths satisfied (**create**, **complete/delete**, **empty**, **error** ×2) across **`e2e/`**; **12** tests. CI **`e2e`** job: Postgres **16**, **`DATABASE_URL`** **5432**, **`prisma migrate deploy`**, Playwright Chromium **`--with-deps`**, **`needs: lint-test-coverage`**. Route stubs for empty/error are justified for parallel-safe UI checks. No blocking patches.

### Action Items

- [x] None — clean review

## Change Log

- 2026-04-30: Create-story (CS) — Story **2.4** context file; sprint **backlog** → **ready-for-dev**.
- 2026-04-30: Dev-story — empty/error E2E specs, CI **e2e** job, README; status → **review**
- 2026-04-30: Code review — Approve; status → **done**
