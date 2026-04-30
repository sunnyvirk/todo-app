# Todo app (Next.js)

Full-stack app in **`web/`** — Next.js App Router, PostgreSQL + Prisma, Route Handlers under `/api/todos`.

## Primary path: full stack with Docker Compose (FR-020)

From the **repository root** or from **`web/`** (compose file lives in `web/`):

```bash
cd web
cp .env.example .env.local   # optional for host-side tools; compose sets DATABASE_URL for the web container
docker compose up --build
```

Open **http://localhost:3000**. On first start the **`web`** container runs **`prisma migrate deploy`** then **`next start`** (see `docker-entrypoint.sh`).

## Readiness: `GET /api/health` (FR-021)

After the app is listening (compose or **`npm run dev`** with DB up):

```bash
curl -sS http://localhost:3000/api/health
```

- **200** + `{ "status": "ok", "checks": { "database": true } }` — database probe succeeded.
- **503** + `{ "status": "unhealthy", "checks": { "database": false } }` — app responded but the database is not reachable (wait for Postgres, fix **`DATABASE_URL`**, or check **`docker compose logs -f db`**).

Use this before **Playwright** (`npm run test:e2e`) or manual UI checks so API routes that need Postgres are not failing for “DB not ready” reasons. The Playwright **`webServer`** runs **`next start`** on **3002** (see `playwright.config.ts`) — probe **`http://127.0.0.1:3002/api/health`** the same way when that server is up.

**CI-style pass/fail:** `curl -sf http://localhost:3000/api/health` exits **0** only when the endpoint returns **200**.

**Logs** (troubleshooting, NFR-INT-2):

```bash
docker compose logs -f db
docker compose logs -f web
docker compose logs -f      # all services
```

Stop: `docker compose down` (add `-v` to remove the Postgres volume).

---

## Local development (Node on host + Postgres in Docker)

Use this when you want **`next dev`** with hot reload instead of the production image.

**Prerequisites:** Node.js 20+, npm, Docker.

From **`web/`**:

```bash
npm install
cp .env.example .env.local    # uses postgres on host port 5433 (matches compose db mapping)
npm run dev:db
```

This brings up **only** the **`db`** service (`docker compose up -d db`), waits for Postgres, runs **`prisma migrate deploy`**, then **`next dev`** at **http://localhost:3000**.

If the database is **already** running and migrations are applied:

```bash
npm run dev
```

Do **not** run **`docker compose up`** without limiting to **`db`** while using **`npm run dev`** on the host — both would try to bind port **3000**.

---

## Environment

Copy `.env.example` to `.env.local` and adjust if needed:

```bash
cp .env.example .env.local
```

| Variable       | Purpose                                                                 |
|----------------|-------------------------------------------------------------------------|
| `DATABASE_URL` | PostgreSQL connection string for Prisma (host dev uses **127.0.0.1:5433**) |

---

## Database (PostgreSQL)

Compose maps Postgres to host port **5433** so it does not clash with a local Postgres on **5432**. The **in-compose** app uses **`db:5432`** on the Docker network (see `docker-compose.yml`).

Manual migrations when you only started **`db`**:

```bash
export DATABASE_URL="postgresql://todo:todo@127.0.0.1:5433/todo"
npx prisma migrate deploy
```

For local development with schema changes:

```bash
npx prisma migrate dev
```

---

## Scripts (`package.json`)

| Script              | Description                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| `npm run dev`       | Next.js dev server (`http://localhost:3000`) — expects DB reachable         |
| `npm run dev:db`    | **`db` service only** + migrate + `next dev`                              |
| `npm run build`     | `prisma generate` + production build                                        |
| `npm run start`     | Production server (after `build`)                                          |
| `npm run lint`      | ESLint                                                                      |
| `npm test`          | Vitest (`vitest run`)                                                      |
| `npm run test:unit` | Same as `npm test`                                                         |
| `npm run test:coverage` | Vitest with V8 coverage                                                |
| `npm run test:e2e`    | Playwright — runs **`npm run build`** then **`next start`** on **port 3002**; needs Postgres |
| `npm run test:e2e:a11y` | Playwright **axe** on `/` — **zero critical** violations (same server prerequisites) |

## CI (GitHub Actions)

Workflow: **`.github/workflows/ci.yml`** at the **repository root** (jobs use **`defaults.run.working-directory: web`**).

### Job `lint-test-coverage`

On **push** and **pull_request**: **`npm ci`** → **`npm run lint`** → **`npm run test:coverage`** (Vitest + **≥ 70%** lines/statements per **`vitest.config.ts`**).

### Job `e2e` (runs after `lint-test-coverage`)

