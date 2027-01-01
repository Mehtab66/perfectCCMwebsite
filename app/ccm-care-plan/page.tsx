import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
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
  { q: "Does the patient have to get a copy of the care plan?", a: "Yes. CMS asks practices to give patients and caregivers a copy of the care plan, and separately to make the plan available promptly to the care team inside and outside the practice." },
  { q: "How often should a CCM care plan be updated?", a: "Medicare doesn't set a fixed schedule. The plan is established, implemented, revised or monitored as the patient's needs change, and that same element applies to complex CCM." },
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
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path="/ccm-care-plan" />
            <p>A month of logged minutes without a care plan isn&apos;t chronic care management. The care plan is what the monthly calls work toward, and it is the document an auditor reads to decide whether the time billed was really CCM.</p>

            <h2 id="what">What a comprehensive care plan is</h2>
            <p>Medicare expects a <strong>patient-centered, electronic care plan</strong> based on a physical, mental, cognitive, psychosocial, functional and environmental assessment, plus a list of the resources and support available to the patient. It is created when CCM starts, then monitored and revised as the patient&apos;s needs change.</p>

            <h2 id="elements">Typical care plan elements</h2>
            <p>CMS lists these as the typical elements of a CCM care plan:</p>
            <div tabIndex={0} role="region" aria-label="Care plan elements" className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <caption className="sr-only">Typical elements of a CCM comprehensive care plan and what each covers</caption>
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
            <p>One section for each chronic condition keeps the plan readable for the patient and the team. The prompts are left blank on purpose: the clinician completes them for each patient. <a href="/resources/ccm-care-plan-template.pdf">Download the blank template (PDF)</a>.</p>
            <ul>
              <li><strong>Condition:</strong> [chronic condition from the problem list]</li>
              <li><strong>Expected outcome:</strong> [what the team expects for this condition]</li>
              <li><strong>Measurable goal:</strong> [goal agreed with the patient, with a target date]</li>
              <li><strong>Symptoms to watch:</strong> [warning signs, and what the patient should do, as set by the clinician]</li>
              <li><strong>Interventions:</strong> [who does what, and how often]</li>
              <li><strong>Medications and allergies:</strong> [from the reconciled medication list]</li>
              <li><strong>Support and resources:</strong> [caregiver, community services, other providers]</li>
              <li><strong>Next review:</strong> [date, or the event that triggers a review]</li>
            </ul>
            <p>Add the patient&apos;s own priorities in their words. A goal the patient chose is one they are far more likely to work on.</p>

            <h2 id="who">Who builds and approves it</h2>
            <p>Clinical staff such as nurses and care coordinators usually draft the plan and keep it updated after calls. The billing practitioner oversees it, and many practices have the provider review and approve each version before it is shared. Keeping every version shows what the plan said in the month that was billed.</p>

            <h2 id="share">Sharing the plan</h2>
            <p>CMS separates two duties. <strong>Give the patient or caregiver a copy</strong> of the care plan. And <strong>make the plan available promptly</strong> to the care team inside and outside the billing practice, for example through the physician&apos;s EHR or continuity-of-care documents for home health and specialist partners. How you deliver the patient&apos;s copy (printed, portal or mail) is a practice choice.</p>

            <h2 id="review">Keeping the plan current</h2>
            <ul>
              <li>Review it on a regular schedule, and after any hospital or emergency visit.</li>
              <li>Update goals when they are met or no longer realistic.</li>
              <li>Reconcile medications after every change from another prescriber.</li>
              <li>For complex CCM (CPT 99487), the care plan element is the same as for standard CCM: established, implemented, revised or monitored. Complex CCM also needs moderate or high complexity decision making and at least 60 minutes.</li>
            </ul>

            <h2 id="perfect-ccm">How Perfect CCM handles care plans</h2>
            <p>Perfect CCM keeps goals, symptoms, interventions and medications for each condition. Each practice decides who can write care plans and whether a doctor must approve them; managers can approve plans written by reviewers, edits made during review are tracked, and every version is kept. AI can suggest goal ideas based on the patient&apos;s conditions once an administrator turns AI help on, and connections that send approved plans to the physician&apos;s EHR are in progress. See <Link href="/features#care">care plans in Perfect CCM</Link>, the <Link href="/integrations">EHR integrations</Link>, or our guide to <Link href="/ccm-patient-consent">CCM patient consent</Link>.</p>

            <Sources ids={["cmsCcm", "cmsComplexChange"]} note="The template uses blank prompts on purpose; the clinician fills in goals, medications and instructions for each patient. This guide isn't clinical or billing advice." />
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
      <CtaBand title="Build, approve and share care plans in one place" text="See how Perfect CCM drafts, approves and versions care plans in a 30-minute demo." />
    </>
  );
}
