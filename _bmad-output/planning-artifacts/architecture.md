---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - 6
  - 7
  - 8
lastStep: 8
status: complete
completedAt: '2026-04-30'
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - docs/implementation-plan.md
  - _bmad-output/planning-artifacts/prd-validation-report.md
workflowType: architecture
project_name: todo-app
user_name: Harjinder_Virk
date: '2026-04-30'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

The PRD defines **21 FRs** across seven themes: (1) **Personal task management**—create, list, complete/uncomplete, delete, timestamps, and visual distinction of completed vs active todos. (2) **Status & feedback**—distinct empty, loading, and error states so failures are never silent. (3) **Trust & continuity**—same data after full page reload under normal operation. (4) **Inclusive & responsive use**—keyboard-capable primary flows and usable layouts on narrow viewports. (5) **Programmatic access**—full CRUD via HTTP API with predictable outcomes for invalid requests. (6) **Data durability**—todos survive ordinary restarts. (7) **Deployment & operability**—documented way to start UI+API together and verify readiness (health/observability).

Architecturally, this implies **domain rules and persistence behind HTTP endpoints** (Next.js **Route Handlers** for JSON); UI and server routes share one app; and **one contract** consumed by the browser, E2E tests, and any future clients.

**Non-Functional Requirements:**

- **Performance:** Perceived immediacy for core actions; document **p95** for list fetch and mutations after stack selection; CI runs automated tests to protect regressions.
- **Security:** HTTPS where appropriate; server-side validation; XSS-safe handling of todo text; minimal attack surface documentation (payload limits, trust boundary for who may call the API).
- **Accessibility:** WCAG **2.1 AA** for audited primary flows; keyboard, focus, reduced motion; zero **critical** automated violations on agreed routes.
- **Integration:** Single **HTTP + JSON** API; Docker Compose with **health/readiness** and operator-visible logs.

**Scale & Complexity:**

- **Primary domain:** Full-stack **web application** (Next.js App Router UI + server-side routes, durable store).
- **Complexity level:** **Low** per PRD (greenfield, general domain, no compliance-heavy payload in v1).
- **Estimated architectural components (initial):** Next.js app (pages/UI + **Route Handlers**) + **persistence** + **Docker** (app + DB) + **automated test layers** (unit/integration/E2E)—emphasis on **contract + testability** rather than distributed-system complexity.

### Technical Constraints & Dependencies

- **Release:** **single-release** MVP; Growth/Vision items deferred.
- **No** user accounts, collaboration, priorities, deadlines, or notifications in v1.
- **No** WebSocket requirement; polling/refetch-on-success is sufficient.
- **Course/deliverable alignment:** BMAD-led specs; README, AI integration log, and quality gates per `docs/implementation-plan.md`.
- **Browser matrix:** Modern desktop browsers + mobile Safari/Chrome; IE11 out of scope.

### Cross-Cutting Concerns Identified

1. **Stable API contract** shared by UI, integration tests, and E2E (error model, validation rules, resource identity).
2. **Observability of failure**—every critical path must surface loading/empty/error in the UI and predictable HTTP outcomes for API clients.
3. **Accessibility and responsive layout** as first-class constraints on component structure and routing/interaction design.
4. **Security defaults** for untrusted user text and deployment trust boundaries without implementing full auth in v1.
5. **Docker-first operability** for demo and grading consistency.

## Starter Template Evaluation

### Primary Technology Domain

**Full-stack web application:** **Next.js** (React + TypeScript, **App Router**) with **Route Handlers** (`app/api/...`) as the **HTTP JSON API** surface, aligned with PRD `web_app` and PRD “SPA or SPA-like” / server-backed UI expectations.

### Starter Options Considered

- **Next.js (`create-next-app@latest`):** Default choice for **one codebase**: UI, server components/SSR as needed, and **REST-shaped JSON** from Route Handlers; single Node process for `next dev` / `next start`; strong DX and docs.
- **Vite + separate API (Nest/Hapi):** Clear split deployables; **not selected**—team preference is to **standardize on Next.js**.
- **create-t3-app:** tRPC-first optional stack; useful if standardizing on that ecosystem; **not required** if REST Route Handlers + Prisma (or similar) are enough.

### Selected starter: Next.js (create-next-app)

**Rationale for selection:**

