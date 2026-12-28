# Walkthrough — Radhasakthi Multi-App Learning Platform (`learn.radhasakthi.com`)

The platform is **built, tested, and live on AWS** under `https://learn.radhasakthi.com` with Google Sign-In, responsive multi-device layouts (iPhone, iPad, Chromebook, desktop), three live study apps (**AP Chemistry MP3**, **SAT Phrasal Verbs Mastery**, and **SAT Idioms Mastery**), and an interactive cloud-synced **AI Tutor**. Existing DNS records (`www.radhasakthi.com`, `api.radhasakthi.com`, and Zoho Mail MX/SPF/DKIM) remain untouched.

---

## What Was Built & Deployed

### 1. AWS Infrastructure (CloudFormation)
- **[infra/cert-stack.yaml](infra/cert-stack.yaml)** (`radhasakthi-learn-cert` in `us-east-1`):
  - Provisioned and DNS-validated ACM TLS certificate `arn:aws:acm:us-east-1:390844754415:certificate/35bc411a-b337-4584-9213-10009cbd025d` for `learn.radhasakthi.com`.
- **[infra/platform-stack.yaml](infra/platform-stack.yaml)** (`radhasakthi-learn-platform` in `us-east-2`):
  - **DynamoDB Table**: `radhasakthi-learn-db` (On-Demand `PAY_PER_REQUEST`, Point-in-Time Recovery enabled, `GSI1` for multi-app student progress and login activity queries, isolated `CHAT#<userId>#<appId>` partitions for cross-device AI Tutor threads, plus daily per-user quota counters `CHATQUOTA#<YYYY-MM-DD>`).
  - **SSM Parameter Store (`SecureString`, Standard tier — $0/mo, KMS-encrypted in `us-east-2`)**:
    - `/radhasakthi/learn/session-secret`: Cryptographically generated 256-bit HMAC-SHA256 key used by Lambda to sign 14-day `HttpOnly; Secure; SameSite=Lax` session cookies.
    - `/radhasakthi/learn/google-oauth-client-secret`: Encrypted backup of Google OAuth 2.0 Web Client Secret.
    - `/radhasakthi/learn/gemini-api-key`: Encrypted Google Gemini API key used by the Lambda AI Tutor endpoint (`gemini-3.5-flash-lite`).
  - **Lambda Function**: `radhasakthi-learn-api` (Python 3.12, 30s timeout, zero external dependencies, least-privilege IAM role for DynamoDB, SSM parameters, and optional Amazon Bedrock fallback via `bedrock:InvokeModel`).
  - **API Gateway HTTP API**: `radhasakthi-learn-http-api` mounted behind CloudFront at `/api/*` (same-origin, zero CORS issues).
  - **Private S3 Bucket**: `radhasakthi-learn-web-390844754415` (Block Public Access enabled, served strictly via CloudFront Origin Access Control).
  - **CloudFront Distribution**: `E2UT2N958LFXKZ` with `radhasakthi-learn-url-rewrite` CloudFront Function so clean directory URLs (`/apchem/`, `/phrasal-verbs/`, `/idioms/`, `/admin/`) work automatically for unlimited apps.
  - **Route 53**: `A` and `AAAA` Alias records for `learn.radhasakthi.com` in hosted zone `Z05509871ZVWNXKE8VN0A`.

