import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-billing-denials";
const title = "CCM Billing Denials: Causes and Prevention";
const description = "Why chronic care management claims are rejected or denied, how to correct them, and a checklist to catch problems before CCM claims go out.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM billing denials", "99490 denial", "chronic care management claim rejected", "CCM claim corrections"] });

const faqs = [
  { q: "What's the difference between a rejected and a denied claim?", a: "A rejected claim, which Medicare calls unprocessable, is returned because information is missing or invalid; it has no appeal rights and you submit a corrected new claim. A denied claim was processed and not paid; you can correct it where allowed or appeal." },
  { q: "How long do we have to file a Medicare claim?", a: "Medicare claims must generally be filed within 12 months of the date of service. Corrected claims for rejections still need to meet that limit." },
  { q: "How long do we have to appeal a denied CCM claim?", a: "The first level of appeal, a redetermination by your Medicare Administrative Contractor, must generally be requested within 120 days of receiving the initial determination." },
];

export default function DenialsPage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM billing denials and how to prevent them" description={description} published="2027-01-01" crumb="CCM billing denials"
      intro={<p>Most CCM claim problems come from a short list of causes, and most can be caught at month-end review, before the claim goes out.</p>}
      toc={[{ id: "rejected", label: "Rejected vs denied" }, { id: "causes", label: "Causes to check" }, { id: "correct", label: "Correcting a claim" }, { id: "checklist", label: "Prevention checklist" }, { id: "qa", label: "A monthly QA routine" }]}
      sources={["cmsClaims1", "cmsAppeals", "mlnCcm", "cmsCcm"]} faqs={faqs} faqTitle="CCM denial questions">
      <p>We don&apos;t publish figures on how often each problem happens, because reliable public data for CCM doesn&apos;t exist. The causes below come from the CMS billing rules each claim has to meet. Never change codes, time or dates to get a claim paid.</p>

      <h2 id="rejected">Rejected vs denied</h2>
      <p><strong>Rejected (unprocessable):</strong> the claim is returned because information is missing or invalid, such as a Medicare Beneficiary Identifier or NPI. There are no appeal rights; fix the information and submit a new claim. <strong>Denied:</strong> the claim was processed and Medicare decided not to pay, for example because another practitioner billed CCM that month. Correct it if the denial came from your error, or appeal if you disagree.</p>

      <h2 id="causes">Causes to check</h2>
      <ul>
        <li><strong>Missing or invalid claim information:</strong> beneficiary ID, rendering and billing NPI, place of service, diagnosis codes or date of service.</li>
        <li><strong>Eligibility:</strong> the patient isn&apos;t covered by traditional Medicare for the date of service, or has fewer than two qualifying chronic conditions on the claim.</li>
        <li><strong>Consent and care plan:</strong> no documented consent or no care plan when the month is billed. These often surface in a review or audit rather than as an immediate denial.</li>
        <li><strong>Time:</strong> documented minutes don&apos;t reach the code&apos;s minimum, or practitioner time is counted toward 99490.</li>
        <li><strong>Duplicates:</strong> the same patient-month billed twice, or another practitioner billed CCM for the patient that month.</li>
        <li><strong>Code combinations:</strong> 99439 without 99490, complex and non-complex CCM in the same month, or CCM billed with APCM.</li>
        <li><strong>Units:</strong> more 99439 units than the documented time supports.</li>
      </ul>

      <h2 id="correct">Correcting a claim</h2>
      <ol>
        <li>Read the remittance advice codes to see whether the claim was returned or denied.</li>
        <li>Fix the underlying record first, then the claim.</li>
        <li>For a returned claim, submit a new claim with the corrected information within the filing limit.</li>
        <li>For a denial caused by your error, use your MAC&apos;s reopening or correction process; if you disagree with the decision, request a redetermination.</li>
        <li>Note what went wrong so the next month&apos;s review checks for it.</li>
      </ol>

      <h2 id="checklist">Prevention checklist</h2>
      <ul>
        <li>Consent date on file before the first billed month.</li>
        <li>Care plan current and shared with the patient.</li>
        <li>Minutes meet the threshold, with staff and practitioner time separate.</li>
        <li>No other CCM, PCM or APCM billed by you for the patient this month.</li>
        <li>Codes and units match the documented time.</li>
        <li>Beneficiary ID, NPIs and diagnosis codes checked against the record.</li>
      </ul>
      <p>The full version is the <Link href="/ccm-audit-checklist">CCM audit checklist</Link>.</p>

      <h2 id="qa">A monthly QA routine</h2>
      <p>Have someone other than the person who logged the time review each month before claims go out, and keep a short log of every returned or denied claim and its cause. Perfect CCM&apos;s month-end billing review suggests codes and units from the documented minutes, flags missing consent or care plans, and needs a billing specialist&apos;s approval before it builds the claim file. See <Link href="/cpt-99490">CPT 99490 requirements</Link> and <Link href="/ccm-documentation-examples">documentation examples</Link>.</p>
    </GuideArticle>
  );
}
