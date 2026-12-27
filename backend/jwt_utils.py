"""Zero-dependency JWT utilities for Google RS256 ID tokens and HS256 session cookies."""

import base64
import hashlib
import hmac
import json
import time
import urllib.request
from typing import Any, Callable, Dict, Iterable, Optional

GOOGLE_JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs"
GOOGLE_ISSUERS = {"https://accounts.google.com", "accounts.google.com"}

# RFC 8017 Section 9.2 DER prefix for SHA-256 DigestInfo
_SHA256_DIGEST_INFO_PREFIX = bytes.fromhex(
    "3031300d060960864801650304020105000420"
)

_jwks_cache: Dict[str, Any] = {"keys": [], "expires_at": 0.0}


class AuthError(Exception):
    """Raised when a token is malformed, expired, or fails signature/claim checks."""


def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def b64url_decode(data: str) -> bytes:
    padding = "=" * (-len(data) % 4)
    try:
        return base64.urlsafe_b64decode(data + padding)
    except Exception as exc:
        raise AuthError("Invalid base64url encoding") from exc


def _parse_jwt_parts(token: str):
    if not isinstance(token, str) or token.count(".") != 2:
        raise AuthError("Malformed JWT")
    header_b64, payload_b64, sig_b64 = token.split(".")
    try:
        header = json.loads(b64url_decode(header_b64).decode("utf-8"))
        payload = json.loads(b64url_decode(payload_b64).decode("utf-8"))
    except Exception as exc:
        raise AuthError("Malformed JWT JSON") from exc
    if not isinstance(header, dict) or not isinstance(payload, dict):
        raise AuthError("Malformed JWT structure")
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    signature = b64url_decode(sig_b64)
    return header, payload, signing_input, signature


def verify_rs256_signature(signing_input: bytes, signature: bytes, jwk: Dict[str, Any]) -> bool:
    """Verify an RSASSA-PKCS1-v1_5 SHA-256 signature against an RSA JWK."""
    if jwk.get("kty") != "RSA" or "n" not in jwk or "e" not in jwk:
        return False

    n_bytes = b64url_decode(jwk["n"])
    e_bytes = b64url_decode(jwk["e"])
    n = int.from_bytes(n_bytes, "big")
    e = int.from_bytes(e_bytes, "big")
    if n <= 0 or e <= 0:
        return False

    k = (n.bit_length() + 7) // 8
    if len(signature) != k:
        return False

    s = int.from_bytes(signature, "big")
    if s < 0 or s >= n:
        return False

    m = pow(s, e, n)
    em = m.to_bytes(k, "big")

    digest = hashlib.sha256(signing_input).digest()
    t = _SHA256_DIGEST_INFO_PREFIX + digest
    ps_len = k - len(t) - 3
    if ps_len < 8:
        return False

    expected_em = b"\x00\x01" + (b"\xff" * ps_len) + b"\x00" + t
    return hmac.compare_digest(em, expected_em)


def fetch_google_jwks(force_refresh: bool = False) -> list:
    now = time.time()
    if not force_refresh and _jwks_cache["keys"] and now < _jwks_cache["expires_at"]:
        return _jwks_cache["keys"]

    req = urllib.request.Request(
        GOOGLE_JWKS_URL,
        headers={"Accept": "application/json", "User-Agent": "radhasakthi-learn/1.0"},
    )
    with urllib.request.urlopen(req, timeout=5) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    keys = data.get("keys", [])
    _jwks_cache["keys"] = keys
    _jwks_cache["expires_at"] = now + 3600
    return keys


