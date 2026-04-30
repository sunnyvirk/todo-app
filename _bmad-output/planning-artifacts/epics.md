---
stepsCompleted:
  - step-01-validate-prerequisites
  - step-02-design-epics
  - step-03-create-stories
  - step-04-final-validation
status: complete
completedAt: '2026-04-30'
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
  - docs/implementation-plan.md
workflowType: epics
project_name: todo-app
user_name: Harjinder_Virk
date: '2026-04-30'
---

# todo-app - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for todo-app, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## QA and test-first approach

Implementation uses **test-first discipline**: scaffold **automated** testing when the project initializes, then add **integration tests** alongside each API surface and **component tests** alongside UI—**not** deferred entirely to Epic 2.

| Track | When | QA integration |
|-------|------|----------------|
| **Project setup** | Story **1.1** | **Vitest** + **@testing-library/react**; **Playwright** + config; **`package.json`** scripts (`test`, `test:unit`, `test:e2e` or equivalent, documented in README); smoke test for **GET `/api/todos`**. |
| **Backend (API)** | Stories **1.1–1.3** | **Integration tests** per endpoint as built (success + **4xx** paths). Optional Postman/Insomnia/HTTP client for **manual** contract validation—**automated tests are the CI contract**. |
| **Frontend** | Stories **1.2–1.4** | **Component tests** (RTL) as components ship; browser DevTools (or MCP browser tools if available) for debugging during development. |
| **E2E** | Story **1.5** + **Epic 2** | **Playwright** journeys: create, complete, delete, empty, error, reload; Epic **2** adds **CI**, coverage thresholds, and PRD/course **E2E** counts. |

Per-story acceptance criteria and tasks: `_bmad-output/implementation-artifacts/*.md`.

## Requirements Inventory

### Functional Requirements

```
FR-001: A user can create a todo with a short text description.
FR-002: A user can view all of their todos together after opening the application.
FR-003: A user can mark a todo as complete.
FR-004: A user can return a completed todo to an active (not complete) state.
FR-005: A user can delete a todo.
FR-006: A user can see when each todo was created.
FR-007: A user can tell completed todos apart from active todos without relying on memory alone.
FR-008: A user can recognize when there are no todos yet (distinct empty state).
FR-009: A user can recognize when todo data is still loading (distinct loading indication).
FR-010: A user can recognize when loading or saving todos failed (failure is not silent).
FR-011: After a full page reload, a user sees the same todos they had before reload under normal operation.
FR-012: A user can complete primary todo actions without requiring pointer-only interaction for those flows.
FR-013: A user can complete primary todo flows on a narrow viewport without losing access to primary actions.
FR-014: An API client can retrieve the current list of todos.
FR-015: An API client can create a todo consistent with user-entered description rules.
FR-016: An API client can update a todo’s completion state.
FR-017: An API client can delete a todo.
FR-018: An API client receives an explicit, predictable outcome when a request is invalid.
FR-019: The product retains todos across ordinary application and server restorations of service (no deliberate data loss under normal operation).
FR-020: A person operating the documented deployment can start all services needed for the UI and API together.
FR-021: A person operating the deployment can confirm readiness of services using documented health or observability signals.
```

### NonFunctional Requirements

```
NFR-PERF-1: Primary user actions complete with perceived immediacy under normal conditions; avoid blocking the UI without feedback during API calls.
NFR-PERF-2: Document baseline p95 targets for list fetch and mutation endpoints once the stack is chosen; revisit after benchmarks.
NFR-PERF-3: Automated unit, integration, and E2E suites run in CI (or documented equivalent) to catch regressions on FR paths (aligned with coverage and E2E counts in success criteria).

NFR-SEC-1: Deployments on shared networks use HTTPS for browser traffic; avoid mixed-content downgrade for API calls.
NFR-SEC-2: Todo description treated as untrusted: validated on server; rendered without stored XSS (escape or safe-by-default rendering).
NFR-SEC-3: Protect against basic abuse (oversized payloads, trivial injection); document API trust boundary (who may call the API).
NFR-SEC-4: Personal productivity data—no PCI/PHI goal in v1; secure defaults and least privilege for processes/containers where applicable.

NFR-A11Y-1: Primary flows meet WCAG 2.1 Level AA for audited scope (automated + targeted manual checks).
NFR-A11Y-2: Primary actions reachable and operable via keyboard; logical focus order; focus visibility not suppressed.
NFR-A11Y-3: Respect prefers-reduced-motion for non-essential animation; no information conveyed only through motion for task completion.
NFR-A11Y-4: Zero critical axe/Lighthouse accessibility violations on agreed representative URLs/paths.

NFR-INT-1: Single documented HTTP + JSON contract for UI and automated clients (resources, methods, error model); stabilize paths per architecture.
NFR-INT-2: Docker Compose (or documented substitute) exposes health/readiness; operators can tail logs to diagnose failures without proprietary tooling.
```

