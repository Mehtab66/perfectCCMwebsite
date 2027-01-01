// Related-page entries used by RelatedLinks. One wording per destination keeps anchors consistent.
export const related = {
  features: { href: "/features", title: "All features", text: "Enrollment, care plans, time tracking, billing review and claim files." },
  tour: { href: "/product-tour", title: "Product tour", text: "Five real screens that follow one patient through a CCM month." },
  pricing: { href: "/pricing", title: "Pricing", text: "What a quote covers, what it depends on and the costs outside the software." },
  calculator: { href: "/ccm-revenue-calculator", title: "CCM revenue calculator", text: "Estimate monthly CCM revenue from your patient numbers and 2027 Medicare amounts." },
  whoWeServe: { href: "/who-we-serve", title: "Who we serve", text: "Primary care, specialty practices, groups and every role on the care team." },
  guides: { href: "/ccm-guides", title: "CCM guides", text: "Medicare rules for CCM and APCM, checked against CMS guidance." },
  integrations: { href: "/integrations", title: "Integrations", text: "What connects today and which EHR connections are in progress." },
  security: { href: "/security", title: "Security", text: "Roles, audit log, encryption and how patient data is handled." },
  about: { href: "/about", title: "About Perfect CCM", text: "Who builds Perfect CCM and how we write about Medicare billing." },
  demo: { href: "/demo", title: "Request a demo", text: "Walk through the workflow with a sample patient." },
  billing: { href: "/ccm-billing", title: "CCM billing guide", text: "Codes, minutes and what Medicare pays in 2027." },
  start: { href: "/how-to-start-a-ccm-program", title: "How to start a CCM program", text: "A step-by-step plan from eligible patients to the first claim." },
  implementation: { href: "/ccm-software-implementation", title: "Implementation guide", text: "Setting up providers, staff, patients and billing, with a checklist." },
} as const;
