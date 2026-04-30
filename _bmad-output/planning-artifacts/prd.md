---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain
  - step-06-innovation
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
  - step-12-complete
inputDocuments:
  - prd.md
workflowType: prd
documentCounts:
  briefCount: 0
  researchCount: 0
  brainstormingCount: 0
  projectDocsCount: 0
seedSourceNote: "Legacy narrative PRD at repo root loaded as sole input for collaborative rebuild."
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
releaseMode: single-release
---

# Product Requirements Document - todo-app

**Author:** Harjinder_Virk
**Date:** 2026-04-30

## Executive Summary

**todo-app** is a greenfield **web application** for **individual users** who need a single place to capture, view, complete, and delete personal tasks—without accounts, onboarding, or feature noise in v1. The product delivers a **browser-based UI** backed by a **small HTTP API** and **durable storage** so the list survives refresh and session boundaries.

**Problem:** Ad-hoc notes and scattered tools fail as a task system; users need **immediate clarity** (open → see tasks → act) and **trust** that state is real, not a demo.

**Target users:** Solo users managing **personal** work and life tasks on **desktop and mobile browsers**. No multi-user or collaboration in scope for the initial release.

**Vision:** Ship a **minimal but complete** product: full CRUD, visible completed vs active work, and **explicit empty, loading, and error** experiences so the app feels dependable, not fragile—within a deliberately small scope.

### What Makes This Special

- **Zero-friction entry:** The list is primary from first load; no setup narrative required.
- **Clarity over features:** Differentiation is **discipline**—tight scope, obvious states, fast feedback—not checklist bloat.
- **Room to grow:** Architecture must **not block** future auth or multi-user work, but v1 **intentionally excludes** accounts, collaboration, prioritization, deadlines, and notifications.

**Core insight:** Value comes from **focus and reliability** at small surface area, not from competing on advanced todo capabilities.

## Project Classification

| Dimension | Value |
|-----------|--------|
| **Project type** | `web_app` (browser client + supporting API and persistence) |
| **Domain** | `general` (personal productivity; non-regulated) |
| **Complexity** | `low` (single-tenant mental model, CRUD-centric, no compliance payload in v1) |
| **Project context** | **Greenfield** (product defined from PRD; no existing system extended in v1) |

**Delivery note (non-taxonomic):** Course and engineering expectations may include **tests, containers, and accessibility**—captured as **quality and NFR commitments**, not as a higher domain classification unless product scope materially expands.

## Success Criteria

### User Success

- **Unaided task completion:** A first-time user can **create, view, complete, uncomplete (if offered), and delete** a todo **without instructions or tooltips** beyond minimal UI labels.
- **Trust in state:** After adding or changing todos, the user **reloads the page** and sees the **same data** (no unexplained loss).
- **Status clarity:** Active and completed todos are **visually distinguishable** at a glance; empty list is **recognizable** (not mistaken for an error).
- **Responsive use:** Core flows work on **narrow (mobile-width) and desktop** viewports without horizontal clipping of primary controls.
- **Failure literacy:** When the API or network fails, the user sees a **recoverable error or status** (not a silent blank list).

### Business Success

- **Learning / demonstration:** The deliverable **matches assignment rubric**: BMAD artifacts lead implementation; repo documents **how BMAD guided** the build.
- **Shipped MVP:** v1 **does not require** user accounts, collaboration, prioritization, deadlines, or notifications—scope stays **intentionally minimal**.

### Technical Success

- **Persistence:** Todo data survives **server restart** and **browser refresh** under normal operation (durable store backed by API).
- **API contract:** CRUD operations are **consistent**, validated, and return **predictable errors** for bad input or server failure.
- **Quality bar (course-aligned):** Automated tests meet agreed targets (e.g. **≥70% meaningful coverage**, **≥5 passing E2E** scenarios covering create / complete / delete / empty / error).
- **Deployability:** Application runs via **`docker-compose up`** with **health-check–aware** services where applicable.
- **Accessibility:** **No critical** automated WCAG violations on audited flows (e.g. Lighthouse/axe targets).

### Measurable Outcomes

