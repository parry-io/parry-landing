import React from "react";
import type { Metadata } from "next";
import { DocPage, Meta, Section, H3, P, Ul, Table, Td, TdKey, SubprocessorTable } from "@/components/DocPage";
import { LEGAL_LAST_UPDATED } from "@/components/subprocessors";

export const metadata: Metadata = {
  title: "Trust & Security · Parry",
  description:
    "How the Parry platform works, what data it processes, where that data lives, and the security controls that protect it.",
  alternates: { canonical: "https://www.parry-io.com/trust" },
  robots: { index: true, follow: true },
};

const A = "text-[var(--landing-accent-bright)] hover:underline";

export default function TrustPage() {
  return (
    <DocPage
      title="Trust & Security"
      meta={
        <>
          <Meta label="Last Updated" value={LEGAL_LAST_UPDATED} />
          <Meta label="Owner" value="Tomer Bar, Security Officer" />
          <Meta label="Review cadence" value="Annual, and on every material change" />
        </>
      }
    >
      <Section n="1" title="What Parry is">
        <P>
          Parry is an AI execution and control layer for enterprise procurement. It ingests a
          customer&rsquo;s contracts, order forms, invoices and supplier correspondence, extracts the
          commercial terms, identifies risk and savings opportunities, and drafts and tracks
          supplier negotiations.
        </P>
        <P>
          Parry.io Ltd. is an Israeli company (registration number 517334017) registered at
          Ein Harod 4/2, Tel Aviv-Yafo, Israel.
        </P>
      </Section>

      <Section n="2" title="The system and its boundary">
        <P>The system covered by this page, and by our SOC 2 report, consists of:</P>
        <Ul>
          <li>
            <strong>The Parry application</strong>: the web application at{" "}
            <strong>app.parry-io.com</strong>, its API, its background workers and its database.
          </li>
          <li>
            <strong>The Parry real-time call assistant</strong>: the browser extension and the
            service that transcribes and advises on live calls, when a customer enables it.
          </li>
          <li>
            <strong>The supporting infrastructure</strong>: the Google Cloud environment that hosts
            them, defined and changed only through infrastructure-as-code.
          </li>
        </Ul>
        <P>
          The marketing website you are reading now and internal demonstration environments are
          outside that boundary.
        </P>
      </Section>

      <Section n="3" title="What data Parry processes">
        <Table head={["Category", "Examples", "Where it is stored"]}>
          <tr>
            <TdKey>Customer commercial documents</TdKey>
            <Td>Contracts, order forms, invoices, renewal notices, supplier email</Td>
            <Td>Cloud Storage and PostgreSQL, EU</Td>
          </tr>
          <tr>
            <TdKey>Derived commercial data</TdKey>
            <Td>Extracted terms, pricing, supplier entities, findings</Td>
            <Td>PostgreSQL, EU</Td>
          </tr>
          <tr>
            <TdKey>Call data (real-time assistant only)</TdKey>
            <Td>Transcripts and advice for calls the customer chooses to run through Parry</Td>
            <Td>PostgreSQL, EU. Audio is streamed for transcription and is not stored</Td>
          </tr>
          <tr>
            <TdKey>User identity</TdKey>
            <Td>Name, work email, organisation membership, role</Td>
            <Td>Our identity provider (WorkOS) and PostgreSQL</Td>
          </tr>
          <tr>
            <TdKey>Integration credentials</TdKey>
            <Td>Keys and tokens for systems a customer connects</Td>
            <Td>Encrypted by the application before they reach the database</Td>
          </tr>
          <tr>
            <TdKey>Operational telemetry</TdKey>
            <Td>Audit logs, error events, performance metrics</Td>
            <Td>Cloud Logging, an append-only audit log, and Sentry (scrubbed of personal data)</Td>
          </tr>
        </Table>
      </Section>

      <Section n="4" title="Where data lives">
        <P>
          <strong>All customer data is stored and processed in the European Union.</strong> The
          application, its database, its workers, its object storage and its backups run in Google
          Cloud&rsquo;s <strong>europe-west3 (Frankfurt)</strong> region.
        </P>
        <H3>Where AI processing runs</H3>
        <P>
          Parry uses Google Gemini models and Anthropic Claude models, both served by{" "}
          <strong>Google Cloud Vertex AI on its EU endpoint</strong>. Text embeddings are computed
          by Vertex AI in europe-west4 (Netherlands). Live call audio is transcribed on Deepgram&rsquo;s
          EU endpoint. No other AI provider receives customer data.
        </P>
        <P>
          There is one processing mode, and it is EU-only. Every model call is made to a fixed EU
          endpoint in code. There is no configuration, fallback or failover that routes customer
          data to a region or provider outside the EU.
        </P>
        <H3>No training on customer data</H3>
        <P>
          Customer data is <strong>never used to train or fine-tune any AI model</strong>, ours or
          any provider&rsquo;s, and is never shared across customers. Google does not use data sent
          to Vertex AI to train its models, and Parry is opted out of Deepgram&rsquo;s
          model-improvement program.
        </P>
      </Section>

      <Section n="5" title="Security controls">
        <H3>Encryption</H3>
        <Ul>
          <li>
            <strong>In transit:</strong> TLS 1.3 between customers and the platform, with HSTS.
            The database accepts encrypted connections only.
          </li>
          <li>
            <strong>At rest:</strong> AES-256 on all storage, database volumes and backups.
          </li>
          <li>
            <strong>Application layer:</strong> integration credentials and other sensitive fields
            are encrypted by the application before they are written, so they are unreadable even
            with database access.
          </li>
        </Ul>

        <H3>Identity, access and tenant isolation</H3>
        <Ul>
          <li>
            Sign-in is delegated to a dedicated identity provider (WorkOS) using the
            customer&rsquo;s own single sign-on, SAML or OIDC. Password sign-in is disabled in the
            hosted service.
          </li>
          <li>
            Every request is authorised against the caller&rsquo;s organisation, and the database
            enforces row-level security independently of the application: a query without a
            tenant context returns nothing.
          </li>
          <li>
            Administrative access to production is limited to named personnel, requires
            multi-factor authentication, and is reviewed quarterly. Access is removed on the day a
            person leaves.
          </li>
        </Ul>

        <H3>Network</H3>
        <Ul>
          <li>A web application firewall with the OWASP core rule set in front of the platform.</li>
          <li>Per-IP rate limiting on the API, and automated blocking of known scanning tools.</li>
          <li>
            The application backend is not reachable from the public internet directly, and the
            database has no public IP address.
          </li>
        </Ul>

        <H3>Software development</H3>
        <Ul>
          <li>
            Every change reaches production through a pull request linked to a change ticket, with
            a required review and cryptographically signed commits.
          </li>
          <li>
            Automated tests, static analysis, dependency scanning, container image scanning and
            secret scanning are required checks, and a failure blocks the merge.
          </li>
          <li>
            Vulnerabilities are remediated within defined targets by severity: Critical 24 hours,
            High 7 days, Medium 30 days, Low 90 days.
          </li>
          <li>Deployment to production is a separate, deliberately authorised action.</li>
        </Ul>

        <H3>Logging, monitoring and resilience</H3>
        <Ul>
          <li>
            Security-relevant actions are written to an append-only audit log that the database
            itself prevents from being changed or deleted.
          </li>
          <li>Error monitoring, with personal data removed before events are sent.</li>
          <li>
            The primary database runs with a synchronous standby in a second availability zone,
            point-in-time recovery, and 35 days of automated daily backups. Recovery objectives are
            published in our{" "}
            <a className={A} href="/sla">
              Service Level Agreement
            </a>
            .
          </li>
        </Ul>

        <H3>AI actions</H3>
        <Ul>
          <li>
            By default, every outbound action, such as an email to a supplier, waits for approval
            by a customer user.
          </li>
          <li>
            Customer administrators may allow specific action types to run automatically, within
            value limits they set, with a kill switch. Every automatic action is logged.
          </li>
        </Ul>
      </Section>

      <Section n="6" title="Sub-processors">
        <P>
          These providers process customer data on our behalf. Each is bound by a data processing
          agreement, and the list is reviewed at least annually and on every change. This is the
          same list published in our{" "}
          <a className={A} href="/privacy">
            Privacy Policy
          </a>
          .
        </P>
        <SubprocessorTable />
        <P>
          Transfers outside the EEA rely on the European Commission&rsquo;s Standard Contractual
          Clauses. Systems a customer chooses to connect to Parry, such as its ERP or email
          platform, are the customer&rsquo;s own vendors and are not Parry sub-processors.
        </P>
      </Section>

      <Section n="7" title="Compliance">
        <Ul>
          <li>
            <strong>SOC 2 Type II</strong>: examined by Kost Forer Gabbay &amp; Kasierer, a member
            firm of Ernst &amp; Young Global Limited, covering the Security and Confidentiality
            trust services criteria. The report is available to customers and prospects under
            NDA.
          </li>
          <li>
            <strong>GDPR</strong>: Parry acts as a data processor under Article 28 for customer
            data. We sign a data processing agreement with every customer, maintain records of
            processing, and support data subject access and erasure requests.
          </li>
          <li>
            <strong>Penetration testing</strong>: the platform is tested by an independent external
            firm at least annually, with retesting of every finding.
          </li>
        </Ul>
      </Section>

      <Section n="8" title="Data retention and deletion">
        <P>
          Customer data is retained for the life of the customer agreement and deleted within 30
          days of its end, or earlier on the customer&rsquo;s documented request. Deletion covers
          derived data, not only the original documents. Backups expire within 35 days. Audit
          logs are retained for seven years.
        </P>
      </Section>

      <Section n="9" title="Incident response">
        <P>
          We maintain a documented incident response plan, tested at least annually. We notify
          affected customers without undue delay, and no later than 72 hours after confirming a
          security incident that affects their data.
        </P>
      </Section>

      <Section n="10" title="Reporting a security issue">
        <P>
          If you believe you have found a vulnerability, email{" "}
          <a className={A} href="mailto:security@parry-io.com">
            security@parry-io.com
          </a>
          . We will acknowledge within one business day. Please give us a reasonable opportunity to
          remediate before any public disclosure. We do not pursue legal action against researchers
          who act in good faith and do not access, modify or destroy customer data.
        </P>
        <P>
          For availability commitments and support response targets, see our{" "}
          <a className={A} href="/sla">
            Service Level Agreement
          </a>
          .
        </P>
      </Section>
    </DocPage>
  );
}
