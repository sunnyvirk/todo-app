# Todo App — Step-by-Step Implementation Plan

This document is the master checklist for your coursework/deliverable track: BMAD-first specs, build with embedded QA, Docker, quality gates, and documentation. Work **top to bottom**; check boxes as you complete each item.

**Related inputs**

- PRD: `prd.md`
- Last PRD validation: `_bmad-output/planning-artifacts/prd-validation-report.md`

---

## Success criteria (exit gates)

| Criterion | Target |
|-----------|--------|
| Phase 1–2 activities | Completed with documented learnings (`docs/ai-integration-log.md`) |
| Working application | Full CRUD todos (UI + API) |
| Test coverage | ≥ **70%** meaningful coverage |
| E2E tests | ≥ **5** passing Playwright tests |
| Docker | `docker-compose up` runs the full app |
| Accessibility | **Zero critical** WCAG violations (Lighthouse/axe) |
| Documentation | README (setup) + AI integration log + BMAD guidance note |

---

## Step 1 — Initialize BMAD and generate specifications

Use the PRD as the single source of truth; refine until artifacts are implementation-ready.

### 1.1 Project brief & PRD refinement (PM persona)

| # | Action | BMad skill / agent | Output artifact |
|---|--------|-------------------|-----------------|
| 1.1.1 | Refine `prd.md` into BMAD-shaped sections (or regenerate): Executive Summary, Success Criteria, Scope, User Journeys, FRs, NFRs, frontmatter | **John** (`bmad-agent-pm`) + `bmad-edit-prd` or `bmad-create-prd` as needed | Updated `prd.md` or `_bmad-output/planning-artifacts/prd.md` |
| 1.1.2 | Produce a **Product Brief** if you want a shorter stakeholder-facing summary (optional but useful) | `bmad-product-brief` | `_bmad-output/planning-artifacts/product-brief.md` |
| 1.1.3 | Validate PRD again after edits | `bmad-validate-prd` | `prd-validation-report.md` (updated) |

### 1.2 Architecture design (Architect persona)

| # | Action | BMad skill / agent | Output artifact |
|---|--------|-------------------|-----------------|
| 1.2.1 | Technical architecture: stack choices, layers, data model, deployment sketch | **Winston** (`bmad-agent-architect`) + `bmad-create-architecture` | `_bmad-output/planning-artifacts/architecture.md` (or module equivalent) |
| 1.2.2 | API contracts: resources, methods, request/response shapes, error model | Same / embedded in architecture step | OpenAPI-style section or `docs/api-contract.md` |
| 1.2.3 | Component structure: frontend boundaries, backend modules | Same | Diagram or section in architecture doc |

### 1.3 Story creation

| # | Action | BMad skill | Output artifact |
|---|--------|------------|-----------------|
| 1.3.1 | Break work into epics and stories from PRD + architecture | `bmad-create-epics-and-stories` | Epics/stories under `_bmad-output/planning-artifacts/` |
| 1.3.2 | Implementation readiness gate | `bmad-check-implementation-readiness` | Readiness report |
| 1.3.3 | Sprint plan (ordered stories for implementation) | `bmad-sprint-planning` | `_bmad-output/implementation-artifacts/` sprint status |

### 1.4 Test strategy (inside stories)

For **each story**, include in the story file (or acceptance criteria block):

- **Unit**: what to isolate-test (pure logic, validators, reducers).
- **Integration**: API tests per endpoint or service boundary.
- **E2E**: user-visible journey slice (maps to Playwright later).

Optional: run `bmad-qa-generate-e2e-tests` after core flows exist to align automation with journeys.

**Step 1 exit:** Brief/refined PRD, architecture + API contract narrative, epics/stories with AC + test hints, readiness OK.

---

## Step 2 — Build the application (QA integrated from day one)

### 2.1 Project setup

| # | Task | Implementation | QA integration |
|---|------|----------------|----------------|
| 2.1.1 | Repo layout: `frontend/`, `backend/`, shared config | Scaffold folders, package.json roots | — |
| 2.1.2 | Tooling | ESLint/TS or equivalent | **Vitest** or **Jest** (pick one) in frontend/backend as applicable |
| 2.1.3 | E2E | — | **Playwright** project + `npm`/`pnpm` scripts |
| 2.1.4 | Scripts | `package.json` `test`, `test:unit`, `test:e2e`, `test:coverage` | Wire CI-local commands |

### 2.2 Backend

