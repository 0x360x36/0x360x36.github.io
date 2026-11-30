#!/usr/bin/env bash
# Static site, no build step: serve the repo root.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8000}"
echo "dev: http://localhost:$PORT"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
