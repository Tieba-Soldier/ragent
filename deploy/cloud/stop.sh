#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ -f .env ]]; then
  docker compose --env-file .env down
else
  docker compose down
fi