| Outcome | Signal |
|--------|--------|
| Core flows usable without help | Qualitative milestone + demo script passes |
| Data durability | Refresh + session persistence verified by tests |
| Regression safety | CI-green unit + integration + E2E suites |
| Accessibility | Zero critical issues on agreed audit scope |

## Product Scope

### MVP - Minimum Viable Product

- Single-user **todo list** with **text description**, **completion flag**, **creation timestamp** (and stable identity for each todo).
- **Create, read (list), update (complete/uncomplete), delete** via UI and API.
- **Loading**, **empty**, and **error** UI paths for list fetch and mutations.
- **Backend API** with persistence; **frontend** consumes API; **tests** at unit, integration, and E2E levels per plan.
- **Docker Compose** runnable stack for local/demo use.

### Growth Features (Post-MVP)

- User **accounts** and authentication.
- **Multi-device sync**, **collaboration**, **sharing**.
- **Priorities**, **due dates**, **reminders/notifications**.
- Rich **filtering**, **search**, **labels/projects**.

### Vision (Future)

- Multi-user product evolution while preserving v1’s **clear mental model**; optional **integrations** and advanced workflows—only where validated by user demand.

## User Journeys

### Journey 1 — Primary user: first session (happy path)

**Persona:** **Jordan**, knowledge worker, wants a scratch list between meetings.

**Opening:** Jordan opens the app on a laptop—no signup. The list area loads; **empty state** explains there are no tasks yet (not a broken page).

**Rising action:** Jordan adds **“Send recap email”**, sees it appear, marks it **complete**, sees it **visually distinct** from active items. Jordan adds a second task and leaves both states visible.

**Climax:** Jordan **refreshes** the browser—the same todos are there. Trust clicks in.

**Resolution:** Jordan uses the app as a **stable inbox for tasks** without reading docs.

### Journey 2 — Primary user: API or network trouble

**Persona:** Jordan on flaky café Wi‑Fi.

**Opening:** List fetch or save fails.

**Rising action:** Jordan sees a **clear error or degraded status**, not a blank screen. Jordan retries when connectivity returns.

**Climax:** Recovery without data corruption—server errors produce **predictable client behavior**.

**Resolution:** Jordan trusts the app **honesty over fake success**.

### Journey 3 — Primary user: mobile-width session

**Persona:** Jordan on a phone browser during a commute.

**Opening:** Narrow viewport; primary actions remain **reachable** without horizontal strain.

**Rising action:** Same CRUD as desktop; completed vs active remains **obvious**.

**Resolution:** “Works where I am” without a native app.

### Journey 4 — API consumer (programmatic client)

**Persona:** **Automation / integration**—E2E suite, script, or future mobile client calling the **same HTTP API** as the browser.

**Opening:** Client authenticates per v1 policy (e.g. **open API** on trusted network for course—exact security in architecture).

**Rising action:** CRUD via API mirrors UI capabilities; invalid payloads get **validation errors**.

**Climax:** Contract stability enables **CI** and future clients without rewriting domain rules.

**Resolution:** Web UI and API stay **aligned** on todo semantics.

### Journey 5 — Local operator (deploy / demo)

**Persona:** **Developer or reviewer** running **`docker-compose up`** for local or assignment demo.

**Opening:** Containers start; **health** endpoints or logs show readiness.

**Rising action:** Hit app URL; smoke-check UI + API.

**Resolution:** Repeatable environment for grading or teammates—not product “administration,” but **operability**.

### Journey Requirements Summary

| Theme | Capabilities |
|--------|----------------|
| Trust & clarity | Persistent CRUD, empty/loading/error, complete vs active visuals |
| Resilience | API errors surfaced; no silent failure |
| Reach | Responsive primary flows |
| Contract | API matches UI; validation & errors |
| Operability | Docker/health for runnable demos |

**Out of scope for v1 (no dedicated journeys):** Multi-user admin, billing, support desk, moderation.

## Web Application Specific Requirements

### Project-Type Overview

**todo-app** is a **browser-first** product: users interact through **HTML/CSS/JS** served over HTTPS, calling a **backend API** for persistence. Delivery expectations include **containers** and **automated tests**; those affect engineering rigor, not the fundamental **web_app** shape.

### Browser Matrix

