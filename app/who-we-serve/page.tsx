import Link from "next/link";
import { CtaBand, Faq, FeatureList, PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CCM Software for Practices and Care Teams",
  description:
    "Chronic care management software for primary care, specialty practices and multi-provider groups, for every care team role, and for home health, palliative and skilled nursing partners.",
  path: "/who-we-serve",
  keywords: ["CCM software for primary care", "care coordinator software", "CCM for specialty practices", "chronic care management for clinics"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Who it's for", path: "/who-we-serve" }];

const practices = [
  { icon: "stethoscope", title: "Primary care practices", text: "Family medicine and internal medicine practices with many Medicare patients managing diabetes, hypertension, COPD and heart failure." },
  { icon: "heart", title: "Specialty practices", text: "Cardiology, endocrinology, nephrology and pulmonology practices that manage a patient's chronic conditions month to month." },
  { icon: "building", title: "Multi-provider groups", text: "Groups with several providers and a shared care management team, where every minute has to land under the right rendering provider." },
];

const roles = [
  { icon: "heart", title: "Care coordinators and nurses", text: "A daily queue of who to call, quick time logging and care plans that are easy to update during the call." },
  { icon: "users", title: "Providers", text: "Review and approve care plans, see the patient's month at a glance and log your own time for 99491." },
  { icon: "dollar", title: "Billing specialists", text: "Review suggested codes, fix data problems before the claim goes out, and track payments, denials and secondary claims." },
  { icon: "report", title: "Practice managers", text: "Reports on enrollment, minutes per patient, revenue and denials, plus the team's workload." },
  { icon: "consent", title: "Reviewers", text: "A focused queue of care plans and records waiting for review, without access to the rest of the program." },
  { icon: "discharge", title: "Home health partners", text: "Refer patients for enrollment and see the status of each referral, limited to the patients you referred." },
];

const partners = [
  { title: "Home health agencies", text: "Refer patients for enrollment and track each referral until it is closed." },
  { title: "Home care", text: "Enroll the clients you share with the practice and follow them in the same record as their care team." },
  { title: "Palliative care", text: "Follow seriously ill patients you share with the practice, alongside the practice's care team." },
  { title: "Skilled nursing facilities", text: "Follow residents you share with the practice, with access limited to those residents." },
];

const faqs = [
  { q: "Does Perfect CCM work for a small practice?", a: "Yes. A practice can start with one provider and one care coordinator. Each person signs in with their own account and role, and more providers, staff and partners can be added later." },
  { q: "Can we run CCM for several providers?", a: "Yes. Time is logged per patient and each patient-month is billed under the right billing and rendering provider, so a shared care management team can work for several providers." },
  { q: "Can specialists use Perfect CCM?", a: "Yes. Any practice that manages patients' chronic conditions month to month can run a CCM program, including cardiology, endocrinology, nephrology and pulmonology practices." },
  { q: "What do partner organizations see?", a: "Only the patients they referred or are working with. Partners can't open the rest of the practice's patients, and every view is recorded in the audit log." },
];

export default function WhoPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="Built for the practices and people who run CCM" actions={<Link href="/demo" className="btn btn-primary">Request a demo</Link>}>
        <p>Chronic care management takes a team. Perfect CCM gives each person on it a screen made for their part of the work.</p>
      </PageIntro>
      <section aria-labelledby="practices-h" className="py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <h2 id="practices-h" className="h2">Practices</h2>
          <FeatureList items={practices} columns={3} />
        </div>
      </section>
      <section aria-labelledby="roles-h" className="border-t border-line bg-mist-50 py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <div>
            <h2 id="roles-h" className="h2">Every role on the care team</h2>
            <p className="mt-4 max-w-[38ch] text-[17px] leading-relaxed text-body">Each role sees only what its job needs, so the chart stays focused and patient data stays protected.</p>
          </div>
          <FeatureList items={roles} />
        </div>
      </section>
      <section aria-labelledby="partners-h" className="py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <div>
            <h2 id="partners-h" className="h2">Partner programs</h2>
            <p className="mt-4 max-w-[38ch] text-[17px] leading-relaxed text-body">Organizations that care for the same patients work in the same record as the practice, each limited to their own patients.</p>
          </div>
          <FeatureList items={partners} />
        </div>
      </section>
      <section aria-labelledby="guides-h" className="border-t border-line bg-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <h2 id="guides-h" className="h2">New to chronic care management?</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["/what-is-chronic-care-management", "What is chronic care management?", "Who qualifies and what a practice must provide."],
              ["/ccm-billing", "CCM billing and CPT codes", "Each code, the minutes it needs and the rules between them."],
              ["/ccm-patient-consent", "CCM patient consent", "What to tell patients and what to document."],
              ["/ccm-care-plan", "CCM care plan requirements", "What goes in the plan and how to keep it current."],
            ].map(([href, label, text]) => (
              <li key={href}>
                <Link href={href} className="card card-hover block h-full p-5">
                  <span className="text-[16px] font-semibold text-ink">{label}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-body">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Faq items={faqs} title="Questions practices ask" />
      <CtaBand />
    </>
  );
}
