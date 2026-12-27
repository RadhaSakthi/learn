#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <GOOGLE_OAUTH_WEB_CLIENT_ID>"
  echo "Example: $0 1234567890-abc123.apps.googleusercontent.com"
  exit 1
fi

CLIENT_ID="$1"
if [[ "$CLIENT_ID" != *.apps.googleusercontent.com ]]; then
  echo "Error: Google OAuth Web Client ID should end with .apps.googleusercontent.com"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GOOGLE_CLIENT_ID="$CLIENT_ID" "$ROOT_DIR/scripts/deploy.sh"
