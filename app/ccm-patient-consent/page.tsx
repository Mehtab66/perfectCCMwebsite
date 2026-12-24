import Link from "next/link";
import { CtaBand, Faq, GuideLinks, PageIntro, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-patient-consent";
const title = "CCM Patient Consent: What Medicare Requires";
const description =
  "What to tell patients before chronic care management starts, verbal or written consent, how often it is needed and what to document, based on CMS guidance.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM consent", "chronic care management consent requirements", "CCM verbal consent", "CCM consent form", "Medicare CCM consent documentation"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "CCM patient consent", path },
];

const faqs = [
  { q: "Does CCM consent have to be written?", a: "No. Medicare accepts verbal or written consent. Either way, what was explained and the patient's answer must be documented in the medical record." },
  { q: "How often do we need to get CCM consent?", a: "Once. A new consent is needed only if the patient moves to a different practitioner for CCM, and that new practitioner must get it before furnishing the service." },
  { q: "Can consent be obtained at the initiating visit?", a: "Yes, and many practices do. Consent doesn't have to be given during the initiating visit, but the visit is a natural time to explain CCM and ask." },
  { q: "What happens if a patient wants to stop CCM?", a: "They can stop at any time. The change takes effect at the end of the calendar month, so the current month can still be billed if its requirements were met." },
  { q: "Does the patient have to know about cost-sharing?", a: "Yes. Part of consent is telling the patient that cost-sharing may apply, because Medicare Part B coinsurance and the deductible can apply to CCM." },
];

const points = [
  { title: "CCM is available to them", text: "Explain what the service is: regular contact with the care team between visits, help with medications, follow-up after hospital stays and a care plan they can see." },
  { title: "Cost-sharing may apply", text: "Medicare Part B coinsurance and the deductible can apply each month CCM is billed. Secondary insurance may cover some or all of it." },
  { title: "Only one practitioner can bill CCM in a month", text: "If another practice already provides CCM for them, only one of you can bill it for the same calendar month." },
  { title: "They can stop at any time", text: "Stopping takes effect at the end of the calendar month." },
  { title: "Whether they accepted or declined", text: "Record the patient's answer after you explained the points above, not just a yes." },
];

export default function ConsentGuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2026-12-24" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM patient consent: what Medicare requires">
        <p>Before a practice bills chronic care management, the patient has to agree to it after hearing five specific things. Here is what to say, how to record it and when to ask again.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm max-w-3xl">
            <p>Consent is one of the first things an auditor checks on a CCM claim, and one of the easiest to get wrong. The rule itself is short. What trips practices up is documenting it the same way every time, for every patient, before the first month is billed.</p>

            <h2 id="when">When consent is needed</h2>
            <p>Get consent <strong>before CCM is billed for the first time</strong>. It is needed only once per patient. A new consent is required only when the patient moves to a different practitioner for CCM, and that practitioner records it before providing the service.</p>
            <p>Consent is separate from the initiating visit. A new patient, or one not seen in the past year, also needs a face-to-face visit before CCM starts, such as an evaluation and management visit, an Annual Wellness Visit or a Welcome to Medicare visit. Consent doesn&apos;t have to happen at that visit, but it is a good moment to ask. Our <Link href="/what-is-chronic-care-management">guide to chronic care management</Link> covers the initiating visit and eligibility.</p>

            <h2 id="explain">The five things to tell the patient</h2>
            <p>CMS lists what the patient must be informed of. Use plain language and cover each one:</p>
            <ol>
              {points.map((point) => (
                <li key={point.title}><strong>{point.title}.</strong> {point.text}</li>
              ))}
            </ol>

            <h2 id="verbal">Verbal or written consent</h2>
            <p>Either is acceptable. Verbal consent over the phone is common because most CCM work happens by phone anyway. Written consent can be a signed form or an electronic signature. What matters for both is the record: what was explained, the patient&apos;s answer, the date and who obtained it.</p>

            <h2 id="document">What to document in the record</h2>
            <ul>
              <li>That each of the five points was explained.</li>
              <li>Whether the patient accepted or declined.</li>
              <li>Verbal or written, and where a signed form is kept.</li>
              <li>The date, and the staff member who obtained consent.</li>
              <li>The billing practitioner the consent applies to.</li>
            </ul>
            <p>Keep consent where billing staff can see it. A claim should never go out for a patient whose consent is missing or was declined.</p>

            <h2 id="script">A short script for phone consent</h2>
            <p>Adapt this to your practice and have your compliance lead approve the final wording:</p>
            <blockquote>
              <p>&ldquo;Dr. Ortiz would like to enroll you in our chronic care management program. A nurse from our team will check in with you regularly between visits, help with your medications and make sure you have a care plan. Medicare covers it, but your usual coinsurance may apply each month, and only one practice can provide this service for you in a month. You can stop at any time, and it ends at the end of that month. Would you like to join?&rdquo;</p>
            </blockquote>

            <h2 id="mistakes">Common consent mistakes</h2>
            <ul>
              <li>Recording &ldquo;patient agreed&rdquo; without noting what was explained.</li>
              <li>Billing the first month before consent is in the chart.</li>
              <li>Not getting a new consent when the patient changes CCM practitioners.</li>
              <li>Leaving out cost-sharing, which leads to surprise bills and patients dropping out.</li>
              <li>Keeping a declined patient on the call list.</li>
            </ul>

            <h2 id="perfect-ccm">How Perfect CCM records consent</h2>
            <p>When a patient is enrolled, Perfect CCM stores consent with the date, the method (verbal or written) and the staff member who took it. Patients without consent stay in a pending queue and don&apos;t reach billing review. See <Link href="/features#care">enrollment and consent in Perfect CCM</Link>, or read how consent fits into the month in our <Link href="/ccm-billing">CCM billing guide</Link>.</p>

            <h2 id="sources">Sources</h2>
            <p className="text-[15px]">CMS, <a href="https://www.cms.gov/outreach-and-education/medicare-learning-network-mln/mlnproducts/downloads/chroniccaremanagement.pdf" rel="noopener">Chronic Care Management Services, MLN909188</a> (June 2025 edition). This guide summarizes CMS guidance and isn&apos;t legal or billing advice. Check current CMS rules and your Medicare Administrative Contractor before you bill.</p>
          </div>
          <aside className="hidden lg:block">
            <Toc
              items={[
                { id: "when", label: "When consent is needed" },
                { id: "explain", label: "The five things to tell the patient" },
                { id: "verbal", label: "Verbal or written consent" },
                { id: "document", label: "What to document" },
                { id: "script", label: "A phone consent script" },
                { id: "mistakes", label: "Common mistakes" },
                { id: "faq", label: "Common questions" },
              ]}
            />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="Common questions about CCM consent" />
      <GuideLinks current="/ccm-patient-consent" />
      <CtaBand title="Keep consent and billing in one record" text="See how Perfect CCM stores consent at enrollment and keeps patients without it out of billing review." />
    </>
  );
}
