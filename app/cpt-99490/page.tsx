import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { conversionFactors, rates, usd } from "@/lib/medicare";
import { pageMetadata } from "@/lib/seo";

const path = "/cpt-99490";
const title = "CPT 99490 Billing Requirements and Examples";
const description = "What CPT 99490 requires: eligible patients, 20 minutes of clinical staff time, supervision, consent, care plan, 99439, 2027 payment and examples.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CPT 99490", "99490 billing requirements", "99490 and 99439", "99490 time requirement", "99490 reimbursement 2027"] });

const faqs = [
  { q: "How many minutes does 99490 need?", a: "At least 20 minutes of clinical staff time in the calendar month, directed by the billing practitioner. Less than 20 minutes can't be billed with 99490." },
  { q: "Can 99490 be billed more than once a month?", a: "No. 99490 is billed once per patient per calendar month. Each additional 20 minutes is billed with add-on code 99439." },
  { q: "Can 99490 and 99491 be billed in the same month?", a: "Not for the same patient by the same practitioner. 99491 is the billing practitioner's own time; 99490 is clinical staff time. Choose one family for the month." },
  { q: "What does 99490 pay in 2027?", a: `The 2027 Medicare national average for the office setting is ${usd(rates["99490"].y2027)}, including the patient's 20% coinsurance. Local amounts differ.` },
];

export default function Cpt99490Page() {
  return (
    <GuideArticle path={path} title={title} h1="CPT 99490 billing requirements" description={description} published="2027-01-01" crumb="CPT 99490"
      intro={<p>99490 is the code most CCM months are billed with: the first 20 minutes of clinical staff care management. Here&apos;s everything it needs.</p>}
      toc={[{ id: "what", label: "What 99490 covers" }, { id: "patient", label: "Patient requirements" }, { id: "time", label: "Time and who provides it" }, { id: "before", label: "Before the first claim" }, { id: "related", label: "99439 and related codes" }, { id: "payment", label: "2027 payment" }, { id: "examples", label: "Worked examples" }, { id: "errors", label: "Common errors" }]}
      sources={["mlnCcm", "cmsCcm", "cmsRvu27a", "hr2290", "cmsFeeLookup"]} faqs={faqs} faqTitle="CPT 99490 questions">
      <p>For all six CCM codes side by side, see the <Link href="/ccm-billing">CCM billing guide</Link>. This page goes deeper on 99490 alone.</p>

      <h2 id="what">What 99490 covers</h2>
      <p>CPT 99490 is non-complex chronic care management: at least the first 20 minutes of clinical staff time in a calendar month, directed by a physician or other qualified health care professional, for a patient with two or more chronic conditions. It&apos;s billed once per patient per month.</p>

      <h2 id="patient">Patient requirements</h2>
      <ul>
        <li>Two or more chronic conditions expected to last at least 12 months, or until death.</li>
        <li>The conditions place the patient at significant risk of death, acute exacerbation or decompensation, or functional decline. See <Link href="/ccm-chronic-conditions">qualifying conditions</Link>.</li>
        <li>An initiating visit for new patients or those not seen in the past year.</li>
      </ul>

      <h2 id="time">Time and who provides it</h2>
      <p>The 20 minutes come from clinical staff working under the billing practitioner&apos;s general supervision, which means the practitioner doesn&apos;t need to be physically present. Time from several contacts during the month adds together. Time the practitioner spends personally is billed with 99491 instead. See <Link href="/ccm-staffing-requirements">staffing requirements</Link>.</p>

      <h2 id="before">Before the first claim</h2>
      <ul>
        <li>Documented verbal or written consent. See the <Link href="/ccm-patient-consent">consent guide</Link>.</li>
        <li>A comprehensive electronic care plan, shared with the patient or caregiver. See the <Link href="/ccm-care-plan">care plan guide</Link>.</li>
        <li>24/7 access to the care team and a designated care team member.</li>
        <li>Each minute documented with date, who, what and how long. See <Link href="/ccm-documentation-examples">documentation examples</Link>.</li>
      </ul>

      <h2 id="related">99439 and related codes</h2>
      <ul>
        <li><strong>99439</strong>: each additional 20 minutes of clinical staff time, billed with 99490 in the same month.</li>
        <li><strong>99491 and 99437</strong>: CCM time the billing practitioner provides personally; not billed with 99490.</li>
        <li><strong>99487 and 99489</strong>: complex CCM, 60 minutes or more with moderate or high complexity medical decision making; not billed with 99490 in the same month.</li>
        <li><strong>G0556 to G0558</strong>: APCM, which replaces CCM for the month. See <Link href="/apcm-vs-ccm">APCM vs CCM</Link>.</li>
      </ul>

      <h2 id="payment">2027 payment</h2>
      <p>The 2027 Medicare national average for 99490 in the office setting is <strong>{usd(rates["99490"].y2027)}</strong>, and {usd(rates["99439"].y2027)} for each 99439 unit. That&apos;s each code&apos;s relative value units times the ${conversionFactors.y2027.standard} conversion factor that H.R. 2290 keeps in place through 31 December 2027. The amount includes the patient&apos;s 20% coinsurance and differs by locality.</p>

      <h2 id="examples">Worked examples</h2>
      <ul>
        <li><strong>18 minutes of nurse time:</strong> not billable with 99490 this month.</li>
        <li><strong>27 minutes of nurse time:</strong> 99490 × 1.</li>
        <li><strong>45 minutes of nurse time:</strong> 99490 × 1 and 99439 × 1.</li>
        <li><strong>65 minutes of nurse time, patient needs moderate complexity decision making and a substantially revised care plan:</strong> consider 99487 instead, if the complex CCM requirements are met.</li>
        <li><strong>35 minutes of the physician&apos;s own time:</strong> 99491, not 99490.</li>
      </ul>

      <h2 id="errors">Common billing errors</h2>
      <ul>
        <li>Billing before consent is documented.</li>
        <li>Counting administrative or scheduling time.</li>
        <li>Billing 99439 without 99490, or in the same month as 99491.</li>
        <li>Another practitioner already billed CCM for the patient that month.</li>
        <li>Wrong rendering NPI or diagnosis codes on the claim. See <Link href="/ccm-billing-denials">CCM billing denials</Link>.</li>
      </ul>
      <p>Estimate what 99490 could add with the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link>.</p>
    </GuideArticle>
  );
}
