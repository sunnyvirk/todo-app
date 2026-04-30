# Story 1.1: Foundation — database, Prisma, and list todos API

Status: done

<!-- Optional: run validate-create-story against this file before bmad-dev-story. -->

## Story

As a **solo user**,  
I want **my todos stored durably and listed via the HTTP API**,  
so that **the app has a real persistence layer and a contract testers and future UI can rely on (FR-014, FR-019).**

## Acceptance Criteria

1. **Scaffold:** A Next.js project exists with **App Router**, **TypeScript**, **`src/` directory**, and **ESLint**, aligned with architecture (Tailwind optional but recommended if using the documented `create-next-app` flags).
2. **Prisma + Postgres:** `prisma/schema.prisma` defines a **`Todo`** model consistent with architecture: stable **`id`**, **`description`**, **`completed`**, **`createdAt`** (camelCase in Prisma; table mapped to **`todos`** if using `@@map`). Migrations are applied (`prisma migrate` / `migrate dev` as appropriate).
3. **Prisma client:** `src/lib/db.ts` exports a **singleton** `PrismaClient` (use `globalThis` pattern in dev to avoid connection exhaustion during HMR). No Prisma imports in client-only modules that ship to the browser.
4. **GET `/api/todos`:** `src/app/api/todos/route.ts` implements **GET** only for this story. Returns **200** and JSON body **`{ "todos": Todo[] }`** with **camelCase** fields and **`createdAt` as ISO-8601 strings**. Empty DB → **`{ "todos": [] }`** (not an error).
5. **Runtime:** Route Handlers run in the **Node.js** runtime for Prisma (do **not** mark this route `edge` unless you use an officially supported adapter pattern).
6. **Environment:** `.env.example` documents **`DATABASE_URL`** (and any other vars). `.env.local` is gitignored; README explains how to run Postgres locally for development.
7. **Durability basis (FR-019):** README or dev notes state that data lives in Postgres—after todos exist (seed manually or via DB client), **restart app process** and confirm **GET** still returns persisted rows (document how to verify).
8. **Test infrastructure (from project start):** **Vitest** (or Jest if team standard) + **@testing-library/react** for unit/component tests; **Playwright** for E2E with **`playwright.config.ts`** and base URL. **`package.json` scripts** must include discoverable commands, e.g. `test` / `test:unit` / `test:e2e` (names may vary but must be **documented in README**). Add at least one **smoke** test: **GET `/api/todos`** returns **200** and `{ "todos": [] }` (integration test against dev server or **Request**-level handler test per stack). API contract checks may use **HTTP** in tests; **Postman** or other clients are **optional** for manual contract validation—**automated** tests are the source of truth for CI.

## Tasks / Subtasks

