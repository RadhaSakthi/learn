#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <slug> \"<Display Name>\" [\"<Subject>\"] [\"<Emoji>\"]"
  echo "Example: $0 physics \"AP Physics 1 Study Hub\" \"Physics\" \"⚡\""
  exit 1
fi

SLUG="$(echo "$1" | tr '[:upper:]' '[:lower:]')"
NAME="$2"
SUBJECT="${3:-$NAME}"
ICON="${4:-📘}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT_DIR/web/$SLUG"

if [[ ! "$SLUG" =~ ^[a-z0-9][a-z0-9_-]{0,30}$ ]]; then
  echo "Error: slug must match ^[a-z0-9][a-z0-9_-]{0,30}$"
  exit 1
fi

mkdir -p "$APP_DIR"
if [[ -f "$APP_DIR/index.html" ]]; then
  echo "Error: $APP_DIR/index.html already exists."
  exit 1
fi

cat > "$APP_DIR/index.html" <<HTMLEOF
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${NAME}</title>
  <link rel="stylesheet" href="/shared/platform.css" />
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f4f6fb; color: #0f172a; }
    .shell { max-width: 640px; margin: 24px auto; padding: 0 16px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; }
  </style>
</head>
<body>
  <main class="shell">
    <div class="card">
      <h1>${ICON} ${NAME}</h1>
      <p id="welcome">Loading...</p>
      <label style="display:flex; gap:8px; align-items:center; margin-top:12px;">
        <input type="checkbox" id="sample-check" /> Sample Unit 1 Topic Mastered
      </label>
    </div>
  </main>
  <script src="/shared/config.js"></script>
  <script src="/shared/platform.js"></script>
  <script>
    let state = { sampleDone: false };
    LearnPlatform.init({
      appId: "${SLUG}",
      appTitle: "${NAME}",
      appIcon: "${ICON}",
      compactBar: true,
      onReady: ({ user, cloudState }) => {
        if (cloudState) state = Object.assign(state, cloudState);
        document.getElementById("welcome").textContent = "Signed in as " + (user.name || user.email);
        const cb = document.getElementById("sample-check");
        cb.checked = !!state.sampleDone;
        cb.addEventListener("change", () => {
          state.sampleDone = cb.checked;
          LearnPlatform.saveProgress(state, {
            completionPct: state.sampleDone ? 100 : 0,
            masteredCount: state.sampleDone ? 1 : 0,
            totalCount: 1,
            streakDays: 1,
            lastStudiedAt: new Date().toISOString()
          });
        });
      }
    });
  </script>
</body>
</html>
HTMLEOF

python3 - "$ROOT_DIR/web/apps.json" "$SLUG" "$NAME" "$SUBJECT" "$ICON" <<'PYEOF'
import json, sys
path, slug, name, subject, icon = sys.argv[1:]
with open(path, "r", encoding="utf-8") as f:
    data = json.load(f)
apps = data.get("apps", [])
updated = False
for a in apps:
    if a.get("id") == slug:
        a.update({"name": name, "subject": subject, "path": f"/{slug}/", "icon": icon, "status": "live"})
        updated = True
if not updated:
    apps.append({
        "id": slug,
        "name": name,
        "subject": subject,
        "subtitle": f"Interactive {subject} study hub with automatic cross-device sync.",
        "path": f"/{slug}/",
        "icon": icon,
        "accent": "#2563eb",
        "status": "live"
    })
data["apps"] = apps
with open(path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)
    f.write("\n")
PYEOF

echo "✅ Created $APP_DIR/index.html and registered '$SLUG' in web/apps.json."
echo "Run ./scripts/deploy.sh to publish https://learn.radhasakthi.com/${SLUG}/"
