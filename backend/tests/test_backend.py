"""Unit tests for the Radhasakthi Multi-App Learning Platform backend."""

import json
import os
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

import app  # noqa: E402
import jwt_utils  # noqa: E402


class InMemoryDynamoTable:
    """Minimal DynamoDB single-table + GSI1 simulator for offline unit tests."""

    def __init__(self):
        self.items = {}

    def put_item(self, Item):
        self.items[(Item["PK"], Item["SK"])] = dict(Item)

    def get_item(self, Key):
        item = self.items.get((Key["PK"], Key["SK"]))
        return {"Item": dict(item)} if item else {}

    def delete_item(self, Key):
        self.items.pop((Key["PK"], Key["SK"]), None)

    def query(self, KeyConditionExpression, IndexName=None, ScanIndexForward=True, Limit=100):
        # Support both boto3 KeyCondition objects and tuple fallbacks
        results = []
        if isinstance(KeyConditionExpression, tuple):
            kind = KeyConditionExpression[0]
            if kind == "eq":
                attr, val = KeyConditionExpression[1], KeyConditionExpression[2]
                results = [dict(v) for v in self.items.values() if v.get(attr) == val]
            elif kind == "pk_sk_begins":
                pk_val, prefix = KeyConditionExpression[1], KeyConditionExpression[2]
                results = [
                    dict(v)
                    for v in self.items.values()
                    if v.get("PK") == pk_val and str(v.get("SK", "")).startswith(prefix)
                ]
        else:
            # Evaluate boto3 Attr/Key condition expressions directly
            results = self._eval_boto_condition(KeyConditionExpression)

        sort_key = "GSI1SK" if IndexName == "GSI1" else "SK"
        results.sort(key=lambda x: str(x.get(sort_key, "")), reverse=not ScanIndexForward)
        return {"Items": results[:Limit]}

    def _eval_boto_condition(self, cond):
        from boto3.dynamodb.conditions import And, BeginsWith, Equals

        def matches(item, expr):
            if isinstance(expr, Equals):
                attr, val = expr.get_expression()["values"]
                return item.get(attr.name) == val
            if isinstance(expr, BeginsWith):
                attr, val = expr.get_expression()["values"]
                return str(item.get(attr.name, "")).startswith(val)
            if isinstance(expr, And):
                return all(matches(item, sub) for sub in expr.get_expression()["values"])
            raise NotImplementedError(f"Unsupported condition: {expr!r}")

        return [dict(v) for v in self.items.values() if matches(v, cond)]


