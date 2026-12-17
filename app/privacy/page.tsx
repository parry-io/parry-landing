import React from "react";
import type { Metadata } from "next";
import { DocPage, Meta, Section, H3, P, Ul, Table, Td, TdKey, SubprocessorTable, SubprocessorChanges } from "@/components/DocPage";
import { LEGAL_LAST_UPDATED } from "@/components/subprocessors";

export const metadata: Metadata = {
  title: "Privacy Policy · Parry",
  description:
    "How Parry.io Ltd. collects, uses, shares and protects personal data across the Parry platform, the Parry real-time call assistant and parry-io.com.",
  alternates: { canonical: "https://www.parry-io.com/privacy" },
  robots: { index: true, follow: true },
};

const A = "text-[var(--landing-accent-bright)] hover:underline";
const VERSION = "1.5";

export default function PrivacyPage() {
  return (
    <DocPage
      title="Privacy Policy"
      meta={
        <>
          <Meta label="Last Updated" value={LEGAL_LAST_UPDATED} />
          <Meta label="Effective Date" value={LEGAL_LAST_UPDATED} />
          <Meta label="Version" value={VERSION} />
        </>
      }
    >
      <Section n="1" title="Introduction">
        <P>
          Parry.io Ltd. (&ldquo;Parry&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;)
          is an Israeli company registered at Ein Harod 4/2, Tel Aviv-Yafo, Israel (company number
          517334017). We provide an AI procurement and contract intelligence platform (the
          &ldquo;Parry platform&rdquo;) and an optional real-time call assistant to business
          customers.
        </P>
        <P>
          This Privacy Policy explains how we collect, use, share and protect personal data in
          connection with our services, our website at parry-io.com and the Parry browser
          extension.
        </P>
        <P>
          If you use Parry through a customer organisation (your employer or another business),
          please also refer to that organisation&rsquo;s privacy notice, as it determines the
          purposes for which your personal data is processed when you use Parry.
        </P>
      </Section>

      <Section n="2" title="Scope of This Policy">
        <P>This Privacy Policy applies to:</P>
        <Ul>
          <li>The Parry website at <strong>parry-io.com</strong>.</li>
          <li>The <strong>Parry platform</strong> at app.parry-io.com and its API.</li>
          <li>
            The <strong>Parry real-time call assistant</strong> and its browser extension, which
            are also subject to the Real-Time Assistant Annex in Section 16.
          </li>
          <li>Direct communications with Parry (email, sales inquiries, support).</li>
        </Ul>
        <P>
          For customer data, Parry acts as a <strong>data processor under GDPR Article 28</strong>{" "}
          on behalf of our business customers, who are the data controllers. Where we collect data
          directly, for example from website visitors or people who contact us, we act as a data
          controller for that limited processing.
        </P>
      </Section>

      <Section n="3" title="Information We Collect">
        <H3>3.1 Information you provide to us directly</H3>
        <Ul>
          <li>
            <strong>Account information</strong> when you are invited to use Parry: name, business
            email address, organisation and role.
          </li>
          <li>
            <strong>Authentication</strong>: sign-in is handled by our identity provider (WorkOS)
            through your organisation&rsquo;s single sign-on (SAML or OIDC, for example Okta,
            Microsoft Entra ID or Google). Password sign-in is disabled.
          </li>
          <li>
            <strong>Communications</strong>: messages you send us through support, sales or contact
            forms, including any files you attach.
          </li>
        </Ul>

        <H3>3.2 Information we process on behalf of our customers</H3>
        <Ul>
          <li>
            <strong>Parry platform</strong>: contracts, order forms, invoices, supplier
            correspondence, spreadsheets and system exports that the customer uploads, sends or
            connects; the names and business contact details contained in them; and the analyses
            Parry derives from them.
          </li>
          <li>
            <strong>Real-time call assistant</strong>: transcripts of calls the customer chooses to
            run through the assistant, participant names shown in the meeting, and the advice
            generated during or after the call.
          </li>
          <li>
            <strong>Configuration data</strong>: organisation settings, user roles and integration
            settings.
          </li>
        </Ul>
        <P>
          We do <strong>not</strong> intentionally collect special categories of personal data
          (GDPR Article 9), and the services are not designed to process them.
        </P>

        <H3>3.3 Information collected automatically</H3>
        <Ul>
          <li>
            <strong>Security and audit data</strong>: IP address, browser user agent, sign-in times
            and the actions taken in the platform.
          </li>
          <li>
            <strong>Error data</strong>: technical error events, with personal data and document
            content removed before they leave the platform.
          </li>
          <li>
            <strong>Cookies</strong>: strictly necessary cookies only. See Section 12.
          </li>
        </Ul>

        <H3>3.4 Information from your organisation&rsquo;s systems</H3>
        <Ul>
          <li>
            <strong>Identity provider</strong>: when you sign in through single sign-on or are
            provisioned through SCIM, we receive your name, email address and group memberships.
            When your organisation unassigns or deactivates you, Parry removes your access and
            ends your active sessions and API keys.
          </li>
          <li>
            <strong>Customer-enabled integrations</strong>: a customer may connect business systems
            such as its ERP, accounts payable, procurement, identity or email platform, or send data
            from them as files or webhooks. Parry accesses only the data needed for the enabled
            feature, with the narrowest scope the system offers: a procurement mailbox connection
            is limited to that one dedicated mailbox, and personal mailboxes are never accessed;
            identity providers such as Okta connect through SSO and SCIM; and business systems such
            as Workday or Monday.com are connected read-only. Credentials are encrypted, and the customer can disconnect an integration at
            any time. These systems are the customer&rsquo;s own vendors and are
            not Parry sub-processors.
          </li>
        </Ul>
      </Section>

      <Section n="4" title="How We Use Information">
        <P>We use the information described above to:</P>
        <ol className="list-decimal pl-6 space-y-2 my-4 marker:text-[var(--landing-accent)]">
          <li>
            <strong>Provide and operate the services</strong>: analyse documents, produce findings
            and drafts, provide real-time call advice, and manage user accounts.
          </li>
          <li>
            <strong>Secure the services</strong>: detect and prevent abuse and security incidents,
            and investigate technical issues.
          </li>
          <li>
            <strong>Communicate with you</strong>: respond to requests and send service notices.
          </li>
          <li>
            <strong>Comply with legal obligations</strong>: respond to lawful requests and meet our
            contractual and regulatory obligations.
          </li>
        </ol>
        <P>
          Each customer&rsquo;s data is used only to provide the services to that customer. We do{" "}
          <strong>not</strong> use customer data to train or fine-tune any AI model (see Section
          9).
        </P>
      </Section>

      <Section n="5" title="Legal Basis for Processing (GDPR)">
        <P>Where the GDPR applies, we rely on the following legal bases:</P>
        <Ul>
          <li>
            <strong>Performance of a contract</strong> (Art. 6(1)(b)): to provide the services to
            our customers and their users.
          </li>
          <li>
            <strong>Legitimate interests</strong> (Art. 6(1)(f)): to operate and secure our
            services, where those interests are not overridden by your rights.
          </li>
          <li>
            <strong>Compliance with a legal obligation</strong> (Art. 6(1)(c)): to meet applicable
            laws and regulatory obligations.
          </li>
          <li>
            <strong>Consent</strong> (Art. 6(1)(a)): where required by law, with the right to
            withdraw at any time.
          </li>
        </Ul>
        <P>
          When we act as a processor, the customer is responsible for the lawful basis for the
          personal data it entrusts to us.
        </P>
      </Section>

      <Section n="6" title="Data Retention">
        <P>
          We retain personal data only for as long as necessary for the purposes for which it was
          collected and to meet our contractual, legal and regulatory obligations.
        </P>
        <Table head={["Data category", "Retention"]}>
          <tr>
            <TdKey>Customer data (documents, transcripts, analyses)</TdKey>
            <Td>
              For the term of the customer agreement, then deleted within 30 days of its end, or
              earlier on the customer&rsquo;s instruction, with written confirmation on request.
              Every copy, including backups and superseded file versions, is gone within those 30
              days. Customers can delete individual documents at any time.
            </Td>
          </tr>
          <tr>
            <TdKey>Account data (name, email, role)</TdKey>
            <Td>While the account is active, then deleted within 90 days of deactivation, or within 30 days after the customer agreement ends, whichever is earlier.</Td>
          </tr>
          <tr>
            <TdKey>Audit logs</TdKey>
            <Td>Seven years. The audit log holds no contract content.</Td>
          </tr>
          <tr>
            <TdKey>Support communications</TdKey>
            <Td>24 months after the request is closed.</Td>
          </tr>
          <tr>
            <TdKey>Superseded file versions</TdKey>
            <Td>30 days.</Td>
          </tr>
          <tr>
            <TdKey>Backups</TdKey>
            <Td>30 days, after which they are irreversibly deleted.</Td>
          </tr>
        </Table>
        <P>
          Customers may agree shorter retention for their organisation in writing, and we will
          honour it. Data subject to a deletion request is not restored from backups, and its
          backup copies are irreversibly deleted within 30 days.
        </P>
      </Section>

      <Section n="7" title="Sub-processors">
        <P>
          We share personal data only with the sub-processors listed below. Each processes it
          only on our documented instructions and under a data processing agreement with
          obligations equivalent to this Policy. This is the same list published on our{" "}
          <a className={A} href="/trust">
            Trust &amp; Security
          </a>{" "}
          page.
        </P>
        <SubprocessorTable />
        <P>
          We notify customers in advance of changes to this list, as set out in the customer&rsquo;s
          data processing agreement, and record every change below.
        </P>
        <SubprocessorChanges />
        <H3>7.1 Other recipients</H3>
        <Ul>
          <li>
            <strong>Professional advisers</strong>, such as legal counsel and auditors, bound by
            confidentiality obligations.
          </li>
          <li>
            <strong>Authorities</strong>, where we are legally compelled to disclose. We will
            notify the affected customer unless the law prohibits it.
          </li>
          <li>
            <strong>A successor business</strong> in a merger or acquisition, subject to equivalent
            privacy commitments.
          </li>
        </Ul>
        <P>
          We do <strong>not</strong> sell personal data and do <strong>not</strong> share it for
          advertising.
        </P>
        <H3>7.2 Our website (Parry as controller)</H3>
        <P>
          When you visit parry-io.com or send us a form from it, Parry is the controller of the
          personal data involved. Besides the providers listed above (which include Google Cloud and
          Google Workspace), the following service providers process it on our behalf:
        </P>
        <Ul>
          <li>
            <strong>Vercel Inc.</strong> (United States) hosts and delivers the website. Every request
            passes through it, including the technical data of each request (such as IP address and
            browser user agent) and the content of forms and job applications sent from the site.
            Transfers rely on the European Commission&rsquo;s Standard Contractual Clauses.
          </li>
          <li>
            <strong>Google Cloud</strong> (Cloud Run, EU) runs the service that receives the demo and
            Spend MRI request forms, job applications and the website&rsquo;s first-party usage
            events, and the investor data room.
          </li>
          <li>
            <strong>Google Fonts</strong> (Google LLC, United States) serves the fonts of the home
            page and receives the IP address and browser user agent of each visitor who loads it.
          </li>
          <li>
            <strong>Google Workspace</strong>, listed above, delivers form submissions and job
            applications to Parry&rsquo;s mailbox.
          </li>
        </Ul>
      </Section>

      <Section n="8" title="International Data Transfers">
        <P>
          Customer data is stored and processed in the European Union (Google Cloud, Frankfurt,
          with backups in the EU multi-region).
          Parry&rsquo;s personnel are in Israel, which benefits from a European Commission adequacy
          decision. Where personal data is transferred to a country without an adequacy decision,
          which is limited to user names and email addresses held by our identity provider in the
          United States, we rely on the European Commission&rsquo;s Standard Contractual Clauses together
          with encryption and access controls. Details of the mechanism for each sub-processor are
          available on request.
        </P>
        <P>
          For visitors to our website at parry-io.com, the transfers described in Section 7.2 also
          apply.
        </P>
      </Section>

      <Section n="9" title="AI Processing and Model Training">
        <H3>9.1 No training on customer data</H3>
        <P>
          Customer data is <strong>never</strong> used to train or fine-tune any AI model, Parry&rsquo;s
          or any provider&rsquo;s, and is never shared across customers. This is enforced
          contractually and by configuration: Google does not use data sent to Vertex AI to train its models, and
          Parry is opted out of Deepgram&rsquo;s model-improvement program.
        </P>
        <P>
          Parry adapts to each customer using that customer&rsquo;s own preferences, corrections and
          history, kept in its isolated tenant. This is not model training, and the customer can
          delete it at any time.
        </P>
        <H3>9.2 Where AI processing runs</H3>
        <P>
          Parry uses Google Gemini and Anthropic Claude models, both served by Google Cloud on the
          Vertex AI EU endpoint. Text
          embeddings are computed by Vertex AI in the Netherlands, and document text recognition
          runs on Google Cloud Document AI in the EU. Call audio for the real-time assistant goes only to
          Deepgram&rsquo;s EU endpoint (Section 16). No other AI provider receives customer data,
          and no configuration routes AI processing outside the EU.
        </P>
        <H3>9.3 Human oversight</H3>
        <P>
          Every outbound action, such as an email to a supplier, waits for approval by a customer
          user unless the customer raises its automation level. Automation can be
          restricted per action type, is bounded by value limits the customer sets, and a kill
          switch stops it globally, per customer, per workflow or per supplier. Every automated
          action is written to an action log. Parry makes no decisions with legal or similarly significant effects on
          individuals.
        </P>
        <H3>9.4 Chrome Web Store: Limited Use</H3>
        <P>Where the Parry browser extension accesses data covered by the Chrome Web Store User Data Policy:</P>
        <Ul>
          <li>
            Use of that data is <strong>limited to providing or improving user-facing features</strong>{" "}
            that are prominent in the extension&rsquo;s user experience.
          </li>
          <li>
            We do <strong>not</strong> transfer that data for advertising, credit-worthiness or any
            purpose unrelated to those features.
          </li>
          <li>
            We do <strong>not</strong> allow humans to read that data, except with the user&rsquo;s
            affirmative consent, for security investigations, to comply with applicable law, or
            where the data has been aggregated for internal operations in accordance with the
            Chrome Web Store policies.
          </li>
        </Ul>
        <H3>9.5 Google API Services: Limited Use (Gmail and Drive)</H3>
        <P>When you connect a Google account, Parry requests the following OAuth scopes solely to provide its contract-negotiation and deal-management features:</P>
        <Ul>
          <li><strong>Gmail read (gmail.readonly)</strong>: to detect active contract and supplier email threads, read their content, and extract deal terms, pricing, and negotiation context.</li>
          <li><strong>Gmail send (gmail.send)</strong>: to send negotiation replies and follow-ups on your behalf, addressed to the suppliers already on the deal. By default Parry prepares a draft and a user approves it before it is sent; a customer administrator may raise the workspace&rsquo;s autonomy setting so that approved workflows send without per-message review.</li>
          <li><strong>Google Drive read-only (drive.readonly)</strong>: to read the specific contract documents you choose to analyze.</li>
        </Ul>
        <P>Parry&rsquo;s use of information received from Google APIs adheres to the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className={A}>Google API Services User Data Policy</a>, including the Limited Use requirements. Specifically:</P>
        <Ul>
          <li>We use Google user data <strong>only</strong> to provide and improve the user-facing features described above.</li>
          <li>We do <strong>not</strong> sell Google user data, and we do <strong>not</strong> transfer or use it for advertising or credit-worthiness purposes.</li>
          <li>We do <strong>not</strong> allow humans to read Google user data, except (a) with your affirmative consent, (b) for security investigations or to comply with applicable law, or (c) where the data has been aggregated and anonymized.</li>
          <li>We do <strong>not</strong> use Google user data to develop, improve, or train generalized AI or ML models.</li>
        </Ul>
      </Section>

      <Section n="10" title="Security">
        <P>
          We apply administrative, technical and physical safeguards designed to protect personal
          data against unauthorised access, alteration, disclosure or destruction, including:
        </P>
        <Ul>
          <li><strong>Encryption in transit</strong> with TLS 1.3, and encryption at rest with AES-256 on all storage, databases and backups, with customer contract files encrypted under Parry&rsquo;s own Cloud KMS key, or under a customer-controlled key (BYOK).</li>
          <li><strong>Application-layer encryption</strong> of OAuth tokens, integration credentials, chat, transcripts, negotiation drafts and supplier mail before they are stored.</li>
          <li><strong>Tenant isolation</strong> enforced by the application on every request, with row-level security in the database as a backstop.</li>
          <li><strong>Single sign-on</strong> through the customer&rsquo;s own identity provider, and <strong>multi-factor authentication</strong> for all Parry administrative access, including production, GitHub and Google Workspace.</li>
          <li><strong>Role-based, least-privilege access</strong>: new users start read-only, access is reviewed quarterly, and it is removed on the day a person leaves and in any case within 24 hours.</li>
          <li><strong>An append-only audit log</strong> of security-relevant actions, hashed per record and archived daily under a locked seven-year retention policy, with live alerting on tampering and permission changes.</li>
          <li>
            <strong>A secure development lifecycle</strong>: ticket-linked pull requests with a
            required automated code review, signed commits, and required static analysis,
            dependency, container image and secret scanning.
          </li>
          <li>
            <strong>Vulnerability remediation targets</strong> by severity: Critical 24 hours, High
            7 days, Medium 30 days, Low 90 days, and an independent penetration test at least
            annually.
          </li>
        </Ul>
        <P>
          Parry holds a <strong>SOC 2 Type II</strong> report covering the Security and
          Confidentiality criteria, issued by Kost Forer Gabbay &amp; Kasierer, a member firm of
          Ernst &amp; Young Global Limited. It is available to customers and prospects under NDA.
          More detail is on our{" "}
          <a className={A} href="/trust">
            Trust &amp; Security
          </a>{" "}
          page.
        </P>
        <P>
          We notify affected customers of a security incident involving their personal data without
          undue delay, and no later than 72 hours after confirming it.
        </P>
      </Section>

      <Section n="11" title="Your Rights">
        <H3>11.1 GDPR and UK GDPR</H3>
        <P>You have the right to:</P>
        <Ul>
          <li><strong>Access</strong> the personal data we hold about you.</li>
          <li><strong>Rectify</strong> inaccurate or incomplete personal data.</li>
          <li><strong>Erase</strong> personal data where the applicable conditions are met.</li>
          <li><strong>Restrict</strong> processing in certain circumstances.</li>
          <li><strong>Data portability</strong>: receive your data in a structured, machine-readable format.</li>
          <li><strong>Object</strong> to processing based on legitimate interests.</li>
          <li><strong>Withdraw consent</strong> at any time, where processing is based on consent.</li>
          <li>
            <strong>Lodge a complaint</strong> with a supervisory authority in your EU or EEA member
            state, or with the UK Information Commissioner&rsquo;s Office.
          </li>
        </Ul>
        <P>
          Where Parry processes your data on behalf of a customer, please direct your request to
          that customer. We will assist them as required by our data processing agreement.
        </P>
        <H3>11.2 California (CCPA and CPRA)</H3>
        <P>
          California residents have the right to know, delete and correct personal information,
          to limit the use of sensitive personal information, and not to be discriminated against
          for exercising these rights. Parry does not sell or share personal information for
          cross-context behavioural advertising.
        </P>
        <H3>11.3 Verification</H3>
        <P>We may ask for information to verify your identity before fulfilling a request.</P>
      </Section>

      <Section n="12" title="Cookies">
        <P>
          The Parry platform uses <strong>strictly necessary cookies only</strong>. It uses no
          analytics, advertising or third-party tracking cookies.
        </P>
        <Table head={["Cookie", "Purpose", "Duration"]}>
          <tr>
            <TdKey>parry_access_token</TdKey>
            <Td>Keeps you signed in (secure, HTTP-only)</Td>
            <Td>12 hours</Td>
          </tr>
          <tr>
            <TdKey>parry_csrf_token</TdKey>
            <Td>Protects against cross-site request forgery</Td>
            <Td>12 hours</Td>
          </tr>
          <tr>
            <TdKey>parry_wos_state</TdKey>
            <Td>Protects the single sign-on exchange</Td>
            <Td>10 minutes</Td>
          </tr>
          <tr>
            <TdKey>parry_viewer_token</TdKey>
            <Td>Lets you view a document you opened; limited to that document (secure, HTTP-only)</Td>
            <Td>5 minutes</Td>
          </tr>
        </Table>
        <P>
          Your current view (for example the selected period and the figures shown) is kept in your
          browser&rsquo;s local storage so the page keeps its state. It is not used for tracking and
          is cleared when you sign out or your session ends. The parry-io.com website sets analytics cookies only with your consent.
        </P>
      </Section>

      <Section n="13" title="Contact Us">
        <Ul>
          <li>
            <strong>Privacy</strong>:{" "}
            <a className={A} href="mailto:privacy@parry-io.com">privacy@parry-io.com</a>
          </li>
          <li>
            <strong>Data protection lead</strong>:{" "}
            <a className={A} href="mailto:yehonatan@parry-io.com">yehonatan@parry-io.com</a>{" "}
            (Yehonatan Blobstein, Co-Founder and CEO)
          </li>
          <li>
            <strong>Security</strong>:{" "}
            <a className={A} href="mailto:security@parry-io.com">security@parry-io.com</a>
          </li>
          <li><strong>Mail</strong>: Parry.io Ltd., Ein Harod 4/2, Tel Aviv-Yafo, Israel</li>
        </Ul>
        <P>We respond to verifiable requests within 30 days, or sooner where the law requires.</P>
      </Section>

      <Section n="14" title="Children's Privacy">
        <P>
          Parry is a business-to-business service and is not directed to children under 16. We do
          not knowingly collect personal data from children. If you believe a child has provided
          personal data to us, contact us and we will delete it.
        </P>
      </Section>

      <Section n="15" title="Changes to This Policy">
        <P>
          We may update this Privacy Policy. The &ldquo;Last Updated&rdquo; date above reflects the
          latest revision. We notify customer administrators of material changes in advance, and a
          record of material revisions is available on request.
        </P>
      </Section>

      <Section n="16" title="Real-Time Assistant Annex">
        <P>This Annex applies to the Parry real-time call assistant and its browser extension.</P>
        <H3>16.1 What the assistant accesses</H3>
        <P>The assistant accesses the following only while a user has started it for a call:</P>
        <Ul>
          <li>
            <strong>The meeting audio</strong>, streamed to Deepgram&rsquo;s EU endpoint for
            speech-to-text. Audio is not stored by Parry, and Parry is opted out of Deepgram&rsquo;s
            model-improvement program.
          </li>
          <li><strong>Meeting metadata</strong>: participant names shown in the meeting, and meeting times.</li>
          <li><strong>Context the user provides</strong> to the session.</li>
        </Ul>
        <P>
          The extension does not read browser content outside the active meeting, and its
          permissions are declared in its manifest.
        </P>
        <H3>16.2 Transcripts and advice</H3>
        <Ul>
          <li>
            Advice is generated through Google Cloud Vertex AI on its EU endpoint, as in Section 9.
          </li>
          <li>
            Transcripts and advice are stored in the customer&rsquo;s organisation in the EU and
            follow the customer&rsquo;s retention.
          </li>
          <li>Use of the data is limited as described in Section 9.4.</li>
        </Ul>
      </Section>

      <p className="mt-16 pt-8 border-t border-[var(--landing-border)]/50 text-center text-xs text-[var(--landing-text-tertiary)] italic">
        Parry.io Ltd. · Privacy Policy v{VERSION} · Last Updated {LEGAL_LAST_UPDATED}
      </p>
    </DocPage>
  );
}
