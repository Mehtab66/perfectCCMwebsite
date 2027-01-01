import Link from "next/link";
import Image from "next/image";
import { CptTable, CtaBand, Faq, Icon, IntegrationGrid, screens, RelatedLinks } from "@/components/Blocks";
import { related } from "@/lib/related";
import { JsonLd, faqPage, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Chronic Care Management Software for Practices | Perfect CCM",
    description:
      "Chronic care management software for medical practices: enrollment, care plans, CCM time tracking, billing review and Medicare claim files in one place.",
    path: "/",
  }),
  title: { absolute: "Chronic Care Management Software for Practices | Perfect CCM" },
};

const headline = ["Run your CCM program", "without the spreadsheets."];

// The strip under the hero. Keep in step with lib/integrations.ts: only what works today goes in "available".
const worksWith = {
  available: ["Twilio calling", "Google Calendar and Meet", "CMS-1500 and 837P claim files"],
  progress: ["eClinicalWorks", "athenahealth", "Epic", "RingCentral"],
};

// Real panels cut from the app, shown as a grid of tiles.
const tiles = {
  caseload: { src: "/screens/tile-caseload.webp", w: 1408, h: 672, alt: "My caseload in Perfect CCM: each patient's CCM minutes this month against 20, with last and next call" },
  progress: { src: "/screens/tile-progress.webp", w: 862, h: 672, alt: "CCM progress card: how many patients met the 20-minute requirement, are in progress or not started" },
  calllist: { src: "/screens/tile-calllist.webp", w: 1808, h: 666, alt: "Daily call list with overdue patients first, their CCM minutes this month and a Call button" },
  timelog: { src: "/screens/tile-timelog.webp", w: 1676, h: 926, alt: "Patient Time tab: 23 of 20 qualifying minutes this month with each logged activity, staff member and minutes" },
  billing: { src: "/screens/tile-billing.webp", w: 956, h: 1126, alt: "Billing review list showing each patient's qualifying minutes for the month" },
};

const steps = [
  { title: "Enroll", text: "Eligibility checked, consent recorded with the date and who took it." },
  { title: "Plan", text: "Goals and interventions for each condition, approved by the provider." },
  { title: "Log time", text: "Calls and reviews logged as they happen. Totals update live." },
  { title: "Review", text: "Codes suggested from the minutes. Missing items shown per patient." },
  { title: "Claim", text: "CMS-1500 and 837P built for every approved month." },
];

const more = [
  { icon: "consent", title: "Enrollment and consent", text: "Eligibility review, verbal or written consent with the date and who took it, and a pending queue." },
  { icon: "plan", title: "Care plans", text: "Problem-based goals and interventions, drafted by staff and approved by the provider." },
  { icon: "layers", title: "Complex CCM", text: "Medical decision making notes for 99487 and 99489, kept with the month." },
  { icon: "pulse", title: "Discharge follow-up", text: "Hospital and ER discharges flagged, with a review step before anyone leaves the program." },
  { icon: "inbox", title: "Referrals and requests", text: "Outside referrals and patient requests tracked until they are closed." },
  { icon: "building", title: "Partner programs", text: "Home health, home care, palliative and skilled nursing partners in the same record." },
  { icon: "calendar", title: "Calendar and meetings", text: "Appointments, callbacks and tasks on one calendar, with Google Meet for team meetings." },
  { icon: "users", title: "Eight roles", text: "Coordinators, providers, reviewers, billing, managers, partners and admins each see their part." },
];

const aiPoints = [
  { icon: "video", title: "Team video calls", text: "Up to 6 people, screen sharing, backgrounds and in-call chat. Nothing to install." },
  { icon: "spark", title: "Transcript and summary", text: "Who said what, the decisions made and action items under each person's name." },
  { icon: "plan", title: "Tidy notes with AI", text: "Rough call notes become a clear chart note. Nothing is saved until you press Save." },
  { icon: "pulse", title: "Chart summary and goals", text: "A bullet summary of the last 90 days, and goal ideas for a draft care plan." },
];

