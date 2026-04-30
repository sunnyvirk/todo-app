# Story 2.2: Health / readiness endpoint

Status: done

<!-- Ultimate context for dev-story — validated against epics, architecture, and Story 2.1 learnings. -->

## Story

As an **operator**,  
I want **to confirm services are ready**,  
So that **I know when to hit the app or run E2E (FR-021).**

## Acceptance Criteria

1. **Given** the stack is running  
   **When** I call the documented **health** route (**GET `/api/health`**)  
   **Then** I receive **200** when the app and database are healthy (**FR-021**).

2. **Given** the database is unavailable  
   **When** health is checked  
   **Then** the response reflects **not ready** per documented behavior (e.g. **503**) with a predictable JSON body.

## Tasks / Subtasks

- [x] **Route Handler** (AC: #1, #2)  
  - [x] Add **`web/src/app/api/health/route.ts`** exporting **`GET`** with `export const runtime = "nodejs"` (match existing API routes).  
  - [x] On success: **200** + JSON indicating readiness (e.g. `{ "status": "ok", "checks": { "database": true } }` — keep keys **camelCase** per architecture).  
  - [x] On DB failure (Prisma throws / query fails): **503** + JSON indicating not ready (e.g. `{ "status": "unhealthy", "checks": { "database": false } }`) — **no stack traces** in JSON (same safety bar as todo routes).  
  - [x] Use a **minimal** DB probe: e.g. `prisma.$queryRaw` with `SELECT 1` (or equivalent documented Prisma pattern) — avoid heavy queries.

- [x] **Tests** (AC: #1, #2)  
  - [x] Co-located **`web/src/app/api/health/route.test.ts`** using **Vitest** + **`vi.mock("@/lib/db")`** pattern from `src/app/api/todos/route.test.ts`.  
  - [x] Case A: mocked DB success → **200** + expected body.  
  - [x] Case B: mocked DB rejection → **503** + body shows database not ready.  
  - [x] Do **not** weaken existing todo route tests.

- [x] **Documentation** (AC: #1, FR-021 operator path)  
  - [x] Update **`web/README.md`** (and root **`README.md`** only if a one-line pointer helps) with **`curl`** (or `curl -sf`) example for **`GET /api/health`** and how to interpret **200** vs **503**.  
  - [x] Mention use before **Playwright** / manual smoke when orchestrating startup.

## Dev Notes

### Architecture compliance (must follow)

- **Path:** **`GET /api/health`** as App Router Route Handler — see [Source: `_bmad-output/planning-artifacts/architecture.md` — Infrastructure & Deployment → Health].  
- **Project tree:** `src/app/api/health/route.ts` — [Source: architecture.md — Project Structure].  
- **Errors:** Reuse **`internalServerError()`** from `@/lib/api/route-errors` only if you treat unexpected failures as **500**; for **known DB down** prefer explicit **503** + structured body so operators distinguish “app up, DB down” from generic server bugs.  
- **JSON:** **camelCase**; dates **ISO-8601** if you add timestamps later — [Source: architecture.md — Format Patterns].

### Previous story intelligence (2.1)

- **Compose:** `web/docker-compose.yml` runs **`web`** + **`db`**; **`DATABASE_URL`** inside **`web`** service uses **`db:5432`**.  
- **Local hybrid:** **`npm run dev:db`** starts **only** **`db`** — do not document a flow that runs full compose **`web`** alongside host **`next dev`** on the same port.  
- **Operators** validating readiness will use **curl** against **`http://localhost:3000/api/health`** after **`docker compose up`** or after **`npm run dev`** — keep examples accurate for both.

### Implementation guardrails

- **Import `prisma` from `@/lib/db`** — singleton already used by todos routes.  
- **Do not** add health checks to the **home page** (`/`) — health is API-only unless PRD changes; architecture allows optional `/health` **page** only if needed beyond API (skip for this story).  
- **Latency:** health handler should be fast; **`SELECT 1`** (or Prisma `findFirst` on `Todo` with `take: 1`) is acceptable — prefer **`$queryRaw`** for explicit liveness without touching business tables if you want zero side effects on empty DBs.

### Testing standards

- **Vitest** co-located `*.test.ts` — same as `todos/route.test.ts`.  
- Mock **`prisma`** methods used by the handler so tests stay **unit-level** and **CI-safe** without a real DB.  
- If you add integration-style tests later (Epic 2 / CI story), keep this story’s tests **mocked** unless the story explicitly expands scope.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 2.2, Epic 2 overview  
- PRD: **FR-021**; NFR-INT-2 (health/readiness alignment with ops)  
- Architecture: `_bmad-output/planning-artifacts/architecture.md` — Health row, structure tree, error JSON pattern  
- Existing patterns: `web/src/app/api/todos/route.ts`, `web/src/app/api/todos/route.test.ts`, `web/src/lib/api/route-errors.ts`

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent)

### Debug Log References

### Completion Notes List

- Added **`GET /api/health`** using **`prisma.$queryRaw`** with **`Prisma.sql`** and **`SELECT 1`**; **200** + **`status: ok`** when the probe succeeds; **503** + **`status: unhealthy`** on probe failure (no stack traces in JSON).  
- Vitest **`route.test.ts`** mocks **`$queryRaw`** for success and DB-down paths.  
- **`web/README.md`**: readiness section with **`curl -sS`** / **`curl -sf`**, Playwright pre-check note, and **port 3002** health URL for **`npm run test:e2e`**; root **`README.md`** one-line pointer to **`GET /api/health`**.

### File List

- `web/src/app/api/health/route.ts`
- `web/src/app/api/health/route.test.ts`
- `web/README.md`
- `README.md` (repo root)

## Senior Developer Review (AI)

**Review outcome:** Approve (with doc follow-up applied)  
**Review date:** 2026-04-30  
**Summary:** `GET /api/health` matches ACs and architecture; tests cover **200** / **503**; one **patch** applied so operators probing before **`npm run test:e2e`** use **127.0.0.1:3002** per `playwright.config.ts`.

### Action Items

- [x] Playwright port **3002** documented for readiness checks

## Change Log

- 2026-04-30: Implemented health Route Handler, tests, README; status → **review**
- 2026-04-30: Code review — Approve; README note for port **3002**; status → **done**