def make_rsa_test_keypair():
    """Generate a temporary 2048-bit RSA keypair using openssl and return (priv_pem_path, jwk)."""
    tmpdir = tempfile.TemporaryDirectory()
    priv_path = Path(tmpdir.name) / "test_rsa.pem"
    subprocess.run(
        ["openssl", "genpkey", "-algorithm", "RSA", "-pkeyopt", "rsa_keygen_bits:2048", "-out", str(priv_path)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    txt = subprocess.check_output(
        ["openssl", "pkey", "-in", str(priv_path), "-text", "-noout"], text=True
    )
    # Parse modulus hex and publicExponent
    lines = txt.splitlines()
    mod_hex = []
    in_mod = False
    exp_int = 65537
    for line in lines:
        if line.startswith("modulus:"):
            in_mod = True
            continue
        if in_mod:
            if line.startswith("    "):
                mod_hex.append(line.strip().replace(":", ""))
            else:
                in_mod = False
        if line.startswith("publicExponent:"):
            exp_int = int(line.split()[1])

    mod_bytes = bytes.fromhex("".join(mod_hex))
    if mod_bytes[0] == 0:
        mod_bytes = mod_bytes[1:]
    exp_bytes = exp_int.to_bytes((exp_int.bit_length() + 7) // 8, "big")

    jwk = {
        "kty": "RSA",
        "kid": "test-kid-1",
        "alg": "RS256",
        "use": "sig",
        "n": jwt_utils.b64url_encode(mod_bytes),
        "e": jwt_utils.b64url_encode(exp_bytes),
    }
    return tmpdir, priv_path, jwk


def sign_rs256_jwt(priv_path: Path, header: dict, payload: dict) -> str:
    h_b64 = jwt_utils.b64url_encode(json.dumps(header, separators=(",", ":")).encode("utf-8"))
    p_b64 = jwt_utils.b64url_encode(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    signing_input = f"{h_b64}.{p_b64}".encode("ascii")
    proc = subprocess.run(
        ["openssl", "dgst", "-sha256", "-sign", str(priv_path)],
        input=signing_input,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=True,
    )
    return f"{h_b64}.{p_b64}.{jwt_utils.b64url_encode(proc.stdout)}"


def http_event(method, path, body=None, cookies=None, headers=None, query=None):
    return {
        "rawPath": path,
        "requestContext": {"http": {"method": method, "path": path}},
        "headers": headers or {"user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) AppleWebKit/605.1.15 Version/18.0 Safari/604.1"},
        "cookies": cookies or [],
        "queryStringParameters": query or {},
        "body": json.dumps(body) if body is not None else "",
        "isBase64Encoded": False,
    }


def extract_cookie_pair(resp):
    cookie = resp["cookies"][0]
    return cookie.split(";", 1)[0]


class LearnPlatformBackendTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmpdir, cls.priv_path, cls.jwk = make_rsa_test_keypair()

    @classmethod
    def tearDownClass(cls):
        cls.tmpdir.cleanup()

    def setUp(self):
        self.db = InMemoryDynamoTable()
        self.secret = "super-secret-test-signing-key-32bytes"
        self.client_id = "123456-test.apps.googleusercontent.com"
        os.environ["GOOGLE_CLIENT_ID"] = self.client_id
        os.environ["ADMIN_EMAILS"] = "nagaprabhu@gmail.com,radhasakthisolutions@gmail.com"
        os.environ["ALLOWED_DOMAINS"] = ""

    def _google_token(self, sub, email, name, exp_offset=3600, aud=None):
        now = int(time.time())
        return sign_rs256_jwt(
            self.priv_path,
            {"alg": "RS256", "kid": "test-kid-1", "typ": "JWT"},
            {
                "iss": "https://accounts.google.com",
                "aud": aud or self.client_id,
                "sub": sub,
                "email": email,
                "email_verified": True,
                "name": name,
                "given_name": name.split()[0],
                "picture": "https://example.com/avatar.png",
                "iat": now,
                "exp": now + exp_offset,
            },
        )

    def _jwks(self, _force=False):
        return [self.jwk]

    def test_health_endpoint(self):
        resp = app.route_request(http_event("GET", "/api/health"), table=self.db, secret=self.secret)
        self.assertEqual(resp["statusCode"], 200)
        body = json.loads(resp["body"])
        self.assertTrue(body["ok"])
        self.assertTrue(body["googleConfigured"])

    def test_google_login_progress_sync_and_multi_app(self):
        token = self._google_token("stu-101", "maya.student@gmail.com", "Maya Patel")
        login_resp = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": token, "appId": "apchem-mp3"}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        self.assertEqual(login_resp["statusCode"], 200)
        login_data = json.loads(login_resp["body"])
        self.assertEqual(login_data["user"]["email"], "maya.student@gmail.com")
        self.assertFalse(login_data["user"]["isAdmin"])
        self.assertEqual(login_data["user"]["loginCount"], 1)
        cookie = extract_cookie_pair(login_resp)

        # Save AP Chem progress (including practice metrics)
        put_resp = app.route_request(
            http_event(
                "PUT",
                "/api/apps/apchem-mp3/progress",
                {
                    "state": {
                        "blockDay": "B",
                        "kbhStatus": {"ps19-1": "mastered"},
                        "practiceStatus": {"ps19-mcq-1": {"status": "correct", "attempts": 1}},
                    },
                    "summary": {
                        "completionPct": 25,
                        "masteredCount": 10,
                        "totalCount": 40,
                        "practiceSolved": 12,
                        "practiceAttempted": 15,
                        "practiceTotal": 48,
                        "practiceAccuracyPct": 80,
                        "streakDays": 3,
                    },
                },
                cookies=[cookie],
            ),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(put_resp["statusCode"], 200)

        # Save future Physics progress under the same student!
        phys_resp = app.route_request(
            http_event(
                "PUT",
                "/api/apps/physics-unit1/progress",
                {
                    "state": {"completed": ["kinematics-1"]},
                    "summary": {"completionPct": 50, "masteredCount": 5, "totalCount": 10, "streakDays": 1},
                },
                cookies=[cookie],
            ),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(phys_resp["statusCode"], 200)

        # Reload AP Chem progress
        get_resp = app.route_request(
            http_event("GET", "/api/apps/apchem-mp3/progress", cookies=[cookie]),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(get_resp["statusCode"], 200)
        prog = json.loads(get_resp["body"])
        self.assertEqual(prog["state"]["blockDay"], "B")
        self.assertEqual(prog["state"]["practiceStatus"]["ps19-mcq-1"]["status"], "correct")
        self.assertEqual(prog["summary"]["completionPct"], 25)
        self.assertEqual(prog["summary"]["practiceSolved"], 12)
        self.assertEqual(prog["summary"]["practiceAttempted"], 15)
        self.assertEqual(prog["summary"]["practiceTotal"], 48)
        self.assertEqual(prog["summary"]["practiceAccuracyPct"], 80)

        # /api/me returns summaries for both apps (with defaults for apps omitting practice)
        me_resp = app.route_request(
            http_event("GET", "/api/me", cookies=[cookie]),
            table=self.db,
            secret=self.secret,
        )
        me_data = json.loads(me_resp["body"])
        self.assertIn("apchem-mp3", me_data["progressSummaries"])
        self.assertIn("physics-unit1", me_data["progressSummaries"])
        self.assertEqual(me_data["progressSummaries"]["apchem-mp3"]["summary"]["practiceSolved"], 12)
        self.assertEqual(me_data["progressSummaries"]["physics-unit1"]["summary"]["practiceTotal"], 0)

    def test_practice_summary_normalization_clamping_and_defaults(self):
        norm_empty = app._normalize_summary({})
        self.assertEqual(norm_empty["practiceSolved"], 0)
        self.assertEqual(norm_empty["practiceAttempted"], 0)
        self.assertEqual(norm_empty["practiceTotal"], 0)
        self.assertEqual(norm_empty["practiceAccuracyPct"], 0)

        norm_clamped = app._normalize_summary(
            {
                "practiceSolved": -5,
                "practiceAttempted": "14.6",
                "practiceTotal": 48,
                "practiceAccuracyPct": 145,
            }
        )
        self.assertEqual(norm_clamped["practiceSolved"], 0)
        self.assertEqual(norm_clamped["practiceAttempted"], 15)
        self.assertEqual(norm_clamped["practiceTotal"], 48)
        self.assertEqual(norm_clamped["practiceAccuracyPct"], 100)

    def test_tampered_and_expired_google_token_rejected(self):
        expired = self._google_token("stu-2", "expired@gmail.com", "Old User", exp_offset=-120)
        resp = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": expired}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        self.assertEqual(resp["statusCode"], 401)

        valid = self._google_token("stu-3", "good@gmail.com", "Good User")
        tampered = valid[:-4] + "AAAA"
        resp2 = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": tampered}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        self.assertEqual(resp2["statusCode"], 401)

    def test_admin_rbac_and_overview(self):
        # Student tries admin endpoint -> 403
        stu_token = self._google_token("stu-1", "kid@school.edu", "Alex Kim")
        stu_login = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": stu_token, "appId": "apchem-mp3"}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        stu_cookie = extract_cookie_pair(stu_login)
        app.route_request(
            http_event(
                "PUT",
                "/api/apps/apchem-mp3/progress",
                {"state": {"blockDay": "A"}, "summary": {"completionPct": 60, "masteredCount": 24, "totalCount": 40}},
                cookies=[stu_cookie],
            ),
            table=self.db,
            secret=self.secret,
        )

        forbidden = app.route_request(
            http_event("GET", "/api/admin/overview", cookies=[stu_cookie]),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(forbidden["statusCode"], 403)

        # Admin logs in -> 200 with student & login activity
        admin_token = self._google_token("adm-1", "nagaprabhu@gmail.com", "Naga Prabhu")
        admin_login = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": admin_token, "appId": "portal"}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        self.assertTrue(json.loads(admin_login["body"])["user"]["isAdmin"])
        admin_cookie = extract_cookie_pair(admin_login)

        overview = app.route_request(
            http_event("GET", "/api/admin/overview", cookies=[admin_cookie]),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(overview["statusCode"], 200)
        data = json.loads(overview["body"])
        self.assertEqual(data["kpis"]["totalStudents"], 2)
        self.assertEqual(data["kpis"]["averageCompletionPct"], 60)
        self.assertIn("apchem-mp3", data["apps"])
        self.assertGreaterEqual(len(data["recentLogins"]), 2)

        # Student detail endpoint
        detail = app.route_request(
            http_event("GET", "/api/admin/users/stu-1", cookies=[admin_cookie]),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(detail["statusCode"], 200)
        detail_data = json.loads(detail["body"])
        self.assertEqual(detail_data["profile"]["email"], "kid@school.edu")
        self.assertEqual(len(detail_data["progress"]), 1)
        self.assertEqual(len(detail_data["logins"]), 1)

    def test_tutor_chat_auth_socratic_deep_dive_and_quota(self):
        # 1. Unauthenticated request rejected -> 401
        unauth = app.route_request(
            http_event("POST", "/api/apps/apchem-mp3/tutor-chat", {"messages": [{"role": "user", "content": "Help"}]}),
            table=self.db,
            secret=self.secret,
        )
        self.assertEqual(unauth["statusCode"], 401)

        # Log in student
        token = self._google_token("stu-chat", "chem.student@gmail.com", "Priya Nair")
        login = app.route_request(
            http_event("POST", "/api/auth/google", {"credential": token, "appId": "apchem-mp3"}),
            table=self.db,
            secret=self.secret,
            jwks_provider=self._jwks,
        )
        cookie = extract_cookie_pair(login)

        captured = []

        def fake_ai(sys_prompt, msgs):
            captured.append((sys_prompt, list(msgs)))
            return ("Think about q = mcΔT: what is the total mass when 50 mL + 50 mL are mixed?", "gemini-2.5-flash")

        os.environ["AI_DAILY_LIMIT"] = "2"
        try:
            # 2. Invalid empty messages -> 400
            bad = app.route_request(
                http_event("POST", "/api/apps/apchem-mp3/tutor-chat", {"messages": []}, cookies=[cookie]),
                table=self.db,
                secret=self.secret,
                ai_caller=fake_ai,
            )
            self.assertEqual(bad["statusCode"], 400)
            self.assertEqual(len(captured), 0)

            # 3. Initial GET returns empty chats + live quota
            g0 = app.route_request(
                http_event("GET", "/api/apps/apchem-mp3/tutor-chat", cookies=[cookie]),
                table=self.db,
                secret=self.secret,
            )
            self.assertEqual(g0["statusCode"], 200)
            g0_data = json.loads(g0["body"])
            self.assertEqual(g0_data["chats"], {})
            self.assertEqual(g0_data["usedToday"], 0)
            self.assertEqual(g0_data["remainingToday"], 2)
            self.assertEqual(g0_data["dailyLimit"], 2)

            # 4. Socratic mode (before student answers) + cloud save
            r1 = app.route_request(
                http_event(
                    "POST",
                    "/api/apps/apchem-mp3/tutor-chat",
                    {
                        "questionId": "ps19-num-1",
                        "questionContext": {
                            "psId": "PS19",
                            "unit": "Thermochemistry",
                            "type": "numeric",
                            "title": "Coffee-Cup Calorimetry",
                            "prompt": "50.0 mL HCl + 50.0 mL NaOH...",
                            "displayAnswer": "-56.8 kJ/mol",
                            "studentAnswered": False,
                        },
                        "messages": [{"role": "user", "content": "How do I find mass?"}],
                    },
                    cookies=[cookie],
                ),
                table=self.db,
                secret=self.secret,
                ai_caller=fake_ai,
            )
            self.assertEqual(r1["statusCode"], 200)
            d1 = json.loads(r1["body"])
            self.assertEqual(d1["usedToday"], 1)
            self.assertEqual(d1["remainingToday"], 1)
            self.assertEqual(d1["dailyLimit"], 2)
            self.assertIn("SOCRATIC COACHING", captured[0][0])

            # Cross-device GET loads saved chat thread + updated live quota
            g1 = app.route_request(
                http_event("GET", "/api/apps/apchem-mp3/tutor-chat", cookies=[cookie]),
                table=self.db,
                secret=self.secret,
            )
            self.assertEqual(g1["statusCode"], 200)
            g1_data = json.loads(g1["body"])
            self.assertIn("ps19-num-1", g1_data["chats"])
            self.assertEqual(len(g1_data["chats"]["ps19-num-1"]), 2)
            self.assertEqual(g1_data["chats"]["ps19-num-1"][0]["role"], "user")
            self.assertEqual(g1_data["chats"]["ps19-num-1"][1]["role"], "assistant")
            self.assertEqual(g1_data["usedToday"], 1)
            self.assertEqual(g1_data["remainingToday"], 1)

            # 5. Deep-Dive mode (after student answers) on a second question
            r2 = app.route_request(
                http_event(
                    "POST",
                    "/api/apps/apchem-mp3/tutor-chat",
                    {
                        "questionId": "ps19-mcq-1",
                        "questionContext": {
                            "psId": "PS19",
                            "type": "numeric",
                            "title": "Coffee-Cup Calorimetry",
                            "studentAnswered": True,
                            "studentAttempt": "+56.8",
                        },
                        "messages": [
                            {"role": "assistant", "content": "ignored leading assistant"},
                            {"role": "user", "content": "Why is it negative?"},
                        ],
                    },
                    cookies=[cookie],
                ),
                table=self.db,
                secret=self.secret,
                ai_caller=fake_ai,
            )
            self.assertEqual(r2["statusCode"], 200)
            d2 = json.loads(r2["body"])
            self.assertEqual(d2["remainingToday"], 0)
            self.assertIn("DEEP-DIVE EXPLANATION", captured[1][0])
            self.assertIn("+56.8", captured[1][0])
            self.assertEqual(captured[1][1][0]["role"], "user")

            # 6. DELETE clears one question thread while keeping others intact
            del_resp = app.route_request(
                http_event("DELETE", "/api/apps/apchem-mp3/tutor-chat/ps19-num-1", cookies=[cookie]),
                table=self.db,
                secret=self.secret,
            )
            self.assertEqual(del_resp["statusCode"], 200)
            g2 = json.loads(
                app.route_request(
                    http_event("GET", "/api/apps/apchem-mp3/tutor-chat", cookies=[cookie]),
                    table=self.db,
                    secret=self.secret,
                )["body"]
            )
            self.assertNotIn("ps19-num-1", g2["chats"])
            self.assertIn("ps19-mcq-1", g2["chats"])

            # 7. Daily rate limit enforced -> 429 (AI not called a 3rd time)
            r3 = app.route_request(
                http_event(
                    "POST",
                    "/api/apps/apchem-mp3/tutor-chat",
                    {"questionId": "ps19-mcq-1", "messages": [{"role": "user", "content": "One more?"}]},
                    cookies=[cookie],
                ),
                table=self.db,
                secret=self.secret,
                ai_caller=fake_ai,
            )
            self.assertEqual(r3["statusCode"], 429)
            self.assertEqual(len(captured), 2)
        finally:
            os.environ.pop("AI_DAILY_LIMIT", None)


if __name__ == "__main__":
    unittest.main()
