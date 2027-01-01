import Link from "next/link";
import { CtaBand, FeatureList, PageIntro, Shot, RelatedLinks } from "@/components/Blocks";
import { related } from "@/lib/related";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CCM Software Features: Time, Care Plans and Claims",
  description:
    "Every Perfect CCM feature: call lists, consent, care plans, time tracking, billing review for CCM, APCM and TCM, CMS-1500 and 837P claims and audit packs.",
  path: "/features",
  keywords: ["CCM time tracking software", "care plan software", "CCM billing review", "CMS-1500 software", "837P file", "secondary insurance claims"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Features", path: "/features" }];

const groups = [
  {
    id: "care",
    screen: "today" as const,
    title: "Care coordination",
    text: "The daily work of a CCM program: knowing who to call, calling them and keeping the plan current.",
    items: [
      { icon: "queue", title: "Daily work queue", text: "A ranked list for each coordinator: patients due for outreach, months short of 20 minutes, care plans due for review and new discharges." },
      { icon: "consent", title: "Enrollment and consent", text: "Register patients, record eligible chronic conditions and store consent with the date, method and the staff member who took it." },
      { icon: "plan", title: "Comprehensive care plans", text: "Goals, symptoms, interventions and medications for each condition. Each practice chooses who writes plans and whether a doctor must approve them, edits during review are tracked, and every version is kept." },
      { icon: "discharge", title: "Discharge follow-up", text: "Hospital and emergency discharges appear as tasks so the team can reach the patient quickly after a transition of care." },
      { icon: "phone", title: "Calling from the chart", text: "Call patients from their record. The call's duration and your notes are saved to the chart, ready to log toward the month's minutes." },
      { icon: "calendar", title: "Team meetings and calls", text: "Schedule care team meetings and calls from Perfect CCM, linked to your Google calendar." },
    ],
  },
  {
    id: "time",
    screen: "time" as const,
    title: "Time tracking",
    text: "Qualifying time is what Medicare pays for, so Perfect CCM makes it quick to log and hard to lose.",
    items: [
      { icon: "clock", title: "Time per activity", text: "Log minutes against an activity type, such as a phone call, medication reconciliation or care plan update, with a short note." },
      { icon: "users", title: "Staff and provider time", text: "Clinical staff time counts toward 99490 and 99487. A doctor linked to their provider record logs their own time for 99491." },
      { icon: "report", title: "Running monthly totals", text: "Every patient shows minutes so far this calendar month against the 20, 40 and 60 minute marks, so short months are caught early." },
    ],
  },
  {
    id: "billing",
    screen: "billing" as const,
    title: "Billing and claims",
    text: "From an approved month to a tracked payment, without re-typing the patient into a billing system.",
    items: [
      { icon: "dollar", title: "Monthly billing review", text: "Perfect CCM suggests CPT codes and units from the minutes logged. A billing specialist approves, adjusts or holds each patient-month." },
      { icon: "claim", title: "CMS-1500 and 837P", text: "Each approved month becomes a CMS-1500 (02/12) PDF and an ANSI X12 837P file, checked before it leaves: NPI, member ID, ICD-10 codes and payer ID." },
      { icon: "plan", title: "ICD-10 diagnosis coding", text: "Search ICD-10-CM codes by name or code and keep them in the order they should appear on the claim." },
      { icon: "dollar", title: "Payments and adjustments", text: "Post what the payer paid on each line with CARC adjustment codes, from the EOB or the remittance advice." },
      { icon: "users", title: "Secondary insurance", text: "When Medicare has paid, bill the patient's secondary insurance in one step with the primary payment already on the claim." },
      { icon: "report", title: "APCM and transitional care", text: "Bill a patient's month as CCM by time or as advanced primary care management (G0556 to G0558), and review transitional care months alongside them." },
      { icon: "audit", title: "Audit pack", text: "Download one PDF for a billed patient-month with the consent, care plan, time, calls, notes, codes, claim and audit trail behind it." },
      { icon: "dollar", title: "Revenue finder", text: "Choose a patient list file on your device to see how many patients qualify for care management and what it could be worth. The file is processed in your browser and isn't sent to Perfect CCM." },
      { icon: "audit", title: "Corrections and voids", text: "Send a corrected or voided claim with the payer's claim number, keeping the original and its history." },
    ],
  },
  {
    id: "oversight",
    screen: "manager" as const,
    title: "Oversight",
    text: "Managers see how the program is doing without asking anyone for a spreadsheet.",
    items: [
      { icon: "report", title: "Program reports", text: "19 ready-made reports covering enrollment, minutes, billing, denials and outcomes." },
      { icon: "audit", title: "Audit log", text: "A record of every view and change, with who did it and when, on every page." },
      { icon: "lock", title: "Role-based access", text: "Coordinators, providers, billing specialists, managers, reviewers and partners each see only what their job needs." },
      { icon: "report", title: "Exports", text: "Run a report, save it as a favourite and download it as a PDF or Excel file." },
      { icon: "users", title: "Guided page tours", text: "Each screen has a short tour, so new staff learn the system without a training manual." },
    ],
  },
  {
    id: "team",
    screen: "calendar" as const,
    title: "Team and partners",
    text: "Everyone who touches the patient works from the same record, inside the practice and out.",
    items: [
      { icon: "phone", title: "Messages and voice calls", text: "Message or call a colleague from inside Perfect CCM, with phone and desktop alerts. Calls run in the browser, with nothing to install." },
      { icon: "video", title: "Video calls", text: "Up to 6 people on one call, with screen sharing, raised hands, in-call chat and background blur." },
      { icon: "spark", title: "AI call summaries", text: "After a team call, AI writes a transcript and a short summary with action items. Everyone sees that the call is recorded, and only the people on it can read the summary." },
      { icon: "plan", title: "AI help for notes", text: "Tidy rough notes into a chart note, summarize a patient's last 90 days or get goal ideas for a care plan. Off until an administrator turns it on." },
      { icon: "calendar", title: "Calendar", text: "Appointments, callbacks, tasks, suggested outreach and meetings on one day, week or month view." },
      { icon: "users", title: "Partner programs", text: "Home health, home care, palliative and skilled nursing partners enroll and follow their patients in the same system." },
      { icon: "plan", title: "Referrals and requests", text: "Track outside referrals and patient requests from opened to closed, with who is waiting on whom." },
      { icon: "ehr", title: "EHR connection (in progress)", text: "Connections that send approved care plans to the physician's EHR are in progress for eClinicalWorks (eCW), athenahealth and Epic." },
      { icon: "claim", title: "Patient documents", text: "Documents stay attached to the patient record, and only the people allowed to see the patient can open them." },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro
        crumbs={crumbs}
        title="Chronic care management features for the whole care team"
        actions={<><Link href="/demo" className="btn btn-primary">Request a demo</Link><Link href="/ccm-billing" className="btn btn-ghost">CCM billing guide</Link></>}
      >
        <p>Perfect CCM covers the full CCM cycle: enrolling patients, coordinating care, logging qualifying time and billing the month. Here is what each part does.</p>
      </PageIntro>
      <nav aria-label="On this page" className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur">
        {/* On small screens the sections continue sideways; the fade on the right shows there is more. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent lg:hidden" />
        <ul className="wrap flex gap-2 overflow-x-auto py-2.5 pr-12 lg:pr-0">
          {groups.map((group) => (
            <li key={group.id}>
              <a href={`#${group.id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold text-body hover:bg-teal-50 hover:text-teal-darker">{group.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((group, index) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-h`} className={`scroll-mt-32 py-16 sm:py-24 ${index % 2 ? "bg-mist-50" : ""}`}>
          <div className="wrap">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
              <div className={index % 2 ? "lg:order-2" : ""}>
                <h2 id={`${group.id}-h`} className="h2">{group.title}</h2>
                <p className="lede mt-4">{group.text}</p>
              </div>
              <Shot screen={group.screen} className={index % 2 ? "lg:order-1" : ""} />
            </div>
            <div className="mt-12"><FeatureList items={group.items} columns={3} /></div>
          </div>
        </section>
      ))}
      <RelatedLinks title="Next steps" className="border-t border-line" items={[related.tour, related.pricing, related.calculator, related.whoWeServe, related.integrations, related.security]} />
      <CtaBand />
    </>
  );
}
