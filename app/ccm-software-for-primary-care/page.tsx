import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-software-for-primary-care";
const title = "CCM Software for Primary Care Physicians";
const description = "How primary care physicians and clinical staff split chronic care management work, and what CCM software should do for oversight, care plans and monthly billing.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM software for primary care physicians", "primary care chronic care management", "CCM physician oversight", "family medicine CCM"] });

const faqs = [
  { q: "How much of CCM does the physician do personally?", a: "Usually little of the monthly contact. Clinical staff make most calls under the physician's general supervision; the physician approves the care plan, makes clinical decisions and takes escalations. Time the physician spends personally can be billed with 99491 instead of 99490." },
  { q: "Does Perfect CCM connect to my EHR?", a: "Connections for eClinicalWorks, athenahealth and Epic are in progress and not available yet. Today Perfect CCM has one general EHR document connection that posts approved documents to an address your EHR provides, if it can accept them." },
  { q: "Is APCM better than CCM for primary care?", a: "It depends on the patient mix and how the practice works. APCM is a flat monthly code without time thresholds; CCM is billed by time. The APCM vs CCM guide compares them." },
];

export default function PrimaryCarePage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM software for primary care physicians" description={description} published="2027-01-01" crumb="Primary care" parent={{ name: "Who we serve", path: "/who-we-serve" }}
      intro={<p>Primary care is where most CCM patients are: diabetes with hypertension, heart failure with COPD, kidney disease with arthritis. The physician oversees; clinical staff carry the month.</p>}
      toc={[{ id: "roles", label: "Who does what" }, { id: "plans", label: "Care plans and approval" }, { id: "medications", label: "Medication follow-up" }, { id: "ehr", label: "Working with your EHR" }, { id: "monthly", label: "The monthly review" }, { id: "product", label: "What Perfect CCM does" }]}
      sources={["mlnCcm", "cmsCcm", "cmsApcm"]} faqs={faqs} faqTitle="Primary care questions">
      <h2 id="roles">Who does what</h2>
      <ul>
        <li><strong>Physician or other billing practitioner:</strong> discusses CCM at the initiating visit, approves the care plan, makes clinical decisions, takes escalations and supervises the clinical staff whose time is billed.</li>
        <li><strong>Clinical staff:</strong> monthly calls, medication reconciliation, coordinating with specialists and community services, and care plan updates within their scope.</li>
        <li><strong>Billing:</strong> month-end review of consent, care plans, minutes and codes.</li>
      </ul>
      <p>See <Link href="/ccm-staffing-requirements">CCM staffing requirements</Link> for supervision and capacity.</p>

      <h2 id="plans">Care plans and approval</h2>
      <p>With several chronic conditions per patient, the care plan is what keeps the team aligned: problems, goals, symptom management, interventions and medications, shared with the patient. A sign-off step lets the physician approve the plan without writing it from scratch. The <Link href="/ccm-care-plan">care plan guide</Link> lists what Medicare expects.</p>

      <h2 id="medications">Medication follow-up</h2>
      <p>Much of primary care CCM is medication work: reconciling after a specialist or hospital visit, checking side effects after a dose change, and confirming refills. Staff document what they found and escalate clinical decisions to the physician; the care plan records any change.</p>

      <h2 id="ehr">Working with your EHR</h2>
      <p>Be clear about what&apos;s connected. Perfect CCM&apos;s connections for <Link href="/integrations/eclinicalworks">eClinicalWorks</Link>, <Link href="/integrations/athenahealth">athenahealth</Link> and <Link href="/integrations/epic">Epic</Link> are in progress, not live. Today it has one general EHR document connection that posts approved documents to an address your EHR provides, if it can accept them; otherwise staff attach documents to the chart. Patient calling through Twilio and Google Calendar and Meet work now.</p>

      <h2 id="monthly">The monthly review</h2>
      <p>At month end, someone checks each patient&apos;s consent, care plan and minutes and picks the codes: 99490 and 99439 for staff time, 99491 when the physician&apos;s own time is billed, or complex CCM when the requirements are met. Practices that prefer a flat monthly code can look at <Link href="/apcm-vs-ccm">APCM</Link>. The <Link href="/ccm-billing">CCM billing guide</Link> has the codes.</p>

      <h2 id="product">What Perfect CCM does for primary care</h2>
      <p>A daily call list for coordinators, care plans with physician approval, time kept separately for staff and practitioners, and a month-end billing review that suggests codes for a billing specialist to approve before the CMS-1500 or 837P file is built. See the <Link href="/product-tour">product tour</Link>, <Link href="/pricing">pricing</Link> or <Link href="/demo">request a demo</Link>.</p>
    </GuideArticle>
  );
}