### Additional Requirements

_Sourced from Architecture and implementation plan (technical and delivery constraints)._

```
- Stack: Next.js (App Router) with Route Handlers for JSON API; TypeScript end-to-end.
- Data: PostgreSQL + Prisma; Todo model with id, description, completed, createdAt; migrations required.
- API: REST-shaped routes under /api/todos (and /api/todos/[id]); JSON camelCase; consistent error JSON with HTTP status codes.
- Client: TanStack Query for server state; empty / loading / error UX aligned with FR-008–FR-010.
- Security alignment: no v1 auth; validate payloads (e.g. Zod) at Route Handler boundary.
- Ops: docker-compose for app + DB; GET /api/health (or equivalent) for readiness; structured logging approach documented.
- Testing: Vitest + Testing Library; Playwright E2E; targets per PRD/plan (e.g. ≥70% meaningful coverage, ≥5 E2E scenarios).
- Test-first delivery: scaffold Vitest + Playwright + npm scripts in Story 1.1; integration and component tests alongside features (see **QA and test-first approach** above)—Epic 2 enforces CI gates, not first introduction of tests.
- Naming & patterns: documented DB/API/code conventions (e.g. plural /api/todos, ISO dates in JSON) to avoid agent drift.
- Course deliverables: README setup, AI integration log, BMAD traceability per docs/implementation-plan.md.
```

### UX Design Requirements

_No standalone UX specification (`*ux-design*.md`) was found in planning artifacts._ Actionable UX constraints below are **already reflected** in FR/NFR (responsive primary flows FR-012–FR-013; distinct empty/loading/error FR-008–FR-010; WCAG NFR-A11Y-*). If a separate UX doc is added later, capture additional UX-DR items here.

```
UX-DR-N/A: Reserved — add UX-DR1… when/if a dedicated UX design artifact is produced.
```

### FR Coverage Map

| FR | Epic | Notes |
|----|------|--------|
| FR-001 | Epic 1 | Create todo |
| FR-002 | Epic 1 | View list |
| FR-003 | Epic 1 | Mark complete |
| FR-004 | Epic 1 | Uncomplete |
| FR-005 | Epic 1 | Delete |
| FR-006 | Epic 1 | Created timestamp visible |
| FR-007 | Epic 1 | Completed vs active distinction |
| FR-008 | Epic 1 | Empty state |
| FR-009 | Epic 1 | Loading state |
| FR-010 | Epic 1 | Error / failure visible |
| FR-011 | Epic 1 | Reload preserves data |
| FR-012 | Epic 1 | Keyboard-capable primary flows |
| FR-013 | Epic 1 | Narrow viewport usable |
| FR-014 | Epic 1 | API list todos |
| FR-015 | Epic 1 | API create |
| FR-016 | Epic 1 | API update completion |
| FR-017 | Epic 1 | API delete |
| FR-018 | Epic 1 | API predictable invalid request handling |
| FR-019 | Epic 1 | Durability across restarts |
| FR-020 | Epic 2 | Start all services together |
| FR-021 | Epic 2 | Health / readiness signals |

_NFRs:_ Addressed within stories—performance, security, accessibility, integration, and test coverage span both epics; **Epic 2** explicitly carries CI, Docker/health alignment (NFR-INT-2), and measurable quality gates (NFR-PERF-3, NFR-A11Y-*, implementation plan).

## Epic List

### Epic 1: A todo list you can trust

Solo users can **capture, view, complete, uncomplete, and delete** personal tasks with **distinct empty, loading, and error** experiences; the **same data** appears after refresh under normal conditions (**FR-011**, **FR-019**). **Programmatic clients** get full CRUD and predictable errors (**FR-014–FR-018**) matching UI rules. **Inclusive use:** keyboard and narrow viewports (**FR-012**, **FR-013**).

**FRs covered:** FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011, FR-012, FR-013, FR-014, FR-015, FR-016, FR-017, FR-018, FR-019.

**Depends on:** Nothing prior (greenfield). Delivers the core product.

**QA integration:** Test stack and scripts in **1.1**; API integration tests in **1.1–1.3**; component tests in **1.2–1.4**; error-state tests in **1.4**; E2E + a11y baseline in **1.5**—see **QA and test-first approach**.

---

### Epic 2: Runnable MVP for demo and review

**Operators and reviewers** can **start the UI, API, and database together** from documented steps (**FR-020**) and **know when services are ready** via health or observability signals (**FR-021**). This epic also closes **course/deliverable expectations**: Docker Compose, CI with tests, coverage and E2E targets, accessibility audit path, README and BMAD traceability per architecture and implementation plan.

