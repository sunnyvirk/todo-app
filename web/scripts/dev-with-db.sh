#!/usr/bin/env bash
# Start only Postgres (Docker), wait until ready, apply migrations, run Next.js dev server.
# Use `docker compose up --build` (full stack) when you want the app in containers instead.
set -euo pipefail
cd "$(dirname "$0")/.."

export DATABASE_URL="${DATABASE_URL:-postgresql://todo:todo@127.0.0.1:5433/todo}"

docker compose up -d db

echo "Waiting for Postgres..."
until docker compose exec -T db pg_isready -U todo -d todo >/dev/null 2>&1; do
  sleep 0.5
done

npx prisma migrate deploy
exec npm run dev
