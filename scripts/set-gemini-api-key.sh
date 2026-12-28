#!/usr/bin/env bash
set -euo pipefail

APP_REGION="${APP_REGION:-us-east-2}"
GEMINI_KEY_PARAM="${GEMINI_KEY_PARAM:-/radhasakthi/learn/gemini-api-key}"

if [[ $# -lt 1 ]]; then
  echo "Usage:"
  echo "  $0 --file <path-to-key-file>"
  echo "  $0 <GEMINI_API_KEY>"
  exit 1
fi

RAW_KEY=""
if [[ "$1" == "--file" ]]; then
  if [[ $# -ne 2 || ! -f "$2" ]]; then
    echo "Error: key file not found: ${2:-<missing>}"
    exit 1
  fi
  RAW_KEY="$(python3 - "$2" <<'PYEOF'
import re, sys
raw = open(sys.argv[1], encoding="utf-8").read().strip()
# Handle optional KEY=VALUE or quoted key lines
lines = [ln.strip() for ln in raw.splitlines() if ln.strip() and not ln.strip().startswith("#")]
val = lines[0] if lines else ""
if "=" in val:
    val = val.split("=", 1)[1].strip()
val = val.strip("\"' ")
print(val, end="")
PYEOF
)"
else
  RAW_KEY="$(printf '%s' "$1" | tr -d '[:space:]')"
fi

if [[ -z "$RAW_KEY" ]]; then
  echo "Error: Gemini API key is empty."
  exit 1
fi

aws ssm put-parameter \
  --region "$APP_REGION" \
  --name "$GEMINI_KEY_PARAM" \
  --type SecureString \
  --overwrite \
  --value "$RAW_KEY" \
  --description "Google Gemini API key for Radhasakthi Learning Hub AI Tutor" >/dev/null

unset RAW_KEY
echo "✅ Stored Gemini API key securely in AWS SSM Parameter Store ($GEMINI_KEY_PARAM in $APP_REGION)."