def verify_google_id_token(
    id_token: str,
    expected_client_id: str,
    allowed_domains: Optional[Iterable[str]] = None,
    jwks_provider: Optional[Callable[[bool], list]] = None,
    now: Optional[float] = None,
) -> Dict[str, Any]:
    """Verify a Google Identity Services OIDC ID token and return its claims."""
    if not expected_client_id:
        raise AuthError("Google Sign-In is not configured on the server yet")

    header, payload, signing_input, signature = _parse_jwt_parts(id_token)
    if header.get("alg") != "RS256":
        raise AuthError("Unsupported token algorithm")

    kid = header.get("kid")
    provider = jwks_provider or fetch_google_jwks

    keys = provider(False)
    matching = [k for k in keys if (not kid or k.get("kid") == kid)]
    if not matching:
        keys = provider(True)
        matching = [k for k in keys if (not kid or k.get("kid") == kid)]

    if not matching:
        raise AuthError("Unable to find matching Google signing key")

    if not any(verify_rs256_signature(signing_input, signature, k) for k in matching):
        raise AuthError("Invalid Google token signature")

    current = time.time() if now is None else now
    if payload.get("iss") not in GOOGLE_ISSUERS:
        raise AuthError("Invalid token issuer")
    if payload.get("aud") != expected_client_id:
        raise AuthError("Token audience mismatch")

    exp = payload.get("exp")
    if not isinstance(exp, (int, float)) or current > float(exp) + 60:
        raise AuthError("Google token expired")

    if payload.get("email_verified") is not True:
        raise AuthError("Google email is not verified")

    sub = str(payload.get("sub") or "").strip()
    email = str(payload.get("email") or "").strip().lower()
    if not sub or not email:
        raise AuthError("Missing required identity claims")

    domains = {d.strip().lower() for d in (allowed_domains or []) if d and d.strip()}
    if domains:
        hd = str(payload.get("hd") or "").strip().lower()
        email_domain = email.split("@", 1)[-1] if "@" in email else ""
        if hd not in domains and email_domain not in domains:
            raise AuthError("Account domain is not authorized for this school platform")

    return {
        "sub": sub,
        "email": email,
        "name": str(payload.get("name") or email.split("@")[0]).strip(),
        "givenName": str(
            payload.get("given_name")
            or str(payload.get("name") or email.split("@")[0]).split()[0]
        ).strip(),
        "picture": str(payload.get("picture") or "").strip(),
        "hostedDomain": str(payload.get("hd") or "").strip().lower(),
    }


def sign_session_token(
    claims: Dict[str, Any],
    secret: str,
    ttl_seconds: int = 14 * 86400,
    now: Optional[int] = None,
) -> str:
    """Create an HS256-signed application session JWT."""
    iat = int(time.time()) if now is None else int(now)
    header = {"alg": "HS256", "typ": "JWT"}
    body = {
        "sub": claims["sub"],
        "email": claims["email"],
        "name": claims.get("name", ""),
        "givenName": claims.get("givenName", ""),
        "picture": claims.get("picture", ""),
        "iat": iat,
        "exp": iat + ttl_seconds,
    }
    header_b64 = b64url_encode(json.dumps(header, separators=(",", ":")).encode("utf-8"))
    payload_b64 = b64url_encode(json.dumps(body, separators=(",", ":")).encode("utf-8"))
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    sig = hmac.new(secret.encode("utf-8"), signing_input, hashlib.sha256).digest()
    return f"{header_b64}.{payload_b64}.{b64url_encode(sig)}"


def verify_session_token(
    token: str,
    secret: str,
    now: Optional[float] = None,
) -> Dict[str, Any]:
    """Verify an HS256-signed application session JWT."""
    header, payload, signing_input, signature = _parse_jwt_parts(token)
    if header.get("alg") != "HS256":
        raise AuthError("Unsupported session token algorithm")
    expected_sig = hmac.new(secret.encode("utf-8"), signing_input, hashlib.sha256).digest()
    if not hmac.compare_digest(signature, expected_sig):
        raise AuthError("Invalid session signature")
    current = time.time() if now is None else now
    exp = payload.get("exp")
    if not isinstance(exp, (int, float)) or current > float(exp):
        raise AuthError("Session expired")
    if not payload.get("sub") or not payload.get("email"):
        raise AuthError("Malformed session claims")
    return payload
