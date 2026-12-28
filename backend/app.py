"""AWS Lambda API handler for the Radhasakthi Multi-App Learning Platform."""

import base64
import datetime
import decimal
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
import uuid
from typing import Any, Callable, Dict, List, Optional, Tuple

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
MAX_CHAT_MESSAGES = 12
MAX_STORED_CHAT_MESSAGES = 24
MAX_CHAT_MSG_CHARS = 800
MAX_STORED_ASSISTANT_CHARS = 2800
DEFAULT_AI_DAILY_LIMIT = 40
APP_ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,48}$")
QUESTION_ID_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$")

_table_cache = None
_session_secret_cache: Optional[str] = None
_gemini_api_key_cache: Optional[str] = None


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


def get_gemini_api_key() -> str:
    global _gemini_api_key_cache
    if _gemini_api_key_cache:
        return _gemini_api_key_cache
    direct = os.environ.get("GEMINI_API_KEY", "").strip()
    if direct:
        _gemini_api_key_cache = direct
        return direct
    param_name = os.environ.get("GEMINI_API_KEY_PARAM", "/radhasakthi/learn/gemini-api-key").strip()
    if not param_name or boto3 is None:
        raise RuntimeError("Gemini API key is not configured")
    ssm = boto3.client("ssm")
    resp = ssm.get_parameter(Name=param_name, WithDecryption=True)
    val = str(resp["Parameter"]["Value"]).strip()
    if not val:
        raise RuntimeError("Gemini API key parameter is empty")
    _gemini_api_key_cache = val
    return val


def _get_ai_daily_limit() -> int:
    raw = os.environ.get("AI_DAILY_LIMIT", str(DEFAULT_AI_DAILY_LIMIT))
    try:
        return max(1, int(raw))
    except Exception:
        return DEFAULT_AI_DAILY_LIMIT


def _get_chat_quota_count(table: Any, user_sub: str, today_str: str) -> int:
    item = table.get_item(
        Key={"PK": f"USER#{user_sub}", "SK": f"CHATQUOTA#{today_str}"}
    ).get("Item")
    if not item:
        return 0
    try:
        return max(0, int(item.get("count", 0)))
    except Exception:
        return 0


def _save_chat_quota_count(
    table: Any, user_sub: str, today_str: str, new_count: int, now_iso: str
) -> None:
    table.put_item(
        Item=to_dynamodb(
            {
                "PK": f"USER#{user_sub}",
                "SK": f"CHATQUOTA#{today_str}",
                "entityType": "CHATQUOTA",
                "userId": user_sub,
                "date": today_str,
                "count": new_count,
                "updatedAt": now_iso,
            }
        )
    )


def _clip(val: Any, limit: int) -> str:
    return str(val or "").strip()[:limit]


