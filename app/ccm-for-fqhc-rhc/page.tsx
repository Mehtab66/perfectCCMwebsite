import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-for-fqhc-rhc";
const title = "CCM for FQHCs and Rural Health Clinics";
const description =
  "How FQHCs and RHCs bill chronic care management now that G0511 is retired: the individual codes, national PFS payment, claim details and cost sharing.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM for FQHC", "rural health clinic chronic care management", "G0511 replacement", "FQHC care management billing", "RHC APCM"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "CCM for FQHCs and RHCs", path },
];

const faqs = [
  { q: "Can FQHCs and RHCs still bill G0511?", a: "No. CMS required RHCs and FQHCs to stop billing G0511 and report the individual care management codes, with G0511 accepted only through 30 September 2025." },
  { q: "Which codes do FQHCs and RHCs use for CCM now?", a: "The same CPT codes other practices use: 99490, 99439, 99491, 99437, 99487 and 99489, plus PCM, TCM and other care management codes, and add-on codes are allowed." },
  { q: "Can an FQHC or RHC bill APCM?", a: "Yes. Since January 2025, RHCs and FQHCs can bill APCM codes G0556 to G0558 once per patient per month when the requirements are met, instead of the individual care management codes for that patient." },
  { q: "How are care management services paid at an FQHC or RHC?", a: "At the national non-facility Physician Fee Schedule rate for each code, not a locality-adjusted amount. The payment is separate from the FQHC prospective payment system rate and the RHC all-inclusive rate." },
  { q: "Do coinsurance and the deductible apply?", a: "Coinsurance of 20% applies at both, based on the lesser of the charge or the code's national non-facility rate. The Part B deductible applies to RHC claims but not to FQHC claims." },
  { q: "Can an FQHC bill CCM and TCM in the same period?", a: "Yes. CMS allows RHCs and FQHCs to bill CCM and transitional care management for the same patient in the same period when both are medically reasonable and necessary." },
];

export default function FqhcRhcPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2027-01-01" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="Chronic care management for FQHCs and rural health clinics">
        <p>Health centers and rural health clinics used to bill one code, G0511, for most care management. That code is gone. Here is what replaced it and what didn&apos;t change.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path={path} />
            <p>The clinical requirements for CCM are the same at an FQHC or RHC as anywhere else: two or more qualifying chronic conditions, consent, an initiating visit where needed, a comprehensive care plan and 24/7 access. What changed is how the month is coded and paid.</p>

            <h2 id="g0511">What happened to G0511</h2>
            <p>From 1 January 2018, RHCs and FQHCs billed HCPCS G0511 for general care management, including CCM and behavioral health integration. The CY 2025 Physician Fee Schedule final rule replaced it with the individual codes for services from 1 January 2025. CMS gave facilities time to update their systems: G0511 could still be billed through 30 September 2025, and the individual codes are required from 1 October 2025. During the transition the choice was made for the whole facility, not claim by claim.</p>

            <h2 id="codes">The codes FQHCs and RHCs bill now</h2>
            <ul>
              <li><strong>CCM:</strong> 99490, 99439, 99491, 99437, 99487 and 99489, with the same minutes as in the <Link href="/ccm-billing">CCM billing guide</Link>. Add-on codes are allowed.</li>
              <li><strong>Principal care management:</strong> 99424 to 99427. See <Link href="/ccm-vs-pcm-vs-rpm">CCM vs PCM vs RPM</Link>.</li>
              <li><strong>APCM:</strong> G0556 to G0558, once per patient per month, instead of the individual care management codes, billable since 1 January 2025. From 1 January 2026, behavioral health add-ons G0568, G0569 and G0570 can be billed with an APCM base code in the same month. See <Link href="/apcm-vs-ccm">APCM vs CCM</Link>.</li>
            </ul>

            <h2 id="claims">Payment and claims</h2>
            <p>At a physician office, Medicare pays care management at the Physician Fee Schedule amount adjusted for the practice&apos;s payment locality. FQHCs and RHCs are paid differently: each care coordination code is paid at the <strong>national non-facility Physician Fee Schedule rate</strong>, with no locality adjustment. The payment sits outside the FQHC prospective payment system rate and the RHC all-inclusive rate, and the costs go in the non-reimbursable section of the cost report. The 2027 national amounts are in <Link href="/ccm-billing#payment">what Medicare pays in 2027</Link>.</p>
            <ul>
              <li><strong>Claim:</strong> the institutional claim, type of bill 77X for an FQHC or 71X for an RHC, sent on the UB-04 or electronic 837I.</li>
              <li><strong>Revenue code:</strong> the 052X category with the care coordination HCPCS code on the line. CMS&apos;s manual names the category; check your MAC for the exact revenue code it expects.</li>
              <li><strong>Modifier:</strong> RHCs don&apos;t add the CG modifier to care coordination codes. FQHCs report them with no modifier.</li>
              <li><strong>Cost sharing:</strong> 20% coinsurance at both, based on the lesser of the charge or the code&apos;s national non-facility rate. The Part B deductible applies to RHC claims but not FQHC claims.</li>
            </ul>
            <p>These rules come from CMS&apos;s claims processing manual and MLN booklets. Have your billing specialist confirm them against your MAC&apos;s current instructions before you change claims.</p>

            <h2 id="same">What stays the same</h2>
            <ul>
              <li>Only one practitioner or facility is paid for CCM for a patient in a month.</li>
              <li>A minute can count toward only one code.</li>
              <li>CCM and transitional care management can be billed for the same patient in the same period.</li>
              <li>CCM is non-face-to-face, so monthly contacts don&apos;t need an in-person visit.</li>
            </ul>

            <h2 id="perfect-ccm">Using Perfect CCM at an FQHC or RHC</h2>
            <p>Perfect CCM&apos;s time tracking, care plans, consent records, billing review and audit pack work the same for any Medicare practice. Its claim files are CMS-1500 and 837P, the professional format. Because FQHCs and RHCs bill care management on the institutional claim, a health center would take the reviewed codes and units from Perfect CCM into its own billing system. <Link href="/contact?topic=integration">Tell us about your setup</Link> before you start.</p>
            <Sources ids={["cmsClaims9", "mlnFqhc", "mlnRhc", "cmsG0511", "cmsFqhcNews", "cmsApcm"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[{ id: "g0511", label: "What happened to G0511" }, { id: "codes", label: "The codes billed now" }, { id: "claims", label: "Payment and claims" }, { id: "same", label: "What stays the same" }, { id: "perfect-ccm", label: "Using Perfect CCM" }, { id: "faq", label: "Questions" }]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="FQHC and RHC care management questions" />
      <GuideLinks current={path} />
      <CtaBand title="See the CCM workflow with a sample patient" text="Time tracking, care plans and billing review, whatever your claim format." />
    </>
  );
}
