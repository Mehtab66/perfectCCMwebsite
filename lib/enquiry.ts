// Shared rules for the demo request and the short question form, used in the browser and on the server.
// No patient information is collected. Fixed lists keep labels safe to store and to use in analytics.

export const enquiryKinds = ["demo", "question"] as const;
export type EnquiryKind = (typeof enquiryKinds)[number];

// Where a visitor came from: product areas and integrations. Anything else becomes "general".
export const enquiryTopics = ["general", "pricing", "security", "billing", "integration", "eclinicalworks", "athenahealth", "epic", "twilio", "ringcentral"] as const;
export type EnquiryTopic = (typeof enquiryTopics)[number];

export const topicLabels: Record<EnquiryTopic, string> = {
  general: "General question",
  pricing: "Pricing",
  security: "Security and privacy",
  billing: "CCM billing",
  integration: "Another EHR or phone system",
  eclinicalworks: "eClinicalWorks",
  athenahealth: "athenahealth",
  epic: "Epic",
  twilio: "Twilio calling",
  ringcentral: "RingCentral early access",
};

export const roles = ["Physician or practitioner", "Practice manager", "Care coordinator or nurse", "Billing", "Other"] as const;
export const patientRanges = ["Under 100", "100–499", "500–2,000", "2,001+", "Not sure yet"] as const;

export type EnquiryInput = {
  kind: EnquiryKind;
  topic: EnquiryTopic;
  name: string;
  practice: string;
  email: string;
  phone: string;
  role: string;
  patients: string;
  message: string;
  requestId: string;
  // Honeypot: real visitors never see or fill it.
  website: string;
  startedAt: number;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, practice: 160, email: 200, phone: 40, message: 2000 } as const;

export function cleanTopic(value: unknown): EnquiryTopic {
  return enquiryTopics.includes(value as EnquiryTopic) ? (value as EnquiryTopic) : "general";
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  if (!name) errors.name = "Enter your name.";
  else if (name.length > LIMITS.name) errors.name = "Use 120 characters or fewer.";
  if (input.kind === "demo" && !input.practice.trim()) errors.practice = "Enter your practice name.";
  else if (input.practice.length > LIMITS.practice) errors.practice = "Use 160 characters or fewer.";
  if (!email) errors.email = "Enter your work email.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = "Enter an email like name@practice.com.";
  if (input.phone && (input.phone.length > LIMITS.phone || !/^[0-9+().\-\s]{7,}$/.test(input.phone))) errors.phone = "Enter a phone number with digits only, or leave it blank.";
  if (input.role && !roles.includes(input.role as (typeof roles)[number])) errors.role = "Choose a role from the list.";
  if (input.patients && !patientRanges.includes(input.patients as (typeof patientRanges)[number])) errors.patients = "Choose a range from the list.";
  if (input.kind === "question" && !input.message.trim()) errors.message = "Enter your question.";
  else if (input.message.length > LIMITS.message) errors.message = "Use 2,000 characters or fewer.";
  return errors;
}
