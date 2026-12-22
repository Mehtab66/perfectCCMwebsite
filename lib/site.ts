// One place for the details that appear across the site. Change these before going live.
export const site = {
  name: "Perfect CCM",
  // The public address of this website. Set NEXT_PUBLIC_SITE_URL on the server, or change the fallback.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.perfectccm.com").replace(/\/$/, ""),
  // Where "Sign in" goes: the Perfect CCM app itself.
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://app.perfectccm.com",
  // Where demo requests are emailed.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@perfectccm.com",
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
  // The date the content was last reviewed; used in the sitemap.
  updated: "2026-12-13",
} as const;

export const nav = [
  { href: "/features", label: "Features", hint: "Everything the care team uses" },
  { href: "/integrations", label: "Integrations", hint: "EHR, phone, calendar and claims" },
  { href: "/ccm-billing", label: "CCM billing", hint: "CPT codes and billing rules" },
  { href: "/what-is-chronic-care-management", label: "CCM guide", hint: "What CCM is and who qualifies" },
  { href: "/who-we-serve", label: "Who it's for", hint: "Practices and care team roles" },
  { href: "/security", label: "Security", hint: "Access control and audit log" },
] as const;
