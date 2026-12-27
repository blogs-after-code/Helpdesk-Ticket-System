#!/usr/bin/env bash
# Makes a clean zip to share. Run from anywhere: bash tools/handoff.sh
set -euo pipefail
cd "$(dirname "$0")/.."
command -v zip >/dev/null || { echo "Install zip first: sudo apt install zip"; exit 1; }

name=$(basename "$PWD")
mkdir -p handoff
out="handoff/${name}-$(date +%Y%m%d-%H%M%S).zip"
list=$(mktemp); trap 'rm -f "$list"' EXIT

find . \( -type d \( -name node_modules -o -name .git -o -name dist -o -name build \
        -o -name coverage -o -name .venv -o -name venv -o -name __pycache__ \
        -o -name .pytest_cache -o -name .vercel -o -name uploads -o -name handoff \) -prune \) -o \
  \( -type f ! \( -name '.env' -o -name '.env.*' -o -name '*.env' -o -name '*.log' -o -name '*.zip' \
        -o -name '*.pem' -o -name '*.key' -o -name '*.dump' -o -name '*.pyc' -o -name '.DS_Store' \) -print \) \
  -o \( -type f -name '.env.example' -print \) | sort > "$list"

# Stop if something that looks like a secret is in a file we would share
hits=$(tr '\n' '\0' < "$list" | xargs -0 grep -lIE \
  '(mongodb(\+srv)?|postgres(ql)?)://[^/ :"]+:[^@ "]+@|BEGIN [A-Z ]*PRIVATE KEY|(JWT_SECRET|SERVICE_KEY)=[A-Za-z0-9_+/=-]{8,}' \
  2>/dev/null || true)
if [ -n "$hits" ]; then
  echo "Possible secret found. No zip made. Check these files:"
  echo "$hits"
  exit 1
fi

zip -q "$out" -@ < "$list"
echo "Created $out ($(wc -l < "$list") files)"
echo "The secret check is basic. Look inside before sharing: unzip -l \"$out\""