- **Matches scope:** CRUD + **FR-014–FR-018** via Route Handlers returning JSON; same origin simplifies CORS for the MVP browser client; programmatic clients and Playwright still hit **absolute URLs** for `/api/todos` (or chosen prefix).
- **TypeScript** end-to-end; types can live in `src/` shared between UI and route modules.
- **Maintenance:** Re-verify **Next.js** and **create-next-app** versions at scaffold time (`npx create-next-app@latest`).

**Initialization command (non-interactive example; adjust flags to taste):**

```bash
# Prerequisite: supported Node.js per Next.js docs at install time.

npx create-next-app@latest todo-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm
```

Run interactively (`npx create-next-app@latest`) if you prefer prompts. Add **Prisma**, **Playwright**, and **Docker** in follow-on implementation steps—not all are included in the default CLI output.

**Architectural decisions provided by starter**

**Language & runtime:** TypeScript; **Node.js** server for `next dev` / `next start`; optional Edge runtime only if you opt in for specific routes.

**Styling:** **Tailwind CSS** if selected at create time (common default); otherwise add CSS modules or a component library in implementation.

**Build tooling:** Next.js bundling (Turbopack in dev where enabled by version).

**Testing:** Add **Vitest** + Testing Library and **Playwright** per PRD; Next does not ship Playwright by default.

**Code organization:** `src/app/` routes and layouts; **`src/app/api/**/route.ts`** for todo CRUD; colocate server-only DB code under `src/` (e.g. `lib/db.ts`).

**Development experience:** Fast refresh for client components; server edits rebuild affected routes.

**Note:** First implementation story = scaffold + wire DB + first Route Handler + list UI.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical (block implementation):** Persistence + ORM; REST-shaped Route Handlers; v1 **no end-user authentication** with documented **API trust boundary**; automated tests (unit/integration/E2E) per PRD gates.

**Important (shape the build):** **PostgreSQL** in Docker; **Prisma** + migrations; **TanStack Query** for browser server-state; **Zod** (or equivalent) for request validation at Route Handler boundary.

**Deferred:** Accounts/OAuth, rate limiting beyond payload caps, multi-instance scaling, APM SaaS, GraphQL, WebSockets.

### Data Architecture

| Decision | Choice | Notes (re-verify at install) |
|----------|--------|-------------------------------|
| Database | **PostgreSQL** | Pin major in `docker-compose` (e.g. **18.x**); aligns with FR-019 and durable demos. |
| ORM | **Prisma** | Migrations via `prisma migrate`; single **`Todo`** model (`id`, `description`, `completed`, `createdAt`). |
| IDs | **UUID** (or Prisma `cuid()` / `uuid()`) | Stable identity for API and tests. |
| Validation | **Zod** (or **class-validator** if team prefers) at HTTP boundary; Prisma enforces DB constraints | Invalid payloads → **400** with field-level detail where practical. |

### Authentication & Security

| Decision | Choice | Rationale |
|----------|--------|------------|
| Auth | **None for v1** | PRD scope. |
| API trust | **Course/trusted network**; document who may call `/api/*` | Meets NFR “attack surface (v1).” |
| Transport | **HTTPS** when not localhost | Terminate TLS at host/reverse proxy in real deploys. |
| Todo text | **Validate length & charset server-side**; **escape or React-safe rendering** | Anti-XSS for description (NFR). |
| Cookies/sessions | **Not required** for MVP CRUD | Avoid accidental session complexity. |

### API & Communication

| Decision | Choice | Rationale |
|----------|--------|------------|
| Surface | **Next.js Route Handlers** under `src/app/api/todos` (and `[id]`) | FR-014–FR-018; same deployment as UI. |
| Style | **REST-ish JSON**: GET list, POST create, PATCH toggle, DELETE | Predictable for Playwright and scripts. |
| Errors | **JSON body** with `message`, HTTP status (`400`/`404`/`500`); optional `details` for validation | FR-010, FR-018. |
| Real-time | **None** | Refetch/query invalidation after mutations. |

### Frontend Architecture

| Decision | Choice | Rationale |
|----------|--------|------------|
| UI | **App Router** pages/components; **client components** where hooks/query run | List UI, forms, a11y. |
| Server state | **TanStack Query** | Loading/error/retry; maps to FR-008–FR-010. |
| Local UI state | Minimal React state | Small surface area. |
| Routing | **Primary todo UI on home route** (`/`); optional `/health` page only if needed beyond API health | PRD single-list experience. |
| Styling | **Tailwind** if chosen at `create-next-app` | Consistent with starter; responsive utilities for FR-012–FR-013. |
| Tests | **Vitest** + Testing Library; **Playwright** | PRD coverage and E2E counts. |

