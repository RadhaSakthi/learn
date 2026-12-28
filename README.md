# Radhasakthi Multi-App Learning Platform (`learn.radhasakthi.com`)

Serverless multi-app educational hub hosted on AWS (Route 53 + CloudFront + private S3 + API Gateway HTTP API + Python 3.12 Lambda + DynamoDB) with Google Sign-In, automatic cross-device cloud sync, centralized Admin tracking, and responsive multi-device layouts (iPhone, iPad, Chromebook, and desktop).

## Live URLs
- **Learning Portal**: `https://learn.radhasakthi.com/`
- **AP Chem MP3**: `https://learn.radhasakthi.com/apchem/`
- **SAT Phrasal Verbs Mastery**: `https://learn.radhasakthi.com/phrasal-verbs/`
- **SAT Idioms Mastery**: `https://learn.radhasakthi.com/idioms/`
- **Admin Dashboard**: `https://learn.radhasakthi.com/admin/`

## Live Study Apps

### 1. AP Chemistry · MP3 Study Hub (`/apchem/`)
- **Know-By-Heart Cheat Sheets & Flashcards**: Priority Standards PS19–PS26 across Thermochemistry, Electrochemistry, and Solutions & Solubility, plus MP3 schedule & `.ics` Apple Calendar export.
- **Interactive Practice Studio** (`web/apchem/practice-bank.js`): **48 AP-Exam-caliber practice problems** (6 per Priority Standard: 3 auto-graded MCQs, 2 numeric calculation drills supporting scientific notation and tolerance grading, and 1 multi-part rubric-scored AP FRQ) with hints, worked solutions, and AP trap callouts.
- **Per-Question AI Tutor**: Interactive AI chat inside every practice problem (`GET`/`POST`/`DELETE /api/apps/apchem-mp3/tutor-chat`, backed by Google Gemini `gemini-3.5-flash-lite` with Amazon Bedrock fallback). Uses **Socratic coaching** before the student answers, switches to **Deep-Dive explanations** afterward, saves per-question threads (latest 24 messages) in DynamoDB for cross-device continuity, displays live daily usage & remaining quota (40 messages/student/day), and renders side-by-side on desktop/iPad (`>= 960px`).
- **Responsive Multi-Device Layout**: Automatically detects viewport width and adapts across mobile, iPad (portrait, landscape, Split View, 16px Safari-safe inputs), Chromebook, and wide desktop screens.

### 2. SAT Phrasal Verbs Mastery (`/phrasal-verbs/`)
- **3 Progressive Levels** (`data-basic.js`, `data-intermediate.js`, `data-advanced.js`): **150 unique phrasal verbs** (50 per level) organized into **30 daily 5-verb modules** (10 days per level).
- **Sequential Module Unlocking**: Students start at Basic · Day 1; completing a module (rating all 5 verbs, reading the day's story, and scoring `>= 3/4` on its SAT Q&A) unlocks the next day and progresses through Basic → Intermediate → Advanced.
- **30 Original SAT-Style Stories & 120 SAT Q&A**: Interactive tap-to-define highlights with a clean **SAT Exam View** toggle, 2-mode Flashcard Drill, and a Bluebook-style side-by-side Story + Question split view (`>= 900px`).

### 3. SAT Idioms Mastery (`/idioms/`)
- **3 Progressive Levels** (`data-basic.js`, `data-intermediate.js`, `data-advanced.js`): **150 unique idioms** (50 per level) with figurative meanings, **Origin / Memory Hooks**, **Formal SAT Equivalents**, and SAT Writing register tips across **30 daily modules**.
- **Sequential Module Unlocking, 30 Stories & 120 SAT Q&A**: Mirrors the Phrasal Verbs progression with clickable origin/meaning story popovers, live search, 2-mode Flashcard Drill, and Bluebook split-pane SAT Q&A Studio.

### Cloud Progress & Admin Tracking
- Mastery progress, unlocked modules, flashcards, and AP/SAT practice accuracy sync automatically to AWS DynamoDB whenever students sign in with Google, and appear live on the Learning Portal and Admin Dashboard (including CSV export).

## Common Commands

### 1. Deploy / Update Platform
```bash
./scripts/deploy.sh
```

### 2. Store / Rotate Gemini API Key for the AI Tutor (Encrypted in AWS SSM)
```bash
./scripts/set-gemini-api-key.sh --file ~/Downloads/gemini.key
# or:
./scripts/set-gemini-api-key.sh "<YOUR_GEMINI_API_KEY>"
```
*(To switch the AI Tutor provider to Amazon Bedrock instead: `AI_PROVIDER=bedrock ./scripts/deploy.sh`.)*

### 3. Wire In / Update Google OAuth 2.0 Web Client ID
```bash
./scripts/set-google-client-id.sh "<YOUR_CLIENT_ID>.apps.googleusercontent.com"
```

### 4. Add a New Future App (Physics, Math, Biology, etc.)
```bash
./scripts/add-app.sh physics "AP Physics 1 Study Hub" "Physics" "⚡"
./scripts/deploy.sh
```
No AWS infrastructure, DynamoDB schema, or Google OAuth changes are required when adding new apps.

### 5. Run Backend Unit Tests Locally
```bash
python3 -m unittest discover -s backend/tests -v
```