**FRs covered:** FR-020, FR-021.

**Depends on:** Epic 1 (meaningful demo requires working app); can stub health-only for ordering but full value is after core features exist.

**QA integration:** **CI** (lint, unit, integration, E2E), **Docker Compose**, coverage and **E2E** thresholds, accessibility audit commands, README / BMAD traceability—formalize gates started in Epic 1.

---

## Epic 1: A todo list you can trust

Solo users can **capture, view, complete, uncomplete, and delete** personal tasks with **distinct empty, loading, and error** experiences; the **same data** appears after refresh under normal conditions. **Programmatic clients** get full CRUD and predictable errors matching UI rules. **Inclusive use:** keyboard and narrow viewports.

### Story 1.1: Foundation — database, Prisma, and list todos API

As a **solo user**,  
I want **my todos stored durably and listed via the HTTP API**,  
So that **the app has a real persistence layer and a contract I can test (FR-014, FR-019).**

**Acceptance Criteria:**

**Given** a fresh Next.js app with Prisma configured against PostgreSQL  
**When** the `Todo` model exists with migrations applied and **GET `/api/todos`** is called  
**Then** the response is **200** with JSON matching architecture (e.g. `{ todos: Todo[] }`) and **ISO `createdAt`** fields when items exist  
**And** an empty database yields **200** with an empty `todos` array (no error)

**Given** the database container or connection string per README  
**When** the API process restarts after todos were written (later stories may seed via DB or prior runs)  
**Then** **FR-019** is satisfied for list retrieval infrastructure (data survives ordinary restarts once todos exist)

---

### Story 1.2: Create todos and see them in the list

As a **solo user**,  
I want **to add a todo and see every todo together after opening the app**,  
So that **I can manage tasks in one place (FR-001, FR-002, FR-015).**

**Acceptance Criteria:**

**Given** the list API from Story 1.1  
**When** **POST `/api/todos`** is called with a valid description  
**Then** **201** (or agreed success code) returns the created todo with **id**, **description**, **completed**, **createdAt**  
**And** invalid payloads return **400** with predictable JSON (**FR-018** partial)

**Given** the main page loads  
**When** todos are loading  
**Then** a **distinct loading indication** is visible (**FR-009**)

**Given** no todos exist  
**When** the user views the list  
**Then** a **distinct empty state** appears (not a blank error page) (**FR-008**)

**Given** at least one todo exists  
**When** the user views the list  
**Then** **all todos appear together** (**FR-002**)

---

### Story 1.3: Complete, uncomplete, delete, and tell states apart

As a **solo user**,  
I want **to mark todos complete or active, delete them, and see creation time**,  
So that **I can manage completion state clearly (FR-003, FR-004, FR-005, FR-006, FR-007, FR-016, FR-017).**

**Acceptance Criteria:**

**Given** an existing todo  
**When** the user marks it complete via UI or **PATCH `/api/todos/[id]`**  
**Then** **completed** is **true** and the UI shows completed items **visually distinct** from active items (**FR-007**)

**Given** a completed todo  
**When** the user uncompletes it  
**Then** it returns to active state (**FR-004**)

**Given** an existing todo  
**When** the user deletes via UI or **DELETE `/api/todos/[id]`**  
**Then** it disappears from the list and returns **204** or agreed contract (**FR-005**, **FR-017**)

**Given** any todo in the list  
**When** the user inspects the row  
**Then** **created time** is visible per **FR-006**

---

### Story 1.4: Visible errors when load or save fails

As a **solo user**,  
I want **clear feedback when the network or API fails**,  
So that **failure is never silent (FR-010, FR-018).**

**Acceptance Criteria:**

**Given** list fetch fails (simulated 5xx or network error in tests)  
**When** the main list loads  
**Then** the user sees a **recoverable error or status message**, not an empty list mistaken for “no todos” (**FR-010**)

**Given** create/update/delete fails  
**When** the user performs the action  
**Then** **failure is visible** (inline or banner) and API returns documented status + JSON error body for invalid requests (**FR-018**)

**Given** an API client sends an invalid body  
**When** it calls any todo endpoint  
**Then** it receives **explicit status and error payload** (no silent 200)

---

### Story 1.5: Trust after reload, keyboard, and narrow layouts

As a **solo user**,  
I want **the same todos after reload and usable flows on keyboard and phone-sized screens**,  
So that **I trust the app and can use it anywhere (FR-011, FR-012, FR-013; NFR-A11Y core).**

**Acceptance Criteria:**

**Given** todos exist from normal use  
**When** the user performs a **full page reload**  
**Then** **the same todos appear** under normal operation (**FR-011**)

**Given** primary actions (add, toggle, delete)  
**When** using **keyboard only**  
**Then** actions are **reachable and operable** with logical focus order (**FR-012**, **NFR-A11Y-2**)

