import React from "react";

/* ───────── Google user data · OAuth verification disclosure ─────────
 * This section exists to satisfy Google's OAuth app-homepage requirements:
 * the homepage must "fully describe your app's functionality" and "explain
 * with transparency the purpose for which your app requests user data".
 * A prior brand-verification submission was rejected because the homepage
 * did not do this.
 *
 * Deliberately a server component with NO scroll-gated motion: every other
 * section on this page starts at opacity 0 and reveals on scroll, which
 * means a reviewer (or an automated fetch) can miss it. This one is plain,
 * always-rendered text. Do not add `whileInView` / `initial={{opacity:0}}`
 * here — that is the whole point of the section.
 *
 * The scope table must stay in sync with the scopes the parry app actually
 * requests (parry-io/parry, GOOGLE_SCOPES in backend/app/core/adapters/
 * mail_endpoints.py: openid, email, gmail.send, gmail.readonly; no Drive),
 * with the Data access page of the prod Google Auth Platform project, and
 * with Privacy Policy §9.5. If a scope changes in one place, change it in
 * all of them or the verification submission will be inconsistent.
 * ─────────────────────────────────────────────────────────────────── */

const SCOPES: { scope: string; label: string; use: string }[] = [
  {
    scope: "gmail.send",
    label: "Gmail: send",
    use: "Sends requests for quotes, reminders and supplier messages from your organisation's connected mailbox, only to the suppliers on that purchase request. By default a person approves every message before it goes out; an administrator can raise the autonomy level so that requests for quotes and reminders within amount limits they set are sent without per-message review.",
  },
  {
    scope: "gmail.readonly",
    label: "Gmail: read-only",
    use: "Reads the suppliers' replies to the emails Parry sent, so their quotes and answers land on the right purchase request. Parry lists only the identifiers of new messages and downloads a message only when it belongs to a thread Parry started; the rest of the mailbox is never opened or stored. Parry cannot delete or change any email.",
  },
  {
    scope: "openid, email",
    label: "Sign-in identity and email address",
    use: "Identifies which mailbox is connected, so the connection can be labelled, checked and disconnected later.",
  },
];

const LIMITED_USE = [
  "We use Google user data only to provide and improve the user-facing features described above.",
  "We do not sell Google user data, and we do not transfer or use it for advertising or credit-worthiness purposes.",
  "We do not allow humans to read Google user data, except with your affirmative consent, for security investigations or to comply with applicable law, or where the data has been aggregated and anonymised.",
  "We do not use Google user data to develop, improve, or train generalised AI or ML models.",
];

export default function GoogleDataSection() {
  return (
    <section
      id="google-data"
      className="relative py-24 md:py-28 px-6 bg-[var(--ink)] scroll-mt-24"
    >
      <div aria-hidden className="absolute inset-0 bg-graph opacity-20 pointer-events-none" />

      <div className="relative max-w-[900px] mx-auto">
        <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-[var(--fg-3)]">
          Data &amp; permissions
        </span>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.15] tracking-tight font-medium text-[var(--fg)]">
          How Parry uses Google user data
        </h2>

        <p className="mt-6 text-[1.02rem] md:text-[1.08rem] text-[var(--fg-2)] leading-[1.65]">
          Parry is a procurement platform for finance and procurement teams. It reads the
          contracts, quotes, and supplier email threads a company already has, extracts the
          commercial terms buried in them (prices, renewal dates, escalators, committed
          volumes) and uses that to flag overbilling, surface renewals before they auto-renew,
          and draft the supplier replies a buyer sends back.
        </p>
        <p className="mt-4 text-[1.02rem] md:text-[1.08rem] text-[var(--fg-2)] leading-[1.65]">
          Connecting a Google mailbox is optional. An administrator connects the organisation&rsquo;s
          Google Workspace mailbox so that Parry can send requests for quotes to suppliers from it
          and read the suppliers&rsquo; replies. If you connect one, Parry requests these scopes and
          uses them only as described:
        </p>

        <div className="mt-8 overflow-x-auto rounded-[var(--radius)] border border-[var(--line-strong)]">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[var(--surface-2)]/60">
                <th className="p-4 text-[0.8rem] font-medium text-[var(--fg)] align-top w-[34%]">
                  Permission requested
                </th>
                <th className="p-4 text-[0.8rem] font-medium text-[var(--fg)] align-top">
                  What Parry does with it
                </th>
              </tr>
            </thead>
            <tbody>
              {SCOPES.map(({ scope, label, use }) => (
                <tr key={scope} className="border-t border-[var(--line)] align-top">
                  <td className="p-4">
                    <div className="text-[0.92rem] font-medium text-[var(--fg)]">{label}</div>
                    <code className="mt-1 block font-mono text-[0.72rem] text-[var(--fg-3)] break-all">
                      {scope}
                    </code>
                  </td>
                  <td className="p-4 text-[0.92rem] text-[var(--fg-2)] leading-[1.6]">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-12 text-[1.15rem] font-medium text-[var(--fg)]">
          Limited Use disclosure
        </h3>
        <p className="mt-3 text-[0.95rem] text-[var(--fg-2)] leading-[1.65]">
          Parry&rsquo;s use of information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--blue-bright)] underline underline-offset-2 hover:text-[var(--fg)] transition-colors"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Specifically:
        </p>
        <ul className="mt-4 space-y-2.5">
          {LIMITED_USE.map((line) => (
            <li key={line} className="flex gap-3 text-[0.95rem] text-[var(--fg-2)] leading-[1.6]">
              <span
                aria-hidden
                className="mt-[0.55em] shrink-0 w-1 h-1 rounded-full bg-[var(--blue)]"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-[1.15rem] font-medium text-[var(--fg)]">
          Storage, retention, and revoking access
        </h3>
        <p className="mt-3 text-[0.95rem] text-[var(--fg-2)] leading-[1.65]">
          Supplier replies retrieved from Gmail are stored inside your
          organisation&rsquo;s own tenant, encrypted at rest, hosted in the European Union, and
          retained for the window set in your agreement. OAuth tokens are encrypted at rest with
          application-managed keys. You can disconnect the mailbox at any time from Parry&rsquo;s
          integration settings, or revoke Parry&rsquo;s access directly at{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--blue-bright)] underline underline-offset-2 hover:text-[var(--fg)] transition-colors"
          >
            myaccount.google.com/permissions
          </a>
          . Revoking access stops all further reads immediately.
        </p>

        <p className="mt-8 text-[0.9rem] text-[var(--fg-3)] leading-[1.65]">
          Full detail is in the{" "}
          <a
            href="/privacy#section-9"
            className="text-[var(--blue-bright)] underline underline-offset-2 hover:text-[var(--fg)] transition-colors"
          >
            Privacy Policy, section 9.5
          </a>{" "}
          and the{" "}
          <a
            href="/terms"
            className="text-[var(--blue-bright)] underline underline-offset-2 hover:text-[var(--fg)] transition-colors"
          >
            Terms of Service
          </a>
          . Privacy questions:{" "}
          <a
            href="mailto:privacy@parry-io.com"
            className="text-[var(--blue-bright)] underline underline-offset-2 hover:text-[var(--fg)] transition-colors"
          >
            privacy@parry-io.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
