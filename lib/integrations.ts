// One entry per integration page (/integrations/<slug>). The integrations hub, the sitemap and each
// page read from here.
//
// status: change it here when a connection's state changes and every page follows.
//   "live"      the connection is built and in use
//   "progress"  being built; the page describes how it will work and practices can ask for early access
export type IntegrationStatus = "live" | "progress";

export type IntegrationPage = {
  slug: string;
  name: string;
  kind: "EHR" | "Phone system";
  status: IntegrationStatus;
  updated: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  intro: string;
  why: string;
  does: { title: string; text: string }[];
  setup: string[];
  faqs: { q: string; a: string }[];
  // What moves, in which direction, and what a practice needs to know before relying on it.
  flow: { what: string; direction: string; authorizes: string; manual: string };
  example: { title: string; steps: string[] };
  prerequisites: string[];
  limitations: string[];
};

export const statusLabel: Record<IntegrationStatus, string> = {
  live: "Available now",
  progress: "In progress",
};

// Shared by every EHR page: what Perfect CCM's EHR connection does today (kept short; each vendor
// page adds its own example).
const ehrDoes = [
  { title: "Approved care plans go to the chart", text: "An approved care plan is sent as a document to the patient's record, so the physician sees the plan the team works from." },
  { title: "Every delivery is tracked and retried", text: "Each document has a delivery status. Failures are retried after 1, 5, 15 and 60 minutes, up to five attempts, then flagged for the administrator." },
];

const ehrLimitations = [
  "Perfect CCM sends documents to the EHR. It doesn't read the EHR's schedule, problem list or medications; those are entered or imported in Perfect CCM.",
  "CCM time, consent and billing review stay in Perfect CCM and aren't written back as structured EHR data.",
  "Claims aren't sent through the EHR; Perfect CCM prepares the files and your team submits them.",
];