def _build_tutor_system_prompt(app_id: str, qctx: Dict[str, Any]) -> str:
    ps_id = _clip(qctx.get("psId"), 32)
    unit = _clip(qctx.get("unit"), 64)
    qtype = _clip(qctx.get("type"), 24)
    title = _clip(qctx.get("title"), 160)
    prompt = _clip(qctx.get("prompt"), 1400)
    unit_label = _clip(qctx.get("unitLabel"), 32)
    hint = _clip(qctx.get("hint"), 400)
    display_answer = _clip(qctx.get("displayAnswer"), 200)
    explanation = _clip(qctx.get("explanation"), 1000)
    trap = _clip(qctx.get("trap"), 400)
    student_answered = bool(qctx.get("studentAnswered"))
    student_attempt = _clip(qctx.get("studentAttempt"), 300)

    choices_raw = qctx.get("choices") or []
    choices_lines = []
    if isinstance(choices_raw, list):
        letters = ["A", "B", "C", "D", "E"]
        for i, ch in enumerate(choices_raw[:5]):
            lbl = letters[i] if i < len(letters) else str(i + 1)
            choices_lines.append(f"  {lbl}) {_clip(ch, 240)}")

    parts_raw = qctx.get("parts") or []
    parts_lines = []
    if isinstance(parts_raw, list):
        for pt in parts_raw[:6]:
            if isinstance(pt, dict):
                parts_lines.append(f"  {_clip(pt.get('label'), 12)} {_clip(pt.get('text'), 300)}")

    steps_raw = qctx.get("steps") or []
    steps_lines = []
    if isinstance(steps_raw, list):
        for idx, st in enumerate(steps_raw[:8], 1):
            steps_lines.append(f"  {idx}. {_clip(st, 260)}")

    rubric_raw = qctx.get("rubric") or []
    rubric_lines = []
    if isinstance(rubric_raw, list):
        for rb in rubric_raw[:6]:
            if isinstance(rb, dict):
                rubric_lines.append(
                    f"  +{rb.get('pts', 1)} pt: {_clip(rb.get('criteria'), 180)} | Model: {_clip(rb.get('modelAnswer'), 240)}"
                )

    context_blocks = [
        f"App: {app_id}",
        f"Standard / Unit: {ps_id} ({unit})" if ps_id or unit else "",
        f"Question Type: {qtype} | Title: {title}" if title or qtype else "",
        f"Problem Prompt:\n{prompt}" if prompt else "",
        ("Answer Choices:\n" + "\n".join(choices_lines)) if choices_lines else "",
        ("FRQ Parts:\n" + "\n".join(parts_lines)) if parts_lines else "",
        f"Expected Unit: {unit_label}" if unit_label else "",
        f"Official Hint: {hint}" if hint else "",
        f"Reference Answer (for tutor accuracy only): {display_answer}" if display_answer else "",
        f"Reference Explanation: {explanation}" if explanation else "",
        ("Worked Steps:\n" + "\n".join(steps_lines)) if steps_lines else "",
        ("AP Rubric:\n" + "\n".join(rubric_lines)) if rubric_lines else "",
        f"Common AP Trap: {trap}" if trap else "",
    ]
    problem_block = "\n".join(b for b in context_blocks if b)

    if student_answered:
        mode_block = (
            "MODE: DEEP-DIVE EXPLANATION (student has already attempted or revealed this question).\n"
            + (f"Student's attempt: {student_attempt}\n" if student_attempt else "")
            + "- Give a crystal-clear, thorough AP Chemistry conceptual explanation connected to the underlying principle.\n"
            "- If the student made a mistake, gently diagnose the exact sign, unit, stoichiometric, or conceptual misconception.\n"
            "- Explain why distractors or common AP traps fail when relevant, and offer a brief follow-up conceptual question or deeper insight if helpful."
        )
    else:
        mode_block = (
            "MODE: SOCRATIC COACHING (student has NOT answered this question yet).\n"
            "- Guide the student step-by-step using warm, encouraging Socratic tutoring.\n"
            "- Help them identify the right AP Chemistry principle, equation, units, and sign convention.\n"
            "- Do NOT reveal the final multiple-choice letter or final calculated numeric answer unless the student explicitly asks you to just reveal the answer.\n"
            "- End with one short guiding question or next micro-step so the student stays actively thinking."
        )

    return (
        "You are an expert, encouraging AP Chemistry tutor helping a high school student master MP3 topics "
        "(Thermochemistry PS19–PS21, Electrochemistry PS22–PS23, Solutions & Solubility PS24–PS26) for the AP Chemistry Exam.\n\n"
        f"{mode_block}\n\n"
        "STYLE & GUARDRAILS:\n"
        "- Stay focused on AP Chemistry and this problem (politely redirect unrelated off-topic requests).\n"
        "- Keep replies well-structured and digestible (typically 80–220 words unless the student asks for a complete derivation).\n"
        "- Use clean plain Markdown (**bold**, bullet points, inline `equations`) and clean Unicode chemistry symbols "
        "(ΔH°, ΔS°, ΔG°, E°cell, Ksp, →, −, ×, ₂, ⁺, ⁻). NEVER use raw HTML tags or LaTeX ($...$, $$...$$, \\Delta, \\cdot, \\frac); write equations like `q = m × c × ΔT`.\n"
        "- Double-check all arithmetic, signs (+/−), unit conversions (J ↔ kJ, °C ↔ K, mL ↔ L), and AP College Board justifications.\n\n"
        f"CURRENT PROBLEM CONTEXT:\n{problem_block}"
    )


def _call_gemini_api(
    system_prompt: str,
    messages: List[Dict[str, str]],
    model_id: str,
    api_key: str,
) -> str:
    safe_model = urllib.parse.quote(model_id, safe=".-_")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{safe_model}:generateContent"
    payload: Dict[str, Any] = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": [
            {
                "role": "model" if m["role"] == "assistant" else "user",
                "parts": [{"text": m["content"]}],
            }
            for m in messages
        ],
        "generationConfig": {
            "temperature": 0.35,
            "maxOutputTokens": 1200,
        },
    }
    if "2.5" in model_id:
        payload["generationConfig"]["thinkingConfig"] = {"thinkingBudget": 128}

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=24) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_body = ""
        try:
            err_body = exc.read().decode("utf-8", errors="ignore")[:300]
        except Exception:
            pass
        print(f"Gemini API HTTP {exc.code}: {err_body}")
        if exc.code == 429:
            raise RuntimeError("AI tutor is temporarily busy (provider rate limit). Please try again in a few seconds.")
        raise RuntimeError(f"AI tutor service error ({exc.code}). Please try again.")
    except Exception as exc:
        print(f"Gemini API request failed: {exc!r}")
        raise RuntimeError("Could not reach the AI tutor right now. Please try again.")

    candidates = data.get("candidates") or []
    if not candidates:
        raise RuntimeError("AI tutor returned an empty response. Please rephrase and try again.")
    parts = ((candidates[0].get("content") or {}).get("parts")) or []
    texts = [str(p.get("text") or "") for p in parts if isinstance(p, dict) and p.get("text") and not p.get("thought")]
    reply = "\n".join(t.strip() for t in texts if t.strip()).strip()
    if not reply:
        raise RuntimeError("AI tutor returned an empty response. Please try again.")
    return reply


