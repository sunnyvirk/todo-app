# Story 1.3: Complete, uncomplete, delete, and tell states apart

Status: done

## Story

As a **solo user**,  
I want **to mark todos complete or active, delete them, and see creation time**,  
so that **I can manage completion state clearly (FR-003, FR-004, FR-005, FR-006, FR-007, FR-016, FR-017).**

## Acceptance Criteria

1. **`/api/todos/[id]` Route Handlers:** Add **`src/app/api/todos/[id]/route.ts`** with:
   - **PATCH** — body sets completion state, e.g. **`{ "completed": true | false }`** (Zod-validated). Updates row; returns **200** with **`{ "todo": { … } }`** (full todo, ISO `createdAt`). Unknown `id` → **404** + error JSON. Malformed body → **400** (**FR-016**).
   - **DELETE** — removes todo. **204** No Content (preferred) or **200** with agreed contract; document choice in code/README. Unknown `id` → **404** (**FR-017**).
2. **UI — complete / uncomplete:** Each row has a **clear control** (e.g. checkbox, “Mark complete” / “Mark active”) wiring to **PATCH**; **completed** todos are **visually distinct** from active (typography, strikethrough, section, or badge) per **FR-007**. Toggling **uncomplete** works per **FR-004**.
3. **UI — delete:** Each row has a **delete** action (button with **accessible name**); on success, item **disappears** from the list and query cache updates (**FR-005**).
4. **Created time (FR-006):** Every visible todo row shows **when it was created** (formatted local time or relative + tooltip—keep **accessible**; not time-only by color).
5. **Client:** **TanStack Query** **useMutation** for **PATCH** and **DELETE**; **invalidate** `['todos']` (or your query key) on success; optimistic updates **optional** but must not leave UI inconsistent on error.
6. **No new scope:** Do **not** build full **FR-010** / global error UX here (Story **1.4**). Basic **try/catch** or mutation `onError` with minimal feedback is fine. Do **not** add features outside CRUD state management.
7. **QA integration:** Add **integration tests** for **`PATCH`** / **`DELETE`** `/api/todos/[id]`** (success, **404**, invalid body). Add **component tests** for **`TodoItem`** (toggle, delete, visible **createdAt**). Optionally validate contracts with **HTTP** tools—automated tests remain mandatory.

## Tasks / Subtasks

- [x] **API** (AC: #1)  
  - [x] Create **`src/app/api/todos/[id]/route.ts`** — `PATCH`, `DELETE`; **`params` / `context`** per Next.js App Router version in use.  
  - [x] Zod schema for PATCH body; Prisma **`update`** / **`delete`**; return shapes match architecture (**camelCase** JSON).
- [x] **List item UI** (AC: #2–#4)  
  - [x] **`TodoItem`** (or equivalent): show **description**, **createdAt** label, **completed** styling, **toggle**, **delete**.  
  - [x] Ensure **keyboard** operable controls (baseline for **FR-012**; hardening in 1.5).
- [x] **Wire mutations** (AC: #5)  
  - [x] Patch/delete mutations with stable **`todoId`**; refetch or cache update after success.
- [x] **Verification + tests** (AC: #7)  
  - [x] Manual or automated: create → complete → uncomplete → delete; **404** on bad id.  
  - [x] Integration tests for **`[id]`** routes; RTL tests for row interactions.

## Dev Notes

### Prerequisites

Assumes **Story 1.1** (GET list, Prisma) and **Story 1.2** (POST create, list UI, TanStack Query) exist. Extend **`TodoList` / `TodoItem`** from 1.2 rather than duplicating patterns.

[Source: `_bmad-output/implementation-artifacts/1-2-create-todos-and-see-them-in-the-list.md`]

### Architecture compliance

| Topic | Rule |
|-------|------|
| Paths | **`/api/todos/[id]`** dynamic segment [architecture — Project Structure] |
| JSON | **camelCase**; dates **ISO** in API [architecture — Format Patterns] |
| Errors | **`{ error: { message, … } }`** for 4xx [architecture] |
| Boundaries | Route Handlers only for HTTP; **no Prisma in client** |

### Technical notes

- **Dynamic route:** In Next **15+**, `params` may be a **Promise**—await per current Next.js docs for your version.
- **DELETE 204:** No JSON body; clients should handle empty response.
- **Accessibility:** Delete button needs **`aria-label`** or visible text; checkbox tied to label for screen readers.
- **Ordering:** Keep same list ordering as GET (e.g. `createdAt` asc) unless product asks otherwise.

### Out of scope

- **Story 1.4:** Dedicated error states for failed fetch/mutations.  
- **Story 1.5:** Full reload trust + viewport/a11y audit.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 1.3  
- Architecture: `_bmad-output/planning-artifacts/architecture.md`  
- PRD: FR-003–FR-007, FR-016, FR-017

## Dev Agent Record

### Agent Model Used

Cursor agent (Dev Story / DS workflow).

### Debug Log References

- Next **16** route handlers: `params` is a **Promise** — `await segmentContext.params` in `[id]/route.ts`.
- **DELETE** returns **204**; Playwright `request` + client `fetch` must not call `res.json()` on 204.
- E2E: `api-todos` no longer assumes an empty list (parallel tests / DB state). **create-todo** uses a unique label to avoid strict-mode duplicate text.

### Completion Notes List

- `Prisma.PrismaClientKnownRequestError` **P2025** mapped to **404** for PATCH/DELETE.
- `TodoItem` uses `<time dateTime={ISO}>` + local formatted label for **FR-006**.

### File List

- `web/src/app/api/todos/[id]/route.ts`, `route.test.ts`  
- `web/src/lib/validation/todo.ts`, `todo.test.ts` (patch schema)  
- `web/src/components/todos/TodoItem.tsx`, `TodoItem.test.tsx`  
- `web/src/components/todos/TodoList.tsx`, `TodoList.test.tsx`  
- `web/src/components/todos/TodoDashboard.tsx`  
- `web/e2e/toggle-delete.spec.ts`, `api-todos.spec.ts`, `create-todo.spec.ts`  
- `web/README.md`
