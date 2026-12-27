# Walkthrough — Radhasakthi Multi-App Learning Platform (`learn.radhasakthi.com`)

Phase 1 & Phase 2 are **built, tested, and live on AWS** under `https://learn.radhasakthi.com` with Google Sign-In enabled. Existing DNS records (`www.radhasakthi.com`, `api.radhasakthi.com`, and Zoho Mail MX/SPF/DKIM) remain untouched.

---

## What Was Built & Deployed

### 1. AWS Infrastructure (CloudFormation)
- **[infra/cert-stack.yaml](infra/cert-stack.yaml)** (`radhasakthi-learn-cert` in `us-east-1`):
  - Provisioned and DNS-validated ACM TLS certificate `arn:aws:acm:us-east-1:390844754415:certificate/35bc411a-b337-4584-9213-10009cbd025d` for `learn.radhasakthi.com`.
- **[infra/platform-stack.yaml](infra/platform-stack.yaml)** (`radhasakthi-learn-platform` in `us-east-2`):
  - **DynamoDB Table**: `radhasakthi-learn-db` (On-Demand `PAY_PER_REQUEST`, Point-in-Time Recovery enabled, `GSI1` for multi-app student progress and login activity queries).
  - **SSM Parameter Store (`SecureString`, Standard tier — $0/mo, KMS-encrypted in `us-east-2`)**:
    - `/radhasakthi/learn/session-secret`: Cryptographically generated 256-bit HMAC-SHA256 key used by Lambda to sign 14-day `HttpOnly; Secure; SameSite=Lax` session cookies.
    - `/radhasakthi/learn/google-oauth-client-secret`: Google OAuth 2.0 Web Client Secret (not needed by the current GIS Sign-In flow, backed up encrypted in SSM for future server-side Google APIs such as Google Classroom, Calendar, or Cognito). Retrieve anytime with:
      ```bash
      aws ssm get-parameter --region us-east-2 --name /radhasakthi/learn/google-oauth-client-secret --with-decryption --query Parameter.Value --output text
      ```
  - **Lambda Function**: `radhasakthi-learn-api` (Python 3.12, zero external dependencies, least-privilege IAM role).
  - **API Gateway HTTP API**: `radhasakthi-learn-http-api` mounted behind CloudFront at `/api/*` (same-origin, zero CORS issues).
  - **Private S3 Bucket**: `radhasakthi-learn-web-390844754415` (Block Public Access enabled, served strictly via CloudFront Origin Access Control).
  - **CloudFront Distribution**: `E2UT2N958LFXKZ` with `radhasakthi-learn-url-rewrite` CloudFront Function so clean URLs (`/apchem/`, `/physics/`, `/math/`, `/admin/`) work automatically for unlimited future apps.
  - **Route 53**: `A` and `AAAA` Alias records for `learn.radhasakthi.com` in hosted zone `Z05509871ZVWNXKE8VN0A`.