**Given** a **narrow viewport** (~320px)  
**When** the user completes primary flows  
**Then** primary controls are **not clipped** and remain usable (**FR-013**)

**Given** automated a11y checks on agreed routes  
**When** CI or local audit runs  
**Then** **no critical** violations on representative paths (**NFR-A11Y-4** alignment)

---

## Epic 2: Runnable MVP for demo and review

**Operators and reviewers** can start the stack together, verify readiness, and meet course quality gates (tests, Docker, docs).

### Story 2.1: Docker Compose and documented startup

As a **developer or reviewer**,  
I want **to start UI, API, and database together with one documented flow**,  
So that **anyone can run the full app (FR-020, NFR-INT-2 partial).**

**Acceptance Criteria:**

**Given** the repository  
**When** I follow **README** instructions using **Docker Compose** (or documented substitute)  
**Then** **all services needed for UI + API + DB** start together (**FR-020**)

**Given** compose services  
**When** containers run  
**Then** logs are **reachable** for troubleshooting (**NFR-INT-2**)

---

### Story 2.2: Health / readiness endpoint

As an **operator**,  
I want **to confirm services are ready**,  
So that **I know when to hit the app or run E2E (FR-021).**

**Acceptance Criteria:**

**Given** the stack is running  
**When** I call the documented **health** route (e.g. **GET `/api/health`**)  
**Then** I receive **200** when app (and optionally DB) is healthy (**FR-021**)

**Given** the database is unavailable  
**When** health is checked  
**Then** the response reflects **not ready** per documented behavior (e.g. **503**)

---

### Story 2.3: Automated tests and CI with coverage gate

As a **maintainer**,  
I want **unit and integration tests in CI with a meaningful coverage bar**,  
So that **regressions are caught early (NFR-PERF-3, implementation plan).**

**Acceptance Criteria:**

**Given** the codebase  
**When** CI runs on push/PR  
**Then** **lint**, **unit**, and **integration** tests execute and block merge on failure

**Given** coverage configuration  
**When** CI completes  
**Then** meaningful coverage meets the **≥ ~70%** target from the plan (or documented rationale if adjusted)

---

### Story 2.4: Playwright E2E suite

As a **maintainer**,  
I want **at least five passing E2E scenarios**,  
So that **core journeys stay stable (PRD / implementation plan).**

**Acceptance Criteria:**

**Given** Playwright configured against the running app  
**When** the suite runs  
**Then** **≥ 5** scenarios pass covering **create**, **complete**, **delete**, **empty**, **error** paths (aligned with success criteria)

---

### Story 2.5: Course documentation and BMAD traceability

As a **student / team**,  
I want **README, AI integration log, and BMAD alignment documented**,  
So that **graders see how specs drove the build (additional requirements).**

**Acceptance Criteria:**

**Given** the completed MVP  
**When** a reviewer reads **README**  
**Then** setup, env vars, and **compose** usage are clear

**Given** course expectations  
**When** **`docs/ai-integration-log.md`** (or agreed path) is reviewed  
**Then** it explains how BMAD artifacts guided implementation

**Given** deployment on shared networks  
**When** documented  
**Then** **HTTPS** guidance is noted where applicable (**NFR-SEC-1**)

---

## Final validation (CE workflow)

**Date:** 2026-04-30

### FR coverage

| Check | Result |
|-------|--------|
| FR-001–FR-021 each traced to ≥ one story | **Pass** — see FR Coverage Map and story ACs |
| Acceptance criteria testable | **Pass** |

### Architecture alignment

| Check | Result |
|-------|--------|
| Starter / stack (Next.js, Prisma, Postgres, Route Handlers) reflected starting in Story 1.1 | **Pass** — Story 1.1 establishes app + Prisma + **GET /api/todos** per architecture |
| Tables/models only when needed | **Pass** — `Todo` introduced in Story 1.1 when list API first requires persistence |

### Story quality & dependencies

| Check | Result |
|-------|--------|
| Stories sized for single-agent completion | **Pass** |
| No forward dependencies within an epic | **Pass** — each story builds on earlier numbered stories only |
| Epic 2 depends on Epic 1 for meaningful E2E | **Accepted** — Epic 2 assumes runnable app; sequencing Epic 1 before Epic 2 is required |

### Epic structure

| Check | Result |
|-------|--------|
| User-value epics (trustworthy list vs runnable demo) | **Pass** |
| File-churn | **N/A concern** — single codebase; stories ordered to reduce rework |

### UX-DR

No standalone UX doc; FR/NFR UX/a11y addressed in stories (esp. 1.5, 2.5).

**Overall:** **READY FOR DEVELOPMENT** — `bmad-dev-story` / sprint planning can proceed.
