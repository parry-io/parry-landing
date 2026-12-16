"""Website contact form → one email to the team, plus first-party page analytics.

POST /api/contact (JSON) from the marketing site (same origin via a Next.js rewrite).
Sends through the same SMTP account the product uses (EMAIL_USER / EMAIL_PASS), from the
notifications address, to fixed recipients. The visitor never chooses who receives it.

kind "demo" / "mri" → CONTACT_TO. kind "apply" (the /careers form) → CAREERS_TO, subject
prefixed "[Careers from the website]" so a Gmail filter can label it, with an optional PDF CV.
"""
import base64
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

# Required, no default: this repo is public, so the recipient lives only on the Cloud Run service.
TO = os.environ.get("CONTACT_TO", "").strip()
# Comma-separated; set on the Cloud Run service (this repo is public, so the hiring list lives there).
CAREERS_TO = [a.strip() for a in (os.environ.get("CAREERS_TO") or TO).split(",") if a.strip()]
CAREERS_TAG = "[Careers from the website]"
FROM = os.environ.get("CONTACT_FROM", "notifications@parry-io.com")
SMTP_SERVER = os.environ.get("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
EMAIL_USER = os.environ.get("EMAIL_USER", "").strip()
EMAIL_PASS = os.environ.get("EMAIL_PASS", "").strip()

EMAIL_RE = re.compile(r"^[^@\s<>,;\"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$")
KINDS = {"demo": "Book a demo", "mri": "Book your spend MRI", "apply": "Careers from the website"}
LIMITS = {"name": 120, "company": 160, "role": 120, "source": 60, "page": 300, "message": 4000,
          "linkedin": 300, "links": 600}
MAX_BODY, MAX_APPLY_BODY = 20000, 3_200_000  # an application may carry a base64 PDF (2 MB -> ~2.8 MB)
MAX_CV_BYTES = 2 * 1024 * 1024
LINKEDIN_RE = re.compile(r"^https://([a-z]{2,3}\.)?(www\.)?linkedin\.com/(in|pub)/[^\s<>\"]{1,200}$", re.I)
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


def _cv(raw: object) -> tuple[str, bytes] | None:
    """An optional PDF CV: {"name": str, "data": base64}. Anything else is refused, not dropped."""
    if not raw:
        return None
    if not isinstance(raw, dict) or not isinstance(raw.get("data"), str):
        raise ValueError("cv")
    try:
        data = base64.b64decode(raw["data"], validate=True)
    except Exception as e:
        raise ValueError("cv") from e
    if not data.startswith(b"%PDF-") or len(data) > MAX_CV_BYTES:
        raise ValueError("cv")
    stem = re.sub(r"[^A-Za-z0-9._ -]+", "", _line(raw.get("name"), 80)).strip(" .")
    stem = re.sub(r"\.pdf$", "", stem, flags=re.I) or "CV"
    return f"{stem}.pdf", data


def send_application(d: dict, cv: tuple[str, bytes] | None) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"{CAREERS_TAG} {d['role'] or 'Open application'} · {d['name'] or d['email']}"
    msg["From"] = formataddr(("Parry Careers", FROM))
    msg["To"] = ", ".join(CAREERS_TO)
    msg["Reply-To"] = d["email"]
    rows = [("Position", d["role"]), ("Name", d["name"]), ("Email", d["email"]), ("LinkedIn", d["linkedin"]),
            ("Links", d["links"]), ("CV", cv[0] if cv else "not attached"), ("Page", d["page"])]
    msg.set_content("New application from parry-io.com/careers.\n\n"
                    + "\n".join(f"{k}: {v or '—'}" for k, v in rows)
                    + f"\n\nIn their words:\n{d['message'] or '—'}\n\nReply to this email to answer them directly.\n")
    if cv:
        msg.add_attachment(cv[1], maintype="application", subtype="pdf", filename=cv[0])
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=30) as s:
        s.starttls()
        s.login(EMAIL_USER, EMAIL_PASS)
        s.send_message(msg)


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
        if n <= 0 or n > MAX_APPLY_BODY:
            return self._json(413, {"ok": False, "error": "size"})
        try:
            raw = json.loads(self.rfile.read(n))
            assert isinstance(raw, dict)
        except Exception:
            return self._json(400, {"ok": False, "error": "json"})
        if raw.get("kind") != "apply" and n > MAX_BODY:  # only an application may be large
            return self._json(413, {"ok": False, "error": "size"})
        if raw.get("website"):  # honeypot: bots fill every field
            return self._json(200, {"ok": True})
        d = {k: _line(raw.get(k), lim) for k, lim in LIMITS.items() if k != "message"}
        d["message"] = str(raw.get("message") or "").replace("\r\n", "\n").strip()[:LIMITS["message"]]
        d["email"] = _line(raw.get("email"), 254)
        d["kind"] = raw.get("kind") if raw.get("kind") in KINDS else "demo"
        if not EMAIL_RE.match(d["email"]):
            return self._json(400, {"ok": False, "error": "email"})
        cv = None
        if d["kind"] == "apply":
            if not d["name"]:
                return self._json(400, {"ok": False, "error": "name"})
            if not LINKEDIN_RE.match(d["linkedin"]):
                return self._json(400, {"ok": False, "error": "linkedin"})
            try:
                cv = _cv(raw.get("cv"))
            except ValueError:
                return self._json(400, {"ok": False, "error": "cv"})
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[0].strip()
        if not _allow(ip):
            return self._json(429, {"ok": False, "error": "rate"})
        if not (EMAIL_USER and EMAIL_PASS):
            log.error("SMTP credentials missing")
            return self._json(503, {"ok": False, "error": "config"})
        if not (CAREERS_TO if d["kind"] == "apply" else TO):
            log.error("CONTACT_TO / CAREERS_TO missing")
            return self._json(503, {"ok": False, "error": "config"})
        try:
            send_application(d, cv) if d["kind"] == "apply" else send(d)
        except Exception as e:  # never echo SMTP details to the browser
            log.error("send failed: %s", type(e).__name__)
            return self._json(502, {"ok": False, "error": "send"})
        log.info("sent kind=%s source=%s", d["kind"], d["source"])
        return self._json(200, {"ok": True})

    def log_message(self, *a) -> None:  # keep visitor details out of request logs
        pass


if __name__ == "__main__":
    if not TO:
        log.error("CONTACT_TO is not set: form submissions are refused with 503 until it is")
    ThreadingHTTPServer(("", int(os.environ.get("PORT", "8080"))), H).serve_forever()