### 2. Backend API, AI Tutor & Unit Tests
- **[backend/jwt_utils.py](backend/jwt_utils.py)**: Pure-Python RFC 8017 RS256 Google ID token verifier (using Google's official JWKS endpoint with caching & key-rotation refetch) and HS256 session cookie tokens.
- **[backend/app.py](backend/app.py)**: Handles:
  - `/api/health` (reports `googleConfigured` and active `aiProvider`)
  - `/api/auth/google`, `/api/auth/logout`, `/api/me`
  - `/api/apps/{appId}/progress` (`GET`/`PUT`, with sanitized practice summary metrics `practiceSolved`, `practiceAttempted`, `practiceTotal`, `practiceAccuracyPct`) and `/api/apps/{appId}/visit`
  - `/api/apps/{appId}/tutor-chat` (`GET`/`POST`) and `/api/apps/{appId}/tutor-chat/{questionId}` (`DELETE`): Authenticated per-question AI Tutor supporting **Google Gemini API (`gemini-3.5-flash-lite`)** and **Amazon Bedrock**, automatic **Socratic Coaching** before the student answers and **Deep-Dive Explanations** afterward, cross-device DynamoDB chat persistence (latest 24 messages/question under isolated `PK = CHAT#<userId>#<appId>`), live daily usage & remaining quota display, and **40 messages/student/UTC day** rate limiting.
  - `/api/admin/overview` and `/api/admin/users/{userId}` with strict server-side admin enforcement (`nagaprabhu@gmail.com`, `radhasakthisolutions@gmail.com`).
- **[backend/tests/test_backend.py](backend/tests/test_backend.py)**: Offline unit test suite using temporary RSA-2048 keys, an in-memory DynamoDB simulator, and injectable AI callers (covering Google auth, multi-app sync, practice summary normalization, admin RBAC, and AI Tutor auth/Socratic/Deep-Dive/quota enforcement).

### 3. Multi-App Frontend & Live Study Apps
- **[web/apps.json](web/apps.json)**: Central app registry listing **AP Chemistry MP3**, **SAT Phrasal Verbs Mastery**, and **SAT Idioms Mastery** as live apps (plus Physics & Math placeholders).
- **[web/shared/platform.js](web/shared/platform.js)** & **[web/shared/platform.css](web/shared/platform.css)**: Reusable drop-in SDK providing the Google Sign-In gate, responsive variable-driven top bar (`--rs-bar-max-width`, `--rs-bar-gutter`), per-user offline cache, debounced cloud progress sync, and pagehide flush.
- **[web/index.html](web/index.html)**: Student hub at `https://learn.radhasakthi.com/` displaying live mastery bars, practice solved counts, and streaks per app.
- **[web/apchem/index.html](web/apchem/index.html)** & **[web/apchem/practice-bank.js](web/apchem/practice-bank.js)**:
  - Responsive multi-device layout (`syncDeviceWidth()`, breakpoints from mobile to `1200px` desktop, iPad portrait/landscape/Split View support, 16px Safari-safe inputs, 44pt tap targets).
  - 48 AP-Exam-caliber practice problems across PS19–PS26 (24 MCQs, 16 numeric calculation drills, 8 multi-part rubric-scored AP FRQs) + inline SVG diagrams.
  - **Per-Question AI Tutor Chat**: `🤖 Ask AI Tutor` panel with one-tap starter prompts, cloud-synced per-question threads across devices, live daily quota badge (`remaining/limit`), XSS-safe Markdown + Unicode chemistry formatting, and a side-by-side split layout on desktop/iPad (`>= 960px`).
- **[web/phrasal-verbs/](web/phrasal-verbs/index.html)** (`data-basic.js`, `data-intermediate.js`, `data-advanced.js`):
  - **150 unique phrasal verbs** (50 Basic, 50 Intermediate, 50 Advanced), **30 daily 5-verb modules** with sequential unlocking (rate 5 verbs + read story + `>= 3/4` SAT Q&A), **30 interactive SAT-style stories** with tap-to-define highlights & **SAT Exam View**, **120 balanced SAT Q&A questions** (`30/30/30/30` across skills and A–D), 2-mode Flashcard Drill, and Bluebook side-by-side SAT Q&A split view.
- **[web/idioms/](web/idioms/index.html)** (`data-basic.js`, `data-intermediate.js`, `data-advanced.js`):
  - **150 unique idioms** (50 Basic, 50 Intermediate, 50 Advanced) with figurative meanings, **Origin / Memory Hooks**, **Formal SAT Equivalents**, and SAT register tips across **30 sequentially unlocked daily modules**, **30 interactive stories**, and **120 balanced SAT Q&A questions** (`30/30/30/30`).
- **[web/admin/index.html](web/admin/index.html)**: Protected dashboard at `https://learn.radhasakthi.com/admin/` with KPI cards, multi-app filter (`apchem-mp3`, `phrasal-verbs`, `idioms`), searchable student progress table, per-student detail modal, recent login activity feed, and CSV export.
- **[web/privacy/index.html](web/privacy/index.html)** & **[web/terms/index.html](web/terms/index.html)**: Public Privacy Policy and Terms of Service pages.

### 4. Automation Scripts
- **[scripts/deploy.sh](scripts/deploy.sh)**: Runs unit tests, packages Lambda, deploys CloudFormation stacks (including AI Tutor parameters), syncs `web/` to S3, and invalidates CloudFront.
- **[scripts/set-gemini-api-key.sh](scripts/set-gemini-api-key.sh)**: Securely stores/rotates the Gemini API key as an encrypted SSM `SecureString` from a file or CLI argument without logging the secret.
- **[scripts/set-google-client-id.sh](scripts/set-google-client-id.sh)**: Wires in or updates the Google OAuth 2.0 Web Client ID.
- **[scripts/add-app.sh](scripts/add-app.sh)**: Scaffolds future apps (e.g., `./scripts/add-app.sh physics "AP Physics 1 Study Hub" "Physics" "⚡"`).

---

## Verification Results

### Automated Tests & Data Audits
- `python3 -m unittest discover -s backend/tests -v`: **6/6 passed**
- `aws cloudformation validate-template` on `infra/cert-stack.yaml` and `infra/platform-stack.yaml`: **Passed**
- AP Chem Practice Bank: **48/48 unique problems verified** (`3 MCQ / 2 Numeric / 1 FRQ` per PS19–PS26) + **46/46 inline JS handlers** and balanced CSS braces (`251/251`)
- SAT Phrasal Verbs Curriculum: **150/150 unique verbs**, **30/30 stories** with all 5 `{{verbId|...}}` markers, **120/120 SAT Q&A** (`30/30/30/30` across skills & A–D)
- SAT Idioms Curriculum: **150/150 unique idioms**, **30/30 stories** with all 5 `{{idiomId|...}}` markers, **120/120 SAT Q&A** (`30/30/30/30` across skills & A–D)

### Live Production Smoke Checks (`https://learn.radhasakthi.com`)

| Check | Result |
|---|---|
| `GET https://learn.radhasakthi.com/api/health` | `HTTP 200` — `{"ok":true,"googleConfigured":true,"aiProvider":"gemini"}` |
| `POST https://learn.radhasakthi.com/api/apps/apchem-mp3/tutor-chat` (unauth) | `HTTP 401` — `{"error":"Authentication required"}` |
| Live `gemini-3.5-flash-lite` Socratic check via SSM key | **Passed** — Verified AP Chem calorimetry guidance response |
| `GET https://learn.radhasakthi.com/` & `/apps.json` | `HTTP 200` (Portal live with all 3 apps) |
| `GET https://learn.radhasakthi.com/apchem/` | `HTTP 200` (Responsive AP Chem + cloud-synced AI Tutor live) |
| `GET https://learn.radhasakthi.com/phrasal-verbs/` (+ 3 data files) | `HTTP 200` (SAT Phrasal Verbs Mastery live) |
| `GET https://learn.radhasakthi.com/idioms/` (+ 3 data files) | `HTTP 200` (SAT Idioms Mastery live) |
| `GET https://learn.radhasakthi.com/admin/` | `HTTP 200` (Admin Dashboard live) |
| `GET https://learn.radhasakthi.com/privacy/` & `/terms/` | `HTTP 200` (Public, no sign-in required) |
| `GET https://www.radhasakthi.com/` (existing site) | `HTTP 200` (untouched) |