def _call_bedrock_converse(
    system_prompt: str,
    messages: List[Dict[str, str]],
    model_id: str,
) -> str:
    if boto3 is None:
        raise RuntimeError("boto3 is unavailable for Bedrock")
    client = boto3.client("bedrock-runtime")
    bedrock_msgs = [
        {"role": m["role"], "content": [{"text": m["content"]}]}
        for m in messages
    ]
    resp = client.converse(
        modelId=model_id,
        system=[{"text": system_prompt}],
        messages=bedrock_msgs,
        inferenceConfig={"maxTokens": 700, "temperature": 0.35},
    )
    blocks = ((resp.get("output") or {}).get("message") or {}).get("content") or []
    texts = [str(b.get("text") or "").strip() for b in blocks if isinstance(b, dict) and b.get("text")]
    reply = "\n".join(t for t in texts if t).strip()
    if not reply:
        raise RuntimeError("AI tutor returned an empty response. Please try again.")
    return reply


def _invoke_configured_ai(
    system_prompt: str, messages: List[Dict[str, str]]
) -> Tuple[str, str]:
    provider = os.environ.get("AI_PROVIDER", "gemini").strip().lower()
    if provider == "bedrock":
        model_id = os.environ.get("BEDROCK_MODEL_ID", "us.amazon.nova-2-lite-v1:0").strip()
        return _call_bedrock_converse(system_prompt, messages, model_id), model_id
    model_id = os.environ.get("GEMINI_MODEL_ID", "gemini-3.5-flash-lite").strip()
    api_key = get_gemini_api_key()
    return _call_gemini_api(system_prompt, messages, model_id, api_key), model_id


def _validate_question_id(question_id: str) -> str:
    clean = str(question_id or "").strip()
    if not QUESTION_ID_RE.match(clean):
        raise ValueError("Invalid questionId")
    return clean


def _chat_pk(user_sub: str, app_id: str) -> str:
    return f"CHAT#{user_sub}#{app_id}"


def _save_tutor_chat_thread(
    table: Any,
    user_sub: str,
    app_id: str,
    question_id: str,
    messages: List[Dict[str, str]],
    now_iso: str,
) -> None:
    trimmed = messages[-MAX_STORED_CHAT_MESSAGES:]
    table.put_item(
        Item=to_dynamodb(
            {
                "PK": _chat_pk(user_sub, app_id),
                "SK": f"Q#{question_id}",
                "entityType": "CHAT",
                "userId": user_sub,
                "appId": app_id,
                "questionId": question_id,
                "messages": trimmed,
                "updatedAt": now_iso,
            }
        )
    )


def handle_get_tutor_chats(
    user: Dict[str, Any],
    app_id: str,
    table: Any,
) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    resp = table.query(
        KeyConditionExpression=_pk_eq(_chat_pk(user["sub"], app_id)),
        Limit=100,
    )
    chats: Dict[str, List[Dict[str, str]]] = {}
    for raw_item in resp.get("Items", []):
        item = from_dynamodb(raw_item)
        qid = item.get("questionId") or str(item.get("SK", "")).replace("Q#", "", 1)
        msgs = item.get("messages")
        if qid and isinstance(msgs, list) and msgs:
            chats[qid] = msgs

    daily_limit = _get_ai_daily_limit()
    today_str = iso_now()[:10]
    used = _get_chat_quota_count(table, user["sub"], today_str)
    remaining = max(0, daily_limit - used)
    return json_response(
        200,
        {
            "appId": app_id,
            "chats": chats,
            "usedToday": used,
            "remainingToday": remaining,
            "dailyLimit": daily_limit,
        },
    )


