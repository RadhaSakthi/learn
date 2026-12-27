# Radhasakthi Multi-App Learning Platform (`learn.radhasakthi.com`)

Serverless multi-app educational hub hosted on AWS (Route 53 + CloudFront + private S3 + API Gateway HTTP API + Python 3.12 Lambda + DynamoDB) with Google Sign-In and centralized login & student progress tracking.

## Live URLs
- **Learning Portal**: `https://learn.radhasakthi.com/`
- **AP Chem MP3**: `https://learn.radhasakthi.com/apchem/`
- **Admin Dashboard**: `https://learn.radhasakthi.com/admin/`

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