### Infrastructure & Deployment

| Decision | Choice | Rationale |
|----------|--------|------------|
| Containers | **`docker-compose`**: **web** (`next start` or prod image) + **db** (Postgres) | FR-020/021. |
| Health | **`GET /api/health`** (or Route Handler) returning **200** when app + DB reachable | Operator readiness. |
| Env | **`DATABASE_URL`**, **`NODE_ENV`**; optional **`NEXT_PUBLIC_*`** only when truly client-needed | 12-factor style. |
| CI | **Lint + unit + integration + E2E** on push/PR | Success criteria. |

### Decision Impact Analysis

**Suggested implementation order:** (1) Scaffold Next app + Prisma schema/migrate. (2) Implement todos Route Handlers + shared types. (3) Wire TanStack Query + list UI + empty/loading/error. (4) Tests + Playwright + Compose.

**Dependencies:** Query keys must align with REST paths; Prisma types drive server code; E2E hits **absolute URLs** (e.g. `http://localhost:3000/api/todos`).

---

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical conflict points addressed:** naming (DB vs JSON vs files), API error shape, where tests live, Route Handler response contract, date serialization.

### Naming Patterns

**Database (Prisma / Postgres):** Table **`Todo`** (mapped table name `todos` plural in DB); columns **`id`**, **`description`**, **`completed`**, **`created_at`** in DB if using `@map`; Prisma client fields **`createdAt`** **camelCase** in TypeScript.

**REST URLs:** Plural **`/api/todos`**; item **`/api/todos/[id]`**. Use **kebab-case** only in URLs if multi-segment; here paths are lowercase ASCII.

**Code:** React components **PascalCase** (`TodoList.tsx`); hooks **`useTodos`**. Route Handler files **`route.ts`** per App Router convention; folders **`[id]`** for dynamic segments.

### Structure Patterns

**Feature placement:** Todo UI under **`src/components/todos/`** (or `features/todos/`); shared UI primitives under **`src/components/ui/`**.

**Server-only code:** **`src/lib/db.ts`** (Prisma singleton), **`src/lib/validation/todo.ts`** (Zod schemas), **`src/server/`** only if you split server helpers—avoid importing server modules into client components.

**Tests:** **`e2e/`** or **`tests/e2e/`** for Playwright; unit/integration beside source **`*.test.ts`** or **`__tests__/`**—pick **one** pattern repo-wide (recommended: co-located `*.test.ts` for units, `e2e/` for Playwright).

### Format Patterns

**JSON API:** Request/response bodies **camelCase** (`createdAt`, `completed`). **ISO-8601 strings** for dates in JSON.

**Success:** Direct payload for single resource or **`{ todos: [...] }`** for list—**choose one list shape** and document it (recommended: **`{ todos: Todo[] }`** for GET list, **`{ todo: Todo }`** for single).

**Errors:** **`{ error: { message: string, code?: string, details?: unknown } }`** with appropriate HTTP status.

### Communication Patterns

**No app-wide event bus for v1.** Use **TanStack Query** `queryClient.invalidateQueries` after mutations; mutation keys mirror REST resources.

**Logging:** **`console` structured JSON** or **Pino** in Route Handlers—**one** style; include **request id** optional stretch goal.

### Process Patterns

**Loading:** Query status drives UI (`isPending`, `isError`); **no** silent empty list on error (FR-010).

**Errors:** Client shows **user-visible message** from API `error.message` where safe; map **5xx** to generic message + retry where appropriate.

### Enforcement Guidelines

**All implementers MUST:**

- Use the **same** Prisma model and **same** Route Handler paths documented above.
- Serialize dates as **ISO strings** in JSON.
- Never **trust** todo `description` for HTML—use React text nodes or sanitize.

**Verification:** ESLint + CI test gate; Playwright covers create/complete/delete/empty/error paths.

### Pattern Examples

**Good:** `GET /api/todos` → `200` + `{ todos: [...] }` with `createdAt` ISO string.

**Anti-pattern:** Mixed plural/singular routes (`/api/todo` vs `/api/todos`); returning HTML from todo API routes; mutating Prisma client singleton in tests without isolation.

---

## Project Structure & Boundaries

### Complete Project Directory Structure