| Tier | Browsers | Notes |
|------|-----------|--------|
| **A** | Latest **Chrome**, **Firefox**, **Safari**, **Edge** (current − 1 major where practical) | Primary validation target for MVP demo and E2E |
| **B** | Mobile **Safari** (iOS), **Chrome** (Android) latest | Same flows as desktop; touch targets and viewport |

**Explicit non-goal for v1:** IE11 / legacy embedded browsers.

### Responsive Design

- **Mobile-first friendly:** Core CRUD works from **~320px** width upward without broken layouts or clipped primary actions (see User Journeys).
- **Breakpoints:** Document concrete breakpoints in UX/architecture; PRD requires **no horizontal scroll** for primary task flows on reference viewports.

### Performance Targets

- **Perceived speed:** List load and mutation feedback **feel immediate** under normal conditions (optimistic UI optional; server truth remains source of record).
- **Quantified bar (for NFR refinement):** Prefer **p95** targets for “list fetch” and “mutation” once stack is chosen—align with course measurement (APM or server logs + browser timings).

### SEO Strategy

- **v1:** Treat as **minimal / non-marketing** product (personal or classroom deploy). **No** SEO campaign requirement; allow **noindex** or private deployment where appropriate.
- **Future:** If a public landing page is added, revisit meta, canonical, and crawl policy.

### Accessibility Level

Measurable targets for WCAG **2.1 AA**, keyboard use, focus visibility, and automated audits appear under **Success Criteria**, **Functional Requirements** (FR-012), and **Non-Functional Requirements § Accessibility**—the web client must satisfy those shared bars.

### Technical Architecture Considerations

- **SPA vs MPA:** Prefer a **SPA or SPA-like** frontend so list updates match the **instant feedback** journey without full page reloads on every action; exact stack is an **architecture** decision.
- **Real-time:** **No** WebSocket requirement for v1; **polling or refetch-on-success** is sufficient.
- **Auth:** **No** authenticated sessions in v1; API exposure model (open on trusted network vs minimal guard) is defined in **architecture/security**—not a second `project_type`.

### Implementation Considerations

- **Skip** native app stores and **CLI** as user-facing surfaces per `skip_sections`.
- **E2E** (Playwright) validates **browser_matrix** coverage on at least one desktop and one mobile-emulated viewport.

## Project Scoping

### Strategy & Philosophy

**Approach:** **Problem-solving MVP** — the smallest product that still proves **trustworthy todos** (persistent CRUD, clear UI states, responsive core flows, honest errors) plus **course-quality engineering** (tests, Docker, accessibility target).

**Release model:** **Single release** for this deliverable: one shippable version that implements the **MVP** defined under **Product Scope**. **Growth** and **Vision** items remain **explicitly deferred** (not part of this release).

**Typical resourcing:** Solo or small team; responsibilities span frontend, backend/API, persistence, containers, and automated tests.

### Complete Feature Set (this release)

**Core user journeys supported (MVP depth):** First-session happy path; API/network failure; mobile-width session; API consumer parity; local operator / compose demo.

**Must-have capabilities**

- Todo **create, list, update (complete/incomplete), delete** with **description**, **completion state**, **creation time**, stable **identity**
- **Empty**, **loading**, and **error** experiences for list and mutations
- **Backend API** with **durable persistence**; **frontend** consumes the same semantics as the UI
- **Quality bar:** unit + integration + **≥5 E2E** scenarios aligned with success criteria; **≥ ~70%** meaningful coverage target
- **Docker Compose**–runnable deployment for demo/review
- **Accessibility:** **WCAG 2.1 AA** target on primary flows; **no critical** automated violations on audited routes

**Nice-to-have / not in this release**

- Everything listed under **Growth Features (Post-MVP)** and **Vision (Future)** in **Product Scope** (accounts, collaboration, priorities, deadlines, notifications, etc.)

**Confirmation:** Nothing from the seed **PRD** or this document was silently dropped—only **phase timing** is clarified for **this** release.

### Risk Mitigation Strategy

**Technical risks**

- **Split stack (UI + API):** Define a **stable API contract** early; integration tests per endpoint; optional shared schema/types.
- **Scope creep:** Guardrails are the explicit **out-of-scope** list in Product Scope; new ideas go to Growth/Vision unless explicitly promoted.

