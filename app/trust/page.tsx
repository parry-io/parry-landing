import React from "react";
import type { Metadata } from "next";
import {
  DocPage,
  Meta,
  Section,
  H3,
  P,
  Ul,
  Table,
  Td,
  TdKey,
  SubprocessorTable,
  SubprocessorChanges,
  WebsiteProviderTable,
} from "@/components/DocPage";
import { LEGAL_LAST_UPDATED } from "@/components/subprocessors";

export const metadata: Metadata = {
  title: "Trust & Security · Parry",
  description:
    "How the Parry platform works, what data it processes, where that data lives, and the security controls that protect it.",
  alternates: { canonical: "https://www.parry-io.com/trust" },
  robots: { index: true, follow: true },
};

const A = "text-[var(--landing-accent-bright)] hover:underline";

/*
 * Section 5 mirrors the Security Measures Schedule (TOMs v1.1) given to customers, category by
 * category. A change to a control changes both documents.
 */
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
            them, defined and changed only through infrastructure-as-code. Production and
            development run in separate Google Cloud projects.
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
            <Td>Extracted terms, pricing, supplier entities, findings, drafts</Td>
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
            <Td>PostgreSQL, EU, encrypted by the application</Td>
          </tr>
          <tr>
            <TdKey>Operational telemetry</TdKey>
            <Td>Audit logs, error events, performance metrics</Td>
            <Td>Cloud Logging, the audit log archive and Sentry, all in the EU</Td>
          </tr>
        </Table>
      </Section>

      <Section n="4" title="Where data lives">
        <P>
          <strong>All customer content is stored and processed in the European Union.</strong> The
          application, its database, its workers and its object storage run in Google
          Cloud&rsquo;s <strong>europe-west3 (Frankfurt)</strong> region, and backups are stored in
          Google Cloud&rsquo;s EU multi-region. Parry&rsquo;s personnel are in Israel, which benefits
          from a European Commission adequacy decision. The only sub-processor outside the EU is our
          identity provider, which receives user names and email addresses only.
        </P>
        <H3>Where AI processing runs</H3>
        <P>
          Parry uses Google Gemini and Anthropic Claude models, both served by Google Cloud on{" "}
          <strong>the Vertex AI EU endpoint</strong>. Text embeddings are computed
          by Vertex AI in the Netherlands. Live call audio is transcribed only on Deepgram&rsquo;s EU
          endpoint. No other AI provider receives customer data.
        </P>
        <P>
          Processing is EU-only and fails closed: every model call is made to a fixed EU endpoint,
          and there is no configuration, fallback or failover that routes customer data to a
          region or provider outside the EU.
        </P>
      </Section>

      <Section n="5" title="Security controls">
        <H3>Encryption</H3>
        <Ul>
          <li>
            <strong>In transit:</strong> TLS 1.3, with HSTS preload. The database accepts
            encrypted connections only.
          </li>
          <li>
            <strong>At rest:</strong> AES-256 for databases, file storage and backups. Customer
            contract files are encrypted with Parry&rsquo;s own Cloud KMS key, and customers may
            bring their own key (BYOK), held in a Cloud KMS key they control.
          </li>
          <li>
            <strong>Application layer:</strong> OAuth tokens, integration credentials, chat,
            transcripts, negotiation drafts and supplier mail are encrypted by the application
            before they are written, and the database rejects unencrypted content, so it is
            unreadable even with database access. Keys are rotated under a documented procedure.
          </li>
        </Ul>

        <H3>Access control and tenant isolation</H3>
        <Ul>
          <li>
            Users sign in through their organisation&rsquo;s single sign-on (SAML or OIDC, for
            example Okta, Microsoft Entra ID or Google), so authentication and multi-factor
            authentication follow the customer&rsquo;s own policy. Single sign-on can be set as the
            required sign-in method for the customer&rsquo;s verified domain, and only users the
            customer assigns to Parry in its identity provider can sign in. Password sign-in is
            disabled.
          </li>
          <li>
            SCIM directory sync provisions and removes users: when a user is unassigned or
            deactivated in the customer&rsquo;s identity provider, Parry removes them and ends their
            active sessions and API keys.
          </li>
          <li>
            Role-based, least-privilege access is checked on every request, and new users start
            read-only.
          </li>
          <li>
            Tenant isolation is enforced by the application on every request, with row-level
            security in the database as a backstop on tenant-scoped data.
          </li>
          <li>
            Multi-factor authentication is required for all Parry administrative access, including
            production, GitHub and Google Workspace. Access is limited to named personnel, reviewed
            quarterly, and removed on the day a person leaves, and in any case within 24 hours.
          </li>
        </Ul>

        <H3>Network and application security</H3>
        <Ul>
          <li>
            A web application firewall with the OWASP rule set (SQL injection, cross-site scripting,
            file inclusion, remote code execution, protocol attacks) and rate-based banning in front
            of the application and API.
          </li>
          <li>
            Application services accept traffic only through the load balancer. The database is on
            a private network with no public IP address.
          </li>
          <li>
            A strict Content Security Policy (nonces and strict-dynamic) that also forbids framing
            of the application.
          </li>
        </Ul>

        <H3>Software development and vulnerability management</H3>
        <Ul>
          <li>
            Every change reaches production through a pull request linked to a change ticket, with
            a required automated code review and cryptographically signed commits.
          </li>
          <li>
            Required checks on every change: static analysis (CodeQL), secret scanning, dependency
            scanning and container image scanning, with a software bill of materials. A failure
            blocks the merge.
          </li>
          <li>
            Vulnerabilities are remediated within targets by severity: Critical 24 hours, High 7
            days, Medium 30 days, Low 90 days.
          </li>
          <li>
            An independent penetration test of production at least annually, most recently in
            August 2026, with a retest in September 2026.
          </li>
        </Ul>

        <H3>Logging and monitoring</H3>
        <Ul>
          <li>
            Security-relevant actions are written to an append-only audit log, with a content hash
            on every record, archived daily to an EU storage bucket under a locked seven-year
            retention policy under its own encryption key. Google Cloud Audit Logs record
            infrastructure access.
          </li>
          <li>
            Live alerting on tamper detection, permission changes, bursts of failed sign-ins or
            denied requests, and service availability.
          </li>
          <li>Error monitoring in the EU, with document content and personal data removed.</li>
        </Ul>

        <H3>Resilience</H3>
        <Ul>
          <li>
            A high-availability database with a synchronous standby in a second zone, daily backups
            retained for 30 days in the EU multi-region, and seven days of point-in-time recovery.
          </li>
          <li>
            Recovery objectives: 5 minutes of data (RPO); 1 hour to restore the database and 2
            hours to restore the core platform (RTO). Secondary services: RPO 1 hour, RTO 4 hours. Restores are
            drilled, most recently in October 2026, completing in 15 minutes. See our{" "}
            <a className={A} href="/sla">
              Service Level Agreement
            </a>
            .
          </li>
        </Ul>

        <H3>Personnel</H3>
        <Ul>
          <li>Confidentiality and IP-assignment agreements that survive termination.</li>
          <li>
            Background and reference checks, to the extent permitted by law, for staff with access
            to customer data.
          </li>
          <li>Security and data-protection training at onboarding and annually.</li>
        </Ul>
      </Section>

      <Section n="6" title="AI governance">
        <Ul>
          <li>
            <strong>No training on customer data.</strong> Customer data is never used to train or
            fine-tune any AI model, ours or any provider&rsquo;s, and is never shared across
            customers. Google does not use data sent to Vertex AI to train its models.
          </li>
          <li>
            <strong>Customer-specific, not shared.</strong> Parry adapts to each customer using that
            customer&rsquo;s own preferences, corrections and history, kept in its isolated tenant.
            This is not model training, and the customer can delete it at any time.
          </li>
          <li>
            <strong>Human oversight.</strong> Every outbound action, such as an email to a supplier,
            waits for approval by a customer user unless the customer raises its automation level.
            Automation can be restricted per action type, is bounded by value limits the customer
            sets, and a kill switch stops it globally, per customer, per workflow or per supplier.
          </li>
          <li>
            <strong>Traceability.</strong> Every model call is recorded (model, task, usage), every
            automated action is written to an action log, and answers are checked against quotes
            from the source documents.
          </li>
          <li>
            <strong>Prompt-injection resistance.</strong> Untrusted content, such as documents and
            emails, is kept separate from instructions.
          </li>
          <li>
            <strong>Closed agent tooling.</strong> AI agents call tools only inside Parry&rsquo;s own
            backend. No MCP servers or third-party plugins act on customer data, and agents reach
            customer systems only through integrations the customer has connected.
          </li>
          <li>
            Parry makes no decisions with legal or similarly significant effects on individuals.
          </li>
        </Ul>
      </Section>

      <Section n="7" title="Sub-processors">
        <P>
          These providers process customer data on our behalf. Each is bound by written data
          processing terms with our security obligations flowed down, is reviewed before first
          use, and the list is reviewed at least annually. This is the same list published in our{" "}
          <a className={A} href="/privacy">
            Privacy Policy
          </a>
          .
        </P>
        <SubprocessorTable />
        <P>
          Customers are notified in advance of changes, as set out in their data processing
          agreement. Systems a customer chooses to connect to Parry, such as its ERP or email
          platform, are the customer&rsquo;s own vendors and are not Parry sub-processors. Each
          connection uses the narrowest scope available: one dedicated procurement mailbox, never
          personal mailboxes; SSO and SCIM for the identity provider; read-only access to business
          systems. Credentials are encrypted, and the customer can disconnect any integration at
          any time.
        </P>
        <H3>Changes to this list</H3>
        <SubprocessorChanges />
        <H3>Website providers</H3>
        <P>
          The parry-io.com website, where Parry is the controller, also uses the providers below.
          They receive no customer data from the Parry platform. Details are in section 7.2 of the{" "}
          <a className={A} href="/privacy">
            Privacy Policy
          </a>
          .
        </P>
        <WebsiteProviderTable />
      </Section>

      <Section n="8" title="Compliance">
        <Ul>
          <li>
            <strong>SOC 2 Type II</strong>: examined by Kost Forer Gabbay &amp; Kasierer, a member
            firm of Ernst &amp; Young Global Limited, against the Security and Confidentiality
            trust services criteria. The report is available to customers and prospects under
            NDA.
          </li>
          <li>
            <strong>GDPR</strong>: Parry acts as a data processor under Article 28 for customer
            data. We sign a data processing agreement with every customer, maintain records of
            processing, and support data subject requests.
          </li>
          <li>
            <strong>Security program</strong>: a documented information-security policy set,
            reviewed at least annually, and a maintained risk register.
          </li>
        </Ul>
      </Section>

      <Section n="9" title="Data retention and deletion">
        <P>
          Customer data is kept for the term of the agreement and deleted within 30 days after it
          ends, or earlier on the customer&rsquo;s instruction, with written confirmation on
          request. Customers can delete individual documents at any time. Deletion covers derived
          data, not only the original documents. Every copy, including database backups and
          superseded file versions, is gone within 30 days after the agreement ends. The security audit log, which holds no contract
          content, is kept for seven years.
        </P>
      </Section>

      <Section n="10" title="Incident response">
        <P>
          We maintain a documented incident response plan with a severity model, exercised by
          tabletop exercise at least annually, most recently in November 2026. We notify affected customers without undue delay: a first
          notice within 24 hours of becoming aware of an incident that affects their data, and a full
          written notice within 48 hours, with the information they need to meet their own obligations. Every incident is followed by a
          review with tracked actions.
        </P>
      </Section>

      <Section n="11" title="Reporting a security issue">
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
