# Story 1.5: Trust after reload, keyboard, and narrow layouts

Status: done

## Story

As a **solo user**,  
I want **the same todos after reload and usable flows on keyboard and phone-sized screens**,  
so that **I trust the app and can use it anywhere (FR-011, FR-012, FR-013; NFR-A11Y core).**

## Acceptance Criteria

1. **Reload trust (FR-011):** With **Postgres** running and **todos** in the DB, after a **full browser reload** (F5 / hard reload), the **same todos** appear in the list as before reload (order and content), under normal operation. **Prove** with: (a) **Playwright** or other E2E **one** test that creates data, reloads, asserts list; or (b) **documented manual script** in README with exact steps if E2E not yet in repo (Epic 2 will expand E2E—this story should still add a **concrete** check).
2. **Keyboard (FR-012, NFR-A11Y-2):** **Primary flows**—open app, **add** todo, **toggle** complete, **delete**—are completable **without pointer-only** interaction: **Tab** reaches add field, submit, toggles, delete; **Enter/Space** activate buttons/checkboxes; **focus order** follows visual reading order; **focus visible** (browser default or explicit ring—do not `outline: none` without replacement).
3. **Narrow viewport (FR-013):** At **~320px** width (Playwright viewport or browser responsive mode), **primary controls** (add form, list actions) remain **visible and usable**—no **horizontal scroll** required for core actions; text does not overflow off-screen without wrap.
4. **Reduced motion (NFR-A11Y-3):** Non-essential motion respects **`prefers-reduced-motion`** if animations exist (or confirm none).
5. **Automated a11y baseline (NFR-A11Y-4 alignment):** Add **`@axe-core/playwright`** (or **eslint-plugin-jsx-a11y** + tests, or **Lighthouse CI** slice)—run on **`/`** (and `/api` excluded); **zero critical** axe violations on agreed route(s). Document command in README or npm script.
6. **Do not regress:** Stories **1.1–1.4** behaviors (CRUD, errors) remain intact.

## Tasks / Subtasks

- [x] **E2E or manual proof for FR-011** (AC: #1)  
  - [x] Minimal Playwright: seed via UI → reload → expect text/count; or README checklist with screenshots optional.
- [x] **Keyboard audit** (AC: #2)  
  - [x] Fix focus traps, `tabIndex` abuse, missing labels; ensure delete/toggle have names.
- [x] **Responsive CSS** (AC: #3)  
  - [x] Tailwind breakpoints / flex-wrap; test **320px**.
- [x] **`prefers-reduced-motion`** (AC: #4)  
  - [x] CSS media query if transitions exist.
- [x] **Axe / lint a11y** (AC: #5)  
  - [x] Wire script; fail CI or local on critical issues if CI exists.

## Dev Notes

### Prerequisites

**Epic 1 stories 1.1–1.4** should be **implemented** so this story is **polish + verification**, not feature add.

### Architecture / PRD alignment

- **FR-011, FR-012, FR-013** [PRD]  
- **NFR-A11Y-1–4** [PRD — Accessibility]  
- **WCAG 2.1 AA** target on primary flows [architecture]

### Testing strategy

- **E2E component (your plan):** Expand **Playwright** coverage here: **create**, **complete**, **delete**, **empty state**, **error handling** (align with Story **1.4** patterns)—minimum **one** reload test (**FR-011**) plus journey coverage toward PRD **≥5** scenarios (**Epic 2** tightens CI). Use **Playwright** browser automation (or Cursor MCP browser tools during authoring—**Playwright** remains the repeatable artifact).

### QA integration summary

| Component | Implementation task | QA |
|-----------|----------------------|-----|
| Project setup | Structure + scripts | Done in **1.1** (Vitest + Playwright + `package.json`). |
| Backend | CRUD API | Integration tests **per endpoint** in **1.1–1.3** as built. |
| Frontend | UI + state | Component tests **as components** ship (**1.2–1.4**). |
| E2E | User journeys | **1.5** + **Epic 2** expand Playwright to full gates. |

### Epic 1 closure

After this story is **done**, consider **`epic-1-retrospective`** in `sprint-status.yaml` and marking **`epic-1: done`** when all Story **1.1–1.5** are **`done`**.

### References

- Epics: `_bmad-output/planning-artifacts/epics.md` — Story 1.5  
- PRD: Success criteria (accessibility, E2E counts—full suite may land in Epic 2)

## Dev Agent Record

### Agent Model Used

Composer (Cursor agent).

### Debug Log References

### Completion Notes List

- **E2E:** `e2e/reload-trust.spec.ts` (FR-011); `e2e/narrow-viewport.spec.ts` at **320×640** (FR-013); `e2e/keyboard-flow.spec.ts` (**Enter** submit, **Space** on scoped checkbox after PATCH settles).
- **Axe:** `@axe-core/playwright` + `e2e/a11y-axe.spec.ts`; **`npm run test:e2e:a11y`**; README § Accessibility.
- **Focus visible:** `focus-visible:ring` on **NewTodoForm** input/button, **TodoItem** delete, **ListFetchError** Retry; **`min-w-0`** on dashboard `<main>`.
- **`prefers-reduced-motion`:** global snippet in `globals.css`.
- **MutationErrorBanner:** `aria-live="polite"` for parity with list errors.

### File List

- `web/package.json` — devDependency `@axe-core/playwright`, script `test:e2e:a11y`
- `web/e2e/reload-trust.spec.ts`
- `web/e2e/narrow-viewport.spec.ts`
- `web/e2e/a11y-axe.spec.ts`
- `web/e2e/keyboard-flow.spec.ts`
- `web/README.md`
- `web/src/app/globals.css`
- `web/src/components/todos/TodoDashboard.tsx`
- `web/src/components/todos/NewTodoForm.tsx`
- `web/src/components/todos/TodoItem.tsx`
- `web/src/components/todos/ListFetchError.tsx`
- `web/src/components/todos/MutationErrorBanner.tsx`
