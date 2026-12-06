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
  "Parry is the intelligence and autonomous execution platform for enterprise procurement. It reads contracts, invoices and supplier mail, finds what is overpaid or about to renew, and negotiates the fix. Backed by top Israeli VCs and angels, and live with tier-1 enterprise customers.";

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
      "One of our first engineers, working with the founders across the whole system. Every figure we show a CFO has to trace back to a line in a document, so there is no room for hallucinations.",
    responsibilities: [
      "Own features end to end: data model, API and UI.",
      "Build the document pipeline and the reasoning on top of it.",
      "Improve AI quality against a real evaluation harness.",
      "Run production, and work directly with enterprise customers.",
    ],
    requirements: [
      "5+ years building production systems you owned.",
      "Strong Python and SQL. Comfortable in TypeScript.",
      "Deep PostgreSQL, and tests that actually catch regressions.",
      "Direct, evidence-led communication.",
    ],
    niceToHave: [
      "ERP and enterprise API integrations (SAP, Oracle, NetSuite, Coupa).",
      "Applied LLM work: evaluation and retrieval.",
      "Google Cloud, Terraform, or SOC 2 experience.",
    ],
    offer: [
      "Founding-team impact and significant equity.",
      "Hard AI and data problems, where being right is the product.",
      "Direct work with the founders and customers.",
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
      "The engineer closest to the customer. You connect Parry to an enterprise's systems, stay until the first savings are signed off, and turn what you learn in the field into product.",
    responsibilities: [
      "Lead technical onboarding: data access, SSO and the deployment plan.",
      "Integrate with ERPs, mailboxes and document stores.",
      "Write production code that graduates into the core product.",
      "Own the customer's technical health after go-live.",
    ],
    requirements: [
      "3+ years as a customer-facing engineer: forward deployed, solutions or integrations.",
      "Solid Python and SQL. You get data moving from an unfamiliar API fast.",
      "Enterprise systems: REST and SOAP APIs, SAML and OIDC.",
      "Clear with a CPO and an IT admin alike, and open to travel.",
    ],
    niceToHave: [
      "SAP, Oracle, NetSuite or Coupa.",
      "LLM or document-processing work.",
    ],
    offer: [
      "Salary and equity.",
      "Your work decides whether a tier-1 customer renews.",
      "A direct line from the field to the roadmap.",
    ],
    question: "Tell us about an integration that fought back. How did you get it live?",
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
      "Our first sales development hire, working with the founders in New York. Find the enterprises where Parry matters most, and turn cold outreach into meetings.",
    responsibilities: [
      "Research target accounts and map the buying group.",
      "Run personalised outbound across email, LinkedIn and phone.",
      "Qualify interest and book meetings for the founders.",
      "Follow up on inbound demo requests within hours.",
    ],
    requirements: [
      "1–3 years in outbound sales development, ideally enterprise B2B SaaS.",
      "Excellent written and spoken English.",
      "Confident with senior executives, and resilient when they say no.",
      "Based in New York, or willing to relocate.",
    ],
    niceToHave: [
      "Selling to procurement or finance.",
      "Apollo, Sales Navigator, HubSpot or Salesforce.",
    ],
    offer: [
      "Base salary, commission and equity.",
      "Build the first go-to-market motion with the founders.",
      "A path to a closing role.",
    ],
    question: "Write the first two lines of a cold email to a Chief Procurement Officer about Parry.",
    datePosted: "2026-12-06",
  },
];

export const TRACK_LABEL: Record<Track, string> = {
  engineering: "Engineering",
  gtm: "Go-to-market",
};

export function roleById(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}