### 2. Backend API & Unit Tests
- **[backend/jwt_utils.py](backend/jwt_utils.py)**: Pure-Python RFC 8017 RS256 Google ID token verifier (using Google's official JWKS endpoint with caching & key-rotation refetch) and HS256 session cookie tokens.
- **[backend/app.py](backend/app.py)**: Handles `/api/health`, `/api/auth/google`, `/api/auth/logout`, `/api/me`, `/api/apps/{appId}/progress` (`GET`/`PUT`, including sanitized practice summary metrics `practiceSolved`, `practiceAttempted`, `practiceTotal`, `practiceAccuracyPct`), `/api/apps/{appId}/visit`, `/api/admin/overview`, and `/api/admin/users/{userId}` with strict server-side admin enforcement (`nagaprabhu@gmail.com`, `radhasakthisolutions@gmail.com`).
- **[backend/tests/test_backend.py](backend/tests/test_backend.py)**: Offline unit test suite using temporary RSA-2048 keys and an in-memory DynamoDB simulator (covering Google auth, multi-app sync, practice summary normalization/clamping, and admin RBAC).

### 3. Generic Multi-App Frontend & Enhanced AP Chem App
- **[web/apps.json](web/apps.json)**: Central app registry (AP Chem MP3 live with 48 interactive AP practice problems; Physics & Math placeholders ready to activate).
- **[web/shared/platform.js](web/shared/platform.js)** & **[web/shared/platform.css](web/shared/platform.css)**: Reusable drop-in SDK providing the Google Sign-In gate, top account/sync bar, per-user offline cache, debounced cloud progress sync, and pagehide flush.
- **[web/index.html](web/index.html)**: Student hub at `https://learn.radhasakthi.com/` displaying live mastery bars, practice solved counts, and streaks per app.
- **[web/apchem/practice-bank.js](web/apchem/practice-bank.js)**: 48 AP-Exam-caliber practice problems (6 per Priority Standard across PS19–PS26: 24 MCQs, 16 numeric calculation drills, and 8 multi-part rubric-scored AP FRQs) plus inline SVG diagrams (`energyProfileExo`, `beersLawCurve`).
- **[web/apchem/index.html](web/apchem/index.html)**: Generalized for all school students with 5 bottom tabs (including the interactive **Practice** studio with Practice Set runner, All Problems browser, scientific-notation numeric parser, FRQ rubric self-scorer, and cross-tab links) wired to `LearnPlatform` cloud sync with automatic migration of any pre-existing `localStorage` progress.
- **[web/admin/index.html](web/admin/index.html)**: Protected dashboard at `https://learn.radhasakthi.com/admin/` with KPI cards, app filter, searchable student progress table (including **Practice** solved & accuracy columns), per-student detail modal, recent login activity feed, and CSV export.
- **[web/privacy/index.html](web/privacy/index.html)** & **[web/terms/index.html](web/terms/index.html)**: Public Privacy Policy and Terms of Service pages required for Google OAuth publishing.

### 4. Automation Scripts
- **[scripts/deploy.sh](scripts/deploy.sh)**: Runs tests, packages Lambda, deploys both CloudFormation stacks, syncs `web/` to S3, and invalidates CloudFront.
- **[scripts/set-google-client-id.sh](scripts/set-google-client-id.sh)**: Fast activation script to wire in or update the Google OAuth 2.0 Web Client ID.
- **[scripts/add-app.sh](scripts/add-app.sh)**: Scaffolds future apps (e.g., `./scripts/add-app.sh physics "AP Physics 1 Study Hub" "Physics" "⚡"`).

---

## Verification Results

### Automated Tests & Template Validation
- `python3 -m unittest discover -s backend/tests -v`: **5/5 passed**
- `aws cloudformation validate-template` on both `infra/cert-stack.yaml` and `infra/platform-stack.yaml`: **Passed**
- AP Chem practice bank & chemistry calculation validation: **48/48 unique problems verified** (`3 MCQ / 2 Numeric / 1 FRQ` per PS19–PS26; `16/16` numeric answers independently checked from first principles)

### Live Production Smoke Checks (`https://learn.radhasakthi.com`)

| Check | Result |
|---|---|
| `GET https://learn.radhasakthi.com/api/health` | `HTTP 200` — `{"ok":true,"googleConfigured":true}` |
| `GET https://learn.radhasakthi.com/shared/config.js` | `HTTP 200` — Live Google OAuth Web Client ID configured |
| `GET https://learn.radhasakthi.com/privacy/` & `/terms/` | `HTTP 200` (Public, no sign-in required) |
| `GET https://learn.radhasakthi.com/` | `HTTP 200` (Portal live over TLS 1.2+) |
| `GET https://learn.radhasakthi.com/apchem` | `HTTP 301` → `https://learn.radhasakthi.com/apchem/` |
| `GET https://learn.radhasakthi.com/apchem/` | `HTTP 200` (Enhanced AP Chem MP3 + Interactive Practice Studio live) |
| `GET https://learn.radhasakthi.com/apchem/practice-bank.js` | `HTTP 200` (48-problem bank live) |
| `GET https://learn.radhasakthi.com/admin/` | `HTTP 200` (Admin Dashboard live) |
| `GET https://learn.radhasakthi.com/apps.json` | `HTTP 200` |
| `GET https://learn.radhasakthi.com/api/me` (unauthenticated) | `HTTP 401` — `{"error":"Authentication required"}` |
| `GET https://learn.radhasakthi.com/api/admin/overview` (unauthenticated) | `HTTP 401` — `{"error":"Authentication required"}` |
| `GET https://www.radhasakthi.com/` (existing site) | `HTTP 200` (untouched) |

---

## Adding Future Apps (Physics, Math, etc.)

```bash
./scripts/add-app.sh physics "AP Physics 1 Study Hub" "Physics" "⚡"
./scripts/deploy.sh
```
No AWS infrastructure, DynamoDB schema, or Google OAuth changes are needed when adding new apps.
