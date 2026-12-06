/**
 * The open roles, in one place: /careers lists them, /careers/[id] renders each one and its
 * JobPosting structured data, and the apply form sends the title with the application.
 *
 * Every role here must be one we would hire for today. Remove a role the day it is filled —
 * the page then says plainly that nothing is open.
 */

export type Track = "engineering" | "gtm";

export type Place = {
  /** What the page shows, e.g. "Tel Aviv · Hybrid". */
  label: string;
  locality: string;
  region?: string;
  country: "IL" | "US";
};

export type Role = {
  id: string;
  title: string;
  track: Track;
  team: string;
  place: Place;
  type: string;
  experience: string;
  /** One line for the list card. */
  pitch: string;
  /** What the role is, in two or three sentences. */
  about: string;
  /** What the first months look like: the concrete outcomes we expect. */
  firstMonths: string[];
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  offer: string[];
  /** The one optional question the form asks for this role. */
  question: string;
  /**
   * A good-faith pay range. Required before a New York role goes live: NYC law requires
   * a range in every job advertisement for a role performed in the city.
   */
  salaryRange?: { min: number; max: number; currency: "USD" | "ILS"; unit: "YEAR" | "MONTH" };
  datePosted: string;
};

const TEL_AVIV: Place = { label: "Tel Aviv · Hybrid", locality: "Tel Aviv", country: "IL" };
const NEW_YORK: Place = { label: "New York · On-site", locality: "New York", region: "NY", country: "US" };

export const COMPANY_LINE =
  "Parry is the intelligence and autonomous execution platform for enterprise procurement: it reads a company's contracts, invoices and supplier correspondence, works out what is being overpaid and what is about to renew, and runs the negotiation to fix it. We are backed by top Israeli VCs and angels, and already live with tier-1 enterprise customers.";

