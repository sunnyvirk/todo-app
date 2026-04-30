#!/bin/sh
set -e
npx prisma migrate deploy
exec npx next start -H 0.0.0.0 -p 3000
