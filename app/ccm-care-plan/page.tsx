import Link from "next/link";
import { CtaBand, Faq, GuideLinks, PageIntro, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-care-plan";
const title = "CCM Care Plan Requirements and Template";
const description =
  "What a chronic care management care plan should contain, who builds and approves it, how often to review it and how to share it with patients, based on CMS guidance.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM care plan", "chronic care management care plan requirements", "comprehensive care plan CCM", "CCM care plan template", "CCM care plan elements"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "CCM care plan", path },
];

const elements = [
  ["Problem list", "Each chronic condition the plan addresses."],
  ["Expected outcome and prognosis", "What the team expects for each condition."],
  ["Measurable treatment goals", "For example, an A1c below 8% or walking 20 minutes a day."],
  ["Symptom management", "Which symptoms to watch and what the patient should do when they change."],
  ["Planned interventions", "Who does what, such as monthly calls, medication reviews or referrals."],
  ["Medication management", "Current medications, allergies and how adherence is checked."],
  ["Cognitive and functional assessment", "What the patient can manage alone and where they need help."],
  ["Environmental evaluation", "Home safety, transport and access to food and pharmacies."],
  ["Caregiver assessment", "Who helps the patient and what support they need."],
  ["Community and outside resources", "Specialists, home health, pharmacies and social services, and how care is coordinated with them."],
  ["Revision and periodic review", "When the plan was last reviewed and what changed."],
];

const faqs = [
  { q: "Are all the care plan elements required for billing?", a: "CMS describes them as typical elements rather than a strict checklist. The plan must still be comprehensive, patient-centered and electronic, and cover the problems, goals and interventions for the patient's chronic conditions." },
  { q: "Does the patient have to get a copy of the care plan?", a: "The plan has to be available promptly to the care team inside and outside the practice, and a copy goes to the patient or caregiver when necessary. Many practices send it after the provider approves it." },
  { q: "How often should a CCM care plan be updated?", a: "Medicare doesn't set a fixed schedule, but the plan should be reviewed periodically and revised when the patient's condition, goals or medications change. Complex CCM requires the plan to be established or substantially revised that month." },
  { q: "Who can write the care plan?", a: "Clinical staff can draft and update it under the billing practitioner's supervision. The billing practitioner oversees the plan, and many practices have the provider approve each version." },
  { q: "Does the care plan need to be in an EHR?", a: "It needs to be electronic, and key patient information such as problems, medications and allergies must be recorded in a certified EHR." },
];

export default function CarePlanGuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2026-12-24" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM care plan requirements, with a template">
        <p>Every chronic care management patient needs a comprehensive care plan. This guide covers what goes in it, who builds and approves it, and how to keep it current from month to month.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm max-w-3xl">
            <p>A month of logged minutes without a care plan isn&apos;t chronic care management. The care plan is what the monthly calls work toward, and it is the document an auditor reads to decide whether the time billed was really CCM.</p>

            <h2 id="what">What a comprehensive care plan is</h2>
            <p>Medicare expects a <strong>patient-centered, electronic care plan</strong> based on a physical, mental, cognitive, psychosocial, functional and environmental assessment, plus a list of the resources and support available to the patient. It is created when CCM starts, then monitored and revised as the patient&apos;s needs change.</p>

            <h2 id="elements">Typical care plan elements</h2>
            <p>CMS lists these as the typical elements of a CCM care plan:</p>
            <div className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                  <tr><th scope="col" className="px-5 py-3">Element</th><th scope="col" className="px-5 py-3">What it covers</th></tr>
                </thead>
                <tbody className="divide-y divide-leaf-line">
                  {elements.map(([name, text]) => (
                    <tr key={name}><th scope="row" className="px-5 py-3 font-semibold text-ink">{name}</th><td className="px-5 py-3 text-body">{text}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="template">A simple care plan template</h2>
            <p>One section for each chronic condition keeps the plan readable for the patient and the team:</p>
            <ul>
              <li><strong>Condition:</strong> type 2 diabetes</li>
              <li><strong>Goal:</strong> A1c below 8% within six months; check blood sugar before breakfast daily</li>
              <li><strong>Symptoms to watch:</strong> readings above 300, dizziness, blurred vision. Call the care team the same day</li>
              <li><strong>Interventions:</strong> monthly call to review readings; medication check after any dose change; referral to diabetes education</li>
              <li><strong>Medications:</strong> metformin 1000 mg twice daily; allergies: none known</li>
              <li><strong>Support:</strong> daughter helps with groceries; pharmacy delivers</li>
              <li><strong>Next review:</strong> in three months, or sooner after a hospital visit</li>
            </ul>
            <p>Add the patient&apos;s own priorities in their words. A goal the patient chose is one they are far more likely to work on.</p>

            <h2 id="who">Who builds and approves it</h2>
            <p>Clinical staff such as nurses and care coordinators usually draft the plan and keep it updated after calls. The billing practitioner oversees it, and many practices have the provider review and approve each version before it is shared. Keeping every version shows what the plan said in the month that was billed.</p>

            <h2 id="share">Sharing the plan</h2>
            <p>The plan has to be available promptly to everyone caring for the patient, inside and outside the practice, and given to the patient or caregiver when necessary. That usually means a printed or portal copy for the patient and an electronic copy for the physician&apos;s EHR and any home health or specialist partners.</p>

            <h2 id="review">Keeping the plan current</h2>
            <ul>
              <li>Review it on a regular schedule, and after any hospital or emergency visit.</li>
              <li>Update goals when they are met or no longer realistic.</li>
              <li>Reconcile medications after every change from another prescriber.</li>
              <li>For complex CCM (CPT 99487), the plan must be established or substantially revised that month.</li>
            </ul>

            <h2 id="perfect-ccm">How Perfect CCM handles care plans</h2>
            <p>Perfect CCM keeps goals, symptoms, interventions and medications for each condition. Each practice decides who can write care plans and whether a doctor must approve them; managers can approve plans written by reviewers, edits made during review are tracked, and every version is kept. AI can suggest goal ideas based on the patient&apos;s conditions once an administrator turns AI help on, and approved plans can be sent to the physician&apos;s EHR over FHIR. See <Link href="/features#care">care plans in Perfect CCM</Link>, the <Link href="/integrations">EHR integrations</Link>, or our guide to <Link href="/ccm-patient-consent">CCM patient consent</Link>.</p>

            <h2 id="sources">Sources</h2>
            <p className="text-[15px]">CMS, <a href="https://www.cms.gov/outreach-and-education/medicare-learning-network-mln/mlnproducts/downloads/chroniccaremanagement.pdf" rel="noopener">Chronic Care Management Services, MLN909188</a> (June 2025 edition), and CMS <a href="https://www.cms.gov/files/document/chronic-care-management-faqs.pdf" rel="noopener">Chronic Care Management FAQs</a>. The template is an example, not clinical advice. Check current CMS rules and your Medicare Administrative Contractor before you bill.</p>
          </div>
          <aside className="hidden lg:block">
            <Toc
              items={[
                { id: "what", label: "What a care plan is" },
                { id: "elements", label: "Typical elements" },
                { id: "template", label: "A simple template" },
                { id: "who", label: "Who builds and approves it" },
                { id: "share", label: "Sharing the plan" },
                { id: "review", label: "Keeping it current" },
                { id: "faq", label: "Common questions" },
              ]}
            />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="Common questions about CCM care plans" />
      <GuideLinks current="/ccm-care-plan" />
      <CtaBand title="Build, approve and share care plans in one place" text="See how Perfect CCM drafts, versions and sends care plans to the physician's EHR." />
    </>
  );
}