**Market / learning risks**

- For this project, “validation” is **assignment + demo success**, not market traction; still measurable via **success criteria** and test gates.

**Resource risks**

- If schedule compresses: reduce **visual polish** or **secondary browsers** before cutting **persistence**, **CRUD**, or **empty/error** behavior.

## Functional Requirements

### Personal task management

- **FR-001:** A user can create a todo with a short text description.
- **FR-002:** A user can view all of their todos together after opening the application.
- **FR-003:** A user can mark a todo as complete.
- **FR-004:** A user can return a completed todo to an active (not complete) state.
- **FR-005:** A user can delete a todo.
- **FR-006:** A user can see when each todo was created.
- **FR-007:** A user can tell completed todos apart from active todos without relying on memory alone.

### Application status & feedback

- **FR-008:** A user can recognize when there are no todos yet (distinct empty state).
- **FR-009:** A user can recognize when todo data is still loading (distinct loading indication).
- **FR-010:** A user can recognize when loading or saving todos failed (failure is not silent).

### Trust & continuity

- **FR-011:** After a full page reload, a user sees the same todos they had before reload under normal operation.

### Inclusive & responsive use

- **FR-012:** A user can complete primary todo actions without requiring pointer-only interaction for those flows.
- **FR-013:** A user can complete primary todo flows on a narrow viewport without losing access to primary actions.

### Programmatic access (API)

- **FR-014:** An API client can retrieve the current list of todos.
- **FR-015:** An API client can create a todo consistent with user-entered description rules.
- **FR-016:** An API client can update a todo’s completion state.
- **FR-017:** An API client can delete a todo.
- **FR-018:** An API client receives an explicit, predictable outcome when a request is invalid.

### Data durability

- **FR-019:** The product retains todos across ordinary application and server restorations of service (no deliberate data loss under normal operation).

### Deployment & operability

- **FR-020:** A person operating the documented deployment can start all services needed for the UI and API together.
- **FR-021:** A person operating the deployment can confirm readiness of services using documented health or observability signals.

## Non-Functional Requirements

### Performance

- **Interaction responsiveness:** Primary user actions (open list, create, toggle complete, delete) complete with **perceived immediacy** under normal local/network conditions; avoid blocking the UI without feedback during API calls.
- **API responsiveness:** Document **baseline p95** targets for list fetch and mutation endpoints once the stack is chosen; revisit after load testing or course benchmarks.
- **Change safety:** Automated **unit, integration, and E2E** suites run in CI (or a documented equivalent) so regressions on FR paths are caught before merge where practical—aligned with success criteria (coverage and E2E counts).

### Security

- **Transport:** Deployments intended for shared networks use **HTTPS** for browser traffic; avoid mixed-content downgrade for API calls.
- **Input & rendering:** Todo description text is treated as **untrusted**: validated on the server; rendered in the client without **stored XSS** (escape or safe-by-default rendering).
- **Attack surface (v1):** No accounts or secrets in todos—still protect against **basic abuse** (oversized payloads, trivial injection). Document **trust boundary** (who may call the API) in architecture.
- **Data sensitivity:** Tasks are **personal productivity** data—no PCI/PHI design goal in v1; follow general **secure defaults** (least privilege for processes/containers where applicable).

### Accessibility

- **Conformance target:** Primary flows (FR-001–FR-013 relevant paths) meet **WCAG 2.1 Level AA** for the scope audited (automated + targeted manual checks).
- **Keyboard:** Primary actions are **reachable and operable** via keyboard; **focus order** is logical; **focus visibility** is not suppressed for interactive controls.
- **Motion:** Respect **`prefers-reduced-motion`** for non-essential animation; do not convey **only** through motion what must be understood to complete tasks.
- **Automated checks:** **Zero critical** axe/Lighthouse accessibility violations on agreed representative URLs/paths per success criteria.

### Integration

- **API shape:** UI and automated clients consume a **single documented HTTP + JSON** contract (resources, methods, error model)—version or stabilize paths per architecture doc.
- **Deploy integration:** **Docker Compose** (or documented substitute) exposes **health/readiness** signals sufficient to know UI and API are up; operators can **tail logs** to diagnose failed requests or startup failures without proprietary tooling.
