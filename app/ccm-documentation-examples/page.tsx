import Link from "next/link";
import type { ReactNode } from "react";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-documentation-examples";
const title = "CCM Documentation Examples and Templates";
const description = "Fictional examples of CCM consent notes, time log entries, care coordination notes and care plan updates, with what each must record and common mistakes.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM documentation examples", "chronic care management note example", "CCM time log", "CCM consent documentation"] });

const faqs = [
  { q: "What does each CCM time entry need?", a: "The date, who did the work, what was done and how long it took. Entries add up across the calendar month toward the code's minimum." },
  { q: "Do we need a new consent note every month?", a: "No. Consent is documented once, unless the patient moves to a different billing practitioner. Record the discussion and whether the patient agreed." },
  { q: "Can we copy last month's note?", a: "Don't. Each entry should describe the work actually done that day. Copied text makes it hard to show what happened in an audit." },
];

function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-6 rounded-[16px] border border-leaf-line bg-white p-5">
      <figcaption className="text-[13.5px] font-semibold text-leaf-ink">{label}</figcaption>
      <div className="mt-2 whitespace-pre-line font-[inherit] text-[15px] leading-relaxed text-ink">{children}</div>
    </figure>
  );
}

export default function DocumentationExamplesPage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM documentation examples" description={description} published="2027-01-01" crumb="CCM documentation examples"
      intro={<p>What good CCM documentation looks like, using a fictional patient. Adapt the wording to your own practice and EHR.</p>}
      toc={[{ id: "consent", label: "Consent note" }, { id: "time", label: "Time log entries" }, { id: "coordination", label: "Care coordination note" }, { id: "plan", label: "Care plan update" }, { id: "review", label: "Month-end review" }, { id: "mistakes", label: "Common mistakes" }]}
      sources={["mlnCcm", "cmsCcm"]} faqs={faqs} faqTitle="CCM documentation questions">
      <p>Every example below uses a made-up patient, &ldquo;Patient A&rdquo;, a 72-year-old with type 2 diabetes and hypertension. None of it is real patient information. These examples show the pattern; they aren&apos;t a guarantee that a claim will be paid.</p>

      <h2 id="consent">Consent note</h2>
      <Example label="Example: consent, recorded once">{`Discussed chronic care management with Patient A by phone. Explained: monthly care management between visits, 24/7 access to the care team, that Medicare cost sharing may apply, that only one practitioner can bill CCM each month, and that the patient can stop at any time, effective at the end of the month. Patient A agreed to enroll. Verbal consent recorded by J. Rivera, RN, on 4 January 2027.`}</Example>
      <p>See the <Link href="/ccm-patient-consent">consent guide</Link> for the full list of what to explain.</p>

      <h2 id="time">Time log entries</h2>
      <Example label="Example: three entries in one month">{`6 Jan 2027 · J. Rivera, RN · Phone call with patient: reviewed home glucose readings, reinforced foot-care plan · 9 min
13 Jan 2027 · J. Rivera, RN · Medication reconciliation after cardiology visit; confirmed new dose with patient · 8 min
22 Jan 2027 · J. Rivera, RN · Arranged diabetic eye exam referral, called patient with appointment · 6 min
Month total: 23 minutes of clinical staff time`}</Example>
      <p>Twenty-three minutes already supports 99490 for January; with the escalation call below, the month reaches 35. Time from different days adds together, and it doesn&apos;t carry into February.</p>

      <h2 id="coordination">Care coordination note</h2>
      <Example label="Example: escalation">{`13 Jan 2027, 10:40 · Patient A reports dizziness on standing since the new blood pressure dose started three days ago. No falls. BP at home 104/62. Messaged Dr. Lee, who asked the patient to hold the evening dose and recheck tomorrow. Patient understands and will call the after-hours line if symptoms worsen. Care plan updated. · J. Rivera, RN · 12 min`}</Example>

      <h2 id="plan">Care plan update</h2>
      <Example label="Example: revision">{`Problem: hypertension. Change: evening amlodipine held on 13 Jan 2027 after orthostatic symptoms (Dr. Lee). Goal unchanged: home BP below 140/90 without dizziness. Next step: recheck readings on 14 Jan; review at the February call. Copy of updated plan sent to patient through the portal.`}</Example>
      <p>The <Link href="/ccm-care-plan">care plan guide</Link> lists every element Medicare expects.</p>

      <h2 id="review">Month-end review</h2>
      <Example label="Example: billing review note">{`January 2027 · Patient A · Consent on file (4 Jan 2027). Care plan current (updated 13 Jan). Clinical staff time 35 minutes across 4 entries; no practitioner time billed. No other CCM billed this month. Code: 99490 × 1. Reviewed by M. Chen, billing, 2 Feb 2027.`}</Example>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li><strong>Time with no description.</strong> &ldquo;CCM call, 20 min&rdquo; doesn&apos;t show what was done.</li>
        <li><strong>Rounded or estimated time.</strong> Record the minutes actually spent.</li>
        <li><strong>Counting time twice.</strong> A minute counted toward 99491 or another service can&apos;t count toward 99490 too.</li>
        <li><strong>Missing consent before the first claim.</strong></li>
        <li><strong>A care plan that never changes</strong> even when medications or goals do.</li>
      </ul>
      <p>For a full pre-claim check, use the <Link href="/ccm-audit-checklist">CCM audit checklist</Link> or download the <a href="/resources/ccm-audit-checklist.pdf">printable checklist (PDF)</a>.</p>
    </GuideArticle>
  );
}
