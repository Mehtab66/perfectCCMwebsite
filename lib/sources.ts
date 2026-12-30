// Official sources cited by the guides. Change a URL or title here and every guide follows.
// Each link was checked on the date in `checked` (final destination after redirects, page title).
export const sources = {
  cmsCcm: {
    title: "Chronic Care Management Services",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/chronic-care-management-services",
  },
  cmsComplexChange: {
    title: "MLN Matters MM11560: changes to complex CCM care planning (page 3)",
    publisher: "CMS",
    url: "https://www.cms.gov/sites/default/files/2020-03/mm11560.pdf#page=3",
  },
  cmsApcm: {
    title: "Advanced Primary Care Management Services",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/advanced-primary-care-management-services",
  },
  cmsFeeLookup: {
    title: "Physician Fee Schedule Look-Up Tool",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/physician-fee-schedule/search",
  },
  cmsPfs2027: {
    title: "Calendar Year 2027 Medicare Physician Fee Schedule Final Rule (fact sheet)",
    publisher: "CMS",
    url: "https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule",
  },
  fr2027: {
    title: "CY 2027 Payment Policies Under the Physician Fee Schedule, final rule (91 FR 70992)",
    publisher: "Federal Register",
    url: "https://www.federalregister.gov/documents/2026/11/09/2026-22743/medicare-and-medicaid-programs-cy-2027-payment-policies-under-the-physician-fee-schedule-and-other",
  },
  aafpApcm: {
    title: "Using APCM codes G0556, G0557 and G0558",
    publisher: "AAFP",
    url: "https://www.aafp.org/family-physician/practice-and-career/getting-paid/coding/advanced-primary-care-management.html",
  },
} as const;

export type SourceId = keyof typeof sources;
export const sourcesChecked = "2026-12-31";
