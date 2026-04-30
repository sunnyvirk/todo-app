# Story 2.3: Automated tests and CI with coverage gate

Status: done

## Story

As a **maintainer**,  
I want **unit and integration tests in CI with a meaningful coverage bar**,  
So that **regressions are caught early (NFR-PERF-3, implementation plan).**

## Acceptance Criteria

1. **Given** the codebase  
   **When** CI runs on **push** and **pull_request**  
   **Then** **lint**, **unit**, and **integration**-style tests execute and **block** the workflow on failure.

2. **Given** coverage configuration  
   **When** CI completes  
   **Then** coverage meets the **≥ ~70%** target from the implementation plan, **or** a short **documented rationale** plus explicit **baseline numbers** if the bar is temporarily adjusted (per epic wording).

## Tasks / Subtasks

- [x] **GitHub Actions workflow** (AC: #1)  
  - [x] Add **`.github/workflows/ci.yml`** at the **repository root** (`todo-app/`), not only under `web/`, so the monorepo layout matches [Source: `_bmad-output/planning-artifacts/architecture.md` — `.github/workflows/ci.yml`].  
  - [x] Triggers: **`push`** and **`pull_request`** (all branches is fine; restrict to `main` only if you document why).  
  - [x] Use **Node.js 20** to match `web` tooling and `Dockerfile`.  
  - [x] Set **`defaults.run.working-directory: web`** (or equivalent per-step `working-directory: web`) so **`npm ci`**, **`npm run lint`**, and **`npm test`** run from **`web/`**.  
  - [x] Install deps with **`npm ci`** (lockfile: **`web/package-lock.json`** must stay committed).  
  - [x] Run in order: **`npm run lint`** → **`npm run test:coverage`** (Vitest with coverage gate — includes Route Handler tests as **API integration** with mocked Prisma; **`npm test`** not duplicated in CI).  
  - [x] **Do not** add **`npm run test:e2e`** to this workflow — **Story 2.4** owns Playwright/E2E in CI (avoids Postgres + browser install in this story unless you explicitly expand scope in the story file with AC amendment).

- [x] **Coverage gate** (AC: #2)  
  - [x] Extend **`web/vitest.config.ts`** with **`coverage.thresholds`** targeting **≥ 70%** for **lines** (minimum). Optionally add **functions** / **branches** if they stay stable on current code — if they create noise, gate on **lines** (and **statements** if you prefer) and document the choice in README.  
  - [x] Run **`npm run test:coverage`** in CI after **`npm test`** (or only `test:coverage` if it runs the full suite with coverage — today **`test`** is `vitest run` without coverage; **`test:coverage`** is `vitest run --coverage` — **one** CI step that runs tests **with** coverage and enforces thresholds is enough).  
  - [x] Ensure failing thresholds **exit non-zero** (Vitest default).

- [x] **Documentation** (AC: #2)  
  - [x] Update **`web/README.md`**: short **CI** section — what runs in GitHub Actions, how to reproduce locally (`npm run lint`, `npm test`, `npm run test:coverage`), pointer to **`.github/workflows/ci.yml`**.  
  - [x] If thresholds are **lowered** or **exclusions** added: document **why**, **current %**, and **path back to 70%** (satisfies epic “documented rationale if adjusted”). — *No lowering needed:* baseline **~80%** lines / **~80%** statements with **70%** gate (documented in README CI section).

## Dev Notes

### Architecture compliance

- **CI:** Lint + unit + integration + E2E on push/PR at high level [Source: `architecture.md` — Infrastructure → CI] — **this story** implements **lint + Vitest suite + coverage**; **E2E** deferred to **2.4** unless you negotiate scope change.  
- **Tests:** Co-located **`src/**/*.test.ts`** + **`e2e/`** for Playwright [Source: `architecture.md` — Structure Patterns].  
- **Verification:** ESLint + CI test gate [Source: `architecture.md` — Enforcement Guidelines].

### Implementation plan alignment

- Coverage target **≥ 70%** meaningful coverage [Source: `docs/implementation-plan.md` — Success criteria].  
- Scripts already exist: **`lint`**, **`test`**, **`test:coverage`** in **`web/package.json`** — prefer wiring CI to these over inventing parallel commands.

### Previous story intelligence (2.2)

- **`GET /api/health`** exists — optional future CI step could curl it against a **running** stack; **out of scope** for this story unless you add a separate job with **service containers** (explicitly **defer** unless AC expanded).  
- Playwright uses **port 3002** — irrelevant to this story’s Vitest-only CI.

### Guardrails

- **Caching:** Use **`actions/setup-node`** with **`cache: npm`** and **`cache-dependency-path: web/package-lock.json`**.  
- **Prisma:** `postinstall` runs **`prisma generate`** — `npm ci` in CI must succeed without a live DB (current project already does this).  
- **Do not** delete or weaken existing tests to “game” coverage without documenting rationale.  
- If **`npm run test:coverage`** is slow, acceptable — correctness over speed for this story.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 2.3  
- PRD / NFR: **NFR-PERF-3** (automated tests in CI)  
- Architecture: `_bmad-output/planning-artifacts/architecture.md` — CI, tests, project tree  
- Implementation plan: `docs/implementation-plan.md` — coverage **≥ 70%**  
- Existing: `web/vitest.config.ts`, `web/package.json`, `web/package-lock.json`

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent)

### Debug Log References

### Completion Notes List

- Added **`.github/workflows/ci.yml`**: Node **20**, **`working-directory: web`**, **`npm ci`**, **`npm run lint`**, **`npm run test:coverage`** (single coverage-gated test run; no E2E).  
- **`vitest.config.ts`**: **`coverage.thresholds`** **lines** and **statements** at **70%**; current suite ~**81%** / ~**80%** respectively — no lowered bar.  
- **`eslint.config.mjs`**: ignore **`coverage/**`** so Vitest HTML output does not trip ESLint when developers run coverage locally before lint.  
- **`web/README.md`**: **CI (GitHub Actions)** section with local parity commands.

### File List

- `.github/workflows/ci.yml`
- `web/vitest.config.ts`
- `web/eslint.config.mjs`
- `web/README.md` (includes post-review **`npm test`** line in CI parity block)

## Senior Developer Review (AI)

**Review outcome:** Approve (README parity tweak applied)  
**Review date:** 2026-04-30  
**Summary:** Workflow matches AC — lint + Vitest + coverage thresholds; Node 20; `working-directory: web`; no E2E; **`coverage/**`** ESLint ignore is appropriate. One **patch**: README local repro now includes **`npm test`** alongside **`test:coverage`** so docs match the story’s “reproduce locally” expectation.

### Action Items

- [x] README — document **`npm test`** in CI parity block

## Change Log

- 2026-04-30: Create-story (CS) — comprehensive context file created; status **ready-for-dev**; sprint entry updated from **backlog**.
- 2026-04-30: Dev-story — CI workflow, coverage thresholds, README, ESLint ignore `coverage/`; status → **review**
- 2026-04-30: Code review — Approve; README **`npm test`** in local parity; status → **done**
