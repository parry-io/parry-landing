/**
 * The ONE public sub-processor list and the security facts both legal pages state.
 * /trust and /privacy render from this file, so they cannot disagree again (SCRUM-3053:
 * Unity's security team found /privacy listing AWS Bedrock while /trust did not).
 *
 * Every entry must match, word for word in substance, the documents given to customers:
 * the DPA annex sub-processor table (SCRUM-3073), the Security Measures Schedule (TOMs v1.1)
 * and the questionnaire answers (SCRUM-3064), and the in-product list in parry-io/parry
 * `backend/app/brain/settings_security.py` (SCRUM-3065).
 *
 * Not listed, because no customer data reaches them: AWS (including Bedrock), the Anthropic
 * direct API, Voyage AI, Neo4j, OpenAI, Stripe. Customer-enabled integrations are the
 * customer's own vendors and are described in prose, not here.
 *
 * Copy rule (founder, 29.11.2026): no em dash characters in page text.
 */
export type Subprocessor = {
  name: string;
  purpose: string;
  region: string;
};

/** Bump on every change to this file or to either page's substance. */
export const LEGAL_LAST_UPDATED = "November 29, 2026";

export const SUBPROCESSORS: ReadonlyArray<Subprocessor> = [
  {
    name: "Google Cloud",
    purpose:
      "Hosting, PostgreSQL database, object storage, backups, logging, key management and document text recognition (Document AI)",
    region: "EU (Frankfurt, europe-west3)",
  },
  {
    name: "Google Cloud Vertex AI",
    purpose:
      "Language-model inference with Google Gemini models and Anthropic Claude models served by Google Cloud, and text embeddings. The only AI provider that receives customer data",
    region: "EU (Vertex AI EU endpoint; embeddings in europe-west4, Netherlands)",
  },
  {
    name: "WorkOS",
    purpose: "Single sign-on, multi-factor authentication and directory sync (SCIM). Receives user names and email addresses only",
    region: "United States (EU Standard Contractual Clauses)",
  },
  {
    name: "Sentry",
    purpose: "Error monitoring. Personal data and document content are removed before events are sent",
    region: "EU (Germany)",
  },
  {
    name: "Google Workspace",
    purpose: "Company email and documents, including correspondence with customers",
    region: "EU",
  },
  {
    name: "Deepgram",
    purpose:
      "Speech-to-text for the Parry real-time call assistant only. Opted out of Deepgram's model-improvement program",
    region: "EU (Deepgram EU endpoint)",
  },
];