- **Postgres 16** service (**`todo` / `todo` / `todo`**), host port **5432**, **`DATABASE_URL=postgresql://todo:todo@127.0.0.1:5432/todo`** (CI uses **5432**; local dev often uses **5433** — see **`.env.example`** / **`playwright.config.ts`** defaults).
- **`npx prisma migrate deploy`** then **`npx playwright install chromium --with-deps`** → **`npm run test:e2e`** (see **`playwright.config.ts`**: **`baseURL`** **3002**, **`webServer`** runs **`next start`** on **3002**).

Reproduce gates locally from **`web/`**:

```bash
npm ci
npm run lint
npm test              # Vitest without coverage (same suite CI runs under test:coverage)
npm run test:coverage # enforces ≥70% lines/statements (see vitest.config.ts)
```

With Postgres reachable at **`DATABASE_URL`** (match **`playwright.config.ts`** — default **`127.0.0.1:5433`** when using Compose):

```bash
npx playwright install chromium   # once per machine
npm run test:e2e
```

## Verifying durability (FR-019)

Data is stored in **PostgreSQL**, not in the Next.js process.

1. Start Postgres and run migrations (above).
2. `npm run dev`, insert a row into `todos` (e.g. Prisma Studio `npx prisma studio`, psql, or any SQL client).
3. Call `GET http://localhost:3000/api/todos` — you should see your row as JSON.
4. Stop `npm run dev` and start it again — `GET /api/todos` should still return the same data.

## Tests

- **Unit / API smoke:** Vitest mocks Prisma for `GET /api/todos` — `src/app/api/todos/route.test.ts`.
- **Compose config:** `src/lib/deployment/docker-compose.config.test.ts` asserts full-stack compose layout.
- **E2E:** Playwright — `e2e/` (`playwright.config.ts`: **`webServer`** on **3002**). **Path coverage (Epic 2.4):** **create** — `create-todo.spec.ts`; **complete + delete** — `toggle-delete.spec.ts`; **empty** — `empty-and-error-paths.spec.ts`; **error** (list + mutation) — same file; plus **reload**, **keyboard**, **narrow viewport**, **axe**, **home**, **api-todos**. Ensure Postgres is running and **`DATABASE_URL`** matches before **`npm run test:e2e`** (local default **5433** vs CI **5432**).

### Accessibility

- **Automated:** `@axe-core/playwright` runs on `/` via `npm run test:e2e` / `npm run test:e2e:a11y` — asserts **no critical** violations.
- **Motion:** `prefers-reduced-motion` is respected in `src/app/globals.css` for transitions/animations.
- **Manual keyboard spot-check:** Tab through **New task** → **Add** → list **checkbox** → **Delete**; use **Enter** to submit from the text field and **Space** on the checkbox.

Optional manual checks (Insomnia, curl, Postman) are secondary to automated tests.

## API validation

New todos (**POST `/api/todos`**) accept `{ "description": string }`. Description must be **non-empty** after trim and **at most 2000 characters** (see `src/lib/validation/todo.ts`). Oversize or empty payloads return **400** with `{ error: { message, code, details? } }`.

**PATCH `/api/todos/[id]`** — JSON body `{ "completed": boolean }`. **200** + `{ todo }`; **400** validation; **404** if id missing.

**DELETE `/api/todos/[id]`** — **204 No Content** on success (no JSON body); **404** if id missing.

Unexpected server failures return **500** with `{ "error": { "message", "code": "INTERNAL" } }` (no stack traces in JSON).

## Simulating errors (QA)

- **List / API down:** stop Postgres or set a bad `DATABASE_URL` in `.env.local`, reload the app — the list area should show **Couldn’t load your todos** and **Retry**, not the empty state.
- **Mutations:** with the app up, you can use browser DevTools to block `/api/todos` requests (Network → block URL pattern) and try **Add** / toggle / **Delete** — an **amber** alert should show the failure; the list should not disappear on a failed mutation alone.

## Debugging UI during development

Use **Chrome DevTools** (React component tree / Elements / Network tab for `/api/todos`) while iterating on the list and form — or Cursor’s browser tools if configured.

## HTTPS and shared networks (NFR-SEC-1)

This repo serves **HTTP** locally (`next dev` / `next start`). On **shared or production networks**, terminate **TLS** at your **reverse proxy**, **load balancer**, or **platform ingress** so browsers use **HTTPS**. Serve API and UI from origins that avoid **mixed content** (e.g. don’t load **`http://`** APIs from an **`https://`** page unless intentionally configured). Keep **secrets** server-side — **`DATABASE_URL`** belongs in env / secrets, not in client bundles (**`NEXT_PUBLIC_*`** only for truly public values).

## Stack notes

- Prisma is pinned to **v6** (`@prisma/client`, `prisma`) for the classic schema + `PrismaClient` import path. Prisma v7 introduces a different config and driver-adapter setup.
