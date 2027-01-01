import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { conversionFactors, rates, usd, type RateCode } from "@/lib/medicare";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/apcm-vs-ccm";
const title = "APCM vs CCM: G0556, G0557, G0558 Compared";
const description =
  "How advanced primary care management (APCM, G0556 to G0558) differs from time-based chronic care management (CCM), who can bill each and how to choose.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["APCM vs CCM", "APCM", "advanced primary care management", "G0556", "G0557", "G0558", "APCM billing", "APCM requirements", "CCM or APCM"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "APCM vs CCM", path },
];

const compare = [
  ["How it is billed", "Once per calendar month, by the level of the patient's needs", "Per calendar month, by minutes of care management time"],
  ["Time tracking", "No minimum minutes", "At least 20 minutes of clinical staff time for 99490, 30 of practitioner time for 99491, 60 for complex 99487"],
  ["Codes", "G0556, G0557, G0558 (plus behavioral health add-ons G0568 to G0570 from 2026)", "99490, 99439, 99491, 99437, 99487, 99489"],
  ["Who bills", "The practitioner responsible for all of the patient's primary care", "Any eligible practitioner managing the chronic conditions, including specialists"],
  ["Patients", "Any patient for whom the practitioner provides primary care, at three levels", "Patients with two or more qualifying chronic conditions"],
  ["Consent", "Verbal or written, once, documented", "Verbal or written, once, documented"],
  ["Care plan", "Electronic, patient-centered, shared with the patient", "Comprehensive, electronic, shared with the patient"],
];

const levels = [
  ["G0556", "Level 1", "Patients with one or no chronic conditions"],
  ["G0557", "Level 2", "Patients with two or more chronic conditions"],
  ["G0558", "Level 3", "Qualified Medicare Beneficiaries with two or more chronic conditions"],
];

const faqs = [
  { q: "Can APCM and CCM be billed in the same month?", a: "Not by the same practitioner for the same patient. A practice reports either APCM or CCM for a patient in a month, and can switch the next month." },
  { q: "Do I need to track minutes for APCM?", a: "No. APCM has no time requirement, so minutes don't decide the code. You still document the services provided, such as care plan work, care transitions and patient communication." },
  { q: "Can specialists bill APCM?", a: "APCM is for the practitioner responsible for all of the patient's primary care. Specialists who manage a patient's chronic conditions usually bill CCM instead." },
  { q: "Is APCM always better than CCM?", a: "Not always. For patients who need a lot of care management time each month, time-based CCM with add-on codes can pay more. For patients who need less, APCM pays without a minimum. Many practices choose per patient." },
  { q: "Does APCM need an initiating visit?", a: "For new patients, yes. The exceptions are a visit with the same practice in the past three years, or APCM, CCM or PCM provided to the patient by the practice in the past year. An annual wellness visit can count when the APCM practitioner performs it." },
];

