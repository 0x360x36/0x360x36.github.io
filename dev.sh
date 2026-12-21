#!/usr/bin/env bash
# Static site, no build step: serve the repo root.
set -euo pipefail
cd "$(dirname "$0")"

# The live page discovers vulnerabilities/*.md through the GitHub API; locally
# there is no directory index, so generate the list for the dev server.
python3 - <<'PY'
import glob, json, os
files = sorted(os.path.basename(p) for p in glob.glob('vulnerabilities/*.md'))
with open('vulnerabilities/index.json', 'w', encoding='utf-8') as fh:
    json.dump(files, fh)
PY
trap 'rm -f vulnerabilities/index.json' EXIT

PORT="${1:-8000}"
echo "dev: http://localhost:$PORT"
python3 -m http.server "$PORT" --bind 127.0.0.1
