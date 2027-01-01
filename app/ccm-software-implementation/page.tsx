import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-software-implementation";
const title = "CCM Software Implementation Guide and Checklist";
const description = "How to implement CCM software: readiness, owners, staff setup, patient data, care plans, billing, training, go-live and the first month review.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM software implementation", "chronic care management software setup", "CCM go-live checklist"] });

const checklist: [string, string[]][] = [
  ["Readiness", ["Name an implementation owner and a clinical lead", "List billing practitioners and their NPIs", "Agree who supervises clinical staff", "Decide the first group of patients to enroll"]],
  ["Accounts and roles", ["Create accounts for providers, coordinators and billing staff", "Assign each person the role that matches their work", "Confirm who can approve care plans and claims"]],
  ["Patient data", ["Export a patient list with diagnoses", "Check which patients have two or more qualifying conditions", "Flag patients who need an initiating visit"]],
  ["Workflow", ["Write the consent script", "Agree escalation rules and the 24/7 contact route", "Set up the care plan template and approval step"]],
  ["Billing", ["Confirm rendering and billing provider details", "Decide who reviews each month", "Confirm how claim files reach your clearinghouse or billing service"]],
  ["Training and testing", ["Train each role on its screens", "Run a test patient through consent, calls, time and month-end review", "Fix anything that didn't match your workflow"]],
  ["Go-live and first month", ["Enroll the first patients", "Check call list progress weekly", "Review the first month in detail before sending claims", "Note what to change for month two"]],
];

const faqs = [
  { q: "How long does CCM software implementation take?", a: "It depends on the number of providers, how clean your patient data is and how quickly staff can be trained. We set a plan with each practice rather than promising a fixed timeline." },
  { q: "Do we need an EHR integration to start?", a: "No. Practices can start with a patient list export and manual chart updates. Perfect CCM's connections for eClinicalWorks, athenahealth and Epic are in progress." },
  { q: "What's the most important thing to test before go-live?", a: "A full test month for one sample patient: consent, care plan, calls, time, month-end review and the claim file, checked by the person who will do billing." },
];

export default function ImplementationPage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM software implementation guide" description={description} published="2027-01-01" crumb="CCM software implementation"
      intro={<p>Setting up CCM software is mostly about your workflow, not the software: who does what, which patients start first and how the month gets reviewed.</p>}
      toc={[{ id: "steps", label: "Implementation steps" }, { id: "checklist", label: "Printable checklist" }, { id: "mistakes", label: "Common mistakes" }]}
      sources={["mlnCcm", "cmsCcm"]} faqs={faqs} faqTitle="Implementation questions">
      <p>Planning the program itself, from staffing to finances, is covered in <Link href="/how-to-start-a-ccm-program">how to start a CCM program</Link>. This guide covers putting software in place.</p>

      <h2 id="steps">Implementation steps</h2>
      <ol>
        <li><strong>Assess readiness.</strong> Map how CCM works today, even on paper: who calls patients, where time is written down, who bills.</li>
        <li><strong>Name owners.</strong> One person owns the project; a clinician owns the clinical workflow; someone from billing owns month-end.</li>
        <li><strong>Set up providers and staff.</strong> Add billing practitioners and care team members, each with the role that matches their work.</li>
        <li><strong>Prepare patient data.</strong> Export a patient list with diagnoses and find who qualifies. Perfect CCM&apos;s Revenue finder estimates eligible patients from a patient list export.</li>
        <li><strong>Prepare enrollment.</strong> Agree the consent script and where consent is recorded.</li>
        <li><strong>Configure care plans.</strong> Set up the template and who approves plans.</li>
        <li><strong>Configure billing.</strong> Confirm provider details and how claim files get to your clearinghouse or billing service.</li>
        <li><strong>Train.</strong> Train each role on the screens it uses, with the <Link href="/ccm-documentation-examples">documentation examples</Link> as a reference.</li>
        <li><strong>Test.</strong> Run one sample patient through a whole month.</li>
        <li><strong>Go live</strong> with a first group of patients, and review the first month closely before sending claims.</li>
      </ol>

      <h2 id="checklist">Printable checklist</h2>
      <p className="not-prose mb-4 text-[14.5px] text-body">Use your browser&apos;s print command to print this section or save it as a PDF.</p>
      <div className="not-prose grid gap-4 sm:grid-cols-2">
        {checklist.map(([group, items]) => (
          <section key={group} className="rounded-[16px] border border-leaf-line bg-white p-5 break-inside-avoid" aria-label={`${group} checklist`}>
            <h3 className="text-[16px] font-semibold text-ink">{group}</h3>
            <ul className="mt-3 space-y-2 text-[15px] text-body">
              {items.map((item) => (
                <li key={item} className="flex gap-2.5"><span aria-hidden="true" className="mt-[3px] inline-block h-4 w-4 shrink-0 rounded border border-line-strong" />{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h2 id="mistakes">Common implementation mistakes</h2>
      <ul>
        <li>Enrolling every eligible patient at once instead of a group the team can reach each month.</li>
        <li>Skipping the test month, so the first real month-end is also the first time anyone sees the billing review.</li>
        <li>Nobody owning month-end review.</li>
        <li>Assuming an EHR connection exists before checking what&apos;s live.</li>
      </ul>
      <p>See how setup looks in Perfect CCM on the <Link href="/product-tour">product tour</Link>, check <Link href="/integrations">what connects today</Link>, or <Link href="/contact?topic=general">ask us about setup</Link>.</p>
    </GuideArticle>
  );
}
