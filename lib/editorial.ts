// Who wrote and reviewed each guide, and when. Only real people with real credentials go here.
// While `reviewer` is empty, guides show the team byline and the date they were last checked
// against CMS sources; nothing claims a review that hasn't happened.
export type Person = { name: string; role: string; credentials?: string; bioPath?: string };

export const team: Person = { name: "Perfect CCM team", role: "Product and editorial", bioPath: "/about#editorial" };

// Add a reviewer when one is appointed, for example:
// { name: "Full Name", role: "Medicare billing reviewer", credentials: "CPC, CPB", bioPath: "/about#full-name" }
export const reviewer: Person | null = null;

export const guideDates: Record<string, { published: string; checked: string }> = {
  "/what-is-chronic-care-management": { published: "2026-12-13", checked: "2026-12-31" },
  "/ccm-billing": { published: "2026-12-13", checked: "2027-01-01" },
  "/ccm-chronic-conditions": { published: "2026-12-24", checked: "2026-12-31" },
  "/apcm-vs-ccm": { published: "2026-12-24", checked: "2027-01-01" },
  "/ccm-patient-consent": { published: "2026-12-24", checked: "2026-12-31" },
  "/ccm-care-plan": { published: "2026-12-24", checked: "2026-12-31" },
  "/ccm-audit-checklist": { published: "2026-12-24", checked: "2026-12-31" },
  "/ccm-vs-pcm-vs-rpm": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-for-fqhc-rhc": { published: "2027-01-01", checked: "2027-01-01" },
  "/how-to-start-a-ccm-program": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-staffing-requirements": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-documentation-examples": { published: "2027-01-01", checked: "2027-01-01" },
  "/cpt-99490": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-billing-denials": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-software-implementation": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-software-for-small-practices": { published: "2027-01-01", checked: "2027-01-01" },
  "/ccm-software-for-primary-care": { published: "2027-01-01", checked: "2027-01-01" },
};
