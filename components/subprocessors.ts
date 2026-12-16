/**
 * The ONE public sub-processor list and its change log. /trust and /privacy both render from
 * this file, so they cannot disagree again (SCRUM-3053: Unity's security team found /privacy
 * listing AWS Bedrock while /trust did not).
 *
 * Must match the documents given to customers: the DPA annex sub-processor table (SCRUM-3073),
 * the Security Measures Schedule (TOMs v1.1), the questionnaire answers (SCRUM-3064) and the
 * in-product list in parry-io/parry `backend/app/brain/settings_security.py` (SCRUM-3065).
 * Any change here: add a SUBPROCESSOR_CHANGES entry and bump LEGAL_LAST_UPDATED.
 *
 * Copy rule (founder, 29.11.2026): no em dash characters in page text.
 */
export type Subprocessor = {
  name: string;
  purpose: string;
  location: string;
  safeguard: string;
};

export type SubprocessorChange = { date: string; change: string };

/** Bump on every change to this file or to either page's substance. */
export const LEGAL_LAST_UPDATED = "December 15, 2026";

export const SUBPROCESSORS: ReadonlyArray<Subprocessor> = [
  {
    name: "Google Cloud",
    purpose:
      "Hosting, PostgreSQL database, object storage, backups, logging, key management and document text recognition (Document AI)",
    location: "EU (Frankfurt). Backups in the EU multi-region",
    safeguard: "Processing within the EU",
  },
  {
    name: "Google Cloud Vertex AI",
    purpose:
      "Language-model inference with Google Gemini and Anthropic Claude models, both served by Google Cloud on the Vertex AI EU endpoint, and text embeddings. The only AI provider that receives document content",
    location: "EU (Vertex AI EU endpoint; embeddings in the Netherlands)",
    safeguard: "Processing within the EU",
  },
  {
    name: "WorkOS",
    purpose:
      "Single sign-on, directory sync (SCIM) and multi-factor authentication. Receives user names and email addresses only",
    location: "United States",
    safeguard: "EU Standard Contractual Clauses",
  },
  {
    name: "Sentry",
    purpose: "Error monitoring. Document content and personal data are removed before events are sent",
    location: "EU (Germany)",
    safeguard: "Processing within the EU",
  },
  {
    name: "Google Workspace",
    purpose: "Company email, including system notifications and correspondence with customers",
    location: "EU",
    safeguard: "Processing within the EU",
  },
  {
    name: "Deepgram",
    purpose:
      "Speech-to-text for the Parry real-time call assistant only. Opted out of Deepgram's model-improvement program",
    location: "EU (Deepgram EU endpoint)",
    safeguard: "Processing within the EU",
  },
];

/**
 * Providers of the parry-io.com website only (Parry as controller, /privacy section 7.2).
 * They never receive customer data from the Parry platform, so they are kept apart from
 * SUBPROCESSORS, which must stay identical to the DPA sub-processor annex.
 */
export const WEBSITE_PROVIDERS: ReadonlyArray<Subprocessor> = [
  {
    name: "Vercel",
    purpose:
      "Hosts and delivers the parry-io.com website, including the forms and job applications sent from it",
    location: "United States",
    safeguard: "EU Standard Contractual Clauses",
  },
  {
    name: "Google Fonts",
    purpose: "Serves the fonts of the parry-io.com home page; receives visitor IP address and browser user agent",
    location: "United States",
    safeguard: "Website visitors only; no customer data",
  },
];

/** Newest first. Public record of every change to the list above. */
export const SUBPROCESSOR_CHANGES: ReadonlyArray<SubprocessorChange> = [
  {
    date: "December 6, 2026",
    change:
      "Clarified the Google Cloud Vertex AI entry: Google Gemini and Anthropic Claude models, both served by Google Cloud on the Vertex AI EU endpoint. No direct Anthropic API is used.",
  },
  {
    date: "November 29, 2026",
    change:
      "One list is now published on both the Trust & Security page and the Privacy Policy. Removed Voyage AI, Neo4j Aura and OpenAI, which are no longer used, and Stripe, which was never integrated. Google Workspace and Deepgram, previously listed only in the Privacy Policy, now appear in both.",
  },
  {
    date: "August 18, 2026",
    change:
      "Removed the Anthropic API and AWS Bedrock. All language-model inference runs through Google Cloud Vertex AI in the EU. AWS Bedrock never received customer data.",
  },
];
