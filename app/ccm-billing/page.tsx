import Link from "next/link";
import { ArticleMeta, CptTable, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { conversionFactors, finalRule2027, rates, usd } from "@/lib/medicare";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const title = "CCM Billing Guide: CPT 99490, 99439, 99491";
const description =
  "How CCM billing works: CPT 99490, 99439, 99491, 99437, 99487 and 99489, the minutes each needs per month, which codes go together and what to document.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/ccm-billing",
  keywords: ["CCM billing", "CCM CPT codes", "99490 billing requirements", "99439 add-on code", "99491 vs 99490", "complex chronic care management 99487", "CCM billing rules"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "CCM guides", path: "/ccm-guides" }, { name: "CCM billing", path: "/ccm-billing" }];

const codes = [
  { code: "99490", name: "Non-complex CCM, clinical staff", time: "At least 20 minutes", note: "The base CCM code. Time by nurses, medical assistants and other clinical staff under general supervision." },
  { code: "+99439", name: "Each additional 20 minutes", time: "40 and 60 minutes", note: "Add-on to 99490. CPT allows up to two units a month." },
  { code: "99491", name: "Non-complex CCM, billing practitioner", time: "At least 30 minutes", note: "Only time the physician or other qualified practitioner spends personally. Staff time does not count." },
  { code: "+99437", name: "Each additional 30 minutes", time: "60 minutes and up", note: "Add-on to 99491, practitioner time only." },
  { code: "99487", name: "Complex CCM, clinical staff", time: "First 60 minutes", note: "Needs moderate or high complexity medical decision making, with the comprehensive care plan established, implemented, revised or monitored, plus at least 60 minutes of clinical staff time." },
  { code: "+99489", name: "Each additional 30 minutes", time: "90 minutes and up", note: "Add-on to 99487." },
];

const faqs = [
  { q: "Did the CCM billing rules change for 2027?", a: `No. The CY 2027 Physician Fee Schedule final rule left the CCM, principal care management and APCM rules unchanged. The final rule lowered the conversion factor, but a law signed on 29 December 2026 (H.R. 2290) adds 2.365% for all of 2027, so the conversion factor is $${conversionFactors.y2027.standard}, almost the same as 2026. The national average for 99490 in the office setting is about $${rates["99490"].y2027.toFixed(2)} in 2027, compared with about $${rates["99490"].y2026.toFixed(2)} in 2026.` },
  { q: "How many minutes do you need to bill CPT 99490?", a: "CPT 99490 needs at least 20 minutes of clinical staff time in a calendar month, directed by a physician or other qualified health care professional. Each additional full 20 minutes can be billed with add-on code 99439." },
  { q: "Can 99490 and 99491 be billed in the same month?", a: "No. 99491 and 99437 describe time the billing practitioner spends personally and are not reported in the same calendar month as the clinical staff codes 99490, 99439, 99487 or 99489 for the same patient." },
  { q: "Can non-complex and complex CCM be billed together?", a: "No. In a given month a patient gets either non-complex CCM (99490 with 99439, or 99491 with 99437) or complex CCM (99487 with 99489), not both." },
  { q: "Does the patient have to pay for CCM?", a: "Medicare Part B cost-sharing applies to CCM, so the patient may owe coinsurance and their deductible. That is why consent must explain the cost before the first month is billed." },
  { q: "How much does Medicare pay for CCM?", a: "Payment depends on the code and the practice's location, and changes every year with the Physician Fee Schedule. Use the CMS Physician Fee Schedule look-up tool for your locality's current amounts." },
  { q: "Can APCM and CCM be billed in the same month?", a: "Not by the same practitioner for the same patient. Advanced primary care management (HCPCS G0556, G0557 and G0558) is a flat monthly bundle, so a practice reports either APCM or CCM for a patient in a given month, and can switch from one month to the next." },
  { q: "Can more than one practice bill CCM for the same patient?", a: "Only one practitioner can be paid for CCM for a patient in a calendar month, so practices should agree who is managing the patient's chronic care." },
];

