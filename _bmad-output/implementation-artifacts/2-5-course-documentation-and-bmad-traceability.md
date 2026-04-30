# Story 2.5: Course documentation and BMAD traceability

Status: done

## Story

As a **student / team**,  
I want **README, AI integration log, and BMAD alignment documented**,  
So that **graders see how specs drove the build (additional requirements).**

## Acceptance Criteria

1. **Given** the completed MVP  
   **When** a reviewer reads **README** material (repo root + **`web/README.md`**)  
   **Then** setup, **environment variables**, and **Docker Compose** usage are **clear** for someone new to the repo (clone → run).

2. **Given** course expectations  
   **When** **`docs/ai-integration-log.md`** is reviewed  
   **Then** it explains **how BMAD artifacts guided implementation** — which planning artifacts (`PRD`, **architecture**, **epics**, story files, **sprint status**) mattered and how work flowed (**create-story** → **dev-story** → **code review**), without inventing history (summarize **actual** workflow patterns used in this project).

3. **Given** deployment on **shared / production-like networks**  
   **When** documentation is read  
   **Then** **HTTPS** guidance is noted where applicable (**NFR-SEC-1**): e.g. terminate TLS at the edge, avoid mixed content for API calls, no secrets in client bundles — **short** subsection is enough (this repo does not ship a TLS terminator).

## Tasks / Subtasks

- [x] **README coherence** (AC: #1)  
  - [x] Review **`README.md`** (repo root): ensure **quick start**, links to **`web/README.md`**, and pointer to **`_bmad-output/`** specs are accurate — adjust only if something drifted.  
  - [x] Review **`web/README.md`**: confirm **Compose-first path**, **`.env.example` / `DATABASE_URL`**, **local `dev:db`** vs full **`docker compose up`**, **CI** (**lint**, **coverage**, **E2E**) remain easy to follow in order; fix gaps only (no wholesale rewrite unless AC unmet).

- [x] **AI integration log** (AC: #2)  
  - [x] Create **`docs/ai-integration-log.md`** (path fixed by AC — do not relocate without updating this story and sprint expectations).  
  - [x] Include: **Purpose** (why the file exists); **BMAD artifact map** — table or bullets linking **`_bmad-output/planning-artifacts/`** (PRD, architecture, epics) and **`_bmad-output/implementation-artifacts/`** (story files, **`sprint-status.yaml`**); **Workflow** — how stories moved **`ready-for-dev` → `review` → `done`**; **Optional:** pointer to **`docs/course-rubric-mapping.md`** for rubric alignment.  
  - [x] Tone: factual; if AI tools were used session-by-session, describe **patterns** (e.g. “implementation followed story tasks in `*-*.md` files”) rather than unverifiable chat logs.

- [x] **HTTPS / shared deployment** (AC: #3)  
  - [x] Add a concise subsection — **`web/README.md`** (recommended) or **`docs/deployment-notes.md`** only if you split concerns — covering **NFR-SEC-1**: HTTPS for browser traffic in real deployments, reverse-proxy / platform TLS, avoid mixed content when API is on another origin; keep it **generic** (no vendor lock-in required).

- [x] **Cross-links** (supports AC: #1–#3)  
  - [x] From repo **`README.md`**, link **`docs/ai-integration-log.md`** once it exists (“how BMAD drove this build”).  
  - [x] Optionally one line in **`docs/course-rubric-mapping.md`** pointing to the integration log if rubric asks for “AI log” explicitly.

## Dev Notes

### Previous story intelligence

- **Epic 2** stories **2.1–2.4** delivered **Compose**, **`GET /api/health`**, **CI + coverage**, **Playwright E2E** — reference those story files and **`.github/workflows/ci.yml`** in the integration log as concrete outcomes.

### Guardrails

- **Do not** delete **`docs/course-rubric-mapping.md`** or **`docs/implementation-plan.md`** — extend/link only.  
- **Do not** paste secrets or full **`.env.local`** contents into docs.  
- Keep HTTPS section **short** — architecture already mentions **NFR-SEC-1**; duplicate intent, not novel policy.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 2.5  
- PRD / NFR: **NFR-SEC-1**  
- Existing: `README.md`, `web/README.md`, `docs/course-rubric-mapping.md`, `docs/implementation-plan.md`

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent)

### Debug Log References

### Completion Notes List

- **`README.md`:** clone → **`cd web`** → Compose quick start; sections for **`_bmad-output/`** and link to **`docs/ai-integration-log.md`**.  
- **`docs/ai-integration-log.md`:** artifact map, workflow (**create-story** / **dev-story** / **code review**), Epic traces + CI pointer; link to **`course-rubric-mapping.md`**.  
- **`web/README.md`:** **HTTPS and shared networks (NFR-SEC-1)** subsection.  
- **`docs/course-rubric-mapping.md`:** Epic **2** story files row + **AI integration log** row.

### File List

- `README.md`
- `docs/ai-integration-log.md`
- `docs/course-rubric-mapping.md`
- `web/README.md`

## Senior Developer Review (AI)

**Review outcome:** Approve (minor Epic **2.5** trace row added to **`docs/ai-integration-log.md`**)  
**Review date:** 2026-04-30  
**Summary:** Root **`README`** clone path + BMAD pointers + **`docs/ai-integration-log.md`** satisfy AC **#1–#2**; **`web/README`** HTTPS subsection satisfies **NFR-SEC-1** (AC **#3**). **`course-rubric-mapping`** links integration log. Links validated relative to repo layout.

### Action Items

- [x] Epic **2** trace row mentions story **2.5** deliverables (`docs/ai-integration-log.md`)

## Change Log

- 2026-04-30: Create-story (CS) — Story **2.5** context file; sprint **backlog** → **ready-for-dev**.
- 2026-04-30: Dev-story — AI log, README cross-links, HTTPS subsection, rubric table; status → **review**
- 2026-04-30: Code review — Approve; Epic **2** trace line; status → **done**