```text
todo-app/
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── eslint.config.mjs
├── .env.example
├── .env.local                    # gitignored
├── .gitignore
├── docker-compose.yml
├── Dockerfile                    # optional production image for Next
├── .github/
│   └── workflows/
│       └── ci.yml
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── e2e/                          # or tests/e2e/
│   ├── playwright.config.ts
│   └── todos.spec.ts
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx              # main todo UI
│   │   └── api/
│   │       ├── health/
│   │       │   └── route.ts
│   │       └── todos/
│   │           ├── route.ts      # GET list, POST create
│   │           └── [id]/
│   │               └── route.ts  # PATCH, DELETE
│   ├── components/
│   │   ├── todos/
│   │   │   ├── TodoList.tsx
│   │   │   ├── TodoItem.tsx
│   │   │   └── NewTodoForm.tsx
│   │   └── ui/
│   ├── lib/
│   │   ├── db.ts                 # Prisma client
│   │   └── validation/
│   │       └── todo.ts
│   └── types/
│       └── todo.ts               # shared types if not inferring from Prisma only
├── public/
└── docs/                         # project knowledge, AI log per course plan
```

### Architectural Boundaries

**API boundaries:** External HTTP **only** via **`src/app/api/**`**. Server Components may call **`lib/db`** directly; **client components** must use **fetch** / TanStack Query to **`/api/todos`**—no direct Prisma from the browser.

**Component boundaries:** **Presentation** in `components/todos`; **data fetching** in hooks or route-level loaders only where applicable; avoid prop-drilling deep lists—prefer query cache.

**Data boundaries:** **Prisma** is the **only** persistence path; no raw SQL except controlled migrations / rare `$queryRaw` with justification.

### Requirements to Structure Mapping

| FR group | Location |
|----------|----------|
| FR-001–FR-007, FR-008–FR-010 | `src/components/todos/*`, `src/app/page.tsx`, Route Handlers |
| FR-011 | Prisma + Postgres volume in Compose |
| FR-012–FR-013 | Tailwind/layout + accessible components |
| FR-014–FR-018 | `src/app/api/todos/**` |
| FR-019 | `prisma/schema.prisma`, migrations, DB volume |
| FR-020–FR-021 | `docker-compose.yml`, `Dockerfile`, `/api/health` |

### Integration Points

**Internal:** Client ↔ **JSON API** only on the wire; server Route Handlers ↔ **Prisma** ↔ Postgres.

**External:** None required for v1.

**Data flow:** Browser **TanStack Query** → **HTTP** → **Route Handler** → **Prisma** → Postgres; responses update query cache or refetch.

---

## Architecture Validation Results

### Coherence Validation

**Decision compatibility:** Next.js App Router + Route Handlers + Prisma + Postgres + TanStack Query are a common, compatible stack; avoid **Edge** for Prisma routes unless using driver adapters suited to Edge.

**Pattern consistency:** Naming and error JSON patterns align with TypeScript and REST usage.

**Structure alignment:** Directory tree supports separation of **client components**, **Route Handlers**, and **Prisma**.

### Requirements Coverage

**Functional:** All **21 FRs** mapped to UI, API, persistence, or deployment sections above.

**Non-functional:** Performance (p95 to be measured), security (validation + XSS + HTTPS guidance), accessibility (WCAG target in decisions/patterns), integration (single HTTP+JSON, Compose).

### Implementation Readiness

Decisions and patterns are **specific enough** for agents to implement without inventing parallel conventions; versions should be **pinned at scaffold** time.

### Gap Analysis

| Priority | Gap | Mitigation |
|----------|-----|------------|
| Nice | OpenAPI file | Optional `@openapi` or hand-written spec later |
| Nice | Seed script | Add `prisma db seed` for demos |
| Minor | Exact CI YAML | Author in first implementation PR |

### Architecture Completeness Checklist

- [x] Context, scale, constraints captured  
- [x] Starter and stack (Next.js) set  
- [x] Data, security, API, frontend, infra decisions recorded  
- [x] Patterns for naming, format, errors, tests  
- [x] Project tree and FR mapping  
- [x] Validation and gaps noted  

### Architecture Readiness Assessment

**Overall status:** **READY FOR IMPLEMENTATION**

**Confidence:** **High** for MVP scope; **medium** until first CI green + E2E suite exists.

**Strengths:** Single codebase, clear boundaries, PRD-aligned REST surface.

**Future enhancement:** Auth layer, OpenAPI, rate limiting, observability stack.

### Implementation Handoff

**Agent guidelines:** Follow this document for stack, paths, and patterns; extend only via explicit stories.

**First implementation priority:** Run `npx create-next-app@latest` (per Starter section), add Prisma + Postgres, ship **`GET/POST /api/todos`** and list UI with empty/loading/error states.
