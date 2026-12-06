"""Website contact form → one email to Shuki, plus first-party page analytics.

POST /api/contact (JSON) from the marketing site (same origin via a Firebase Hosting rewrite).
Sends through the same SMTP account the product uses (EMAIL_USER / EMAIL_PASS), from the
notifications address, to one fixed recipient. The visitor never chooses who receives it.
"""
import json
import logging
import os
import re
import smtplib
import time
from collections import defaultdict, deque
from email.message import EmailMessage
from email.utils import formataddr
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
log = logging.getLogger("contact")

TO = os.environ.get("CONTACT_TO", "shuki@parry-io.com")
FROM = os.environ.get("CONTACT_FROM", "notifications@parry-io.com")
SMTP_SERVER = os.environ.get("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
EMAIL_USER = os.environ.get("EMAIL_USER", "").strip()
EMAIL_PASS = os.environ.get("EMAIL_PASS", "").strip()

EMAIL_RE = re.compile(r"^[^@\s<>,;\"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$")
KINDS = {"demo": "Book a demo", "mri": "Book your spend MRI"}
LIMITS = {"name": 120, "company": 160, "role": 120, "source": 60, "page": 300, "message": 4000}
WINDOW, PER_IP, GLOBAL = 3600, 5, 60  # per hour
EV_PER_IP = 1500  # analytics events per IP per hour
EV_RE = re.compile(r"^[a-z][a-z0-9_]{0,39}$")
ID_RE = re.compile(r"^[A-Za-z0-9]{1,40}$")
_ev_hits: dict[str, deque] = defaultdict(deque)
_hits: dict[str, deque] = defaultdict(deque)
_all: deque = deque()


def _line(v: object, n: int) -> str:
    """One header-safe line: no CR/LF, trimmed, bounded."""
    return re.sub(r"[\r\n\t]+", " ", str(v or "")).strip()[:n]


def _allow(ip: str) -> bool:
    now = time.time()
    for q in (_hits[ip], _all):
        while q and now - q[0] > WINDOW:
            q.popleft()
    if len(_hits[ip]) >= PER_IP or len(_all) >= GLOBAL:
        return False
    _hits[ip].append(now)
    _all.append(now)
    return True


def _ev_allow(ip: str) -> bool:
    now, q = time.time(), _ev_hits[ip]
    while q and now - q[0] > WINDOW:
        q.popleft()
    if len(q) >= EV_PER_IP:
        return False
    q.append(now)
    return True


def _scalar(v: object) -> object:
    if isinstance(v, bool) or v is None:
        return v
    if isinstance(v, (int, float)):
        return v if abs(v) < 1e12 else None
    return _line(v, 200)


def log_event(raw: dict, ua: str) -> bool:
    """One analytics event → one structured log line (jsonPayload in Cloud Logging). No IP is logged."""
    e = raw.get("e")
    if not isinstance(e, str) or not EV_RE.match(e):
        return False
    p = raw.get("p") if isinstance(raw.get("p"), dict) else {}
    props = {_line(k, 40): _scalar(v) for k, v in list(p.items())[:25]}
    ids = {k: raw.get(k) if isinstance(raw.get(k), str) and ID_RE.match(raw.get(k)) else "" for k in ("v", "s")}
    device = "mobile" if re.search(r"Mobi|Android|iPhone", ua) else "tablet" if re.search(r"iPad|Tablet", ua) else "desktop"
    bot = bool(re.search(r"bot|crawl|spider|headless|lighthouse|preview", ua, re.I))
    print(json.dumps({"severity": "INFO", "message": f"pa {e}", "pa": 1, "ev": e, "props": props, "vid": ids["v"], "sid": ids["s"],
                      "n": raw.get("n") if isinstance(raw.get("n"), int) else 0, "url": _line(raw.get("u"), 200),
                      "device": device, "bot": bot}), flush=True)
    return True


def send(d: dict) -> None:
    kind = d["kind"]
    who = ", ".join(x for x in (d["name"], d["company"]) if x) or d["email"]
    msg = EmailMessage()
    msg["Subject"] = f"[parry-io.com website] {KINDS[kind]} · {d['source'] or 'unknown'} button · {who}"
    msg["From"] = formataddr(("Parry Website", FROM))
    msg["To"] = TO
    msg["Reply-To"] = d["email"]
    rows = [("Button", f"{KINDS[kind]} ({d['source'] or 'unknown'})"), ("Email", d["email"]), ("Name", d["name"]),
            ("Company", d["company"]), ("Role", d["role"]), ("Page", d["page"])]
    msg.set_content("New request from the parry-io website.\n\n"
                    + "\n".join(f"{k}: {v or '—'}" for k, v in rows)
                    + f"\n\nMessage:\n{d['message'] or '—'}\n\nReply to this email to answer them directly.\n")
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=15) as s:
        s.starttls()
        s.login(EMAIL_USER, EMAIL_PASS)
        s.send_message(msg)


class H(BaseHTTPRequestHandler):
    def _json(self, code: int, body: dict) -> None:
        b = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self) -> None:
        self._json(200 if self.path.rstrip("/") in ("", "/healthz") else 404, {"ok": True})

    def _event(self) -> None:
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > 4000:
            return self._json(413, {"ok": False})
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[0].strip()
        if not _ev_allow(ip):
            return self._json(429, {"ok": False})
        try:
            raw = json.loads(self.rfile.read(n))
            assert isinstance(raw, dict)
        except Exception:
            return self._json(400, {"ok": False})
        ok = log_event(raw, self.headers.get("User-Agent") or "")
        return self._json(200 if ok else 400, {"ok": ok})

    def do_POST(self) -> None:
        if self.path.split("?")[0].rstrip("/") == "/api/e":
            return self._event()
        if self.path.split("?")[0].rstrip("/") not in ("/api/contact", ""):
            return self._json(404, {"ok": False})
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > 20000:
            return self._json(413, {"ok": False, "error": "size"})
        try:
            raw = json.loads(self.rfile.read(n))
            assert isinstance(raw, dict)
        except Exception:
            return self._json(400, {"ok": False, "error": "json"})
        if raw.get("website"):  # honeypot: bots fill every field
            return self._json(200, {"ok": True})
        d = {k: _line(raw.get(k), lim) for k, lim in LIMITS.items() if k != "message"}
        d["message"] = str(raw.get("message") or "").replace("\r\n", "\n").strip()[:LIMITS["message"]]
        d["email"] = _line(raw.get("email"), 254)
        d["kind"] = raw.get("kind") if raw.get("kind") in KINDS else "demo"
        if not EMAIL_RE.match(d["email"]):
            return self._json(400, {"ok": False, "error": "email"})
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[0].strip()
        if not _allow(ip):
            return self._json(429, {"ok": False, "error": "rate"})
        if not (EMAIL_USER and EMAIL_PASS):
            log.error("SMTP credentials missing")
            return self._json(503, {"ok": False, "error": "config"})
        try:
            send(d)
        except Exception as e:  # never echo SMTP details to the browser
            log.error("send failed: %s", type(e).__name__)
            return self._json(502, {"ok": False, "error": "send"})
        log.info("sent kind=%s source=%s", d["kind"], d["source"])
        return self._json(200, {"ok": True})

    def log_message(self, *a) -> None:  # keep visitor details out of request logs
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("", int(os.environ.get("PORT", "8080"))), H).serve_forever()