export const ROLES: Role[] = [
  {
    id: "founding-engineer",
    title: "Founding Engineer",
    track: "engineering",
    team: "Engineering",
    place: TEL_AVIV,
    type: "Full-time",
    experience: "5+ years",
    pitch: "Own the system end to end, from raw enterprise data to the screen a CFO reads.",
    about:
      "You would be one of the first engineers, working directly with the founders across the whole system: ingestion, the analysis pipeline, the retrieval layer, and the product a procurement lead actually reads. The product tells a CFO how much money was left on the table, so there is zero room for hallucinations. Every figure has to trace back to a line in a document.",
    firstMonths: [
      "Ship a feature end to end into production in your first weeks.",
      "Take ownership of one core part of the pipeline: extraction, matching, or the commercial reasoning built on top of it.",
      "Sit with an enterprise customer and turn what you see into the next thing we build.",
    ],
    responsibilities: [
      "Own features end to end, from the data model through the API to the UI.",
      "Build the document pipeline: extraction, classification, deduplication, and the reasoning that turns them into decisions.",
      "Improve AI quality against a real evaluation harness, not by impression.",
      "Work directly with enterprise customers, and integrate with their ERPs and enterprise APIs.",
      "Hold the production system: instrumentation, alerting, and the response when something breaks.",
      "Keep the change-management and security controls we are audited against intact as we move fast.",
    ],
    requirements: [
      "5+ years building production systems, with real ownership of what you shipped.",
      "Strong Python and SQL. Comfortable in a typed TypeScript frontend when the feature needs it.",
      "PostgreSQL beyond ORM defaults: indexes, transactions, and why a query is slow.",
      "You write tests that would fail if the behaviour regressed, and you can tell when a test does not.",
      "Direct, evidence-led communication. You would rather be corrected early than be right late.",
    ],
    niceToHave: [
      "A fintech background, or hands-on work with legacy ERPs and enterprise APIs (SAP, Oracle, NetSuite, Coupa).",
      "Applied LLM work: evaluation, retrieval, and pipeline design under cost and latency constraints.",
      "Google Cloud, Terraform, or GitHub Actions at a level where you have debugged them.",
      "Experience under a real compliance regime (SOC 2, ISO 27001), and an understanding of why the controls exist.",
    ],
    offer: [
      "Founding-team impact, and significant equity.",
      "Hard AI and data problems, where being right is the product.",
      "Direct work with the founders and with enterprise customers.",
    ],
    question: "What is the hardest system you have owned in production, and what broke?",
    datePosted: "2026-12-06",
  },
  {
    id: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    track: "engineering",
    team: "Engineering · Customers",
    place: TEL_AVIV,
    type: "Full-time",
    experience: "3+ years",
    pitch: "Take Parry into a tier-1 enterprise and make it pay for itself on their own data.",
    about:
      "You are the engineer who sits closest to the customer. You connect Parry to an enterprise's systems, get their contracts, invoices and supplier mail flowing in, and stay until the first savings are measured and signed off. What you learn in the field becomes product: you turn a one-off integration into a connector, and a workaround into a feature.",
    firstMonths: [
      "Run a customer deployment end to end, from kickoff and security review to the first measured result.",
      "Build or harden one integration so the next customer gets it in a few clicks.",
      "Bring back the three things that slowed the deployment down, and fix at least one of them in the product.",
    ],
    responsibilities: [
      "Lead technical onboarding for enterprise customers: data access, SSO, scoping, and a deployment plan everyone signs.",
      "Integrate with ERP and P2P systems, mailboxes and document repositories (SAP, Oracle, NetSuite, Coupa, Microsoft 365, Google Workspace, SharePoint).",
      "Write production code in Python, SQL and TypeScript: connectors, data mappings, and customer-specific logic that graduates into the core.",
      "Work with procurement and finance teams on their real questions, and prove the answers with their own data.",
      "Answer security and IT questions credibly, alongside our SOC 2 program.",
      "Own the customer's technical health after go-live, and catch problems before they report them.",
    ],
    requirements: [
      "3+ years as an engineer in a customer-facing role: forward deployed, solutions, implementation, or integrations engineering.",
      "Solid Python and SQL. You can read an unfamiliar API or data model and get data moving the same day.",
      "Experience with enterprise systems: REST and SOAP APIs, SSO (SAML/OIDC), data exports, and the people who own them.",
      "Calm, clear communication with both a CPO and an IT administrator, in English.",
      "Willingness to travel to customers in Israel, the US and Europe.",
    ],
    niceToHave: [
      "Hands-on work with SAP, Oracle, NetSuite, Coupa, or another ERP or procurement suite.",
      "Applied LLM or document-processing work.",
      "A background in fintech, procurement, or finance operations.",
    ],
    offer: [
      "Salary and equity.",
      "Your work decides whether a tier-1 customer renews.",
      "A direct line from the field to the product roadmap.",
    ],
    question: "Tell us about an integration that fought back. What made it hard, and how did you get it live?",
    datePosted: "2026-12-06",
  },
  {
    id: "sdr",
    title: "Sales Development Representative",
    track: "gtm",
    team: "Go-to-market",
    place: NEW_YORK,
    type: "Full-time",
    experience: "1–3 years",
    pitch: "Open the conversations with the procurement and finance leaders who buy Parry.",
    about:
      "You will be the first dedicated sales development hire, working directly with the founders in New York. Your job is to find the enterprises where Parry will matter most, reach the people who own procurement and finance there, and turn a cold first message into a meeting they are glad they took.",
    firstMonths: [
      "Learn the product and the buyer well enough to explain, in two sentences, why Parry matters to a given CPO.",
      "Build and work a target list of enterprise accounts with the founders.",
      "Book qualified first meetings every week, and tell us which messages worked and why.",
    ],
    responsibilities: [
      "Research target enterprises and map the buying group: CPO, VP Procurement, CFO, and their teams.",
      "Run personalised outbound across email, LinkedIn and phone. Thoughtful, not high-volume spray.",
      "Qualify interest and book first meetings for the founders.",
      "Follow up on inbound demo requests from the website within hours, not days.",
      "Keep the CRM accurate, and report what you hear from the market so it shapes our messaging.",
    ],
    requirements: [
      "1–3 years in outbound sales development, preferably B2B SaaS selling to enterprises.",
      "Excellent written and spoken English. Your first lines get read.",
      "Comfort starting conversations with senior executives, and resilience when they say no.",
      "Curiosity about how large companies buy, and the discipline to research before you reach out.",
      "Based in New York, or willing to relocate.",
    ],
    niceToHave: [
      "Experience selling to procurement, finance, or the office of the CFO.",
      "Familiarity with Apollo, LinkedIn Sales Navigator, HubSpot, or Salesforce.",
      "A path in mind toward an account executive role.",
    ],
    offer: [
      "Base salary, commission, and equity.",
      "Work directly with the founders on the company's first go-to-market motion.",
      "A clear path to a closing role as the team grows.",
    ],
    question: "Write the first two lines of a cold email to a Chief Procurement Officer about Parry.",
    datePosted: "2026-12-06",
  },
];

export const TRACK_LABEL: Record<Track, string> = {
  engineering: "Engineering",
  gtm: "Go-to-market",
};

export const PROCESS: Record<Track, { step: string; detail: string }[]> = {
  engineering: [
    { step: "Intro call", detail: "Thirty minutes with a founder: what you have built, and what you want to build next." },
    { step: "Technical deep dive", detail: "A real problem from our system, talked through together. No whiteboard puzzles." },
    { step: "Paid work sample", detail: "A focused piece of work, scoped to about a day, and paid." },
    { step: "References & offer", detail: "We speak to people you have worked with, then make an offer." },
  ],
  gtm: [
    { step: "Intro call", detail: "Thirty minutes with a founder about how you sell, and why Parry." },
    { step: "Outbound exercise", detail: "Research one real target account and draft how you would open it." },
    { step: "Meet the team", detail: "A working session with the founders on the market and the motion." },
    { step: "References & offer", detail: "We speak to people you have worked with, then make an offer." },
  ],
};

export function roleById(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}
