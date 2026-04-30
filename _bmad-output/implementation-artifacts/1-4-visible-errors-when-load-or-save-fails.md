# Story 1.4: Visible errors when load or save fails

Status: done

## Story

As a **solo user**,  
I want **clear feedback when the network or API fails**,  
so that **failure is never silent (FR-010, FR-018).**

## Acceptance Criteria

1. **List fetch failure (FR-010):** When **GET `/api/todos`** fails (network error, **5xx**, or non-OK response), the main list area shows a **dedicated error state**—**not** the empty state and **not** a blank view. Include: **short explanation**, **distinguishable** from “no todos” (copy and/or role="alert" / `aria-live="polite"` for screen readers), and a **Retry** action that **refetches** the query.
2. **Mutation failures:** When **POST / PATCH / DELETE** fails, the user sees **visible failure feedback** (inline under the form, **banner**, or **toast**—pick one pattern and use it consistently for this story) with a **clear message**; do not **only** log to console. Failed mutations must **not** remove existing list items or imply success.
3. **API contract (FR-018):** All todo Route Handlers already return **4xx/5xx** with **`{ "error": { "message": string, … } }`** for failure paths. This story **verifies** end-to-end: **invalid body** → **400** with JSON; **unknown id** → **404**; **server error** path returns **5xx** + JSON when possible. **No** successful **200/201** for semantically invalid requests.
4. **Client parsing:** TanStack Query / `fetch` handlers should **parse** `error` JSON when present and surface **`message`** to the user (safe string; do not render raw HTML from API).
5. **Tests or documented QA:** At least **two** automated checks where possible: (a) **list** query error state **≠** empty state (RTL or integration); (b) **mutation** error surfaced (component or integration). README checklist acceptable only if tests cannot run in environment yet. Prefer **Vitest** + RTL.

## Tasks / Subtasks

- [x] **Query error UI** (AC: #1, #4)  
  - [x] Use `useQuery` **`isError`**, **`error`**, **`refetch`**; conditional render: **loading** | **error + Retry** | **empty** | **success list**.  
  - [x] Ensure empty state **only** when `status === 'success'` and `todos.length === 0`.
- [x] **Mutation error UI** (AC: #2, #4)  
  - [x] **`onError`** on create/update/delete mutations; display message from API body when `fetch` fails with JSON.  
  - [x] Map network failures to user-readable text (“Could not connect…”).
- [x] **API audit** (AC: #3)  
  - [x] Walk **`route.ts`** files; wrap unexpected failures in **try/catch** → **500** + **`{ error: { message } }`** (avoid leaking stack traces in JSON).
- [x] **Tests / docs** (AC: #5)  
  - [x] Add minimal test or extend existing; or README **QA** steps for simulating failure (e.g. stop API, wrong `DATABASE_URL`).

## Dev Notes

### Prerequisites

**Stories 1.1–1.3** implemented (full CRUD UI + API). This story is **UX + resilience** on top of existing flows.

### Architecture alignment

- **process Patterns:** Loading vs error vs empty must not be conflated [architecture — Implementation Patterns].  
- **Errors:** `{ error: { message, code?, details? } }` [architecture — Format Patterns].

### Anti-patterns

- Showing **empty list** on fetch error (must fix).  
- **Silent** mutation failure with optimistic UI that never rolls back.

### Out of scope

- **Story 1.5:** Full reload trust suite, keyboard polish, narrow viewport audit—may reuse **retry** patterns there.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 1.4  
- PRD: FR-010, FR-018  
- Architecture: `_bmad-output/planning-artifacts/architecture.md` — Process Patterns, Format Patterns

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent).

### Debug Log References

### Completion Notes List

- Shared **`fetchJson`** / **`fetchDelete`** parse `{ error.message }` safely; network errors mapped to readable copy.
- **`ListFetchError`** + **`MutationErrorBanner`** (alert + aria-live) cover list vs mutation failures; empty state only on successful fetch with zero todos.
- Route handlers return **`internalServerError()`** JSON for unexpected Prisma/runtime failures (GET/POST list route; PATCH not-found vs other errors on `[id]`).
- **`web/src/test/setup.ts`**: `afterEach` **cleanup** from RTL so component tests do not leak DOM between cases.
- **`web/README.md`**: QA steps to simulate list and mutation failures.
- **Post-review:** `NewTodoForm` wraps **`await onSubmit`** in **`try/catch`** so **`mutateAsync`** rejections are not unhandled; **`TodoDashboard`** uses **`mutate`** (not **`mutateAsync`**) for PATCH/DELETE row actions so list handlers do not surface floating rejections.

### File List

- `web/src/lib/api/http.ts` — `fetchJson`, `fetchDelete`, `expectOkJson`, error message helpers
- `web/src/lib/api/http.test.ts`
- `web/src/lib/api/route-errors.ts` — `internalServerError`
- `web/src/app/api/todos/route.ts`
- `web/src/app/api/todos/route.test.ts`
- `web/src/app/api/todos/[id]/route.ts`
- `web/src/app/api/todos/[id]/route.test.ts`
- `web/src/components/todos/TodoDashboard.tsx`
- `web/src/components/todos/NewTodoForm.tsx`
- `web/src/components/todos/NewTodoForm.test.tsx`
- `web/src/components/todos/ListFetchError.tsx`
- `web/src/components/todos/ListFetchError.test.tsx`
- `web/src/components/todos/MutationErrorBanner.tsx`
- `web/src/components/todos/MutationErrorBanner.test.tsx`
- `web/src/test/setup.ts`
- `web/README.md`
