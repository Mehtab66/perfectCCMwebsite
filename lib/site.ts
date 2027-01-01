// One place for the details that appear across the site. Change these before going live.
export const site = {
  name: "Perfect CCM",
  // The public address of this website. Set NEXT_PUBLIC_SITE_URL on the server, or change the fallback.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.perfectccm.com").replace(/\/$/, ""),
  // Where "Sign in" goes: the Perfect CCM app itself.
  // Confirmed by the product owner on 31 Dec 2026. Change NEXT_PUBLIC_APP_URL in Vercel when a public domain is ready.
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://projects-vm.tail8a29d8.ts.net/sign-in",
  // Where demo requests are emailed.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@perfectccm.com",
  tagline: "Chronic care management software",
  description:
    "Perfect CCM is chronic care management software for medical practices: patient enrollment and consent, care plans, CCM time tracking, monthly billing review and CMS-1500 and 837P claims for CPT 99490, 99439, 99491, 99437, 99487 and 99489, with EHR (FHIR), phone and calendar integrations.",
  keywords: [
    "chronic care management software",
    "CCM software",
    "CCM billing software",
    "Medicare chronic care management",
    "CCM time tracking",
    "care coordination software",
    "care plan software",
    "CPT 99490",
    "CPT 99439",
    "CPT 99491",
    "CPT 99487",
    "CMS-1500",
    "837P claims",
    "CCM software EHR integration",
    "eClinicalWorks CCM",
  ],
  // The date the content was last reviewed; used in the footer and as the fallback page date.
  updated: "2026-12-24",
} as const;