- [x] **Scaffold Next.js** (AC: #1)  
  - [x] Run `npx create-next-app@latest` with `--typescript --eslint --app --src-dir` (and Tailwind if matching architecture). Project root may be repo root or `todo-app/`—stay consistent with README.
- [x] **Install Prisma** (AC: #2, #3)  
  - [x] `prisma init`; configure **PostgreSQL** datasource via **`DATABASE_URL`**.  
  - [x] Add **`Todo`** model; run migration; generate client.
- [x] **`src/lib/db.ts` singleton** (AC: #3)  
  - [x] Follow Prisma Next.js singleton guidance (hot reload safe).
- [x] **Implement GET handler** (AC: #4, #5)  
  - [x] `src/app/api/todos/route.ts` — `export async function GET()` → `prisma.todo.findMany({ orderBy: { createdAt: 'asc' } })` (or agreed ordering); map dates to JSON-safe output.  
  - [x] Do **not** implement POST/PATCH/DELETE in this story.
- [x] **Env + docs** (AC: #6, #7)  
  - [x] `.env.example`, README section: Postgres via Docker one-liner, **Docker Compose DB-only**, or local install; example **`DATABASE_URL`**.  
  - [x] Note verification steps for persistence after restart.
- [x] **Test + QA from start** (AC: #8)  
  - [x] Install and configure **Vitest** + **@testing-library/react** (and **jsdom** / **@vitejs/plugin-react** if using Vite test runner pattern for Next).  
  - [x] Install **Playwright** + `npx playwright install` (browsers); add **`e2e/`** (or `tests/e2e/`) with minimal placeholder or skip until UI exists.  
  - [x] Add **`package.json` scripts** + README table: `test`, `test:unit`, `test:e2e` (or equivalent).  
  - [x] Add **one integration/smoke test** for **GET `/api/todos`** (empty list).  
  - [x] Optional: document **Postman** / **Insomnia** collection path for manual API checks—**secondary** to automated tests.

## Dev Notes

### Scope boundaries (do not do in 1.1)

- No **TanStack Query** or full **list UI** yet (Story 1.2+). Optional: placeholder `page.tsx` text is fine; **no** FR-008–FR-010 polish required here.
- No **POST `/api/todos`**, **`[id]`** routes, Zod validation for writes, or **health** route (Epic 2 / later stories).
- Full **`docker-compose`** for **web + db** is **Epic 2**—this story may use **DB-only** compose or local Postgres for dev.

### Architecture compliance

| Topic | Rule |
|-------|------|
| API path | **`/api/todos`** plural [Source: `_bmad-output/planning-artifacts/architecture.md` — Implementation Patterns] |
| List JSON | **`{ todos: [...] }`** [Source: architecture — Format Patterns] |
| Dates | **ISO strings** in JSON |
| DB | **PostgreSQL** + **Prisma** [Source: architecture — Core Architectural Decisions] |
| Files | **`src/app/api/todos/route.ts`**, **`src/lib/db.ts`**, **`prisma/schema.prisma`** [Source: architecture — Project Structure] |

### Technical requirements

- Use **Route Handlers** (`route.ts`), not legacy `pages/api`.
- **Prisma:** Pin versions in `package.json`; run **`npx prisma generate`** after schema changes. If the project adopts **Prisma 7+**, follow **current** Prisma docs for datasource URL location (some versions move URL to `prisma.config.ts`)—do not assume Prisma 5 layout without checking installed version.
- **Ordering:** Return todos in stable order (e.g. `createdAt` ascending) so UI and tests are deterministic.

### Testing (from project start)

- This story **establishes** the test stack (see **AC #8**). **Do not** defer all testing to Epic 2—**scaffold** Vitest + Playwright + `package.json` scripts here. **Epic 2** adds **CI enforcement** and broader E2E coverage, but **smoke** tests and **integration** tests for the list API start in **1.1**.

### Project structure notes

Greenfield repo: **no** existing `package.json` before this story—creating the Next app **is** the deliverable. If the repo root is **only** `_bmad-output` + docs, either initialize the app at **repository root** or in a subdirectory (e.g. `apps/web`) and document where commands run.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 1.1  
- Architecture: `_bmad-output/planning-artifacts/architecture.md` — Stack, patterns, directory tree  
- PRD: FR-014, FR-019 via `_bmad-output/planning-artifacts/prd.md`

## Dev Agent Record

### Agent Model Used

Cursor agent (Dev Story / DS workflow).

### Debug Log References

- Prisma 7.x failed schema validation (`url` moved out of `schema.prisma`); pinned **Prisma ORM 6.19.x** to keep standard `PrismaClient` + `DATABASE_URL` in schema per story.
- Host port **5432** was already bound; Compose maps Postgres to host **5433** (documented in `.env.example` and README).

### Completion Notes List

- Initial migration applied: `prisma/migrations/20260430152009_init`.
- Vitest smoke tests mock Prisma; Playwright hits a live dev server (defaults `DATABASE_URL` for Compose on 5433 in `playwright.config.ts`).
- Root `README.md` points to `web/README.md`.

### File List

- `web/package.json` — scripts, Prisma 6, postinstall generate  
- `web/prisma/schema.prisma`, `web/prisma/migrations/**`  
- `web/src/lib/db.ts`, `web/src/app/api/todos/route.ts`, `web/src/app/api/todos/route.test.ts`  
- `web/src/app/page.tsx` — minimal placeholder  
- `web/vitest.config.ts`, `web/playwright.config.ts`, `web/e2e/*.spec.ts`  
- `web/.env.example`, `web/docker-compose.yml`, `web/README.md`  
- `README.md` (repo root)  
- `.gitignore` — allow `!.env.example` (under `web/`)

---

**Story context:** Ultimate BMad Method story generation — prerequisites extracted from epics + architecture; greenfield assumed.
