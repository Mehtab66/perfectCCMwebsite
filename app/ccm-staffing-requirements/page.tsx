import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-staffing-requirements";
const title = "CCM Staffing Requirements: Who Can Do What";
const description = "Who can bill CCM, which clinical staff time counts, the supervision Medicare requires, and how to plan care team capacity for a chronic care management program.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM staffing requirements", "CCM clinical staff", "CCM general supervision", "who can bill CCM", "CCM care coordinator"] });

const faqs = [
  { q: "Who can bill chronic care management?", a: "Physicians, nurse practitioners, physician assistants, clinical nurse specialists and certified nurse-midwives. Clinical psychologists, podiatrists and dentists can't bill CCM." },
  { q: "What supervision does CCM clinical staff time need?", a: "General supervision. The billing practitioner directs and controls the work but doesn't have to be physically present." },
  { q: "Does time from non-clinical staff count toward 99490?", a: "CMS counts time from the billing practitioner and clinical staff. Scheduling, reminders and other administrative work by non-clinical staff isn't listed as counting, so don't include it." },
  { q: "Is there a required patient-to-coordinator ratio?", a: "No. Medicare doesn't set a staffing ratio. Plan capacity from the minutes your patients need each month." },
];

export default function StaffingPage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM staffing requirements" description={description} published="2027-01-01" crumb="CCM staffing requirements"
      intro={<p>Medicare says who can bill CCM, whose time counts and what supervision is needed. It doesn&apos;t set staffing ratios; that part is yours to plan.</p>}
      toc={[{ id: "billing", label: "Billing practitioners" }, { id: "clinical", label: "Clinical staff" }, { id: "nonclinical", label: "Non-clinical staff" }, { id: "access", label: "24/7 access and continuity" }, { id: "capacity", label: "Planning capacity" }, { id: "outsource", label: "In-house or outsourced" }, { id: "training", label: "Training" }]}
      sources={["mlnCcm", "cmsCcm"]} faqs={faqs} faqTitle="CCM staffing questions">
      <h2 id="billing">Billing practitioners</h2>
      <p>CCM can be billed by physicians (MD or DO), nurse practitioners, physician assistants, clinical nurse specialists and certified nurse-midwives. The billing practitioner is responsible for the patient&apos;s care plan and for supervising the clinical staff whose time is billed. Their own time is billed with 99491 and 99437 rather than 99490.</p>

      <h2 id="clinical">Clinical staff</h2>
      <p>Time from clinical staff counts toward 99490, 99439, 99487 and 99489 when they work under the billing practitioner&apos;s <strong>general supervision</strong>: the practitioner directs and controls the work but doesn&apos;t need to be in the building. Clinical staff can be employees or under contract, and they work within state law, licensure and scope of practice. Registered nurses, licensed practical nurses and medical assistants are common choices, depending on what your state allows them to do.</p>

      <h2 id="nonclinical">Non-clinical staff</h2>
      <p>CMS counts time from the billing practitioner and clinical staff. A scheduler or front-desk coordinator can help run the program by booking initiating visits, sending reminders and preparing call lists, but don&apos;t count their time toward the CCM codes.</p>

      <h2 id="access">24/7 access and continuity</h2>
      <p>Patients must be able to reach a practitioner or clinical staff member around the clock for urgent needs, and each patient has a designated care team member for routine contact. Many practices use their existing after-hours line, with access to the care plan.</p>

      <h2 id="capacity">Planning capacity</h2>
      <p>Work from minutes, not ratios. Each enrolled patient needs at least 20 minutes of clinical staff time in a month to bill 99490, and some need 40 or 60. Add time for documentation, calls that don&apos;t connect and month-end review.</p>
      <p>An illustrative calculation: 100 enrolled patients averaging 30 minutes of qualifying time is 3,000 minutes, or 50 hours a month, before documentation and unanswered calls. If one coordinator has about 80 hours a month for CCM after other duties, thatthat&apos;s room for roughly 150 such patients. Your numbers will differ;apos;s 4,800 minutes, enough for about 160 such patients before documentation and unanswered calls, so plan for fewer. Your numbers will differ; track actual minutes for the first two months and adjust.</p>

      <h2 id="outsource">In-house or outsourced</h2>
      <p>Some practices run CCM with their own staff; others contract clinical staff or a CCM service. Either way, the billing practitioner stays responsible for supervision, the care plan and what is billed under their NPI. If you outsource, agree in writing who documents what, how escalations reach the practitioner and who reviews the month before claims go out.</p>

      <h2 id="training">Training</h2>
      <p>Train everyone on the consent script, what counts as qualifying time, how to document each contact, when to escalate and how to update the care plan. Recheck after CMS&apos;s annual fee schedule rule. The <Link href="/how-to-start-a-ccm-program">program launch guide</Link> puts staffing in the wider plan, and <Link href="/ccm-documentation-examples">documentation examples</Link> show what good notes look like.</p>
    </GuideArticle>
  );
}