const faqs = [
  { q: "What is chronic care management software?", a: "Chronic care management (CCM) software helps a medical practice run the monthly care management service Medicare pays for. It records patient consent, keeps a comprehensive care plan, tracks the clinical staff time spent each calendar month and turns that time into a claim with the right CPT codes." },
  { q: "Does Perfect CCM integrate with eClinicalWorks (eCW) or my EHR?", a: "Connections for eClinicalWorks (eCW), athenahealth and Epic are in progress. Each will send approved care plans to the physician's chart. Until then, the care team runs CCM in Perfect CCM as usual. For any other EHR, ask us to confirm your EHR and version." },
  { q: "Which phone systems does it work with?", a: "Patient calls go through Twilio today, with RingCentral calling in progress, and each call's outcome and length are saved to the chart. Colleagues can also message, call and video call each other inside Perfect CCM. If your practice uses a different phone system, ask us about it." },
  { q: "Does Perfect CCM use AI?", a: "Yes, once an administrator turns it on. AI can tidy rough call notes into a chart note, summarize a patient's last 90 days and suggest goals for a draft care plan, with names and IDs removed before anything is sent. Team voice and video calls get a transcript and a short summary with action items, which only the people on the call can read." },
  { q: "Which CCM codes does Perfect CCM support?", a: "All six: 99490 and add-on 99439 for clinical staff time, 99491 and add-on 99437 for time the billing practitioner spends personally, and 99487 and add-on 99489 for complex CCM. Codes are suggested from the minutes, and a billing specialist approves every claim." },
  { q: "Can Perfect CCM send claims to Medicare?", a: "Perfect CCM builds a validated CMS-1500 PDF and an 837P file for every approved month. Your team uploads the 837P to your clearinghouse or payer portal, or mails the CMS-1500. Payments, adjustments, denials and secondary claims are then tracked in Perfect CCM." },
  { q: "How long does it take to get started?", a: "Most of the setup is adding your providers, payers and fee schedule, then registering patients. Request a demo and we'll walk you through it with your own workflow." },
];

