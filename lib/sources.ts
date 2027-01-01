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
  hr2290: {
    title: "H.R. 2290, Health Care Extenders and Improvement Act (enrolled bill, signed 29 December 2026)",
    publisher: "U.S. Congress (GovInfo)",
    url: "https://www.govinfo.gov/content/pkg/BILLS-119hr2290enr/pdf/BILLS-119hr2290enr.pdf",
  },
  cmsRvu27a: {
    title: "RVU27A: Physician Fee Schedule relative value files, January 2027 release",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/payment/fee-schedules/physician/pfs-relative-value-files/rvu27a",
  },
  mlnCcm: {
    title: "MLN909188 Chronic Care Management Services (June 2025): concurrent billing, page 8; principal care management, page 11",
    publisher: "CMS Medicare Learning Network",
    url: "https://www.hhs.gov/guidance/sites/default/files/hhs-guidance-documents/CMS/mln909188_chroniccaremanagement_jun2025.pdf",
  },
  cmsRpmCodes: {
    title: "Care management services: remote physiologic monitoring codes (table 6)",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/care-management/transitional-care-management-services",
  },
  cmsG0511: {
    title: "Transmittal R12958OTN: RHCs and FQHCs bill individual care coordination codes instead of G0511",
    publisher: "CMS",
    url: "https://www.hhs.gov/guidance/sites/default/files/hhs-guidance-documents/CMS/r12958otn.pdf",
  },
  cmsFqhcNews: {
    title: "FQHC/RHC news and announcements: CY 2026 PFS final rule",
    publisher: "CMS",
    url: "https://www.cms.gov/fqhc-rhc-news-announcements",
  },
  cmsClaims9: {
    title: "Medicare Claims Processing Manual, chapter 9 (RHCs and FQHCs), section 60.8, rev. 13803",
    publisher: "CMS",
    url: "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c09.pdf",
  },
  mlnFqhc: {
    title: "MLN006397 Federally Qualified Health Center (March 2026)",
    publisher: "CMS Medicare Learning Network",
    url: "https://www.cms.gov/files/document/mln006397-federally-qualified-health-center.pdf",
  },
  mlnRhc: {
    title: "MLN006398 Information for Rural Health Clinics (January 2026)",
    publisher: "CMS Medicare Learning Network",
    url: "https://www.cms.gov/files/document/mln006398-information-rural-health-clinics.pdf",
  },
  cmsClaims1: {
    title: "Medicare Claims Processing Manual, chapter 1: timely filing (section 70) and unprocessable claims (section 80.3)",
    publisher: "CMS",
    url: "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf",
  },
  cmsAppeals: {
    title: "Original Medicare (fee-for-service) appeals",
    publisher: "CMS",
    url: "https://www.cms.gov/medicare/appeals-grievances/fee-for-service",
  },
  nachcCareCoord: {
    title: "Building Blocks of Care Coordination, Part II: billing specifics",
    publisher: "NACHC",
    url: "https://www.nachc.org/wp-content/uploads/2025/12/Building-Blocks-of-CC_PACE_PartII_Billing-Specifics_-FINAL.pdf",
  },
  aafpApcm: {
    title: "Using APCM codes G0556, G0557 and G0558",
    publisher: "AAFP",
    url: "https://www.aafp.org/family-physician/practice-and-career/getting-paid/coding/advanced-primary-care-management.html",
  },
} as const;

export type SourceId = keyof typeof sources;
export const sourcesChecked = "2027-01-01";