const article = articleSchema({ path: "/ccm-billing", title, description, published: "2026-12-13" });

export default function CcmBillingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={article} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM billing and CPT codes, explained">
        <p>Chronic care management is billed once per patient per calendar month, based on the time your team spent. This guide covers each CCM CPT code, how much time it needs and the rules that trip practices up.</p>
      </PageIntro>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 id="ccm-codes" className="h2 scroll-mt-24">The six CCM CPT codes</h2>
          <p className="lede mt-4 max-w-2xl">Three base codes start a month and three add-ons cover the extra time. Which pair you use depends on who spent the time and how complex the patient is.</p>
          <div className="mt-10"><CptTable /></div>
          <h3 className="h3 mt-14">What to know about each code</h3>
          <div tabIndex={0} role="region" aria-label="CCM CPT codes and time required" className="mt-4 overflow-x-auto rounded-[20px] border border-leaf-line bg-white">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <caption className="sr-only">Chronic care management CPT codes, time required and notes</caption>
              <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                <tr>
                  <th scope="col" className="px-5 py-4">Code</th>
                  <th scope="col" className="px-5 py-4">Service</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-4">Time each month</th>
                  <th scope="col" className="px-5 py-4">What to know</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {codes.map((row) => (
                  <tr key={row.code} className="align-top transition-colors hover:bg-mist-25">
                    <th scope="row" className="whitespace-nowrap px-5 py-4"><span className={`cpt ${row.code.startsWith("+") ? "cpt-addon" : ""}`}>{row.code}</span></th>
                    <td className="px-5 py-4 font-semibold text-ink">{row.name}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-body">{row.time}</td>
                    <td className="px-5 py-4 text-body">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-body">CPT codes and descriptions are © American Medical Association. Requirements summarized from CMS <a href="https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/chronic-care-management-services" className="link" rel="noopener">Chronic Care Management Services</a>.</p>
        </div>
      </section>

      <article className="border-t border-line pb-8 pt-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path="/ccm-billing" />
          <p>For the base staff code in depth, with worked examples, see <Link href="/cpt-99490">CPT 99490 billing requirements</Link>.</p>

          <h2 id="time">How time adds up across a month</h2>
          <p>CCM time is counted per patient per <strong>calendar month</strong>, not per 30 days. Minutes from several short contacts add together, so three calls of 7 minutes make 21 minutes and support 99490.</p>
          <ul>
            <li><strong>20 to 39 minutes</strong> of clinical staff time: 99490.</li>
            <li><strong>40 to 59 minutes</strong>: 99490 plus one unit of 99439.</li>
            <li><strong>60 minutes or more</strong>: 99490 plus two units of 99439, or complex CCM (99487) if the patient meets the complexity rules.</li>
          </ul>
          <p>Time that doesn&apos;t reach the next full threshold isn&apos;t billed, and minutes don&apos;t carry over to the next month.</p>

          <h2 id="denials">Rules that cause denials</h2>
          <h3>Practitioner time and staff time are separate</h3>
          <p>99491 counts only the billing practitioner&apos;s own time. If the practitioner&apos;s time is used for 99491, it can&apos;t also count toward 99490 that month, and the two code families aren&apos;t billed together.</p>
          <h3>Consent must come first</h3>
          <p>Record the patient&apos;s verbal or written consent, including that cost-sharing applies and that they can stop at any time, before billing the first month. Our <Link href="/ccm-patient-consent">CCM consent guide</Link> lists what to explain and document.</p>
          <h3>One practitioner per month</h3>
          <p>Only one practitioner is paid for CCM for a patient in a given month. Agree with other practices who manages the patient&apos;s chronic conditions. More causes and fixes are in <Link href="/ccm-billing-denials">CCM billing denials</Link>.</p>
          <h3>The claim must match the record</h3>
          <p>The rendering provider&apos;s NPI, the patient&apos;s Medicare Beneficiary Identifier, the ICD-10 codes for the chronic conditions and the date of service all have to be right. A missing or invalid value can get the claim rejected before it is processed, so check them before you submit.</p>

          <h2 id="document">What to document for each minute</h2>
          <p>For every entry, record the date, who did the work, what was done and how long it took; see <Link href="/ccm-documentation-examples">documentation examples</Link>. Typical qualifying activities include medication reconciliation, care plan updates, phone calls with the patient or caregiver, coordinating with specialists and arranging community services.</p>

          <h2 id="payment" className="scroll-mt-24">What Medicare pays in 2027</h2>
          <p>For 2027, CMS kept the CCM, principal care management and APCM rules as they were. The final rule would have cut the conversion factor to ${finalRule2027.standard}, but Congress added a 2.365% increase for 2027, and H.R. 2290, signed on 29 December 2026, keeps it in place through 31 December 2027. The conversion factor for 2027 is therefore ${conversionFactors.y2027.standard} for most practices and ${conversionFactors.y2027.qp} for Qualifying APM Participants, almost the same as 2026.</p>
          <p>The table shows national averages for the office (non-facility) setting for practices that aren&apos;t Qualifying APM Participants. Your amounts differ by payment locality, and the practitioner-time codes pay less in a facility setting.</p>
          <div tabIndex={0} role="region" aria-label="CCM payment amounts, 2026 and 2027" className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
            <table className="w-full min-w-[520px] text-left text-[15px]">
              <caption className="sr-only">Medicare national average allowed amount, office setting, 2026 and 2027</caption>
              <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                <tr><th scope="col" className="px-5 py-3">Code</th><th scope="col" className="px-5 py-3">Service</th><th scope="col" className="px-5 py-3 text-right">2026</th><th scope="col" className="px-5 py-3 text-right">2027</th></tr>
              </thead>
              <tbody className="divide-y divide-leaf-line">
                {(["99490", "99439", "99491", "99437", "99487", "99489"] as const).map((code) => (
                  <tr key={code}><th scope="row" className="px-5 py-3 font-semibold text-ink">{code}</th><td className="px-5 py-3 text-body">{rates[code].label}</td><td className="px-5 py-3 text-right tabular-nums text-body">{usd(rates[code].y2026)}</td><td className="px-5 py-3 text-right tabular-nums font-semibold text-ink">{usd(rates[code].y2027)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[15px]">2026 amounts are from the CY 2026 final rule. 2027 amounts are each code&apos;s relative value units in the CMS January 2027 file (RVU27A) multiplied by ${conversionFactors.y2027.standard}, checked 1 January 2027. Check your local amount in the CMS <a href="https://www.cms.gov/medicare/physician-fee-schedule/search" rel="noopener">Physician Fee Schedule Look-Up Tool</a>. The patient&apos;s 20% coinsurance is part of these amounts. Estimate a program with our <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link>.</p>

          <h2 id="perfect-ccm">How Perfect CCM handles CCM billing</h2>
          <p>Perfect CCM keeps a running total of qualifying minutes for every patient, separates staff time from practitioner time, and suggests the matching codes and units at month end. A billing specialist reviews each month before Perfect CCM builds a validated CMS-1500 and 837P claim. <Link href="/features#billing">See the billing features</Link>.</p>
            <Sources ids={["cmsCcm", "cmsComplexChange", "cmsPfs2027", "fr2027", "hr2290", "cmsRvu27a", "cmsFeeLookup"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[{ id: "ccm-codes", label: "The six CCM CPT codes" }, { id: "payment", label: "What Medicare pays in 2027" }, { id: "time", label: "How time adds up across a month" }, { id: "denials", label: "Rules that cause denials" }, { id: "document", label: "What to document for each minute" }, { id: "perfect-ccm", label: "How Perfect CCM handles CCM billing" }, { id: "faq", label: "CCM billing questions" }]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="CCM billing questions" />
      <GuideLinks current="/ccm-billing" />
      <CtaBand title="Bill every CCM month with confidence" text="See how Perfect CCM turns logged minutes into the right codes and a clean claim." />
    </>
  );
}
