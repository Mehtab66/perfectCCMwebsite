import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const title = "What Is CCM? Chronic Care Management Explained";
const description =
  "A plain guide to Medicare chronic care management: what CCM is, who is eligible, what practices must provide, and how to start a CCM program.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/what-is-chronic-care-management",
  keywords: ["what is chronic care management", "CCM requirements", "CCM eligibility", "Medicare CCM program", "how to start a CCM program", "comprehensive care plan"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "CCM guides", path: "/ccm-guides" }, { name: "What is CCM?", path: "/what-is-chronic-care-management" }];

const faqs = [
  { q: "Who is eligible for chronic care management?", a: "Medicare patients with two or more chronic conditions expected to last at least 12 months, or until death, that put them at significant risk of death, acute exacerbation or decompensation, or functional decline." },
  { q: "Does CCM have to be done in person?", a: "No. Most CCM work is non-face-to-face: phone calls, medication reviews, care plan updates and coordination with other providers and community services." },
  { q: "Who can provide CCM services?", a: "Clinical staff such as nurses and medical assistants can provide CCM under the general supervision of the billing practitioner. Physicians and other qualified practitioners such as nurse practitioners and physician assistants can bill for it." },
  { q: "Is an initiating visit required?", a: "For a new patient, or one not seen in the past year, CCM starts with a face-to-face visit such as an evaluation and management visit, Annual Wellness Visit or Initial Preventive Physical Exam." },
];

const article = articleSchema({ path: "/what-is-chronic-care-management", title, description, published: "2026-12-13" });

export default function GuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={article} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="What is chronic care management (CCM)?">
        <p>Chronic care management (CCM) is a Medicare-covered service where a practice&apos;s care team supports patients with multiple chronic conditions between office visits, and is paid monthly for that time.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path="/what-is-chronic-care-management" />
          <p>Most of the work that keeps a chronically ill patient stable happens between appointments: checking that medications are being taken, following up after a hospital stay, adjusting the plan when symptoms change. Since 2015, Medicare has paid practices for that work through the chronic care management codes.</p>

          <h2 id="eligible">Which patients qualify for CCM</h2>
          <p>A patient is eligible when they have <strong>two or more chronic conditions</strong> that are expected to last at least 12 months, or until death, and that put them at significant risk of death, acute exacerbation or decompensation, or functional decline. Common pairs include diabetes and hypertension, heart failure and COPD, or chronic kidney disease and arthritis. A patient with one high-risk condition may fit principal care management instead; see <Link href="/ccm-vs-pcm-vs-rpm">CCM vs PCM vs RPM</Link>.</p>

          <h2 id="provide">What a practice must provide</h2>
          <ul>
            <li><strong>Consent.</strong> Verbal or written, documented in the record, after telling the patient about cost-sharing and their right to stop. See <Link href="/ccm-patient-consent">what CCM consent requires</Link>.</li>
            <li><strong>An initiating visit</strong> for new patients or those not seen in the last year.</li>
            <li><strong>A comprehensive care plan</strong> covering problems, goals, symptoms to manage, interventions and medications, with a copy given to the patient. See <Link href="/ccm-care-plan">CCM care plan requirements</Link>.</li>
            <li><strong>Access to the care team at any hour</strong> for urgent needs, with a designated team member for continuity.</li>
            <li><strong>Care transitions</strong>: follow-up after hospital, emergency and facility discharges.</li>
            <li><strong>Coordination</strong> with specialists, home health, pharmacies and community services.</li>
            <li><strong>A certified electronic health record</strong> for key patient information.</li>
          </ul>

          <h2 id="billing">How CCM is billed</h2>
          <p>CCM is billed once per patient per calendar month based on time. The base code, CPT 99490, needs at least 20 minutes of clinical staff time. Add-on and alternative codes cover more time, time spent by the practitioner personally, and complex patients. Our <Link href="/ccm-billing">CCM billing guide</Link> covers each code and the rules between them. Health centers and rural clinics can read <Link href="/ccm-for-fqhc-rhc">CCM for FQHCs and RHCs</Link>.</p>

          <h2 id="why">Why practices run CCM programs</h2>
          <p>CCM gives patients a direct line to their care team and catches problems before they become emergency visits. For the practice it adds steady monthly revenue for work that is often already being done but not billed. Estimate what it could add with the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link>.</p>

          <h2 id="start">How to start a CCM program</h2>
          <ul>
            <li>Find eligible patients with two or more chronic conditions in your panel.</li>
            <li>Decide who on your staff will coordinate care and who supervises; see <Link href="/ccm-staffing-requirements">CCM staffing requirements</Link>.</li>
            <li>Set up consent, care plan templates and a way to log time per patient.</li>
            <li>Agree on a month-end routine to review minutes and send claims.</li>
          </ul>
          <p>The full plan is in <Link href="/how-to-start-a-ccm-program">how to start a CCM program</Link>. Perfect CCM gives you each of those pieces in one place. <Link href="/features">See how it works</Link>.</p>
            <Sources ids={["cmsCcm", "cmsApcm"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[{ id: "eligible", label: "Which patients qualify for CCM" }, { id: "provide", label: "What a practice must provide" }, { id: "billing", label: "How CCM is billed" }, { id: "why", label: "Why practices run CCM programs" }, { id: "start", label: "How to start a CCM program" }, { id: "faq", label: "Common questions" }]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="Common questions about CCM" />
      <GuideLinks current="/what-is-chronic-care-management" title="Read more about CCM" />
      <CtaBand title="Ready to start or grow a CCM program?" text="We'll show you enrollment, care plans and month-end billing in Perfect CCM." />
    </>
  );
}
