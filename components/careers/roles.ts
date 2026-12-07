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
  /** Heading for niceToHave; "Big plus" unless the role says otherwise. */
  niceToHaveTitle?: string;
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
    pitch: "Build the AI that finds the money enterprises leave on the table.",
    about:
      "Parry is backed by top-tier VCs and angels, and trusted by tier-1 enterprises. Join as one of our first engineers and own the product end to end with the founders.",
    responsibilities: [
      "Turn messy contracts, invoices and email into figures a CFO can trust.",
      "Ship end to end: data model, API, UI.",
      "Make the AI measurably better, one evaluation at a time.",
      "Connect Parry to customer ERPs and run it in production.",
    ],
    requirements: [
      "5+ years shipping production systems you owned.",
      "Strong Python and SQL. At home in TypeScript.",
      "Deep PostgreSQL and data modelling.",
      "A track record of owning hard problems from design to production.",
    ],
    niceToHave: [
      "Applied LLM work: retrieval, evaluation, cost.",
      "ERP integrations: SAP, Oracle, NetSuite, Coupa.",
    ],
    offer: [
      "Founding-team equity and a real say in what we build.",
      "Hard AI problems where accuracy is the product.",
      "A direct line to the founders and enterprise customers.",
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
    pitch: "Deploy Parry inside tier-1 enterprises and prove the savings on their own data.",
    about:
      "Parry is backed by top-tier VCs and angels, and trusted by tier-1 enterprises. You are the engineer who takes each customer from first data to signed-off savings.",
    responsibilities: [
      "Own technical onboarding: data access, SSO, deployment plan.",
      "Connect ERPs, mailboxes and document stores, fast.",
      "Write production code that graduates into the core product.",
      "Own customer health after go-live.",
    ],
    requirements: [
      "3+ years as a forward deployed, solutions or integrations engineer.",
      "Strong Python and SQL.",
      "Enterprise integration depth: REST, SOAP, SAML, OIDC.",
      "Credible with a CPO and an IT admin alike. Open to travel.",
    ],
    niceToHave: [
      "SAP, Oracle, NetSuite or Coupa.",
      "Applied LLM or document-processing work.",
    ],
    offer: [
      "Competitive salary and significant equity.",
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
      "You will be the first dedicated sales development hire, working directly with the founders in New York. Your job is to find the enterprises where Parry will matter most, reach the people who own procurement and finance there, and turn a cold first message into a meeting they are glad they took.",
    responsibilities: [
      "Research target enterprises and map the buying group: CPO, VP Procurement, CFO, and their teams.",
      "Run personalised outbound across email, LinkedIn and phone. Thoughtful, not high-volume spray.",
      "Qualify interest and book first meetings for the founders.",
      "Follow up on inbound demo requests from the website within hours, not days.",
      "Keep the CRM accurate, and report what you hear from the market so it shapes our messaging.",
    ],
    requirements: [
      "1–3 years in outbound sales development. Experience in B2B enterprise sales is a must.",
      "Excellent written and spoken English. Your first lines get read.",
      "Comfort starting conversations with senior executives, and resilience when they say no.",
      "Curiosity about how large companies buy, and the discipline to research before you reach out.",
      "Based in New York, or willing to relocate.",
    ],
    niceToHaveTitle: "Nice to have",
    niceToHave: [
      "Experience selling to procurement, finance, or the office of the CFO.",
      "Familiarity with Apollo, LinkedIn Sales Navigator, HubSpot, or Salesforce.",
      "A path in mind toward an account executive role.",
    ],
    offer: [
      "Base salary $65K–$75K, variable $30K–$50K on top, and equity.",
      "Work directly with the founders on the company's first go-to-market motion.",
      "A clear path to a closing role as the team grows.",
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
