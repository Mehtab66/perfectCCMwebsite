import Link from "next/link";
import { CtaBand, Faq, GuideLinks, PageIntro, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-audit-checklist";
const title = "CCM Audit Checklist: Documentation Medicare Expects";
const description =
  "A month-by-month chronic care management (CCM) audit checklist: eligibility, consent, initiating visit, care plan, time records, codes and claims, based on CMS requirements.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM audit checklist", "CCM documentation requirements", "chronic care management audit", "CCM compliance", "CCM documentation checklist", "Medicare CCM audit"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "CCM audit checklist", path },
];

const sections: { id: string; heading: string; items: string[] }[] = [
  { id: "patient", heading: "Once per patient", items: [
    "Two or more qualifying chronic conditions are documented on the problem list.",
    "Consent is recorded: what was explained (availability, cost-sharing, one practitioner per month, right to stop), the answer, the date and who obtained it.",
    "An initiating visit happened before CCM began, if the patient is new or wasn't seen in the past year.",
    "A comprehensive, electronic care plan exists, and a copy was given to the patient or caregiver.",
    "Problems, medications and allergies are recorded in a certified EHR.",
  ] },
  { id: "month", heading: "Every billed month", items: [
    "Each time entry has the date, the person, the activity and the minutes.",
    "The minutes reach the threshold for the code billed (20 for 99490, 30 for 99491, 60 for 99487).",
    "Only the billing practitioner's own time is counted for 99491 and 99437.",
    "Time isn't counted twice, including toward another billed service the same month.",
    "For complex CCM, the record shows moderate or high complexity decision making and a care plan established or substantially revised that month.",
    "The care plan was reviewed or updated when the patient's condition, goals or medications changed.",
    "Follow-up after any emergency visit or hospital discharge is documented.",
  ] },
  { id: "claim", heading: "Codes and claim", items: [
    "Only one practitioner billed CCM for the patient this month, and APCM wasn't billed by the same practitioner.",
    "Staff-time codes (99490, 99439) and practitioner-time codes (99491, 99437) weren't billed together.",
    "Add-on units match the extra minutes and stay within the allowed maximum.",
    "The billing and rendering practitioners on the claim match the record.",
    "The qualifying diagnoses on the claim match the problem list.",
  ] },
  { id: "practice", heading: "Practice-wide", items: [
    "Patients can reach a member of the care team 24/7 for urgent needs.",
    "Each patient has a designated care team member for continuity.",
    "Staff who log time are supervised by the billing practitioner as Medicare requires.",
    "Access to records is limited by role, and changes are kept in an audit trail.",
  ] },
];

const faqs = [
  { q: "What do auditors ask for in a CCM audit?", a: "Usually the consent record, the care plan, the time log for the billed month and proof the patient had two or more qualifying conditions. Being able to produce all of it for one patient-month quickly matters." },
  { q: "How long should CCM records be kept?", a: "Follow your state's medical record retention rules and Medicare's requirements for your organization, which are often several years. Your compliance lead can confirm the period that applies to you." },
  { q: "What is the most common CCM documentation problem?", a: "Time entries without enough detail: a number of minutes with no date, person or activity. Each entry should show what was done." },
  { q: "Should we audit ourselves?", a: "Yes. Reviewing a sample of billed patient-months each quarter, using a checklist like this one, catches problems before a payer does." },
];

export default function AuditChecklistPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2026-12-24" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM audit checklist">
        <p>Use this checklist to review chronic care management records before you bill, or to spot-check billed months each quarter. Every item comes from Medicare&apos;s CCM requirements.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm max-w-3xl">
            <p>A CCM audit looks at one patient and one month at a time. If the consent, care plan, time log and claim for that month tell the same story, the audit is short. The checklist below is grouped the same way.</p>
            {sections.map((section) => (
              <div key={section.id}>
                <h2 id={section.id}>{section.heading}</h2>
                <ul className="not-prose my-5 space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[16.5px] leading-relaxed text-body">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-teal-300 bg-white" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h2 id="perfect-ccm">The audit pack in Perfect CCM</h2>
            <p>For any billed patient-month, Perfect CCM produces an audit pack: one PDF with the consent, enrollment, care plan, time entries, calls, notes, codes, claim and audit trail behind that month. Billing review also lists what is missing (consent, care plan or time) before a month can be billed. See <Link href="/features#billing">billing and audit features</Link>, or read the guides on <Link href="/ccm-patient-consent">consent</Link> and <Link href="/ccm-care-plan">care plans</Link>.</p>

            <h2 id="sources">Sources</h2>
            <p className="text-[15px]">CMS, <a href="https://www.cms.gov/outreach-and-education/medicare-learning-network-mln/mlnproducts/downloads/chroniccaremanagement.pdf" rel="noopener">Chronic Care Management Services, MLN909188</a> (June 2025 edition). This checklist isn&apos;t legal or billing advice; confirm current rules with CMS, your Medicare Administrative Contractor and your compliance lead.</p>
          </div>
          <aside className="hidden lg:block">
            <Toc items={[
              ...sections.map((section) => ({ id: section.id, label: section.heading })),
              { id: "perfect-ccm", label: "The audit pack" },
              { id: "faq", label: "Common questions" },
            ]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="CCM audit questions" />
      <GuideLinks current={path} />
      <CtaBand title="Pull any month's records in one PDF" text="See Perfect CCM's audit pack and billing review in a 30-minute demo." />
    </>
  );
}
