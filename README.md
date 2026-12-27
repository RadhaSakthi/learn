# Radhasakthi Multi-App Learning Platform (`learn.radhasakthi.com`)

Serverless multi-app educational hub hosted on AWS (Route 53 + CloudFront + private S3 + API Gateway HTTP API + Python 3.12 Lambda + DynamoDB) with Google Sign-In and centralized login & student progress tracking.

## Live URLs
- **Learning Portal**: `https://learn.radhasakthi.com/`
- **AP Chem MP3**: `https://learn.radhasakthi.com/apchem/`
- **Admin Dashboard**: `https://learn.radhasakthi.com/admin/`

## AP Chemistry MP3 App Highlights
- **Know-By-Heart Cheat Sheets & Flashcards**: Priority Standards PS19–PS26 across Thermochemistry, Electrochemistry, and Solutions & Solubility, plus MP3 schedule & `.ics` Apple Calendar export.
- **Interactive Practice Studio** (`web/apchem/practice-bank.js`): **48 AP-Exam-caliber practice problems** (6 per Priority Standard: 3 auto-graded MCQs, 2 numeric calculation drills supporting scientific notation and tolerance grading, and 1 multi-part rubric-scored AP FRQ) with hints, worked solutions, and AP trap callouts.
- **Cloud Progress & Admin Tracking**: Practice mastery, accuracy, and FRQ rubric scores sync automatically to DynamoDB and appear on the Learning Portal and Admin Dashboard (including CSV export). To add or edit practice problems, update `web/apchem/practice-bank.js` and run `./scripts/deploy.sh`.

## Common Commands

### 1. Deploy / Update Platform
```bash
./scripts/deploy.sh
```

### 2. Wire In / Update Google OAuth 2.0 Web Client ID
```bash
./scripts/set-google-client-id.sh "<YOUR_CLIENT_ID>.apps.googleusercontent.com"
```

### 3. Add a New Future App (Physics, Math, Biology, etc.)
```bash
./scripts/add-app.sh physics "AP Physics 1 Study Hub" "Physics" "⚡"
./scripts/deploy.sh
```
No AWS infrastructure, DynamoDB schema, or Google OAuth changes are required when adding new apps.

### 4. Run Backend Unit Tests Locally
```bash
python3 -m unittest discover -s backend/tests -v
```
