# AI integration log — BMAD ↔ implementation

## Purpose

This file satisfies course expectations that graders can see **how specifications drove the build**. It describes **which BMAD artifacts live where**, how **story-driven development** was organized in this repo, and where to find **concrete outputs** (without relying on private chat transcripts).

For rubric alignment (tests, Docker, quality gates), see **[course-rubric-mapping.md](course-rubric-mapping.md)**.

---

## BMAD artifact map

| Role | Location |
|------|----------|
| Product requirements | `_bmad-output/planning-artifacts/prd.md` |
| Architecture decisions | `_bmad-output/planning-artifacts/architecture.md` |
| Epic / story breakdown & QA narrative | `_bmad-output/planning-artifacts/epics.md` |
| Sprint & story lifecycle | `_bmad-output/implementation-artifacts/sprint-status.yaml` |
| Per-story specs (tasks, ACs, dev notes, review) | `_bmad-output/implementation-artifacts/*.md` (e.g. `1-1-*.md`, `2-3-*.md`) |
| BMAD installer config | `_bmad/bmm/config.yaml` |

Planning artifacts **inform** what gets built; implementation artifacts **track** what shipped per story.

---

## Workflow pattern used in this project

Work followed the **BMad Method** skills wired in-repo (see `_bmad/_config/bmad-help.csv` for the catalog):

1. **Planning** — PRD, architecture, and epics/stories live under `_bmad-output/planning-artifacts/`.
2. **Story preparation** — **`create-story`**: produces a story file under `_bmad-output/implementation-artifacts/` and moves that story from **`backlog`** → **`ready-for-dev`** in **`sprint-status.yaml`**.
3. **Implementation** — **`dev-story`**: implement tasks in the story file; update **Status** → **`review`** when complete; sync **`sprint-status.yaml`**.
4. **Review** — **`code-review`**: adversarial / acceptance-style review; story → **`done`** when accepted.

Status meanings are documented in comments at the top of **`sprint-status.yaml`**.

---

## Epic traces (concrete repo outcomes)

These links ground “specs drove the build” in files graders can open:

| Epic / theme | Examples of artifact ↔ code |
|----------------|------------------------------|
| **Epic 1** — Trustworthy todo UX | Story files `1-1-*.md` … `1-5-*.md`; API under `web/src/app/api/todos/`; UI under `web/src/components/todos/`; Playwright under `web/e2e/`. |
| **Epic 2** — Runnable MVP | **2.1** Compose + README (`web/docker-compose.yml`, `web/README.md`); **2.2** `GET /api/health`; **2.3** `.github/workflows/ci.yml` + `web/vitest.config.ts` thresholds; **2.4** E2E job + `web/e2e/` path coverage; **2.5** BMAD traceability (`docs/ai-integration-log.md`, root `README.md`, HTTPS note in `web/README.md`). |

CI pipeline: **`.github/workflows/ci.yml`** — lint, Vitest coverage gate, then Postgres-backed Playwright.

---

## AI tooling note

Implementation work was steered by **story files** (tasks, ACs, file lists) rather than ad hoc prompts alone. That keeps changes **traceable** to `_bmad-output/implementation-artifacts/` and to **`epics.md`** acceptance criteria.

---

## Related docs

| Document | Use |
|----------|-----|
| [implementation-plan.md](implementation-plan.md) | Step-by-step coursework checklist |
| [course-rubric-mapping.md](course-rubric-mapping.md) | Rubric rows ↔ BMAD stories |
| [../web/README.md](../web/README.md) | How to run, test, and deploy locally |
