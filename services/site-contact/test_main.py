"""Fail-closed tests for the site contact service.

Run: pip install pytest && pytest services/site-contact
No CI workflow runs these yet; they run locally.
"""
import importlib.util
import json
import pathlib
import smtplib
import threading
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

import pytest

MAIN = pathlib.Path(__file__).with_name("main.py")


def _load(monkeypatch, env):
    for k in ("CONTACT_TO", "CAREERS_TO"):
        monkeypatch.delenv(k, raising=False)
    monkeypatch.setenv("EMAIL_USER", "user@example.com")
    monkeypatch.setenv("EMAIL_PASS", "test-only")
    for k, v in env.items():
        monkeypatch.setenv(k, v)
    spec = importlib.util.spec_from_file_location("site_contact_main", MAIN)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


@pytest.fixture
def smtp_calls(monkeypatch):
    calls = []

    class FakeSMTP:
        def __init__(self, *a, **kw):
            calls.append((a, kw))

        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def __getattr__(self, name):
            return lambda *a, **kw: None

    monkeypatch.setattr(smtplib, "SMTP", FakeSMTP)
    monkeypatch.setattr(smtplib, "SMTP_SSL", FakeSMTP)
    return calls


def _post(m, payload):
    srv = ThreadingHTTPServer(("127.0.0.1", 0), m.H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        req = urllib.request.Request(
            f"http://127.0.0.1:{srv.server_port}/api/contact",
            data=json.dumps(payload).encode(),
            headers={"Content-Type": "application/json"},
        )
        try:
            with urllib.request.urlopen(req) as r:
                return r.status, json.loads(r.read())
        except urllib.error.HTTPError as e:
            return e.code, json.loads(e.read())
    finally:
        srv.shutdown()


DEMO = {"kind": "demo", "name": "A", "email": "a@example.com", "company": "X"}


def test_unset_contact_to_returns_503_and_opens_no_smtp(monkeypatch, smtp_calls):
    m = _load(monkeypatch, {})
    assert m.TO == "" and m.CAREERS_TO == []
    status, body = _post(m, DEMO)
    assert status == 503
    assert body == {"ok": False, "error": "config"}
    assert smtp_calls == []


def test_set_contact_to_sends_once(monkeypatch, smtp_calls):
    m = _load(monkeypatch, {"CONTACT_TO": "inbox@example.com"})
    status, body = _post(m, DEMO)
    assert status == 200 and body == {"ok": True}
    assert len(smtp_calls) == 1