export const integrationPages: IntegrationPage[] = [
  {
    slug: "eclinicalworks",
    name: "eClinicalWorks",
    kind: "EHR",
    status: "progress",
    updated: "2026-12-31",
    title: "eClinicalWorks CCM Integration (eCW): In Progress",
    description: "The eClinicalWorks connection for Perfect CCM is in progress: approved CCM care plans sent to the eCW chart, with delivery tracking. See how it will work.",
    keywords: ["eClinicalWorks CCM integration", "eCW chronic care management", "eClinicalWorks care plan", "eCW FHIR integration", "chronic care management software for eClinicalWorks"],
    h1: "Chronic care management for eClinicalWorks practices",
    intro: "Keep eClinicalWorks as the practice's record and run the monthly CCM work in Perfect CCM: call lists, consent, care plans, time and billing review, and, once the connection is ready, send approved care plans back to the eCW chart.",
    why: "eClinicalWorks is one of the most widely used ambulatory EHRs, and many eCW practices already bill CCM. The hard part is rarely the EHR. It is tracking minutes per patient per month, keeping consent and care plans audit-ready, and knowing who is short of 20 minutes before the month closes. Perfect CCM does that work and keeps the eCW chart current.",
    does: ehrDoes,
    setup: [
      "eClinicalWorks offers certified FHIR APIs for provider-facing and backend apps through its FHIR developer portal, using SMART on FHIR and OAuth 2.0.",
      "Your practice authorizes the connection in its eClinicalWorks account. Perfect CCM never asks for an eCW username or password.",
      "During onboarding we confirm your eCW version and what your account allows, then test delivery with a sample patient before going live.",
    ],
    flow: { what: "Approved care plans and related documents", direction: "Perfect CCM to eClinicalWorks", authorizes: "The practice's eClinicalWorks administrator, through eCW's FHIR app authorization", manual: "Confirm the first deliveries appear in the patient's eCW chart during setup" },
    example: { title: "Example: an approved plan reaches eCW", steps: ["A coordinator finishes the care plan and the provider approves it in Perfect CCM.", "Perfect CCM sends the plan to eClinicalWorks under the practice's authorization.", "The delivery shows as sent; if eCW reports a failure, it is retried and the administrator is told.", "The provider opens the patient in eCW and finds the approved plan in the chart."] },
    prerequisites: ["An eClinicalWorks account with API access enabled for the practice", "An eCW administrator who can authorize the connection", "Patients matched between Perfect CCM and eCW (name, date of birth and MRN)"],
    limitations: ehrLimitations,
    faqs: [
      { q: "Does Perfect CCM replace eClinicalWorks?", a: "No. eClinicalWorks stays your EHR and legal record. Perfect CCM is where the care team runs the monthly CCM program, and approved care plans are sent to the eCW chart." },
      { q: "Does eClinicalWorks have its own CCM service?", a: "eClinicalWorks offers CCM services of its own. Perfect CCM is for practices that want to run the program with their own staff, with software built around CCM time, consent and billing review." },
      { q: "What do we need from eClinicalWorks to connect?", a: "An eClinicalWorks account with API access enabled for the practice. We confirm the details for your version during onboarding." },
      { q: "Can we start before the eCW connection is ready?", a: "Yes. The care team can enroll patients, log time and review billing in Perfect CCM from day one. The EHR connection can be switched on when it is ready." },
    ],
  },
  {
    slug: "athenahealth",
    name: "athenahealth",
    kind: "EHR",
    status: "progress",
    updated: "2026-12-31",
    title: "athenahealth CCM Integration: In Progress",
    description: "The athenahealth connection for Perfect CCM is in progress: approved CCM care plans posted to the athenaOne chart. See how it will work and ask for early access.",
    keywords: ["athenahealth CCM integration", "athenaOne chronic care management", "athenahealth care plan integration", "athenahealth FHIR", "CCM software for athenahealth"],
    h1: "Chronic care management for athenahealth practices",
    intro: "Keep athenaOne as your EHR and billing system and run the monthly CCM work in Perfect CCM, and, once the connection is ready, send approved care plans back to the patient's athenahealth chart.",
    why: "athenaOne is a cloud EHR used by a large network of practices. Running CCM inside a general EHR usually means spreadsheets for minutes and consent. Perfect CCM keeps the CCM-specific work in one place and sends the results to the athenahealth chart.",
    does: ehrDoes,
    setup: [
      "athenahealth provides certified FHIR R4 APIs and its own athenaOne APIs. Posting documents to the chart is done through the athenaOne APIs.",
      "Your practice authorizes the connection for its athenaOne practice ID. Perfect CCM never asks for an athenahealth login.",
      "During onboarding we confirm which document types your practice wants posted and test with a sample patient before going live.",
    ],
    flow: { what: "Approved care plans posted as clinical documents", direction: "Perfect CCM to athenaOne", authorizes: "The practice, for its athenaOne practice ID", manual: "Choose the document type and class the plan is posted under, and confirm the first postings" },
    example: { title: "Example: a plan posted to athenaOne", steps: ["The provider approves the care plan in Perfect CCM.", "Perfect CCM posts it to the patient's athenaOne chart as the agreed document type.", "The posting status is recorded; failures are retried and flagged.", "Clinical staff see the document in the patient's athenaOne chart."] },
    prerequisites: ["An athenaOne practice ID with API access for the practice", "An agreed document type and class for CCM care plans", "Patients matched between Perfect CCM and athenaOne"],
    limitations: ehrLimitations,
    faqs: [
      { q: "Does Perfect CCM replace athenaOne?", a: "No. athenaOne stays your EHR and practice management system. Perfect CCM runs the monthly CCM program and sends approved care plans to the chart." },
      { q: "Is Perfect CCM in the athenahealth Marketplace?", a: "Not at the moment. The connection is set up directly for your practice during onboarding." },
      { q: "Can claims go through athenaOne?", a: "Perfect CCM produces a validated 837P file and a CMS-1500 for each approved month. Your billing team submits them the way it does today." },
      { q: "Can we start before the athenahealth connection is live?", a: "Yes. Enrollment, time tracking and billing review work from day one, and the EHR connection is switched on when ready." },
    ],
  },
  {
    slug: "epic",
    name: "Epic",
    kind: "EHR",
    status: "progress",
    updated: "2026-12-31",
    title: "Epic CCM Integration: In Progress",
    description: "The Epic connection for Perfect CCM is in progress: approved CCM care plans sent to the Epic chart over FHIR. See how it will work and who approves it.",
    keywords: ["Epic CCM integration", "Epic chronic care management", "Epic FHIR care plan", "Epic on FHIR CCM", "CCM software for Epic"],
    h1: "Chronic care management for practices on Epic",
    intro: "Clinics and medical groups on Epic can run the monthly CCM program in Perfect CCM and, once the connection is ready, send approved care plans to the patient's Epic chart.",
    why: "Epic connects to outside apps through FHIR APIs published on open.epic. For CCM, the useful part is getting the care plan the team works from into the record the physician reads. Perfect CCM handles the CCM work, and the plan lands in Epic.",
    does: ehrDoes,
    setup: [
      "Epic publishes FHIR APIs and standards-based interfaces for third parties through open.epic.",
      "Each Epic customer controls which apps connect to its environment, so the connection is approved by your organization's Epic team.",
      "During onboarding we work with your Epic analysts to confirm the endpoint and test delivery with a sample patient before going live.",
    ],
    flow: { what: "Approved care plans and related documents", direction: "Perfect CCM to Epic", authorizes: "Your organization's Epic team; for Community Connect practices, the host organization", manual: "Your Epic analysts confirm the endpoint and test with a sample patient" },
    example: { title: "Example: approval for a Community Connect practice", steps: ["The practice asks its Epic host organization to approve the Perfect CCM connection.", "The host's Epic team confirms the endpoint and permissions.", "A sample patient's approved plan is sent and checked in Epic.", "After sign-off, approved plans are delivered for enrolled patients."] },
    prerequisites: ["Approval from your Epic organization or host organization", "An Epic analyst to confirm the endpoint and test", "Patients matched between Perfect CCM and Epic"],
    limitations: ehrLimitations,
    faqs: [
      { q: "Is Perfect CCM listed in Epic Showroom?", a: "Not at the moment. The connection is set up with your organization's Epic team during onboarding." },
      { q: "Does Perfect CCM work for community-connect Epic practices?", a: "Usually the host organization approves outside connections. We confirm this with you and your host during onboarding." },
      { q: "What is sent to Epic?", a: "Approved care plans and related documents for patients enrolled in CCM. Each delivery is tracked and retried if it fails." },
      { q: "Can we start before the Epic connection is live?", a: "Yes. Enrollment, time tracking and billing review work from day one, and the Epic connection is switched on when it is approved." },
    ],
  },
  {
    slug: "twilio",
    name: "Twilio",
    kind: "Phone system",
    status: "live",
    updated: "2026-12-31",
    title: "Twilio Calling for Chronic Care Management",
    description: "Call CCM patients from the call list or chart through Twilio. Each call's outcome and length is saved to the record, and phone time stays separate from CCM minutes.",
    keywords: ["Twilio CCM calling", "chronic care management calling software", "CCM patient outreach calls", "click to call CCM", "Twilio healthcare calling"],
    h1: "Call CCM patients through Twilio, from the chart",
    intro: "Care coordinators call patients straight from the call list or the patient record. Calls go out through your practice's Twilio number, and each one is saved with its outcome and length.",
    why: "Most CCM work happens on the phone. When calls are dialled from a desk phone and typed into a spreadsheet, outcomes get lost and callbacks are missed. Calling from the chart keeps every attempt on the record.",
    does: [
      { title: "Call from the call list", text: "Overdue patients are at the top. One click starts the call." },
      { title: "Outcome saved with the call", text: "Reached, voicemail or no answer, with notes and the call's length, saved to the patient's record." },
      { title: "Callbacks in one step", text: "Reschedule the next attempt as you log the outcome, so it lands back on the list." },
      { title: "Phone time is not CCM time", text: "Call length is kept on the call record. Qualifying CCM minutes are logged against the activity, the way Medicare counts them." },
    ],
    setup: [
      "Your practice uses its own Twilio account and phone number, so calls show your practice's number.",
      "Your administrator adds the Twilio account details in Perfect CCM. Nothing else needs installing.",
      "Twilio offers a business associate agreement for eligible customers; check that yours is in place before calling patients.",
    ],
    flow: { what: "Outbound patient calls; call outcome and length", direction: "Perfect CCM starts the call through Twilio; the outcome is saved in Perfect CCM", authorizes: "The practice's administrator, using the practice's own Twilio account", manual: "The coordinator records the outcome and any notes after each call" },
    example: { title: "Example: a call from the call list", steps: ["The coordinator opens the call list; overdue patients are at the top.", "One click starts the call from the practice's Twilio number.", "After the call, they choose reached, voicemail or no answer and add notes.", "If needed, they set the next callback, and the patient returns to the list on that day."] },
    prerequisites: ["A Twilio account and phone number owned by the practice", "A business associate agreement with Twilio, where eligible", "The account details added by the practice administrator"],
    limitations: ["Patient calls through Twilio aren't recorded by Perfect CCM.", "Call length is kept for reference and isn't counted as CCM time.", "Calling charges are billed by Twilio to the practice's account."],
    faqs: [
      { q: "Do patients see our practice's number?", a: "Yes. Calls go out from the Twilio number your practice sets up." },
      { q: "Does the call length count toward 20 minutes?", a: "No. Medicare counts the care work, so qualifying minutes are logged against the activity. The call's length is kept for reference." },
      { q: "Are patient calls recorded?", a: "Patient calls placed through Twilio aren't recorded by Perfect CCM. Team video and voice calls between colleagues can have AI summaries when an administrator turns AI help on." },
      { q: "Can we use a different phone system?", a: "RingCentral support is on the way. For another system, tell us which one before you start." },
    ],
  },
  {
    slug: "ringcentral",
    name: "RingCentral",
    kind: "Phone system",
    status: "progress",
    updated: "2026-12-31",
    title: "RingCentral Calling for CCM (In Progress)",
    description: "RingCentral calling for Perfect CCM is in progress. See what it will do, how CCM teams on RingCentral can work today, and how to ask for early access.",
    keywords: ["RingCentral CCM", "RingCentral chronic care management", "RingCentral click to call healthcare", "CCM calling RingCentral", "RingCentral EHR calling"],
    h1: "RingCentral calling for CCM teams (in progress)",
    intro: "RingCentral calling is in progress and isn't available yet. When released, practices on RingCentral will be able to start CCM calls from the Perfect CCM call list using their existing numbers. Until then, teams dial as usual and log calls in Perfect CCM.",
    why: "Many practices already run their phones on RingCentral and don't want a second phone system for care management. Calling through RingCentral keeps the practice's existing numbers, while Perfect CCM keeps the call outcome and follow-up on the patient's record.",
    does: [
      { title: "Your existing numbers", text: "Planned: calls will go out from the RingCentral numbers your practice already uses." },
      { title: "Call from the call list", text: "Planned: start a call from the list or the patient record instead of dialling by hand." },
      { title: "Outcome on the record", text: "Available today: log reached, voicemail or no answer with notes, and set the next callback in one step." },
      { title: "Phone time is not CCM time", text: "Call length stays on the call record; qualifying CCM minutes are logged against the activity." },
    ],
    setup: [
      "RingCentral makes a business associate agreement available to paying covered-entity customers.",
      "Your RingCentral administrator authorizes the connection. Perfect CCM never asks for a RingCentral password.",
      "Until RingCentral calling is live, your team can use Twilio calling, or dial as usual and log the outcome in Perfect CCM.",
    ],
    flow: { what: "Planned: outbound patient calls through RingCentral, with the outcome saved in Perfect CCM", direction: "Perfect CCM to RingCentral (planned)", authorizes: "The practice's RingCentral administrator (planned)", manual: "Until release, dial as usual and log the outcome in Perfect CCM" },
    example: { title: "Until RingCentral calling is released", steps: ["Coordinators work from the Perfect CCM call list.", "They place the call from their RingCentral phone or app as usual.", "They log the outcome and next callback in Perfect CCM.", "When RingCentral calling is released, the call can start from the list instead."] },
    prerequisites: ["A RingCentral account for the practice", "A business associate agreement with RingCentral, where eligible"],
    limitations: ["RingCentral calling isn't available yet.", "Practices can use Twilio calling today, or log calls made by hand."],
    faqs: [
      { q: "When will RingCentral calling be available?", a: "It is being built now. Ask in your demo and we'll tell you the current timeline and add your practice to early access." },
      { q: "Do we need a new phone system?", a: "No. The goal is to use the RingCentral account, numbers and phones your practice already has." },
      { q: "Can we use Perfect CCM before RingCentral calling is ready?", a: "Yes. Everything else works today, and calls can go through Twilio or be logged by hand." },
    ],
  },
];

export function integrationBySlug(slug: string) {
  return integrationPages.find((item) => item.slug === slug);
}
