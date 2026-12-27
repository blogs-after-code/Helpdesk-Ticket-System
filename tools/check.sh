#!/usr/bin/env bash
# Health check. Run from anywhere: bash tools/check.sh
cd "$(dirname "$0")/.." || exit 1
fail=0; warn=0
ok()   { echo "  [OK]   $1"; }
bad()  { echo "  [FAIL] $1"; fail=$((fail+1)); }
note() { echo "  [SKIP] $1"; warn=$((warn+1)); }
run()  { local label="$1"; shift; local out; if out=$("$@" 2>&1); then ok "$label"; else bad "$label"; echo "$out" | tail -n 15; fi; }

echo "== Tools"
for c in git node npm zip; do
  command -v "$c" >/dev/null && ok "$c" || bad "$c is not installed"
done
if command -v node >/dev/null; then
  major=$(node -p 'process.versions.node.split(".")[0]')
  [ "$major" -ge 20 ] && ok "Node $major" || bad "Node 20 or newer is needed (found $major)"
fi

echo "== Project files"
for f in AGENTS.md PRD.md PHASES.md skills/frontend.md skills/backend.md skills/database.md skills/aiml.md skills/x.md; do
  [ -f "$f" ] && ok "$f" || bad "$f is missing"
done

echo "== Safety"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  tracked=$(git ls-files | grep -E '(^|/)\.env($|\.)' | grep -v '\.env\.example$')
  [ -z "$tracked" ] && ok "No .env file tracked by git" || bad "Tracked by git: $tracked"
else
  note "Not a git repository yet (run: git init)"
fi
marks=$(grep -rnE '^(<<<<<<<|>>>>>>>) ' src --exclude-dir=node_modules 2>/dev/null)
[ -z "$marks" ] && ok "No merge conflict markers" || bad "Merge conflict markers in src"

echo "== Node apps"
found=0
for app in src/client src/server; do
  [ -f "$app/package.json" ] || continue
  found=1
  if [ ! -d "$app/node_modules" ]; then bad "$app: run npm install"; continue; fi
  has() { node -e 'process.exit(require("./'"$app"'/package.json").scripts?.[process.argv[1]] ? 0 : 1)' "$1"; }
  for s in lint test build; do
    if has "$s"; then run "$app: npm run $s" env CI=true npm --prefix "$app" run "$s"; else note "$app: no $s script"; fi
  done
done
[ "$found" = 1 ] || note "No app code in src yet"

if [ -f src/extractor/main.py ]; then
  echo "== Python service"
  PY=python3; [ -x src/extractor/.venv/bin/python ] && PY=src/extractor/.venv/bin/python
  run "extractor: syntax" "$PY" -c 'import ast,pathlib; [ast.parse(p.read_text()) for p in pathlib.Path("src/extractor").glob("*.py")]'
  if "$PY" -m pytest --version >/dev/null 2>&1; then run "extractor: tests" "$PY" -m pytest -q src/extractor; else note "pytest not installed"; fi
fi

echo "== Running services (only if started)"
ping() {
  if curl -fs --max-time 3 "$2" >/dev/null 2>&1; then ok "$1 is responding"; else note "$1 not running at $2"; fi
}
ping "API" "${API_HEALTH_URL:-http://localhost:5000/api/health}"
[ -d src/extractor ] && ping "Extractor" "${EXTRACTOR_HEALTH_URL:-http://localhost:8000/health}"

echo
echo "Failed: $fail   Skipped: $warn"
[ "$fail" -eq 0 ]
