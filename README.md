# todo-app

BMAD-driven todo application. Specifications live under **`_bmad-output/`** (planning + implementation artifacts); the runnable Next.js app is in **`web/`**.

## Clone and run

```bash
git clone <repository-url> todo-app
cd todo-app
cd web && docker compose up --build
```

Open **http://localhost:3000**. Readiness check: **`GET /api/health`** — see [`web/README.md`](web/README.md) for env vars (**`DATABASE_URL`**), Compose vs local dev, CI, and tests.

## How BMAD drove this build

- **Planning:** `_bmad-output/planning-artifacts/` — PRD, architecture, epics.  
- **Stories & sprint:** `_bmad-output/implementation-artifacts/` — per-story specs and **`sprint-status.yaml`**.  
- **Narrative for graders:** [`docs/ai-integration-log.md`](docs/ai-integration-log.md).
