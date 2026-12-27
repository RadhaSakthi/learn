"""AWS Lambda API handler for the Radhasakthi Multi-App Learning Platform."""

import base64
import datetime
import decimal
import json
import os
import re
import uuid
from typing import Any, Dict, List, Optional

try:
    import boto3
    from boto3.dynamodb.conditions import Key
except ImportError:  # Allows running unit tests without boto3 installed locally
    boto3 = None
    Key = None

from jwt_utils import (
    AuthError,
    sign_session_token,
    verify_google_id_token,
    verify_session_token,
)

SESSION_COOKIE_NAME = "rs_session"
SESSION_TTL_SECONDS = 14 * 86400
MAX_PROGRESS_BYTES = 100 * 1024
APP_ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,48}$")

_table_cache = None
_session_secret_cache: Optional[str] = None


def iso_now() -> str:
    return (
        datetime.datetime.now(datetime.timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def to_dynamodb(obj: Any) -> Any:
    if isinstance(obj, bool) or obj is None:
        return obj
    if isinstance(obj, float):
        return decimal.Decimal(str(obj))
    if isinstance(obj, dict):
        return {str(k): to_dynamodb(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [to_dynamodb(v) for v in obj]
    return obj


def from_dynamodb(obj: Any) -> Any:
    if isinstance(obj, decimal.Decimal):
        return int(obj) if obj % 1 == 0 else float(obj)
    if isinstance(obj, dict):
        return {k: from_dynamodb(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [from_dynamodb(v) for v in obj]
    if isinstance(obj, set):
        return sorted(from_dynamodb(v) for v in obj)
    return obj


def get_table():
    global _table_cache
    if _table_cache is None:
        table_name = os.environ["TABLE_NAME"]
        _table_cache = boto3.resource("dynamodb").Table(table_name)
    return _table_cache


def get_session_secret() -> str:
    global _session_secret_cache
    if _session_secret_cache:
        return _session_secret_cache
    direct = os.environ.get("SESSION_SECRET", "").strip()
    if direct:
        _session_secret_cache = direct
        return direct
    param_name = os.environ["SESSION_SECRET_PARAM"]
    ssm = boto3.client("ssm")
    resp = ssm.get_parameter(Name=param_name, WithDecryption=True)
    _session_secret_cache = resp["Parameter"]["Value"]
    return _session_secret_cache


def get_admin_emails() -> set:
    raw = os.environ.get("ADMIN_EMAILS", "")
    return {e.strip().lower() for e in raw.split(",") if e.strip()}


def get_allowed_domains() -> list:
    raw = os.environ.get("ALLOWED_DOMAINS", "")
    return [d.strip().lower() for d in raw.split(",") if d.strip()]


def is_admin_email(email: str) -> bool:
    return email.strip().lower() in get_admin_emails()


def json_response(
    status: int,
    body: Dict[str, Any],
    cookies: Optional[List[str]] = None,
) -> Dict[str, Any]:
    resp: Dict[str, Any] = {
        "statusCode": status,
        "headers": {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
        },
        "body": json.dumps(from_dynamodb(body), separators=(",", ":")),
    }
    if cookies:
        resp["cookies"] = cookies
    return resp


def build_session_cookie(token: str, max_age: int = SESSION_TTL_SECONDS) -> str:
    secure = os.environ.get("COOKIE_SECURE", "true").lower() != "false"
    parts = [
        f"{SESSION_COOKIE_NAME}={token}",
        "Path=/",
        "HttpOnly",
        "SameSite=Lax",
        f"Max-Age={max_age}",
    ]
    if secure:
        parts.append("Secure")
    return "; ".join(parts)


def parse_cookies(event: Dict[str, Any]) -> Dict[str, str]:
    jar: Dict[str, str] = {}
    for entry in event.get("cookies") or []:
        if "=" in entry:
            k, v = entry.split("=", 1)
            jar[k.strip()] = v.strip()
    headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    cookie_header = headers.get("cookie", "")
    if cookie_header:
        for part in cookie_header.split(";"):
            if "=" in part:
                k, v = part.split("=", 1)
                jar.setdefault(k.strip(), v.strip())
    return jar


def parse_json_body(event: Dict[str, Any]) -> Dict[str, Any]:
    raw = event.get("body") or ""
    if event.get("isBase64Encoded"):
        raw = base64.b64decode(raw).decode("utf-8")
    if not raw.strip():
        return {}
    try:
        parsed = json.loads(raw)
    except Exception as exc:
        raise ValueError("Invalid JSON request body") from exc
    if not isinstance(parsed, dict):
        raise ValueError("Request body must be a JSON object")
    return parsed


def summarize_device(user_agent: str) -> str:
    ua = user_agent or ""
    low = ua.lower()
    if "iphone" in low:
        device = "iPhone"
    elif "ipad" in low:
        device = "iPad"
    elif "android" in low:
        device = "Android"
    elif "cros" in low:
        device = "Chromebook"
    elif "mac os" in low or "macintosh" in low:
        device = "Mac"
    elif "windows" in low:
        device = "Windows"
    elif "linux" in low:
        device = "Linux"
    else:
        device = "Unknown"

    if "edg/" in low:
        browser = "Edge"
    elif "chrome/" in low and "safari/" in low:
        browser = "Chrome"
    elif "firefox/" in low:
        browser = "Firefox"
    elif "safari/" in low:
        browser = "Safari"
    else:
        browser = "Browser"

    return f"{device} · {browser}"


def validate_app_id(app_id: str) -> str:
    clean = (app_id or "").strip().lower()
    if not APP_ID_RE.match(clean):
        raise ValueError("Invalid appId")
    return clean


def require_session(event: Dict[str, Any], secret: Optional[str] = None) -> Dict[str, Any]:
    cookies = parse_cookies(event)
    token = cookies.get(SESSION_COOKIE_NAME)
    if not token:
        headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
        auth = headers.get("authorization", "")
        if auth.lower().startswith("bearer "):
            token = auth[7:].strip()
    if not token:
        raise AuthError("Authentication required")
    claims = verify_session_token(token, secret or get_session_secret())
    claims["isAdmin"] = is_admin_email(claims["email"])
    return claims


def _normalize_summary(raw: Any) -> Dict[str, Any]:
    if not isinstance(raw, dict):
        raw = {}
    def _num(key: str, default: int = 0) -> int:
        val = raw.get(key, default)
        try:
            return max(0, int(round(float(val))))
        except Exception:
            return default

    return {
        "completionPct": min(100, _num("completionPct", 0)),
        "masteredCount": _num("masteredCount", 0),
        "totalCount": _num("totalCount", 0),
        "tasksDone": _num("tasksDone", 0),
        "tasksTotal": _num("tasksTotal", 0),
        "vocabDone": _num("vocabDone", 0),
        "vocabTotal": _num("vocabTotal", 0),
        "practiceSolved": _num("practiceSolved", 0),
        "practiceAttempted": _num("practiceAttempted", 0),
        "practiceTotal": _num("practiceTotal", 0),
        "practiceAccuracyPct": min(100, _num("practiceAccuracyPct", 0)),
        "streakDays": _num("streakDays", 0),
        "lastStudiedAt": str(raw.get("lastStudiedAt") or "")[:64],
    }


def _record_login_event(
    table: Any,
    user: Dict[str, Any],
    app_id: str,
    device: str,
    event_kind: str,
    now_iso: str,
) -> None:
    short_id = uuid.uuid4().hex[:8]
    item = {
        "PK": f"USER#{user['sub']}",
        "SK": f"LOGIN#{now_iso}#{short_id}",
        "GSI1PK": "LOGINS",
        "GSI1SK": f"{now_iso}#{user['sub']}#{short_id}",
        "entityType": "LOGIN",
        "userId": user["sub"],
        "email": user["email"],
        "name": user.get("name", ""),
        "appId": app_id,
        "eventKind": event_kind,
        "device": device,
        "timestamp": now_iso,
    }
    table.put_item(Item=to_dynamodb(item))


def _upsert_user_profile(
    table: Any,
    user: Dict[str, Any],
    app_id: str,
    now_iso: str,
    increment_login: bool,
) -> Dict[str, Any]:
    existing = table.get_item(
        Key={"PK": f"USER#{user['sub']}", "SK": "PROFILE"}
    ).get("Item")

    apps_used = set(existing.get("appsUsed", [])) if existing else set()
    if app_id and app_id != "portal":
        apps_used.add(app_id)

    login_count = int(existing.get("loginCount", 0)) if existing else 0
    if increment_login:
        login_count += 1

    profile = {
        "PK": f"USER#{user['sub']}",
        "SK": "PROFILE",
        "GSI1PK": "USERS",
        "GSI1SK": f"{now_iso}#{user['sub']}",
        "entityType": "USER",
        "userId": user["sub"],
        "email": user["email"],
        "name": user.get("name") or (existing or {}).get("name", ""),
        "givenName": user.get("givenName") or (existing or {}).get("givenName", ""),
        "picture": user.get("picture") or (existing or {}).get("picture", ""),
        "hostedDomain": user.get("hostedDomain") or (existing or {}).get("hostedDomain", ""),
        "firstLoginAt": (existing or {}).get("firstLoginAt", now_iso),
        "lastLoginAt": now_iso,
        "loginCount": login_count,
        "appsUsed": sorted(apps_used),
    }
    table.put_item(Item=to_dynamodb(profile))
    return from_dynamodb(profile)


def handle_auth_google(
    event: Dict[str, Any],
    table: Any,
    secret: str,
    jwks_provider=None,
) -> Dict[str, Any]:
    body = parse_json_body(event)
    credential = str(body.get("credential") or "").strip()
    if not credential:
        return json_response(400, {"error": "Missing Google credential"})

    raw_app_id = str(body.get("appId") or "portal").strip().lower()
    app_id = raw_app_id if APP_ID_RE.match(raw_app_id) else "portal"

    client_id = os.environ.get("GOOGLE_CLIENT_ID", "").strip()
    user_claims = verify_google_id_token(
        credential,
        expected_client_id=client_id,
        allowed_domains=get_allowed_domains(),
        jwks_provider=jwks_provider,
    )

    headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    device = summarize_device(headers.get("user-agent", ""))
    now_iso = iso_now()

    profile = _upsert_user_profile(table, user_claims, app_id, now_iso, increment_login=True)
    _record_login_event(table, user_claims, app_id, device, "google_login", now_iso)

    session_jwt = sign_session_token(user_claims, secret, ttl_seconds=SESSION_TTL_SECONDS)
    cookie = build_session_cookie(session_jwt, max_age=SESSION_TTL_SECONDS)

    return json_response(
        200,
        {
            "user": {
                "sub": user_claims["sub"],
                "email": user_claims["email"],
                "name": user_claims["name"],
                "givenName": user_claims["givenName"],
                "picture": user_claims["picture"],
                "isAdmin": is_admin_email(user_claims["email"]),
                "loginCount": profile["loginCount"],
            }
        },
        cookies=[cookie],
    )


def handle_logout() -> Dict[str, Any]:
    return json_response(200, {"ok": True}, cookies=[build_session_cookie("", max_age=0)])


def handle_me(user: Dict[str, Any], table: Any) -> Dict[str, Any]:
    resp = table.query(
        KeyConditionExpression=_pk_sk_begins(f"USER#{user['sub']}", "PROGRESS#")
    )
    summaries: Dict[str, Any] = {}
    for item in resp.get("Items", []):
        clean = from_dynamodb(item)
        app_id = clean.get("appId") or clean["SK"].replace("PROGRESS#", "", 1)
        summaries[app_id] = {
            "summary": clean.get("summary", {}),
            "updatedAt": clean.get("updatedAt"),
        }

    return json_response(
        200,
        {
            "user": {
                "sub": user["sub"],
                "email": user["email"],
                "name": user.get("name", ""),
                "givenName": user.get("givenName", ""),
                "picture": user.get("picture", ""),
                "isAdmin": bool(user.get("isAdmin")),
            },
            "progressSummaries": summaries,
        },
    )


def handle_visit(user: Dict[str, Any], app_id: str, event: Dict[str, Any], table: Any) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    headers = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    device = summarize_device(headers.get("user-agent", ""))
    now_iso = iso_now()

    _upsert_user_profile(table, user, app_id, now_iso, increment_login=False)
    _record_login_event(table, user, app_id, device, "app_open", now_iso)
    return json_response(200, {"ok": True, "timestamp": now_iso})


def handle_get_progress(user: Dict[str, Any], app_id: str, table: Any) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    item = table.get_item(
        Key={"PK": f"USER#{user['sub']}", "SK": f"PROGRESS#{app_id}"}
    ).get("Item")
    if not item:
        return json_response(
            200,
            {"appId": app_id, "state": None, "summary": None, "updatedAt": None, "version": 0},
        )
    clean = from_dynamodb(item)
    return json_response(
        200,
        {
            "appId": app_id,
            "state": clean.get("state"),
            "summary": clean.get("summary"),
            "updatedAt": clean.get("updatedAt"),
            "version": clean.get("version", 1),
        },
    )


def handle_put_progress(
    user: Dict[str, Any], app_id: str, event: Dict[str, Any], table: Any
) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    body = parse_json_body(event)
    state_obj = body.get("state")
    if not isinstance(state_obj, dict):
        return json_response(400, {"error": "state must be a JSON object"})

    serialized_len = len(json.dumps(state_obj).encode("utf-8"))
    if serialized_len > MAX_PROGRESS_BYTES:
        return json_response(413, {"error": "Progress payload exceeds 100 KB limit"})

    summary = _normalize_summary(body.get("summary"))
    now_iso = iso_now()

    existing = table.get_item(
        Key={"PK": f"USER#{user['sub']}", "SK": f"PROGRESS#{app_id}"}
    ).get("Item")
    version = int(existing.get("version", 0)) + 1 if existing else 1

    item = {
        "PK": f"USER#{user['sub']}",
        "SK": f"PROGRESS#{app_id}",
        "GSI1PK": f"APP#{app_id}",
        "GSI1SK": f"{now_iso}#{user['sub']}",
        "entityType": "PROGRESS",
        "userId": user["sub"],
        "email": user["email"],
        "name": user.get("name", ""),
        "appId": app_id,
        "state": state_obj,
        "summary": summary,
        "updatedAt": now_iso,
        "version": version,
    }
    table.put_item(Item=to_dynamodb(item))
    _upsert_user_profile(table, user, app_id, now_iso, increment_login=False)

    return json_response(
        200,
        {"ok": True, "appId": app_id, "updatedAt": now_iso, "version": version, "summary": summary},
    )


def handle_admin_overview(
    user: Dict[str, Any], event: Dict[str, Any], table: Any
) -> Dict[str, Any]:
    if not user.get("isAdmin"):
        return json_response(403, {"error": "Admin access required"})

    qparams = event.get("queryStringParameters") or {}
    filter_app = (qparams.get("appId") or "").strip().lower()
    if filter_app and filter_app != "all":
        filter_app = validate_app_id(filter_app)
    else:
        filter_app = ""

    users_resp = table.query(
        IndexName="GSI1",
        KeyConditionExpression=_gsi1_eq("USERS"),
        ScanIndexForward=False,
        Limit=500,
    )
    users = [from_dynamodb(i) for i in users_resp.get("Items", [])]

    logins_resp = table.query(
        IndexName="GSI1",
        KeyConditionExpression=_gsi1_eq("LOGINS"),
        ScanIndexForward=False,
        Limit=100,
    )
    recent_logins = [from_dynamodb(i) for i in logins_resp.get("Items", [])]
    if filter_app:
        recent_logins = [l for l in recent_logins if l.get("appId") == filter_app]

    discovered_apps = set()
    for u in users:
        for a in u.get("appsUsed") or []:
            discovered_apps.add(a)
    if filter_app:
        discovered_apps.add(filter_app)

    apps_to_fetch = [filter_app] if filter_app else sorted(discovered_apps)
    progress_rows: List[Dict[str, Any]] = []
    for app_id in apps_to_fetch:
        p_resp = table.query(
            IndexName="GSI1",
            KeyConditionExpression=_gsi1_eq(f"APP#{app_id}"),
            ScanIndexForward=False,
            Limit=500,
        )
        for p in p_resp.get("Items", []):
            clean = from_dynamodb(p)
            progress_rows.append(
                {
                    "userId": clean.get("userId"),
                    "email": clean.get("email"),
                    "name": clean.get("name"),
                    "appId": clean.get("appId"),
                    "summary": clean.get("summary", {}),
                    "updatedAt": clean.get("updatedAt"),
                    "version": clean.get("version", 1),
                }
            )

    now_dt = datetime.datetime.now(datetime.timezone.utc)
    today_prefix = now_dt.strftime("%Y-%m-%d")
    week_cutoff = (now_dt - datetime.timedelta(days=7)).isoformat().replace("+00:00", "Z")

    active_today = sum(1 for u in users if str(u.get("lastLoginAt", "")).startswith(today_prefix))
    active_7d = sum(1 for u in users if str(u.get("lastLoginAt", "")) >= week_cutoff)
    total_logins = sum(int(u.get("loginCount", 0)) for u in users)
    avg_mastery = (
        round(
            sum(int((r.get("summary") or {}).get("completionPct", 0)) for r in progress_rows)
            / len(progress_rows)
        )
        if progress_rows
        else 0
    )

    progress_by_user: Dict[str, List[Dict[str, Any]]] = {}
    for row in progress_rows:
        progress_by_user.setdefault(row["userId"], []).append(row)

    enriched_users = []
    for u in users:
        u_prog = progress_by_user.get(u["userId"], [])
        if filter_app and not u_prog and filter_app not in (u.get("appsUsed") or []):
            continue
        enriched_users.append(
            {
                "userId": u["userId"],
                "email": u.get("email", ""),
                "name": u.get("name", ""),
                "picture": u.get("picture", ""),
                "hostedDomain": u.get("hostedDomain", ""),
                "firstLoginAt": u.get("firstLoginAt"),
                "lastLoginAt": u.get("lastLoginAt"),
                "loginCount": u.get("loginCount", 0),
                "appsUsed": u.get("appsUsed", []),
                "progress": u_prog,
            }
        )

    return json_response(
        200,
        {
            "kpis": {
                "totalStudents": len(users),
                "activeToday": active_today,
                "activeLast7Days": active_7d,
                "totalLogins": total_logins,
                "averageCompletionPct": avg_mastery,
            },
            "apps": sorted(discovered_apps),
            "users": enriched_users,
            "recentLogins": [
                {
                    "userId": l.get("userId"),
                    "email": l.get("email"),
                    "name": l.get("name"),
                    "appId": l.get("appId"),
                    "eventKind": l.get("eventKind", "google_login"),
                    "device": l.get("device", ""),
                    "timestamp": l.get("timestamp"),
                }
                for l in recent_logins
            ],
        },
    )


def handle_admin_user_detail(
    user: Dict[str, Any], target_user_id: str, table: Any
) -> Dict[str, Any]:
    if not user.get("isAdmin"):
        return json_response(403, {"error": "Admin access required"})

    resp = table.query(
        KeyConditionExpression=_pk_eq(f"USER#{target_user_id}"),
        ScanIndexForward=False,
        Limit=100,
    )
    items = [from_dynamodb(i) for i in resp.get("Items", [])]
    profile = None
    progress = []
    logins = []
    for item in items:
        sk = item.get("SK", "")
        if sk == "PROFILE":
            profile = item
        elif sk.startswith("PROGRESS#"):
            progress.append(
                {
                    "appId": item.get("appId"),
                    "summary": item.get("summary", {}),
                    "updatedAt": item.get("updatedAt"),
                    "version": item.get("version", 1),
                }
            )
        elif sk.startswith("LOGIN#"):
            logins.append(
                {
                    "appId": item.get("appId"),
                    "eventKind": item.get("eventKind", "google_login"),
                    "device": item.get("device", ""),
                    "timestamp": item.get("timestamp"),
                }
            )

    if not profile:
        return json_response(404, {"error": "Student not found"})

    return json_response(200, {"profile": profile, "progress": progress, "logins": logins})


# Condition builders (abstracted so unit tests can run without boto3 if needed)
def _pk_eq(pk_val: str):
    if Key is not None:
        return Key("PK").eq(pk_val)
    return ("eq", "PK", pk_val)


def _pk_sk_begins(pk_val: str, sk_prefix: str):
    if Key is not None:
        return Key("PK").eq(pk_val) & Key("SK").begins_with(sk_prefix)
    return ("pk_sk_begins", pk_val, sk_prefix)


def _gsi1_eq(val: str):
    if Key is not None:
        return Key("GSI1PK").eq(val)
    return ("eq", "GSI1PK", val)


def route_request(
    event: Dict[str, Any],
    table: Any = None,
    secret: Optional[str] = None,
    jwks_provider=None,
) -> Dict[str, Any]:
    http_ctx = (event.get("requestContext") or {}).get("http") or {}
    method = (http_ctx.get("method") or event.get("httpMethod") or "GET").upper()
    raw_path = event.get("rawPath") or http_ctx.get("path") or event.get("path") or "/"
    path = raw_path.rstrip("/") or "/"

    try:
        if method == "GET" and path == "/api/health":
            return json_response(
                200,
                {
                    "ok": True,
                    "googleConfigured": bool(os.environ.get("GOOGLE_CLIENT_ID", "").strip()),
                    "time": iso_now(),
                },
            )

        if method == "POST" and path == "/api/auth/logout":
            return handle_logout()

        db = table if table is not None else get_table()
        signing_secret = secret if secret is not None else get_session_secret()

        if method == "POST" and path == "/api/auth/google":
            return handle_auth_google(event, db, signing_secret, jwks_provider=jwks_provider)

        # Authenticated routes
        user = require_session(event, secret=signing_secret)

        if method == "GET" and path == "/api/me":
            return handle_me(user, db)

        m_prog = re.match(r"^/api/apps/([^/]+)/progress$", path)
        if m_prog:
            app_id = m_prog.group(1)
            if method == "GET":
                return handle_get_progress(user, app_id, db)
            if method == "PUT":
                return handle_put_progress(user, app_id, event, db)

        m_visit = re.match(r"^/api/apps/([^/]+)/visit$", path)
        if m_visit and method == "POST":
            return handle_visit(user, m_visit.group(1), event, db)

        if method == "GET" and path == "/api/admin/overview":
            return handle_admin_overview(user, event, db)

        m_admin_user = re.match(r"^/api/admin/users/([^/]+)$", path)
        if m_admin_user and method == "GET":
            return handle_admin_user_detail(user, m_admin_user.group(1), db)

        return json_response(404, {"error": f"Route not found: {method} {path}"})

    except AuthError as exc:
        return json_response(401, {"error": str(exc)})
    except ValueError as exc:
        return json_response(400, {"error": str(exc)})
    except Exception as exc:
        print(f"Unhandled error on {method} {path}: {exc!r}")
        return json_response(500, {"error": "Internal server error"})


def lambda_handler(event: Dict[str, Any], context: Any) -> Dict[str, Any]:
    return route_request(event)
