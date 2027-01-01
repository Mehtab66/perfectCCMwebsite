import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/how-to-start-a-ccm-program";
const title = "How to Start a Chronic Care Management Program";
const description = "A step-by-step plan for launching CCM: finding eligible patients, staffing, consent, care plans, monthly outreach, time documentation and month-end billing review.";

export const metadata = pageMetadata({ title, description, path, keywords: ["how to start a chronic care management program", "start a CCM program", "CCM program launch", "CCM workflow"] });

const faqs = [
  { q: "How many patients does a practice need to start CCM?", a: "Medicare sets no minimum. Start with the patients you can reach each month with the staff you have, then grow. Estimate the numbers with the CCM revenue calculator." },
  { q: "Do patients have to come in to start CCM?", a: "A new patient, or one not seen in the past year, needs an initiating visit: a comprehensive E/M visit, an annual wellness visit or an initial preventive physical exam, where CCM is discussed. Monthly CCM contacts after that don't need an office visit." },
  { q: "Can we use contracted staff for CCM calls?", a: "Yes. CMS counts time from clinical staff who are employed by or under contract with the billing practitioner, working under general supervision and within state law and scope of practice." },
  { q: "When can we bill the first month?", a: "After consent is documented and the month's qualifying time reaches the code's minimum, such as 20 minutes of clinical staff time for 99490. CCM is billed per calendar month." },
];

export default function StartCcmPage() {
  return (
    <GuideArticle path={path} title={title} h1="How to start a chronic care management program" description={description} published="2027-01-01" crumb="How to start a CCM program"
      intro={<p>A CCM program is a monthly routine: the same patients, the same steps, a claim at month end. This is the order to set it up in.</p>}
      toc={[{ id: "plan", label: "1. Plan the program" }, { id: "patients", label: "2. Find eligible patients" }, { id: "staff", label: "3. Decide who does the work" }, { id: "enroll", label: "4. Enroll and get consent" }, { id: "plans", label: "5. Write care plans" }, { id: "month", label: "6. Run the month" }, { id: "review", label: "7. Review and bill" }, { id: "quality", label: "8. Check quality" }, { id: "example", label: "An example month" }]}
      sources={["cmsCcm", "mlnCcm", "cmsPfs2027"]} faqs={faqs} faqTitle="Starting a CCM program"
      cta={{ title: "See a CCM month from enrollment to claim", text: "We walk a sample patient through consent, care plan, calls, time and the month-end review." }}>
      <p>CCM pays for care management between visits for patients with two or more chronic conditions. Medicare&apos;s rules are covered in <Link href="/what-is-chronic-care-management">what CCM is</Link> and the <Link href="/ccm-billing">CCM billing guide</Link>; this guide is about the operational side.</p>

      <h2 id="plan">1. Plan the program</h2>
      <p>Decide which providers will be the billing practitioners, who will run the program day to day, and how many patients you&apos;ll start with. Work out the finances before you hire: the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link> estimates what Medicare pays for a given number of enrolled patients at the 2027 national averages. Staff time is the main cost.</p>

      <h2 id="patients">2. Find eligible patients</h2>
      <p>Pull a list of Medicare patients with two or more chronic conditions expected to last at least 12 months that put them at significant risk. The <Link href="/ccm-chronic-conditions">qualifying conditions guide</Link> lists common conditions with ICD-10 codes. Patients new to the practice or not seen in the past year will need an initiating visit first.</p>

      <h2 id="staff">3. Decide who does the work</h2>
      <p>Clinical staff, such as nurses and medical assistants working within their scope, usually make the monthly contacts under the billing practitioner&apos;s general supervision. The practitioner approves care plans and handles clinical decisions. Someone has to own month-end billing review. See <Link href="/ccm-staffing-requirements">CCM staffing requirements</Link> for roles and capacity planning.</p>

      <h2 id="enroll">4. Enroll patients and record consent</h2>
      <p>Explain CCM to each patient: what it is, that cost sharing may apply, that only one practitioner can bill it each month and that they can stop at any time. Record verbal or written consent in the chart before billing. The <Link href="/ccm-patient-consent">consent guide</Link> has what to say and document.</p>

      <h2 id="plans">5. Write a care plan for each patient</h2>
      <p>Each enrolled patient needs a comprehensive, electronic care plan covering their problems, goals, symptom management, interventions and medications, available to the care team and shared with the patient or caregiver. The <Link href="/ccm-care-plan">care plan guide</Link> lists every element.</p>

      <h2 id="month">6. Run the month</h2>
      <ul>
        <li><strong>Schedule outreach.</strong> Put every enrolled patient on a monthly call list, with higher-risk patients earlier in the month.</li>
        <li><strong>Document time as you go.</strong> Record the date, who did the work, what was done and the minutes for every qualifying activity.</li>
        <li><strong>Escalate.</strong> Agree in advance which symptoms or changes go to the practitioner the same day, and make sure patients can reach the care team 24/7 for urgent needs.</li>
        <li><strong>Catch up on stragglers.</strong> In the last week, contact patients who haven&apos;t reached 20 minutes if there&apos;s real care management work to do. Don&apos;t pad time to reach a threshold.</li>
      </ul>

      <h2 id="review">7. Review the month and bill</h2>
      <p>At month end, check each patient&apos;s consent, care plan and minutes, choose the codes and units, and make sure no other practitioner has billed CCM for them. Then send the claims. The <Link href="/ccm-audit-checklist">audit checklist</Link> covers what to check.</p>

      <h2 id="quality">8. Check quality every month</h2>
      <p>Look at how many enrolled patients were reached, how many reached the time threshold, and which claims came back. Fix the cause, whether it&apos;s a missing consent or a provider number, before the next month.</p>

      <h2 id="example">An example month</h2>
      <p>A fictional practice with two physicians and one care coordinator enrolls 80 patients. In week one the coordinator calls the 20 highest-risk patients; in weeks two and three, everyone else. A patient reports dizziness after a medication change, so the coordinator escalates to the physician the same day and updates the care plan. In week four the coordinator follows up on open items, and the billing specialist reviews the month and sends claims for the patients with documented consent and at least 20 minutes.</p>

      <h2 id="software">Where software helps</h2>
      <p>Perfect CCM keeps the call list, consent records, care plans and minutes in one record and suggests codes at month end for a billing specialist to approve. <Link href="/product-tour">Take the product tour</Link> or read the <Link href="/ccm-software-implementation">implementation guide</Link>.</p>
    </GuideArticle>
  );
}
