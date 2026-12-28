#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DOMAIN_NAME="${DOMAIN_NAME:-learn.radhasakthi.com}"
HOSTED_ZONE_ID="${HOSTED_ZONE_ID:-Z05509871ZVWNXKE8VN0A}"
CERT_REGION="us-east-1"
APP_REGION="us-east-2"
CERT_STACK="radhasakthi-learn-cert"
PLATFORM_STACK="radhasakthi-learn-platform"
SESSION_PARAM="/radhasakthi/learn/session-secret"
GEMINI_KEY_PARAM="${GEMINI_KEY_PARAM:-/radhasakthi/learn/gemini-api-key}"
AI_PROVIDER="${AI_PROVIDER:-gemini}"
GEMINI_MODEL_ID="${GEMINI_MODEL_ID:-gemini-3.5-flash-lite}"
BEDROCK_MODEL_ID="${BEDROCK_MODEL_ID:-us.amazon.nova-2-lite-v1:0}"
AI_DAILY_LIMIT="${AI_DAILY_LIMIT:-40}"
ADMIN_EMAILS="${ADMIN_EMAILS:-nagaprabhu@gmail.com,radhasakthisolutions@gmail.com}"
ALLOWED_DOMAINS="${ALLOWED_DOMAINS:-}"

echo "==> 1. Running backend unit tests..."
python3 -m unittest discover -s "$ROOT_DIR/backend/tests" -v

ACCOUNT_ID="$(aws sts get-caller-identity --query Account --output text)"
ARTIFACTS_BUCKET="radhasakthi-learn-artifacts-${ACCOUNT_ID}"

# Preserve existing Google Client ID if already configured on Lambda and not overridden
if [[ -z "${GOOGLE_CLIENT_ID:-}" ]]; then
  EXISTING_CID="$(aws lambda get-function-configuration \
    --region "$APP_REGION" \
    --function-name radhasakthi-learn-api \
    --query 'Environment.Variables.GOOGLE_CLIENT_ID' \
    --output text 2>/dev/null || true)"
  if [[ "$EXISTING_CID" != "None" && -n "$EXISTING_CID" ]]; then
    GOOGLE_CLIENT_ID="$EXISTING_CID"
  else
    GOOGLE_CLIENT_ID=""
  fi
fi

echo "==> 2. Ensuring SSM session signing secret exists ($SESSION_PARAM in $APP_REGION)..."
if ! aws ssm get-parameter --region "$APP_REGION" --name "$SESSION_PARAM" >/dev/null 2>&1; then
  SECRET_VAL="$(python3 -c 'import secrets; print(secrets.token_hex(32))')"
  aws ssm put-parameter \
    --region "$APP_REGION" \
    --name "$SESSION_PARAM" \
    --type SecureString \
    --value "$SECRET_VAL" \
    --description "HMAC-SHA256 session cookie signing secret for learn.radhasakthi.com" >/dev/null
  unset SECRET_VAL
  echo "    Created new SecureString session secret."
else
  echo "    Existing session secret found."
fi

echo "==> 3. Packaging Lambda backend and uploading to s3://${ARTIFACTS_BUCKET}..."
if ! aws s3api head-bucket --bucket "$ARTIFACTS_BUCKET" 2>/dev/null; then
  aws s3api create-bucket \
    --bucket "$ARTIFACTS_BUCKET" \
    --region "$APP_REGION" \
    --create-bucket-configuration LocationConstraint="$APP_REGION" >/dev/null
  aws s3api put-public-access-block \
    --bucket "$ARTIFACTS_BUCKET" \
    --public-access-block-configuration \
      BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
fi

BUILD_TMP="$(mktemp -d)"
trap 'rm -rf "$BUILD_TMP"' EXIT
python3 - "$ROOT_DIR/backend" "$BUILD_TMP/api.zip" <<'PYEOF'
import os, sys, zipfile
src_dir, out_zip = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(out_zip, "w", zipfile.ZIP_DEFLATED) as zf:
    for fname in ("app.py", "jwt_utils.py"):
        zf.write(os.path.join(src_dir, fname), arcname=fname)
PYEOF
ZIP_HASH="$(sha256sum "$BUILD_TMP/api.zip" | awk '{print substr($1,1,16)}')"
LAMBDA_KEY="lambda/api-${ZIP_HASH}.zip"
aws s3 cp "$BUILD_TMP/api.zip" "s3://${ARTIFACTS_BUCKET}/${LAMBDA_KEY}" --region "$APP_REGION" --only-show-errors