// Only the live site may be indexed. Vercel preview and development deployments, and any copy
// run with SITE_INDEXING=off, tell search engines to stay away so they never compete with the real pages.
export const indexable =
  process.env.SITE_INDEXING !== "off" &&
  (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production");

// Every public, indexable page: the sitemap is built from this list, so add new pages here.
// "updated" is the date the page's content last changed in a meaningful way.
export const pages = [
  { path: "/", updated: "2027-01-01", priority: 1 },
  { path: "/features", updated: "2026-12-31", priority: 0.9 },
  { path: "/integrations", updated: "2027-01-01", priority: 0.8 },
  { path: "/ccm-billing", updated: "2027-01-01", priority: 0.9 },
  { path: "/what-is-chronic-care-management", updated: "2026-12-31", priority: 0.8 },
  { path: "/ccm-guides", updated: "2026-12-24", priority: 0.8 },
  { path: "/ccm-chronic-conditions", updated: "2026-12-31", priority: 0.7 },
  { path: "/apcm-vs-ccm", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-audit-checklist", updated: "2026-12-31", priority: 0.7 },
  { path: "/ccm-patient-consent", updated: "2026-12-31", priority: 0.7 },
  { path: "/ccm-care-plan", updated: "2026-12-31", priority: 0.7 },
  { path: "/ccm-vs-pcm-vs-rpm", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-for-fqhc-rhc", updated: "2027-01-01", priority: 0.7 },
  { path: "/how-to-start-a-ccm-program", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-staffing-requirements", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-documentation-examples", updated: "2027-01-01", priority: 0.7 },
  { path: "/cpt-99490", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-billing-denials", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-software-implementation", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-software-for-small-practices", updated: "2027-01-01", priority: 0.7 },
  { path: "/ccm-software-for-primary-care", updated: "2027-01-01", priority: 0.7 },
  { path: "/who-we-serve", updated: "2027-01-01", priority: 0.7 },
  { path: "/security", updated: "2027-01-01", priority: 0.6 },
  { path: "/demo", updated: "2026-12-31", priority: 0.7 },
  { path: "/product-tour", updated: "2026-12-31", priority: 0.7 },
  { path: "/ccm-revenue-calculator", updated: "2027-01-01", priority: 0.7 },
  { path: "/pricing", updated: "2027-01-01", priority: 0.6 },
  { path: "/contact", updated: "2026-12-31", priority: 0.5 },
  { path: "/about", updated: "2027-01-01", priority: 0.5 },
  { path: "/editorial-policy", updated: "2027-01-01", priority: 0.3 },
  { path: "/privacy", updated: "2026-12-31", priority: 0.3 },
  { path: "/terms", updated: "2026-12-31", priority: 0.3 },
] as const;

// The CCM guides, in reading order. The guides hub, the CCM pillar page and related-guide links use this list.
export const guides = [
  { path: "/what-is-chronic-care-management", title: "What is chronic care management (CCM)?", text: "Who qualifies, what a practice must provide and how a CCM program starts.", topics: ["basics"] },
  { path: "/ccm-chronic-conditions", title: "Chronic conditions that qualify for CCM", text: "The Medicare rule for qualifying conditions, with common examples and ICD-10 codes.", topics: ["basics", "eligibility"] },
  { path: "/ccm-billing", title: "CCM billing and CPT codes", text: "99490, 99439, 99491, 99437, 99487 and 99489: minutes, rules and denials.", topics: ["billing"] },
  { path: "/cpt-99490", title: "CPT 99490 billing requirements", text: "The 20-minute staff code in depth, with 99439 and worked examples.", topics: ["billing", "documentation"] },
  { path: "/ccm-billing-denials", title: "CCM billing denials", text: "Rejected vs denied claims, the causes to check and how to correct them.", topics: ["billing", "documentation"] },
  { path: "/apcm-vs-ccm", title: "APCM vs CCM", text: "Advanced primary care management codes G0556 to G0558 compared with time-based CCM.", topics: ["billing", "programs"] },
  { path: "/ccm-vs-pcm-vs-rpm", title: "CCM vs PCM vs RPM", text: "Principal care management and remote monitoring compared with CCM, and what can be billed together.", topics: ["programs", "eligibility"] },
  { path: "/ccm-for-fqhc-rhc", title: "CCM for FQHCs and rural health clinics", text: "The codes that replaced G0511, institutional claims and APCM at health centers.", topics: ["billing", "programs"] },
  { path: "/ccm-patient-consent", title: "CCM patient consent", text: "The five things to tell patients, verbal or written consent and what to document.", topics: ["documentation", "operations"] },
  { path: "/ccm-care-plan", title: "CCM care plan requirements", text: "What goes in a comprehensive care plan, with a template.", topics: ["documentation", "operations"] },
  { path: "/ccm-audit-checklist", title: "CCM audit checklist", text: "What to check in each billed patient-month before an auditor does.", topics: ["documentation", "billing"] },
  { path: "/ccm-documentation-examples", title: "CCM documentation examples", text: "Fictional consent notes, time logs and care plan updates.", topics: ["documentation", "operations"] },
  { path: "/ccm-staffing-requirements", title: "CCM staffing requirements", text: "Who can bill, whose time counts, supervision and capacity planning.", topics: ["operations", "basics"] },
  { path: "/how-to-start-a-ccm-program", title: "How to start a CCM program", text: "A step-by-step plan from eligible patients to the first claim.", topics: ["operations", "basics"] },
  { path: "/ccm-software-implementation", title: "CCM software implementation", text: "Setup steps and a printable go-live checklist.", topics: ["operations"] },
] as const;

// Guides that share the most topics with the current one, in reading order. Used for "More CCM guides".
export function relatedGuides(current: string | undefined, limit = 6) {
  const here = guides.find((guide) => guide.path === current);
  const shared = (guide: (typeof guides)[number]) => (here ? guide.topics.filter((topic) => (here.topics as readonly string[]).includes(topic)).length : 0);
  return guides
    .filter((guide) => guide.path !== current)
    .map((guide, index) => ({ guide, score: shared(guide), index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.guide);
}

export function pageUpdated(path: string): string {
  const own = pages.find((page) => page.path === path)?.updated ?? site.updated;
  // The guides hub lists every guide, so it changes whenever a guide is added or updated.
  if (path === "/ccm-guides") return [own, ...guides.map((guide) => pageUpdated(guide.path))].sort().at(-1)!;
  return own;
}

export const nav = [
  { href: "/features", label: "Features", hint: "Everything the care team uses" },
  { href: "/integrations", label: "Integrations", hint: "Phone, calendar, claims and EHR status" },
  { href: "/ccm-billing", label: "CCM billing", hint: "CPT codes and billing rules" },
  { href: "/ccm-guides", label: "CCM guides", hint: "What CCM is, billing, consent and care plans" },
  { href: "/who-we-serve", label: "Who it's for", hint: "Practices and care team roles" },
  { href: "/security", label: "Security", hint: "Access control and audit log" },
] as const;
