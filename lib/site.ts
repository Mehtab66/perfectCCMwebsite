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
    "FHIR care plan integration",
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
  { path: "/", updated: "2026-12-31", priority: 1 },
  { path: "/features", updated: "2026-12-31", priority: 0.9 },
  { path: "/integrations", updated: "2026-12-31", priority: 0.8 },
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
  { path: "/who-we-serve", updated: "2026-12-24", priority: 0.7 },
  { path: "/security", updated: "2026-12-22", priority: 0.6 },
  { path: "/demo", updated: "2026-12-31", priority: 0.7 },
  { path: "/product-tour", updated: "2026-12-31", priority: 0.7 },
  { path: "/ccm-revenue-calculator", updated: "2027-01-01", priority: 0.7 },
  { path: "/pricing", updated: "2027-01-01", priority: 0.6 },
  { path: "/contact", updated: "2026-12-31", priority: 0.5 },
  { path: "/about", updated: "2026-12-31", priority: 0.5 },
  { path: "/privacy", updated: "2026-12-31", priority: 0.3 },
  { path: "/terms", updated: "2026-12-31", priority: 0.3 },
] as const;

// The CCM guides, in reading order. The guides hub, the CCM pillar page and related-guide links use this list.
export const guides = [
  { path: "/what-is-chronic-care-management", title: "What is chronic care management (CCM)?", text: "Who qualifies, what a practice must provide and how a CCM program starts." },
  { path: "/ccm-chronic-conditions", title: "Chronic conditions that qualify for CCM", text: "The Medicare rule for qualifying conditions, with common examples and ICD-10 codes." },
  { path: "/ccm-billing", title: "CCM billing and CPT codes", text: "99490, 99439, 99491, 99437, 99487 and 99489: minutes, rules and denials." },
  { path: "/apcm-vs-ccm", title: "APCM vs CCM", text: "Advanced primary care management codes G0556 to G0558 compared with time-based CCM." },
  { path: "/ccm-vs-pcm-vs-rpm", title: "CCM vs PCM vs RPM", text: "Principal care management and remote monitoring compared with CCM, and what can be billed together." },
  { path: "/ccm-for-fqhc-rhc", title: "CCM for FQHCs and rural health clinics", text: "The codes that replaced G0511, institutional claims and APCM at health centers." },
  { path: "/ccm-patient-consent", title: "CCM patient consent", text: "The five things to tell patients, verbal or written consent and what to document." },
  { path: "/ccm-care-plan", title: "CCM care plan requirements", text: "What goes in a comprehensive care plan, with a template." },
  { path: "/ccm-audit-checklist", title: "CCM audit checklist", text: "What to check in each billed patient-month before an auditor does." },
] as const;

export function pageUpdated(path: string) {
  return pages.find((page) => page.path === path)?.updated ?? site.updated;
}

export const nav = [
  { href: "/features", label: "Features", hint: "Everything the care team uses" },
  { href: "/integrations", label: "Integrations", hint: "EHR, phone, calendar and claims" },
  { href: "/ccm-billing", label: "CCM billing", hint: "CPT codes and billing rules" },
  { href: "/ccm-guides", label: "CCM guides", hint: "What CCM is, billing, consent and care plans" },
  { href: "/who-we-serve", label: "Who it's for", hint: "Practices and care team roles" },
  { href: "/security", label: "Security", hint: "Access control and audit log" },
] as const;
