# Story 1.2: Create todos and see them in the list

Status: done

## Story

As a **solo user**,  
I want **to add a todo and see every todo together after opening the app**,  
so that **I can manage tasks in one place (FR-001, FR-002, FR-015).**

## Acceptance Criteria

1. **POST `/api/todos`:** `src/app/api/todos/route.ts` adds **`export async function POST`**. Valid JSON body creates a todo (e.g. `{ "description": "…" }`). Returns **201** with **`{ "todo": { id, description, completed, createdAt } }`** (ISO `createdAt`). **Invalid** body (missing/empty description, oversize) → **400** with error JSON **`{ "error": { "message": string, "code"?: string, "details"?: unknown } }`** per architecture (**FR-015**, **FR-018** partial).
2. **Validation:** Server-side validation via **Zod** (or equivalent) in Route Handler or `src/lib/validation/todo.ts`—**max length** and **non-empty** rules for description; align with NFR-SEC-2/3 (untrusted text, abuse limits).
3. **List UI + data:** Home route (`src/app/page.tsx` and/or client children) shows **all todos** from **GET `/api/todos`** after load (**FR-002**). Uses **TanStack Query** (`@tanstack/react-query`) for **fetching** the list and **mutating** (create); invalidate or update cache after successful create (**architecture — Frontend Architecture**).
4. **Loading:** While the list query is pending, show a **distinct loading indication** (spinner, skeleton, or clear “Loading…” region)—not a silent blank content area (**FR-009**).
5. **Empty state:** When there are **zero** todos and not loading, show a **distinct empty state** (copy + optional illustration) that is **not** mistaken for an error (**FR-008**).
6. **Create in UI:** User can **submit a new todo** (form or input + button) with a **text description**; successful create appends to visible list per AC #3 (**FR-001**).
7. **No scope creep:** Do **not** implement **PATCH/DELETE**, **complete/uncomplete** UI, or **`/api/todos/[id]`** in this story—that is **Story 1.3**.
8. **QA integration (alongside implementation):** Add **integration tests** for **POST `/api/todos`** (success **201**, validation **400**, shape of `{ todo }`). Add **component tests** (Vitest + RTL) for **`NewTodoForm`** / **`TodoList`** or equivalent—**empty**, **loading**, and **with items** where feasible. Use **Chrome DevTools** (or Cursor browser tools) during development for layout/React inspection—**document** “debug workflow” one line in README optional.

## Tasks / Subtasks