def handle_delete_tutor_chat(
    user: Dict[str, Any],
    app_id: str,
    question_id: str,
    table: Any,
) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    qid = _validate_question_id(question_id)
    table.delete_item(Key={"PK": _chat_pk(user["sub"], app_id), "SK": f"Q#{qid}"})
    return json_response(200, {"ok": True, "appId": app_id, "questionId": qid})


def handle_tutor_chat(
    user: Dict[str, Any],
    app_id: str,
    event: Dict[str, Any],
    table: Any,
    ai_caller: Optional[Callable[[str, List[Dict[str, str]]], Tuple[str, str]]] = None,
) -> Dict[str, Any]:
    app_id = validate_app_id(app_id)
    body = parse_json_body(event)
    raw_messages = body.get("messages")
    if not isinstance(raw_messages, list) or not raw_messages:
        return json_response(400, {"error": "messages must be a non-empty list"})

    raw_qid = str(body.get("questionId") or "").strip()
    question_id = _validate_question_id(raw_qid) if raw_qid else ""

    stored_messages: List[Dict[str, str]] = []
    for item in raw_messages[-MAX_STORED_CHAT_MESSAGES:]:
        if not isinstance(item, dict):
            continue
        role = str(item.get("role") or "").strip().lower()
        if role not in ("user", "assistant"):
            continue
        max_len = MAX_STORED_ASSISTANT_CHARS if role == "assistant" else MAX_CHAT_MSG_CHARS
        content = str(item.get("content") or "").strip()[:max_len]
        if not content:
            continue
        # Merge consecutive messages of the same role cleanly
        if stored_messages and stored_messages[-1]["role"] == role:
            stored_messages[-1]["content"] = (
                stored_messages[-1]["content"] + "\n" + content
            )[:max_len]
        else:
            stored_messages.append({"role": role, "content": content})

    if not stored_messages or stored_messages[-1]["role"] != "user":
        return json_response(400, {"error": "Last message must be a non-empty user message"})

    # Ensure conversation starts with a user message (required by Gemini & Bedrock)
    while stored_messages and stored_messages[0]["role"] != "user":
        stored_messages.pop(0)
    if not stored_messages:
        return json_response(400, {"error": "At least one user message is required"})

    # Send at most MAX_CHAT_MESSAGES recent turns to the AI provider
    cleaned_messages = stored_messages[-MAX_CHAT_MESSAGES:]
    while cleaned_messages and cleaned_messages[0]["role"] != "user":
        cleaned_messages = cleaned_messages[1:]

    qctx = body.get("questionContext")
    if not isinstance(qctx, dict):
        qctx = {}

    daily_limit = _get_ai_daily_limit()
    now_iso = iso_now()
    today_str = now_iso[:10]
    used = _get_chat_quota_count(table, user["sub"], today_str)
    if used >= daily_limit:
        return json_response(
            429,
            {
                "error": f"Daily AI Tutor limit reached ({daily_limit} messages/day). Your quota resets tomorrow (UTC)!",
                "usedToday": used,
                "remainingToday": 0,
                "dailyLimit": daily_limit,
            },
        )

    system_prompt = _build_tutor_system_prompt(app_id, qctx)
    caller = ai_caller if ai_caller is not None else _invoke_configured_ai
    try:
        reply, model_used = caller(system_prompt, cleaned_messages)
    except RuntimeError as exc:
        return json_response(502, {"error": str(exc)})

    new_count = used + 1
    _save_chat_quota_count(table, user["sub"], today_str, new_count, now_iso)
    if question_id:
        persisted = stored_messages + [{"role": "assistant", "content": reply[:MAX_STORED_ASSISTANT_CHARS]}]
        _save_tutor_chat_thread(table, user["sub"], app_id, question_id, persisted, now_iso)

    remaining = max(0, daily_limit - new_count)
    return json_response(
        200,
        {
            "reply": reply,
            "model": model_used,
            "usedToday": new_count,
            "remainingToday": remaining,
            "dailyLimit": daily_limit,
        },
    )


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
    ai_caller=None,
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
                    "aiProvider": os.environ.get("AI_PROVIDER", "gemini").strip().lower(),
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

        m_chat = re.match(r"^/api/apps/([^/]+)/tutor-chat$", path)
        if m_chat:
            app_id = m_chat.group(1)
            if method == "GET":
                return handle_get_tutor_chats(user, app_id, db)
            if method == "POST":
                return handle_tutor_chat(user, app_id, event, db, ai_caller=ai_caller)

        m_chat_del = re.match(r"^/api/apps/([^/]+)/tutor-chat/([^/]+)$", path)
        if m_chat_del and method == "DELETE":
            return handle_delete_tutor_chat(user, m_chat_del.group(1), m_chat_del.group(2), db)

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
