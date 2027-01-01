import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-for-fqhc-rhc";
const title = "CCM for FQHCs and Rural Health Clinics";
const description =
  "How FQHCs and RHCs bill chronic care management now that G0511 is retired: the individual CCM and APCM codes, claim format and what stays the same.";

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
  { q: "How are care management services paid at an FQHC or RHC?", a: "Care management codes are paid outside the PPS or all-inclusive rate, at the Physician Fee Schedule amount. Check your MAC's guidance for your locality." },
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
            <p>From 2018, RHCs and FQHCs billed HCPCS G0511 for general care management, including CCM and behavioral health integration. The CY 2025 Physician Fee Schedule final rule replaced it with the individual codes. CMS gave facilities time to update their systems: G0511 was accepted through 30 September 2025, and the individual codes are required from 1 October 2025.</p>

            <h2 id="codes">The codes FQHCs and RHCs bill now</h2>
            <ul>
              <li><strong>CCM:</strong> 99490, 99439, 99491, 99437, 99487 and 99489, with the same minutes as in the <Link href="/ccm-billing">CCM billing guide</Link>. Add-on codes are allowed.</li>
              <li><strong>Principal care management:</strong> 99424 to 99427. See <Link href="/ccm-vs-pcm-vs-rpm">CCM vs PCM vs RPM</Link>.</li>
              <li><strong>APCM:</strong> G0556 to G0558, once per patient per month, instead of the individual care management codes. From 2026, behavioral health add-ons G0568, G0569 and G0570 are available with APCM. See <Link href="/apcm-vs-ccm">APCM vs CCM</Link>.</li>
            </ul>

            <h2 id="claims">Claims and payment</h2>
            <p>FQHCs and RHCs report care management on the institutional claim (UB-04 or 837I) with revenue code 0521. Payment is the Physician Fee Schedule amount for the code, separate from the PPS or all-inclusive rate. Your MAC&apos;s local amounts apply; see <Link href="/ccm-billing#payment">what Medicare pays in 2027</Link> for national averages.</p>
            <p>Some state Medicaid programs still expect the old code. If yours does, ask the state agency how to report the individual codes.</p>

            <h2 id="same">What stays the same</h2>
            <ul>
              <li>Only one practitioner or facility is paid for CCM for a patient in a month.</li>
              <li>A minute can count toward only one code.</li>
              <li>CCM and transitional care management can be billed for the same patient in the same period.</li>
              <li>CCM is non-face-to-face, so monthly contacts don&apos;t need an in-person visit.</li>
            </ul>

            <h2 id="perfect-ccm">Using Perfect CCM at an FQHC or RHC</h2>
            <p>Perfect CCM&apos;s time tracking, care plans, consent records, billing review and audit pack work the same for any Medicare practice. Its claim files are CMS-1500 and 837P, the professional format. Because FQHCs and RHCs bill care management on the institutional claim, a health center would take the reviewed codes and units from Perfect CCM into its own billing system. <Link href="/contact?topic=integration">Tell us about your setup</Link> before you start.</p>
            <Sources ids={["cmsG0511", "nachcCareCoord", "cmsFqhcNews", "mlnCcm", "cmsApcm"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[{ id: "g0511", label: "What happened to G0511" }, { id: "codes", label: "The codes billed now" }, { id: "claims", label: "Claims and payment" }, { id: "same", label: "What stays the same" }, { id: "perfect-ccm", label: "Using Perfect CCM" }, { id: "faq", label: "Questions" }]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="FQHC and RHC care management questions" />
      <GuideLinks current={path} />
      <CtaBand title="See the CCM workflow with a sample patient" text="Time tracking, care plans and billing review, whatever your claim format." />
    </>
  );
}
