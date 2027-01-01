import Link from "next/link";
import { CtaBand, GuideLinks, PageIntro, RelatedLinks } from "@/components/Blocks";
import { RevenueCalculator } from "@/components/RevenueCalculator";
import { related } from "@/lib/related";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { conversionFactors, rates, usd } from "@/lib/medicare";
import { sources } from "@/lib/sources";

const path = "/ccm-revenue-calculator";

export const metadata = pageMetadata({
  title: "CCM Revenue Calculator for Medicare Practices",
  description: "Estimate monthly and yearly Medicare chronic care management revenue from your eligible patients, enrollment and CPT 99490 and 99439 payment amounts.",
  path,
  keywords: ["CCM revenue calculator", "chronic care management revenue", "CCM reimbursement calculator", "99490 revenue"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "CCM guides", path: "/ccm-guides" }, { name: "CCM revenue calculator", path }];

export default function CalculatorPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="CCM revenue calculator">
        <p>Estimate what a Medicare chronic care management program could bring in. Change any assumption to match your practice.</p>
      </PageIntro>
      <section className="py-14 sm:py-16" aria-label="Calculator">
        <div className="wrap"><RevenueCalculator /></div>
      </section>
      <section aria-labelledby="assume-h" className="border-t border-line bg-mist-50 py-14 sm:py-16">
        <div className="wrap max-w-3xl">
          <h2 id="assume-h" className="h2">How the estimate works</h2>
          <ul className="mt-6 space-y-3 text-[16.5px] leading-relaxed text-body">
            <li><strong className="text-ink">Monthly amount</strong> = patients billed 99490 × the 99490 payment, plus patients with one 99439 unit × the 99439 payment.</li>
            <li><strong className="text-ink">Defaults</strong> are 2027 Medicare national average amounts for the office setting, for practices that aren&apos;t Qualifying APM Participants: each code&apos;s relative value units in the CY 2027 fee schedule (CMS-1848-F) × the ${conversionFactors.y2027.standard} conversion factor that H.R. 2290 keeps in place through 31 December 2027. 99490 {usd(rates["99490"].y2027)} and 99439 {usd(rates["99439"].y2027)}, compared with {usd(rates["99490"].y2026)} and {usd(rates["99439"].y2026)} in 2026. Amounts change every January.</li>
            <li><strong className="text-ink">Your local amounts</strong> differ by payment locality. Look them up in the CMS <a href={sources.cmsFeeLookup.url} className="link" rel="noopener">{sources.cmsFeeLookup.title}</a> and enter them above.</li>
            <li><strong className="text-ink">Not included:</strong> staff time and cost, denials, patients who skip months, 99491 and complex CCM codes, and APCM. See <Link href="/apcm-vs-ccm" className="link">APCM vs CCM</Link> for the flat monthly alternative.</li>
          </ul>
          <p className="mt-6 text-[14px] text-body">Assumptions last checked 1 January 2027. This calculator is for planning and isn&apos;t billing or financial advice.</p>
        </div>
      </section>
      <GuideLinks current={path} />
      <RelatedLinks title="Related" className="border-t border-line" items={[related.pricing, related.billing, { href: "/apcm-vs-ccm", title: "APCM vs CCM", text: "When a flat monthly APCM code fits better than time-based CCM." }]} />
      <CtaBand title="See how Perfect CCM tracks every billable minute" text="In a 30-minute demo we enroll a sample patient, log time and show the month-end billing review." />
    </>
  );
}