export default function ApcmVsCcmPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2026-12-24" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="APCM vs CCM: which to bill, patient by patient">
        <p>Advanced primary care management (APCM) is a flat monthly Medicare code for primary care. Chronic care management (CCM) pays by the minute. Here is how they differ and how to choose.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path="/apcm-vs-ccm" />
            <p>Medicare introduced APCM in 2025 to pay primary care practices a monthly amount for managing a patient&apos;s care, without counting minutes. CCM still exists and still pays by time. Both are valid; the same practitioner just can&apos;t bill both for one patient in the same month.</p>

            <h2 id="apcm">What APCM is</h2>
            <p>APCM bundles care management, communication and population health work into one monthly code, billed by the practitioner who is responsible for all of the patient&apos;s primary care. Physicians and non-physician practitioners such as nurse practitioners and physician assistants can bill it, and clinical staff can do the work under general supervision.</p>
            <p>There are three levels, based on the patient:</p>
            <div tabIndex={0} role="region" aria-label="APCM levels and 2027 payment" className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <caption className="sr-only">APCM codes G0556 to G0558: level, patient and 2027 Medicare national average payment</caption>
                <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                  <tr><th scope="col" className="px-5 py-3">Code</th><th scope="col" className="px-5 py-3">Level</th><th scope="col" className="px-5 py-3">Patient</th><th scope="col" className="px-5 py-3 text-right">2027</th></tr>
                </thead>
                <tbody className="divide-y divide-leaf-line">
                  {levels.map(([code, level, who]) => (
                    <tr key={code}><th scope="row" className="px-5 py-3 font-semibold text-ink">{code}</th><td className="px-5 py-3 text-body">{level}</td><td className="px-5 py-3 text-body">{who}</td><td className="px-5 py-3 text-right tabular-nums text-body">{usd(rates[code as RateCode].y2027)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>From January 2026, behavioral health add-on codes (G0568, G0569 and G0570) can be billed with a base APCM code in the same month. For 2027, CMS kept the APCM rules unchanged and raised the valuation of G0568 and G0569. The amounts above are 2027 national averages for the office setting, at the ${conversionFactors.y2027.standard} conversion factor that H.R. 2290 keeps in place through 31 December 2027. Your local amounts differ. Model a CCM program in the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link>.</p>

            <h2 id="compare">APCM and CCM side by side</h2>
            <div tabIndex={0} role="region" aria-label="APCM and CCM compared" className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
              <table className="w-full min-w-[640px] text-left text-[15px]">
                <caption className="sr-only">APCM and CCM compared by eligibility, time, billing practitioner and other rules</caption>
                <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                  <tr><th scope="col" className="px-5 py-3"> </th><th scope="col" className="px-5 py-3">APCM</th><th scope="col" className="px-5 py-3">CCM</th></tr>
                </thead>
                <tbody className="divide-y divide-leaf-line">
                  {compare.map(([row, apcm, ccm]) => (
                    <tr key={row}><th scope="row" className="px-5 py-3 font-semibold text-ink">{row}</th><td className="px-5 py-3 text-body">{apcm}</td><td className="px-5 py-3 text-body">{ccm}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="requirements">What APCM requires</h2>
            <p>CMS lists service elements the practice must be able to provide when clinically appropriate. Not every element is needed every month:</p>
            <ul>
              <li>Patient consent, verbal or written, documented once.</li>
              <li>An initiating visit for new patients. It isn&apos;t needed if the practice had a visit with the patient in the past three years, or provided APCM, CCM or PCM to the patient in the past year.</li>
              <li>24/7 access to the care team and continuity of care.</li>
              <li>Comprehensive care management, including medication reconciliation.</li>
              <li>An electronic, patient-centered care plan shared with the patient.</li>
              <li>Care transitions, including follow-up after an emergency visit or discharge.</li>
              <li>Coordination with other practitioners and community services.</li>
              <li>Enhanced communication, such as patient messaging and virtual check-ins.</li>
              <li>Population-level management and performance reporting.</li>
            </ul>

            <h2 id="choose">How to choose for each patient</h2>
            <ul>
              <li><strong>High-need patients</strong> who regularly get 40 or more minutes a month may be worth more under CCM with add-on codes.</li>
              <li><strong>Lower-need primary care patients</strong> who rarely reach 20 minutes can still be billed under APCM, because there is no minimum.</li>
              <li><strong>Specialty practices</strong> usually bill CCM, since APCM is for the practitioner responsible for all primary care.</li>
              <li><strong>Switch when needs change.</strong> A patient can be billed CCM one month and APCM the next.</li>
            </ul>
            <p>Our <Link href="/ccm-billing">CCM billing guide</Link> explains each CCM code and its minutes in detail.</p>

            <h2 id="perfect-ccm">APCM and CCM in Perfect CCM</h2>
            <p>In Perfect CCM&apos;s billing review, each patient-month is set to either &ldquo;CCM by time&rdquo; or &ldquo;APCM monthly&rdquo;. For APCM, the level is suggested from the number of chronic conditions, and G0558 asks the reviewer to confirm Qualified Medicare Beneficiary status. Consent, the care plan and the month&apos;s work stay in one record either way. See <Link href="/features#billing">billing review in Perfect CCM</Link>.</p>

            <Sources ids={["cmsApcm", "aafpApcm", "cmsCcm", "cmsPfs2027", "cmsFeeLookup"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[
              { id: "apcm", label: "What APCM is" },
              { id: "compare", label: "APCM and CCM side by side" },
              { id: "requirements", label: "What APCM requires" },
              { id: "choose", label: "How to choose" },
              { id: "faq", label: "Common questions" },
            ]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="APCM and CCM questions" />
      <GuideLinks current={path} />
      <CtaBand title="Bill CCM or APCM from one billing review" text="See how Perfect CCM suggests the code for each patient-month and keeps the record behind it." />
    </>
  );
}
