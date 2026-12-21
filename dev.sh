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
python3 - "$PORT" <<'PY'
import http.server, sys

class Handler(http.server.SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        # Mirror GitHub Pages: pretty /vulnerabilities/<id> URLs fall back to 404.html.
        if code == 404 and self.path.split('?', 1)[0].startswith('/vulnerabilities/'):
            self.path = '/404.html'
            return self.do_GET()
        return super().send_error(code, message, explain)

http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), Handler).serve_forever()
PY
