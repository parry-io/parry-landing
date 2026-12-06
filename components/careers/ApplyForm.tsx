"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, FileText, Linkedin, Loader2, Upload, X } from "lucide-react";

/**
 * The application form on /careers/[id]. Three required fields — name, email, LinkedIn —
 * and an optional PDF CV, links and one role question. It posts to /api/contact (the site's
 * contact service, services/site-contact) as kind "apply", which emails the hiring team.
 */

const MAX_CV = 3 * 1024 * 1024;
const LINKEDIN_RE = /^https:\/\/([a-z]{2,3}\.)?(www\.)?linkedin\.com\/(in|pub)\/[^\s<>"]{1,200}$/i;
const EMAIL_RE = /^[^@\s<>,;"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/;

type Fields = { name: string; email: string; linkedin: string; links: string; answer: string };
type Cv = { name: string; size: number; data: string };
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: Fields = { name: "", email: "", linkedin: "", links: "", answer: "" };

/** Accepts what people paste: "linkedin.com/in/x", "www.linkedin.com/in/x/", "in/x", or a full URL. */
export function normaliseLinkedIn(raw: string): string {
  let v = raw.trim().replace(/[?#].*$/, "").replace(/\/+$/, "");
  if (!v) return "";
  if (/^(in|pub)\//i.test(v)) v = `linkedin.com/${v}`;
  if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
  v = v.replace(/^http:\/\//i, "https://");
  if (/^https:\/\/linkedin\.com\//i.test(v)) v = v.replace(/^https:\/\/linkedin\.com\//i, "https://www.linkedin.com/");
  return v;
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default function ApplyForm({ roleTitle, roleId, question }: { roleTitle: string; roleId: string; question: string }) {
  const draftKey = `parry_apply_${roleId}`;
  const [f, setF] = useState<Fields>(EMPTY);
  const [cv, setCv] = useState<Cv | null>(null);
  const [cvError, setCvError] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [cvDropped, setCvDropped] = useState(false);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const hpRef = useRef<HTMLInputElement>(null);
  const loaded = useRef(false);

  // An unsent draft survives a reload (this browser only). The CV is never stored.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(draftKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Fields>;
        setF((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      /* storage unavailable: start empty */
    }
    loaded.current = true;
  }, [draftKey]);

  useEffect(() => {
    if (!loaded.current || status === "sent") return;
    try {
      localStorage.setItem(draftKey, JSON.stringify(f));
    } catch {
      /* storage unavailable */
    }
  }, [f, draftKey, status]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  async function takeFile(file: File | undefined) {
    setCvError("");
    if (!file) return;
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return setCvError("Please upload a PDF.");
    if (file.size > MAX_CV) return setCvError(`That file is ${kb(file.size)}. The limit is 3 MB.`);
    try {
      setCv({ name: file.name, size: file.size, data: await readAsBase64(file) });
    } catch {
      setCvError("We could not read that file. Try another one.");
    }
  }

  function validate(): Fields | null {
    const linkedin = normaliseLinkedIn(f.linkedin);
    const next: typeof errors = {};
    if (!f.name.trim()) next.name = "Your name, please.";
    if (!EMAIL_RE.test(f.email.trim())) next.email = "A valid email address, please.";
    if (!LINKEDIN_RE.test(linkedin)) next.linkedin = "Paste your LinkedIn profile link, e.g. linkedin.com/in/your-name";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`ap-${first}`)?.focus();
      return null;
    }
    const clean = { ...f, linkedin, name: f.name.trim(), email: f.email.trim() };
    setF(clean);
    return clean;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate();
    if (!v) return;
    setStatus("sending");
    const body = {
      kind: "apply",
      role: roleTitle,
      source: `Careers · ${roleTitle}`,
      name: v.name,
      email: v.email,
      linkedin: v.linkedin,
      links: v.links,
      // Also in the message, so the application stays complete even where a field is not read.
      message: [`LinkedIn: ${v.linkedin}`, v.links && `Links: ${v.links}`, v.answer && `\n${question}\n${v.answer}`]
        .filter(Boolean)
        .join("\n"),
      page: window.location.href,
      website: hpRef.current?.value ?? "",
      cv: cv ? { name: cv.name, data: cv.data } : undefined,
    };
    const post = (b: object) =>
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(b),
      });
    try {
      let r = await post(body);
      if (!r.ok && cv && (r.status === 413 || r.status === 400)) {
        // The CV could not be taken: send the application without it rather than lose it.
        r = await post({ ...body, cv: undefined });
        if (r.ok) setCvDropped(true);
      }
      if (!r.ok) throw new Error(String(r.status));
      setStatus("sent");
      try {
        localStorage.removeItem(draftKey);
      } catch {
        /* storage unavailable */
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="ap-card ap-done" role="status">
        <span className="ap-done-mark">
          <Check size={22} strokeWidth={2.4} />
        </span>
        <h2>Application sent</h2>
        <p>
          Thanks, {f.name.split(" ")[0] || "and welcome"}. Your application for <strong>{roleTitle}</strong> is with the
          founders now, and we will reply to {f.email}.
        </p>
        {cvDropped ? <p className="ap-note">Your CV did not go through with it. We will ask for it if we need it.</p> : null}
        <a className="ap-link" href="/careers#roles">
          See the other open roles
        </a>
      </div>
    );
  }

  return (
    <form className="ap-card" onSubmit={submit} noValidate>
      <div className="ap-head">
        <h2>Apply for this role</h2>
        <p>About a minute. Your LinkedIn profile is enough — a CV is optional.</p>
      </div>

      <label className="ap-field">
        <span>Full name</span>
        <input id="ap-name" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="ap-name-err" />
        {errors.name ? <em id="ap-name-err">{errors.name}</em> : null}
      </label>

      <label className="ap-field">
        <span>Email</span>
        <input id="ap-email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby="ap-email-err" />
        {errors.email ? <em id="ap-email-err">{errors.email}</em> : null}
      </label>

      <label className="ap-field">
        <span>LinkedIn profile</span>
        <span className="ap-input-icon">
          <Linkedin size={16} strokeWidth={2} aria-hidden />
          <input
            id="ap-linkedin"
            type="url"
            inputMode="url"
            placeholder="linkedin.com/in/your-name"
            value={f.linkedin}
            onChange={set("linkedin")}
            onBlur={() => f.linkedin && setF((p) => ({ ...p, linkedin: normaliseLinkedIn(p.linkedin) }))}
            aria-invalid={!!errors.linkedin}
            aria-describedby="ap-linkedin-err"
          />
        </span>
        {errors.linkedin ? <em id="ap-linkedin-err">{errors.linkedin}</em> : null}
      </label>

      <div className="ap-field">
        <span>
          CV <small>optional · PDF, up to 3 MB</small>
        </span>
        {cv ? (
          <div className="ap-file">
            <FileText size={18} strokeWidth={1.8} aria-hidden />
            <span className="ap-file-name">{cv.name}</span>
            <span className="ap-file-size">{kb(cv.size)}</span>
            <button type="button" onClick={() => setCv(null)} aria-label="Remove CV">
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`ap-drop${drag ? " on" : ""}`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              void takeFile(e.dataTransfer.files[0]);
            }}
          >
            <Upload size={18} strokeWidth={1.8} aria-hidden />
            <span>
              <strong>Drop your CV here</strong> or browse
            </span>
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={(e) => {
            void takeFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        {cvError ? <em>{cvError}</em> : null}
      </div>

      <label className="ap-field">
        <span>
          GitHub, portfolio or anything you have built <small>optional</small>
        </span>
        <input value={f.links} onChange={set("links")} placeholder="github.com/you, a project, a write-up" />
      </label>

      <label className="ap-field">
        <span>
          {question} <small>optional</small>
        </span>
        <textarea rows={3} value={f.answer} onChange={set("answer")} maxLength={2500} />
      </label>

      {/* Honeypot: hidden from people, filled by bots. */}
      <input ref={hpRef} name="website" tabIndex={-1} autoComplete="off" aria-hidden className="ap-hp" />

      <button className="cr-btn ap-send" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="ap-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>Send application</>
        )}
      </button>

      {status === "error" ? (
        <p className="ap-error" role="alert">
          That did not go through. Please try again in a moment — your answers are still here.
        </p>
      ) : null}

      <p className="ap-privacy">
        Your application goes only to Parry&rsquo;s hiring team and is used only to consider you for this role. See our{" "}
        <a href="/privacy">privacy notice</a>.
      </p>
    </form>
  );
}
