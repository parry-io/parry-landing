import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import { COMPANY_LINE, PROCESS, ROLES, TRACK_LABEL, type Track } from "@/components/careers/roles";

export const metadata: Metadata = {
  title: "Careers · Parry",
  description:
    "Join Parry. We are hiring a Founding Engineer, a Forward Deployed Engineer and a Sales Development Representative to build the intelligence and autonomous execution platform for enterprise procurement.",
  alternates: { canonical: "https://www.parry-io.com/careers" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.parry-io.com/careers",
    title: "Careers at Parry",
    description: "Founding Engineer · Forward Deployed Engineer · Sales Development Representative",
    images: [{ url: "https://www.parry-io.com/og.jpg", width: 1200, height: 630, alt: "Parry" }],
  },
};

const PRINCIPLES: [string, string][] = [
  ["Evidence over impression", "Our product tells a CFO how much money was left on the table. Every figure traces back to a line in a document, and we work the same way."],
  ["Ownership, end to end", "Small team, real scope. You own an outcome from the first conversation to production, not a ticket in the middle of it."],
  ["Close to the customer", "We build with tier-1 enterprises, not for an imagined user. Everyone here talks to customers."],
];

const TRACKS: Track[] = ["engineering", "gtm"];

export default function CareersPage() {
  return (
    <div className="doc-page">
      <SiteNav />
      <main className="cr-main">
        <header className="cr-hero">
          <p className="cr-eyebrow">Careers at Parry</p>
          <h1>
            Build the commercial brain <em>of the enterprise.</em>
          </h1>
          <p className="cr-lede">{COMPANY_LINE}</p>
          <div className="cr-hero-actions">
            <a className="cr-btn" href="#roles">
              See open roles <span className="cr-count">{ROLES.length}</span>
            </a>
            <span className="cr-hero-note">Applying takes about a minute. A LinkedIn profile is enough.</span>
          </div>
        </header>

        <section className="cr-principles" aria-label="How we work">
          {PRINCIPLES.map(([t, d], i) => (
            <div key={t}>
              <span className="cr-num">0{i + 1}</span>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          ))}
        </section>

        <section id="roles" className="cr-roles">
          <div className="cr-section-head">
            <h2>Open roles</h2>
            <p>Tel Aviv and New York</p>
          </div>

          {ROLES.length === 0 ? (
            <p className="cr-empty">
              We have no open roles right now. If you think you should be working here anyway,{" "}
              <a href="/#book">get in touch</a> and tell us why.
            </p>
          ) : (
            TRACKS.filter((t) => ROLES.some((r) => r.track === t)).map((t) => (
              <div key={t} className="cr-group">
                <h3>{TRACK_LABEL[t]}</h3>
                <ul>
                  {ROLES.filter((r) => r.track === t).map((r) => (
                    <li key={r.id}>
                      <a className="cr-row" href={`/careers/${r.id}`}>
                        <span className="cr-row-main">
                          <span className="cr-row-title">{r.title}</span>
                          <span className="cr-row-pitch">{r.pitch}</span>
                        </span>
                        <span className="cr-row-meta">
                          <span>{r.place.label}</span>
                          <span>{r.experience}</span>
                        </span>
                        <span className="cr-row-go" aria-hidden>
                          <ArrowUpRight size={18} strokeWidth={2} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </section>

        <section className="cr-process">
          <div className="cr-section-head">
            <h2>How we hire</h2>
            <p>Four steps. Real work, no puzzles.</p>
          </div>
          <div className="cr-process-cols">
            {TRACKS.map((t) => (
              <div key={t}>
                <h3>{TRACK_LABEL[t]}</h3>
                <ol className="cr-steps">
                  {PROCESS[t].map((s) => (
                    <li key={s.step}>
                      <strong>{s.step}</strong>
                      <span>{s.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="cr-fineprint">
            New employees sign an employment agreement covering confidentiality and intellectual
            property, complete a documented onboarding process including security training, and are
            issued a managed, encrypted device.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