| # | Task | Implementation | QA integration |
|---|------|----------------|----------------|
| 2.2.1 | Data model & persistence | Per architecture | — |
| 2.2.2 | CRUD API | Routes, validation, error handling | **Integration test per endpoint** (happy + error paths) |
| 2.2.3 | Contract check | — | Optional: Postman collection or `fetch` in tests; if you use **Postman MCP**, validate against OpenAPI section |

### 2.3 Frontend

| # | Task | Implementation | QA integration |
|---|------|----------------|----------------|
| 2.3.1 | UI per UX/architecture | Components, state | **Component/unit tests** for critical logic and UI states |
| 2.3.2 | Debug workflow | — | **Chrome DevTools** (manual + MCP if available) while building |

### 2.4 E2E tests

| # | Journey | Playwright scenario (minimum set; ≥5 tests total) |
|---|---------|-----------------------------------------------------|
| E2E-1 | Create todo | Add task, appears in list |
| E2E-2 | Complete todo | Toggle complete, UI shows completed state |
| E2E-3 | Delete todo | Remove task, list updates |
| E2E-4 | Empty state | No todos → empty UI |
| E2E-5 | Error handling | Simulate API failure / offline → error or fallback UI |

Use **Playwright MCP** for authoring/debugging if configured.

**Step 2 exit:** Running app + unit + integration + ≥5 E2E tests green.

---

## Step 3 — Containerize with Docker Compose

| # | Task | Details |
|---|------|---------|
| 3.1 | **Dockerfiles** | Frontend + backend: multi-stage, non-root user, health check instruction |
| 3.2 | **docker-compose.yml** | Services (app(s), DB if used), networks, volumes, env files |
| 3.3 | **Health checks** | HTTP health endpoints; `docker compose ps` healthy; `docker compose logs` useful |
| 3.4 | **Environments** | `compose` profiles or `.env.example` for dev/test |

**Step 3 exit:** `docker-compose up` → usable app + healthy services.

---

## Step 4 — Quality assurance activities

| # | QA task | Method | Artifact |
|---|---------|--------|----------|
| 4.1 | Coverage | Run coverage report; AI-assisted gap analysis | `docs/qa-coverage-report.md` or section in README |
| 4.2 | Performance | Chrome DevTools (Lighthouse Performance, Network) | Notes in QA doc |
| 4.3 | Accessibility | Lighthouse + axe (Playwright `AccessibilitySnapshot` or `@axe-core/playwright`) — target **WCAG AA**, zero critical | `docs/qa-accessibility-report.md` |
| 4.4 | Security review | AI-assisted pass for XSS, injection, mis-config | `docs/qa-security-review.md` |

---

## Deliverables checklist (map to your rubric)

- [ ] BMAD: project brief (if used), refined PRD, architecture, stories with AC + test strategy notes
- [ ] Working todo app (CRUD)
- [ ] Unit + integration + E2E suites
- [ ] Dockerfiles + `docker-compose.yml`
- [ ] QA: coverage, a11y, security notes
- [ ] `README.md`: clone, install, test, docker, env vars
- [ ] `docs/ai-integration-log.md`: agents, MCPs, prompts, gaps, human-required fixes
- [ ] Short **BMAD guidance** paragraph (how specs drove implementation) — can live in README or `docs/bmad-guidance.md`

---

## AI integration log (maintain throughout)

Create and update: **`docs/ai-integration-log.md`** with rolling sections:

1. **Agent usage** — which BMAD personas/skills; which implementation prompts worked.
2. **MCP usage** — Postman, Playwright, Chrome DevTools, others; concrete wins.
3. **Test generation** — what AI generated; what it missed; manual additions.
4. **Debugging** — issues where AI helped.
5. **Limitations** — what AI did poorly; where human judgment mattered.

---

## Framework comparison (optional note)

When you lock stack choices during architecture (e.g. React vs Vue, Express vs Fastify, SQLite vs Postgres), add a short subsection here or in `docs/architecture-decisions.md`: **options considered**, **chosen**, **reason** (team familiarity, PRD fit, test story). Not required for MVP unless your brief asks for it.

---

## Suggested weekly rhythm (if helpful)

1. **Week A:** Step 1 complete (artifacts in `_bmad-output/`).
2. **Week B:** Step 2.1–2.3 + integration tests.
3. **Week C:** Step 2.4 E2E + Step 3 Docker.
4. **Week D:** Step 4 QA + documentation + AI log polish.

Adjust to your deadline.

---

## Next action when you resume

Start with **Step 1.1.1**: refine the PRD using PM/edit workflow, using the validation report as the fix list. Say **“start Step 1.1.1”** in chat when ready.