- [x] **Dependencies** (AC: #3)  
  - [x] Add `@tanstack/react-query`, `zod`; wrap app with **`QueryClientProvider`** (client boundary—typically `src/app/providers.tsx` + import in `layout.tsx`).
- [x] **POST + validation** (AC: #1, #2)  
  - [x] Extend **`src/app/api/todos/route.ts`** with **POST**; parse JSON; Zod schema; **`prisma.todo.create`**; map errors to **400** + error envelope.  
  - [x] Keep **GET** behavior from Story 1.1 unchanged.
- [x] **Types** (AC: #1)  
  - [x] Shared types or inferred Prisma types for API responses; **camelCase** in JSON only.
- [x] **UI components** (AC: #3–#6)  
  - [x] Under **`src/components/todos/`**: e.g. **`TodoList`**, **`NewTodoForm`**, **`TodoEmptyState`** (names flexible—follow PascalCase).  
  - [x] **`useQuery`** for `GET /api/todos` (same-origin `fetch` or full URL in tests).  
  - [x] **`useMutation`** for **POST**; on success **invalidate** `['todos']` (or agreed query key) / optimistic optional.
- [x] **Page** (AC: #3–#5)  
  - [x] **`src/app/page.tsx`**: compose providers if needed; render list + form; ensure **loading** and **empty** branches are visually distinct.
- [x] **Tests / QA** (AC: #8)  
  - [x] **API integration:** tests for POST success + invalid body (parallel to building Route Handler).  
  - [x] **Component tests:** form submit + list renders todos (mock fetch or MSW if used).  
  - [x] Extend manual checklist or E2E stub from 1.1 as needed.

## Dev Notes

### Prerequisites (Story 1.1)

This story **assumes** Story **1.1** is implemented: Next.js app, **Prisma**, **`Todo`** model, **`GET /api/todos`**, **`src/lib/db.ts`**. If GET contract differs, align POST list refresh with the **same** `{ "todos": [...] }` shape.

[Source: `_bmad-output/implementation-artifacts/1-1-foundation-database-prisma-and-list-todos-api.md`]

### Architecture compliance

| Topic | Rule |
|-------|------|
| API | **POST** same resource collection **`/api/todos`** [architecture — API & Communication] |
| Success body | **Single:** `{ "todo": { … } }` for create [architecture — Format Patterns] |
| Errors | **`{ error: { message, code?, details? } }`** [architecture — Format Patterns] |
| Client data | **TanStack Query** for server state [architecture — Frontend Architecture] |
| Boundaries | **No Prisma** in client components—only **fetch** to Route Handlers [architecture — Architectural Boundaries] |

### Implementation hints

- **Client components:** Any file using `useQuery` / `useMutation` needs **`'use client'`** or be imported from a client parent.
- **Description limits:** Pick a max length (e.g. 500–2000 chars) and enforce in Zod + optional Prisma `@db.VarChar(n)` or `Text`—document in README.
- **Accessibility (baseline):** Form should have **associated label**; submit button **keyboard** activatable—full WCAG pass is **Story 1.5**, but do not ship an inaccessible-only-pointer form here.

### Out of scope (explicit)

- Toggle complete, delete, **PATCH**, **DELETE**, **`[id]`** routes beyond what POST needs internally.
- Polished **error** UI for failed fetch/create (**FR-010** full screen vs empty)—**Story 1.4**; this story may show minimal mutation error if trivial.

### QA integration (your component model)

| Track | This story |
|-------|------------|
| **Backend** | Integration tests for **POST** + contract validation as endpoints ship. |
| **Frontend** | Component tests for form + list; DevTools while building. |
| **E2E** | Full journeys expanded in **1.5** / **Epic 2**—optional **one** Playwright happy-path here only if infrastructure from **1.1** is ready. |

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 1.2  
- Architecture: `_bmad-output/planning-artifacts/architecture.md` — Patterns, structure, TanStack Query  
- PRD: FR-001, FR-002, FR-008, FR-009, FR-015, FR-018 (partial)

## Dev Agent Record

### Agent Model Used

Cursor agent (Dev Story / DS workflow).

### Debug Log References

- Playwright: Next.js 16 allows only one **`next dev`** per project dir — E2E now uses **`npm run build && next start -p 3002`** with `baseURL` port **3002**. Prisma needs **`DATABASE_URL`** on that server (see `playwright.config.ts`).
- Vitest: component tests use **`@vitest-environment jsdom`** per file; `vitest.config.ts` excludes from Next `tsconfig` typecheck.

### Completion Notes List

- TanStack Query keys: **`["todos"]`**; mutation invalidates list after create.
- Zod: **`TODO_DESCRIPTION_MAX` = 2000**; README documents API limits.

### File List

- `web/package.json` — `@tanstack/react-query`, `zod`  
- `web/src/app/providers.tsx`, `web/src/app/layout.tsx`, `web/src/app/page.tsx`  
- `web/src/app/api/todos/route.ts`, `route.test.ts`  
- `web/src/lib/validation/todo.ts`, `todo.test.ts`, `web/src/lib/types/todo.ts`  
- `web/src/components/todos/TodoDashboard.tsx`, `NewTodoForm.tsx`, `TodoList.tsx`, `TodoEmptyState.tsx`, `*.test.tsx`  
- `web/vitest.config.ts`, `web/tsconfig.json`, `web/playwright.config.ts`, `web/e2e/create-todo.spec.ts`  
- `web/README.md`