echo "==> 4. Deploying ACM TLS certificate stack in ${CERT_REGION} (Route 53 auto-validation)..."
aws cloudformation deploy \
  --region "$CERT_REGION" \
  --stack-name "$CERT_STACK" \
  --template-file "$ROOT_DIR/infra/cert-stack.yaml" \
  --no-fail-on-empty-changeset \
  --parameter-overrides \
    DomainName="$DOMAIN_NAME" \
    HostedZoneId="$HOSTED_ZONE_ID"

CERT_ARN="$(aws cloudformation describe-stacks \
  --region "$CERT_REGION" \
  --stack-name "$CERT_STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='CertificateArn'].OutputValue" \
  --output text)"
echo "    CertificateArn: $CERT_ARN"

echo "==> 5. Deploying main platform stack in ${APP_REGION}..."
aws cloudformation deploy \
  --region "$APP_REGION" \
  --stack-name "$PLATFORM_STACK" \
  --template-file "$ROOT_DIR/infra/platform-stack.yaml" \
  --capabilities CAPABILITY_NAMED_IAM \
  --no-fail-on-empty-changeset \
  --parameter-overrides \
    DomainName="$DOMAIN_NAME" \
    HostedZoneId="$HOSTED_ZONE_ID" \
    CertificateArn="$CERT_ARN" \
    LambdaCodeBucket="$ARTIFACTS_BUCKET" \
    LambdaCodeKey="$LAMBDA_KEY" \
    GoogleClientId="$GOOGLE_CLIENT_ID" \
    AdminEmails="$ADMIN_EMAILS" \
    AllowedDomains="$ALLOWED_DOMAINS" \
    SessionSecretParamName="$SESSION_PARAM" \
    AiProvider="$AI_PROVIDER" \
    GeminiModelId="$GEMINI_MODEL_ID" \
    GeminiApiKeyParamName="$GEMINI_KEY_PARAM" \
    BedrockModelId="$BEDROCK_MODEL_ID" \
    AiDailyLimit="$AI_DAILY_LIMIT"

WEB_BUCKET="$(aws cloudformation describe-stacks \
  --region "$APP_REGION" \
  --stack-name "$PLATFORM_STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='WebBucketName'].OutputValue" \
  --output text)"
CF_DIST_ID="$(aws cloudformation describe-stacks \
  --region "$APP_REGION" \
  --stack-name "$PLATFORM_STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" \
  --output text)"

echo "==> 6. Writing runtime web/shared/config.js and syncing web/ to s3://${WEB_BUCKET}..."
python3 - "$ROOT_DIR/web/shared/config.js" "$GOOGLE_CLIENT_ID" <<'PYEOF'
import json, sys
path, cid = sys.argv[1], sys.argv[2]
content = (
    "window.LEARN_PLATFORM_CONFIG = "
    + json.dumps(
        {
            "googleClientId": cid,
            "siteName": "Radhasakthi Learning Hub",
            "apiBase": "/api",
        },
        indent=2,
    )
    + ";\n"
)
with open(path, "w", encoding="utf-8") as f:
    f.write(content)
PYEOF

# Sync static assets (CSS/JS) with moderate caching, and HTML/JSON/config.js with no-cache
aws s3 sync "$ROOT_DIR/web/" "s3://${WEB_BUCKET}/" \
  --region "$APP_REGION" \
  --delete \
  --exclude "*.html" \
  --exclude "*.json" \
  --exclude "shared/config.js" \
  --cache-control "public, max-age=3600" \
  --only-show-errors

aws s3 sync "$ROOT_DIR/web/" "s3://${WEB_BUCKET}/" \
  --region "$APP_REGION" \
  --exclude "*" \
  --include "*.html" \
  --include "*.json" \
  --include "shared/config.js" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --only-show-errors

echo "==> 7. Creating CloudFront invalidation ($CF_DIST_ID)..."
aws cloudfront create-invalidation \
  --distribution-id "$CF_DIST_ID" \
  --paths "/*" \
  --query 'Invalidation.Id' \
  --output text >/dev/null

echo ""
echo "✅ Deployment complete!"
echo "   Portal:   https://${DOMAIN_NAME}/"
echo "   AP Chem:  https://${DOMAIN_NAME}/apchem/"
echo "   Admin:    https://${DOMAIN_NAME}/admin/"
if [[ -z "$GOOGLE_CLIENT_ID" ]]; then
  echo ""
  echo "⚠️  Google OAuth Client ID is not set yet. Once created in Google Cloud Console, run:"
  echo "   ./scripts/set-google-client-id.sh \"<YOUR_CLIENT_ID>.apps.googleusercontent.com\""
fi