const softwareApp = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Chronic care management software",
  operatingSystem: "Web browser",
  url: site.url,
  image: `${site.url}${screens.dashboard.src}`,
  screenshot: Object.values(screens).map((item) => ({ "@type": "ImageObject", url: `${site.url}${item.src}`, caption: item.alt })),
  description: site.description,
  featureList: ["CCM time tracking", "Daily call list", "Care plans", "Billing review", "CMS-1500 and 837P claims", "Twilio calling", "Video calls", "AI call transcripts and summaries", "AI note help", "Google Calendar and Meet", "19 program reports", "Audit log"],
  audience: { "@type": "Audience", audienceType: "Medical practices, care coordinators, providers and medical billing teams" },
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function Home() {
  return (
    <>
      <JsonLd data={softwareApp} />
      <JsonLd data={faqPage(faqs)} />

      {/* Hero: the app's mint, words rise in, then the dashboard settles into place */}
      <section className="relative overflow-hidden bg-gradient-to-b from-leaf via-leaf to-mist-50 pb-[220px] sm:pb-[320px] lg:pb-[380px]">
        <div className="anim-glow pointer-events-none absolute left-1/2 top-[48%] h-[560px] w-[1100px] rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(20,163,139,.16),transparent_70%)]" aria-hidden="true" />
        <div className="wrap relative pt-14 text-center sm:pt-20">
          <p className="anim-rise mx-auto inline-flex items-center gap-2 rounded-full border border-leaf-line bg-white px-3 py-1.5 text-[13.5px] font-medium text-leaf-ink shadow-[0_1px_2px_rgba(16,24,40,.05)]">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            Medicare chronic care management, start to finish
          </p>
          <h1 className="mx-auto mt-7 max-w-[15ch] text-[40px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink [text-wrap:balance] sm:max-w-none sm:text-[62px] lg:text-[70px]">
            {headline[0].split(" ").map((word, index) => (
              <span key={`a${index}`} className="word" style={{ animationDelay: `${index * 0.07}s` }}>{word}&nbsp;</span>
            ))}
            <br className="hidden sm:block" />
            {headline[1].split(" ").map((word, index) => (
              <span key={`b${index}`} className="word text-teal-darker" style={{ animationDelay: `${0.3 + index * 0.07}s` }}>{word}&nbsp;</span>
            ))}
          </h1>
          <p className="anim-rise mx-auto mt-6 max-w-[56ch] text-[18px] leading-relaxed text-body sm:text-[19px]" style={{ animationDelay: ".5s" }}>
            Chronic care management software that keeps call lists, care plans and CCM minutes in one record. Codes are suggested and claims built at month end.
          </p>
          <div className="anim-rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: ".65s" }}>
            <Link href="/demo" className="btn btn-primary">Request a demo</Link>
            <Link href="/product-tour" className="btn btn-ghost">Take the product tour</Link>
          </div>
        </div>
      </section>
      <div className="wrap relative -mt-[190px] sm:-mt-[290px] lg:-mt-[350px]">
        <div className="anim-stage mx-auto max-w-[1120px] rounded-[20px] border border-leaf-line bg-white p-1.5 shadow-[0_1px_3px_rgba(16,24,40,.06),0_40px_80px_-32px_rgba(16,24,40,.28)] sm:p-2">
          <Image src={screens.dashboard.src} width={screens.dashboard.w} height={screens.dashboard.h} alt={screens.dashboard.alt} preload fetchPriority="high" sizes="(min-width: 1160px) 1120px, 100vw" className="block h-auto w-full rounded-[14px]" />
        </div>
      </div>

      {/* Works with */}
      <section aria-labelledby="works-h" className="pb-4 pt-16 sm:pt-20">
        <h2 id="works-h" className="text-center text-[14.5px] font-medium text-muted">Connections</h2>
        <div className="wrap mt-6 grid gap-6 text-center md:grid-cols-2 md:gap-10">
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold text-leaf-ink">Available now</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2">
              {worksWith.available.map((name) => <li key={name} className="text-[19px] font-semibold tracking-tight text-ink">{name}</li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold text-muted">In progress</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2">
              {worksWith.progress.map((name) => <li key={name} className="text-[19px] font-semibold tracking-tight text-muted">{name}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-center text-[14.5px] text-body"><Link href="/integrations" className="link">See what each connection does</Link></p>
      </section>

      {/* Bento of real app panels */}
      <section aria-labelledby="bento-h" className="py-20 sm:py-28">
        <div className="wrap">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 id="bento-h" className="h2">Everything about the CCM month, in one record</h2>
            <p className="lede mt-4">These are real screens from Perfect CCM, not mockups.</p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            <Tile className="lg:col-span-2" title="Every patient's minutes, at a glance" text="The caseload shows how far each patient is toward 20 minutes this month, with the last and next call." image={tiles.caseload} />
            <Tile title="Know who still needs time" text="Patients are grouped by whether they met the requirement, are in progress or haven't started." image={tiles.progress} />
            <Tile title="Ready for billing review" text="At month end every patient's minutes are lined up for review, with codes suggested from the time." image={tiles.billing} tall />
            <Tile className="lg:col-span-2" title="Time logged against the activity" text="Calls, medication reviews and plan updates add up to the month's qualifying minutes." image={tiles.timelog} />
            <Tile className="lg:col-span-2" title="A call list that puts overdue patients first" text="Call from the list, log the outcome and reschedule in one step." image={tiles.calllist} />
            <div className="reveal flex flex-col justify-between overflow-hidden rounded-[22px] border border-teal-200 bg-[linear-gradient(160deg,#e3f4f1_0%,#ffffff_75%)] p-7">
              <div>
                <h3 className="text-[20px] font-semibold tracking-tight text-ink">Connected to the tools you already use</h3>
                <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-body">Patient calls through Twilio today. Connections for eClinicalWorks, athenahealth, Epic and RingCentral are in progress.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-2.5">
                {[["ehr", "eClinicalWorks", "/integrations/eclinicalworks"], ["ehr", "athenahealth", "/integrations/athenahealth"], ["ehr", "Epic", "/integrations/epic"], ["phone", "Twilio", "/integrations/twilio"], ["phone", "RingCentral", "/integrations/ringcentral"], ["claim", "837P claims", "/ccm-billing"]].map(([icon, label, href]) => (
                  <Link key={label} href={href} className="flex items-center gap-2.5 rounded-xl border border-leaf-line bg-white px-3 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-teal-200">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-teal-100 text-teal-darker"><Icon name={icon} size={15} /></span>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI and video calls */}
      <section aria-labelledby="ai-h" className="border-y border-leaf-line bg-[linear-gradient(180deg,#f5f7f8_0%,#eef5f3_100%)] py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <h2 id="ai-h" className="h2">Video calls and AI that writes the notes</h2>
            <p className="lede mt-4">Huddle with the care team on video, then get the transcript and a summary with who agreed to do what. AI also tidies call notes and drafts care plan goals.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {aiPoints.map((point) => (
                <li key={point.title} className="card p-4">
                  <span className="flex items-center gap-2.5 text-[15.5px] font-semibold text-ink"><span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-darker"><Icon name={point.icon} size={16} /></span>{point.title}</span>
                  <p className="mt-2 text-[14px] leading-relaxed text-body">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <CallSummary />
        </div>
      </section>

      {/* The month as a stepper */}
      <section aria-labelledby="steps-h" className="py-20 sm:py-24">
        <div className="wrap">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="steps-h" className="h2">How a CCM month runs</h2>
              <p className="lede mt-4">The same five steps for every patient, every calendar month.</p>
            </div>
            <Link href="/features" className="btn btn-ghost">See all features</Link>
          </div>
          <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="reveal-fill absolute left-[10%] right-[10%] top-[27px] hidden h-[2px] bg-teal-300 lg:block" aria-hidden="true" />
            {steps.map((step, index) => (
              <li key={step.title} className="reveal card relative p-5" style={{ animationDelay: `${index * 0.05}s` }}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-[15px] font-semibold text-white ring-4 ring-white">{index + 1}</span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CPT codes */}
      <section aria-labelledby="codes-h" className="pb-20 pt-4 sm:pb-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="reveal max-w-2xl">
              <h2 id="codes-h" className="h2">The right CCM code for the minutes you spent</h2>
              <p className="lede mt-4">Time adds up per patient for the calendar month. Perfect CCM picks the base code and add-on units that match, and a person approves each claim.</p>
            </div>
            <Link href="/ccm-billing" className="btn btn-ghost">Read the CCM billing guide</Link>
          </div>
          <div className="mt-12"><CptTable /></div>
          <p className="mt-5 text-[13px] text-muted">CPT is a registered trademark of the American Medical Association.</p>
        </div>
      </section>

      {/* Integrations */}
      <section aria-labelledby="int-h" className="bg-mist-50 py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="reveal max-w-2xl">
              <h2 id="int-h" className="h2">Connects to your phones, calendar and claims</h2>
              <p className="lede mt-4">Twilio calling, Google Calendar and Meet, and claim files for your clearinghouse work today. EHR connections for eClinicalWorks, athenahealth and Epic are in progress.</p>
            </div>
            <Link href="/integrations" className="btn btn-ghost">All integrations</Link>
          </div>
          <div className="mt-12"><IntegrationGrid /></div>
        </div>
      </section>

      {/* Everything else */}
      <section aria-labelledby="more-h" className="py-20 sm:py-28">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <h2 id="more-h" className="h2">Everything else a CCM program needs</h2>
            <p className="lede mt-4">The day-to-day pieces that usually live in spreadsheets, sticky notes and inboxes.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((item) => (
              <li key={item.title} className="reveal card card-hover p-6">
                <span className="card-icon"><Icon name={item.icon} size={21} /></span>
                <h3 className="mt-5 text-[16.5px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedLinks title="Plan your CCM program" className="border-t border-line" items={[related.calculator, related.pricing, related.whoWeServe, related.guides, related.security, related.about]} />
      <div className="border-t border-line bg-mist-50">
        <Faq items={faqs} />
      </div>
      <div className="bg-mist-50 pt-2">
        <CtaBand />
      </div>
    </>
  );
}

function Tile({ title, text, image, className = "", tall = false }: { title: string; text: string; image: { src: string; w: number; h: number; alt: string }; className?: string; tall?: boolean }) {
  return (
    <article className={`reveal group flex flex-col overflow-hidden rounded-[22px] border border-leaf-line bg-leaf ${className}`}>
      <div className="p-7 pb-0">
        <h3 className="text-[20px] font-semibold tracking-tight text-ink">{title}</h3>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-body">{text}</p>
      </div>
      <div className={`mt-6 flex flex-1 items-end pl-7 ${tall ? "" : "pr-7"}`}>
        <Image src={image.src} width={image.w} height={image.h} alt={image.alt} sizes="(min-width: 1024px) 50vw, 100vw" className={`block h-auto w-full rounded-t-[12px] border border-b-0 border-leaf-line shadow-[0_-8px_30px_-12px_rgba(16,24,40,.18)] transition-transform duration-500 group-hover:-translate-y-1 ${tall ? "rounded-tr-none border-r-0" : ""}`} />
      </div>
    </article>
  );
}

// A call summary laid out the way the app's Calls page shows it.
function CallSummary() {
  const actions = [
    { who: "Casey Morgan", what: "Call Robert Hale about his new inhaler before Friday" },
    { who: "Dr. Lena Ortiz", what: "Review and approve Elena Vasquez's updated care plan" },
    { who: "Sam Patel", what: "Send the home health referral for Walter Brooks" },
  ];
  return (
    <figure className="reveal rounded-[22px] border border-leaf-line bg-white p-2 shadow-[0_1px_3px_rgba(16,24,40,.06),0_30px_60px_-30px_rgba(16,24,40,.25)]">
      <div className="flex items-center gap-2 rounded-t-[16px] bg-[#fdecec] px-4 py-2.5 text-[13px] font-medium text-[#b42318]">
        <span className="h-2 w-2 rounded-full bg-[#d92d20]" aria-hidden="true" />This call is recorded for an AI summary
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[17px] font-semibold text-ink">Weekly care team huddle</p>
            <p className="text-[13.5px] text-muted">Video call with 3 people, 14 minutes</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-[12.5px] font-semibold text-teal-darker"><Icon name="spark" size={13} />AI summary</span>
        </div>
        <p className="mt-5 text-[14.5px] leading-relaxed text-body">The team reviewed patients short of 20 minutes this month. Robert Hale missed two calls after an inhaler change, Elena Vasquez&apos;s care plan needs a provider update, and Walter Brooks is ready for home health.</p>
        <p className="mt-5 text-[13px] font-semibold text-ink">Action items</p>
        <ul className="mt-2 divide-y divide-leaf-line rounded-xl border border-leaf-line bg-[#f7fbfa]">
          {actions.map((item) => (
            <li key={item.who} className="flex gap-3 px-4 py-3 text-[14px]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-teal-300 bg-white text-teal-darker"><Icon name="check" size={12} /></span>
              <span><span className="font-semibold text-ink">{item.who}</span><span className="text-body">: {item.what}</span></span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13px] font-semibold text-ink">Transcript</p>
        <div className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-body">
          <p><span className="font-semibold text-ink">Casey Morgan:</span> Robert hasn&apos;t picked up since the inhaler switch.</p>
          <p><span className="font-semibold text-ink">Dr. Lena Ortiz:</span> Try him before Friday, I want to hear how he&apos;s breathing.</p>
        </div>
        <figcaption className="sr-only">Example AI call summary in Perfect CCM with action items and a transcript</figcaption>
      </div>
    </figure>
  );
}
