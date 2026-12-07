/**
 * The open roles, in one place: /careers lists them, /careers/[id] renders each one and its
 * JobPosting structured data, and the apply form sends the title with the application.
 *
 * Every role here must be one we would hire for today. Remove a role the day it is filled;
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

export const ROLES: Role[] = [
  {
    id: "founding-engineer",
    title: "Founding Engineer",
    track: "engineering",
    team: "Engineering",
    place: TEL_AVIV,
    type: "Full-time",
    experience: "5+ years",
    pitch: "Own Parry end to end, from raw enterprise data to the number a CFO acts on.",
    about: "One of our first engineers, building the whole system with the founders.",
    responsibilities: [
      "Ship features end to end: data model, API, UI.",
      "Build the document pipeline and the reasoning on top of it.",
      "Raise AI quality against a real evaluation harness.",
      "Run production and work with enterprise customers.",
    ],
    requirements: [
      "5+ years shipping production systems you owned.",
      "Strong Python and SQL. Comfortable in TypeScript.",
      "Deep PostgreSQL. Tests that catch real regressions.",
      "Direct, evidence-led communication.",
    ],
    niceToHave: [
      "ERP integrations: SAP, Oracle, NetSuite, Coupa.",
      "Applied LLM work: evaluation and retrieval.",
    ],
    offer: [
      "Founding-team scope and significant equity.",
      "Hard AI problems where being right is the product.",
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
    pitch: "Deploy Parry inside tier-1 enterprises and prove the savings on their data.",
    about: "The engineer closest to the customer. You take an enterprise from first data to signed-off savings, and turn field lessons into product.",
    responsibilities: [
      "Lead technical onboarding: data access, SSO, deployment plan.",
      "Integrate ERPs, mailboxes and document stores.",
      "Write production code that graduates into the core.",
      "Own customer health after go-live.",
    ],
    requirements: [
      "3+ years as a customer-facing engineer: forward deployed, solutions or integrations.",
      "Solid Python and SQL. Unfamiliar APIs do not slow you down.",
      "Enterprise systems: REST, SOAP, SAML, OIDC.",
      "Equally clear with a CPO and an IT admin. Open to travel.",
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
    pitch: "Open conversations with the procurement and finance leaders who buy Parry.",
    about: "Our first sales development hire, working with the founders in New York.",
    responsibilities: [
      "Research target accounts and map the buying group.",
      "Run personalised outbound: email, LinkedIn, phone.",
      "Qualify interest and book meetings for the founders.",
      "Answer inbound demo requests within hours.",
    ],
    requirements: [
      "1–3 years in outbound sales development.",
      "B2B enterprise sales experience is a must.",
      "Excellent written and spoken English.",
      "Confident with senior executives. Resilient with no.",
      "Based in New York, or willing to relocate.",
    ],
    niceToHave: [
      "Selling to procurement or finance.",
      "Apollo, Sales Navigator, HubSpot or Salesforce.",
    ],
    offer: [
      "Base $65K–$75K, plus $30K–$50K variable, and equity.",
      "Build the first go-to-market motion with the founders.",
      "A path to a closing role.",
    ],
    question: "Write the first two lines of a cold email to a Chief Procurement Officer about Parry.",
    salaryRange: { min: 70000, max: 120000, currency: "USD", unit: "YEAR" },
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
