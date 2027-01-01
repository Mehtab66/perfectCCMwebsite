import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { guideDates, reviewer, team } from "@/lib/editorial";
import { relatedGuides, site } from "@/lib/site";
import { sources, sourcesChecked, type SourceId } from "@/lib/sources";

// ---------- Small icons (line style, same family as the app's lucide icons) ----------

const paths: Record<string, string> = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z",
  ehr: "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5ZM8 8h8M8 12h8M8 16h5",
  calendar: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM4 10h16M8 3v4M16 3v4",
  claim: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v5h5M9 13h6M9 17h6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  chat: "M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 3V6a1 1 0 0 1 1-1Z",
  export: "M12 3v12M7 10l5 5 5-5M5 21h14",
  check: "M5 12l4 4 10-10",
  consent: "M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z",
  plan: "M9 5h6M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1ZM8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2M9 12h6M9 16h4",
  layers: "M12 3l9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5",
  pulse: "M3 12h4l3-7 4 14 3-7h4",
  inbox: "M4 13h4l2 3h4l2-3h4M5 5h14l1 8v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5l1-8Z",
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a1 1 0 0 1 1 1v11M3 21h18M8 7h4M8 11h4M8 15h4",
  video: "M4 7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM16 10l5-3v10l-5-3",
  spark: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z",
  report: "M5 21V10M12 21V4M19 21v-7",
  users: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 19v-1a4 4 0 0 0-3-3.9M15.5 3.2a3.5 3.5 0 0 1 0 6.6",
};

export function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] ?? paths.check} />
    </svg>
  );
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16.5px] leading-snug text-body">
          <span className="mt-0.5 grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-teal-100 text-teal-darker">
            <Icon name="check" size={13} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// ---------- Product screenshots ----------

export const screens = {
  dashboard: { src: "/screens/coordinator-dashboard.webp", w: 2000, h: 1651, alt: "Perfect CCM care coordinator dashboard showing each patient's CCM minutes this month against the 20-minute target" },
  today: { src: "/screens/daily-call-list.webp", w: 1800, h: 1216, alt: "Daily call list in Perfect CCM with overdue patients first and each patient's CCM minutes this month" },
  time: { src: "/screens/patient-time-log.webp", w: 1800, h: 1444, alt: "Patient chart Time tab in Perfect CCM: 23 of 20 qualifying minutes this month with each logged activity" },
  billing: { src: "/screens/billing-review.webp", w: 1800, h: 1336, alt: "Billing review in Perfect CCM listing each patient's qualifying minutes and the items blocking billing" },
  manager: { src: "/screens/manager-dashboard.webp", w: 1800, h: 1718, alt: "CCM manager dashboard in Perfect CCM with enrollment, follow-up queues, coordinator caseload and program mix" },
  calendar: { src: "/screens/calendar.webp", w: 1800, h: 1295, alt: "Perfect CCM calendar showing appointments, callbacks and tasks for the month" },
  reports: { src: "/screens/reports.webp", w: 1800, h: 1155, alt: "Perfect CCM reports page for running CCM completion and billing reports" },
} as const;

export function Shot({ screen, priority = false, className = "", sizes = "(min-width: 1024px) 60vw, 100vw" }: { screen: keyof typeof screens; priority?: boolean; className?: string; sizes?: string }) {
  const item = screens[screen];
  return (
    <figure className={`shot ${className}`}>
      <div className="shot-bar" aria-hidden="true"><i /><i /><i /></div>
      <Image src={item.src} width={item.w} height={item.h} alt={item.alt} preload={priority} sizes={sizes} className="block h-auto w-full" />
    </figure>
  );
}

// ---------- Page header for inner pages ----------

function Breadcrumbs({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[14px] text-muted">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true" className="text-faint">/</span> : null}
            {index < crumbs.length - 1 ? (
              <Link href={crumb.path} className="hover:text-ink">{crumb.name}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-teal-darker">{crumb.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Inner page header: the app's mint, no entrance animation, so moving between pages feels instant.
export function PageIntro({ crumbs, title, children, actions, aside }: { crumbs: { name: string; path: string }[]; title: string; children: ReactNode; actions?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-b border-leaf-line bg-gradient-to-b from-leaf to-mist-50">
      <div className={`wrap grid gap-12 pb-14 pt-10 sm:pb-20 sm:pt-14 ${aside ? "lg:grid-cols-[1.1fr_1fr] lg:items-center" : ""}`}>
        <div>
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mt-6 max-w-[20ch] text-[36px] font-semibold leading-[1.1] tracking-[-0.028em] text-ink [text-wrap:balance] sm:text-[50px]">{title}</h1>
          <div className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-body">{children}</div>
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {aside ? <div>{aside}</div> : null}
      </div>
    </section>
  );
}

// ---------- CPT codes ----------

// The six CCM codes grouped the way they are billed: a base code and the add-on that extends it.
export const cptFamilies = [
  {
    name: "Non-complex CCM",
    who: "Clinical staff time, directed by the billing practitioner",
    color: "bg-teal",
    base: { code: "99490", time: "First 20 minutes", minutes: 20 },
    addon: { code: "99439", time: "Each additional 20 minutes", minutes: 20 },
  },
  {
    name: "Practitioner CCM",
    who: "Time the physician or other qualified practitioner spends personally",
    color: "bg-teal",
    base: { code: "99491", time: "First 30 minutes", minutes: 30 },
    addon: { code: "99437", time: "Each additional 30 minutes", minutes: 30 },
  },
  {
    name: "Complex CCM",
    who: "Clinical staff time, with moderate or high complexity medical decision making",
    color: "bg-teal",
    base: { code: "99487", time: "First 60 minutes", minutes: 60 },
    addon: { code: "99489", time: "Each additional 30 minutes", minutes: 30 },
  },
] as const;

export function CptTable() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {cptFamilies.map((family) => (
        <article key={family.name} className="reveal card p-6">
          <div className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 rounded-full ${family.color}`} aria-hidden="true" />
            <h3 className="h3">{family.name}</h3>
          </div>
          <p className="mt-1.5 min-h-[44px] text-[14.5px] leading-snug text-muted">{family.who}</p>
          <dl className="mt-5 divide-y divide-leaf-line rounded-2xl border border-leaf-line bg-white">
            {[family.base, family.addon].map((row, index) => (
              <div key={row.code} className="flex items-center gap-4 px-4 py-3.5">
                <dt className="w-[78px] shrink-0">
                  <span className={`cpt ${index ? "cpt-addon" : ""}`}><span className="sr-only">CPT </span>{index ? "+" : ""}{row.code}</span>
                </dt>
                <dd className="text-[15px] leading-snug">
                  <span className="block font-semibold text-ink">{row.time}</span>
                  <span className="block text-[13px] text-muted">{index ? "Add-on code" : "Base code"}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex h-2 gap-1" aria-hidden="true">
            <span className={`reveal-fill rounded-full ${family.color}`} style={{ flex: family.base.minutes }} />
            <span className={`rounded-full opacity-40 ${family.color}`} style={{ flex: family.addon.minutes }} />
            <span className={`rounded-full opacity-20 ${family.color}`} style={{ flex: family.addon.minutes }} />
          </div>
        </article>
      ))}
    </div>
  );
}

// ---------- Integrations ----------

export const integrations = [
  { icon: "ehr", name: "EHR connections (in progress)", text: "Connections that send approved care plans to the physician's EHR are being built for eClinicalWorks, athenahealth and Epic.", works: ["eClinicalWorks: in progress", "athenahealth: in progress", "Epic: in progress", "Other EHRs: ask us"] },
  { icon: "phone", name: "Phone: Twilio now, RingCentral in progress", text: "Call patients from their chart. The call, its outcome and its length are saved to the record. Phone time is kept apart from qualifying CCM time.", works: ["Twilio Voice: available", "RingCentral: in progress", "Another phone system? Ask us"] },
  { icon: "video", name: "Video calls with AI summaries", text: "Voice and video calls between colleagues, up to 6 people, with screen sharing. Afterwards AI writes a summary with decisions and action items.", works: ["Up to 6 on video", "Screen sharing", "AI transcript and summary"] },
  { icon: "spark", name: "AI help for notes and care plans", text: "Tidy rough call notes into a chart note, summarize a patient's last 90 days and get goal ideas for a draft care plan. Names and IDs are removed first.", works: ["Tidy notes", "Chart summary", "Care plan goals"] },
  { icon: "calendar", name: "Google Calendar and Meet", text: "Each person connects their Google account. Team meetings are created on their calendar with a Meet link and the invites sent from Google.", works: ["Google Calendar", "Google Meet", "Google Workspace or Gmail"] },
  { icon: "claim", name: "Claims: CMS-1500 and 837P", text: "Perfect CCM prepares a CMS-1500 PDF and an ANSI X12 837P file for every approved month. Your team submits them through your clearinghouse or payer portal.", works: ["CMS-1500 (02/12)", "837P 005010X222A1", "Secondary claims"] },
  { icon: "search", name: "ICD-10-CM code search", text: "Search diagnosis codes by name or code while building the care plan and claim. Only the search words leave Perfect CCM, never patient data.", works: ["NLM Clinical Tables", "Yearly CMS code updates"] },
  { icon: "chat", name: "Messages and alerts", text: "Message a colleague from any screen. Calls and messages reach them on phone or desktop, even when the app is in the background.", works: ["Works in the browser", "Phone and desktop alerts"] },
  { icon: "report", name: "Reports: PDF and Excel", text: "19 ready-made reports on enrollment, minutes, billing and denials. Save favourites and download any report as a PDF or Excel file.", works: ["19 reports", "PDF", "Excel (XLSX)"] },
];

export function IntegrationGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {integrations.slice(0, limit).map((item) => (
        <article key={item.name} className="reveal card card-hover flex flex-col p-6">
          <span className="card-icon"><Icon name={item.icon} /></span>
          <h3 className="h3 mt-5">{item.name}</h3>
          <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-body">{item.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.works.map((name) => (
              <li key={name} className="rounded-md border border-leaf-line bg-white px-2.5 py-1 text-[12.5px] font-medium text-leaf-ink">{name}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

// ---------- Long guides ----------

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="card sticky top-24 p-5">
      <p className="text-[14px] font-semibold text-ink">On this page</p>
      <ol className="mt-3 space-y-0.5">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="block rounded-lg px-2.5 py-2 text-[15px] leading-snug text-body hover:bg-teal-50 hover:text-teal-darker">{item.label}</a>
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-xl border border-leaf-line bg-white p-4">
        <p className="text-[15px] font-semibold text-ink">See it in Perfect CCM</p>
        <p className="mt-1 text-[14px] text-body">A 30-minute walkthrough of your workflow with a sample patient.</p>
        <Link href="/demo" className="btn btn-primary btn-sm mt-3 w-full">Request a demo</Link>
      </div>
    </nav>
  );
}

// ---------- CTA and FAQ ----------

export function CtaBand({ title = "See your practice's workflow with a sample patient", text = "In a 30-minute call we enroll a sample patient, log time, review the month and build the claim." }: { title?: string; text?: string }) {
  return (
    <section className="pb-20 pt-4 sm:pb-24">
      <div className="wrap">
        <div className="reveal relative overflow-hidden rounded-[28px] border border-leaf-line bg-[linear-gradient(120deg,#e3f4f1_0%,#eef5f3_45%,#ffffff_100%)] px-7 py-12 sm:px-12 sm:py-14">
          <svg className="pointer-events-none absolute -right-10 -top-16 h-[340px] w-[340px] text-teal-200" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <circle cx="100" cy="100" r="40" /><circle cx="100" cy="100" r="62" /><circle cx="100" cy="100" r="84" /><circle cx="100" cy="100" r="99" />
          </svg>
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.022em] text-ink [text-wrap:balance] sm:text-[36px]">{title}</h2>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-body">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/demo" className="btn btn-primary">Request a demo</Link>
              <a href={`mailto:${site.email}`} className="btn btn-outline">Email us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

// Byline for a guide: who wrote it, when it was published and when it was last checked against CMS.
export function ArticleMeta({ path }: { path: string }) {
  const dates = guideDates[path];
  if (!dates) return null;
  return (
    <p className="not-prose mb-8 flex flex-wrap gap-x-5 gap-y-1 border-b border-line pb-5 text-[14px] text-body">
      <span>By <Link href={team.bioPath ?? "/about"} className="font-semibold text-ink underline decoration-leaf-line underline-offset-4 hover:decoration-teal">{team.name}</Link></span>
      {reviewer ? (
        <span>Reviewed by {reviewer.bioPath ? <Link href={reviewer.bioPath} className="link">{reviewer.name}</Link> : <span className="font-semibold text-ink">{reviewer.name}</span>}{reviewer.credentials ? `, ${reviewer.credentials}` : ""}</span>
      ) : null}
      <span>Published <time dateTime={dates.published}>{longDate(dates.published)}</time></span>
      <span>Last checked against CMS guidance <time dateTime={dates.checked}>{longDate(dates.checked)}</time></span>
      <Link href="/editorial-policy" className="link">How we check our guides</Link>
    </p>
  );
}

// The sources section at the end of a guide, from the shared list in lib/sources.ts.
export function Sources({ ids, note }: { ids: SourceId[]; note?: string }) {
  return (
    <>
      <h2 id="sources">Sources</h2>
      <ul className="text-[15px]">
        {ids.map((id) => (
          <li key={id}>{sources[id].publisher}, <a href={sources[id].url} rel="noopener">{sources[id].title}</a></li>
        ))}
      </ul>
      <p className="text-[15px]">Links checked {longDate(sourcesChecked)}. {note ?? "This guide summarizes Medicare guidance and isn't legal or billing advice. Check current CMS rules and your Medicare Administrative Contractor before you bill."}</p>
    </>
  );
}

// Links to the other CCM guides, from the list in lib/site.ts.
export function GuideLinks({ current, title = "More CCM guides" }: { current?: string; title?: string }) {
  const items = relatedGuides(current);
  return (
    <section aria-labelledby="guides-h" className="border-t border-line bg-mist-50 py-16 sm:py-20">
      <div className="wrap">
        <h2 id="guides-h" className="h2">{title}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((guide) => (
            <li key={guide.path}>
              <Link href={guide.path} className="card card-hover block h-full p-5">
                <span className="text-[16.5px] font-semibold text-ink">{guide.title}</span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-body">{guide.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Questions and answers that open without JavaScript, so search engines read every answer.
export function Faq({ items, id = "faq", title = "Questions practices ask" }: { items: { q: string; a: string }[]; id?: string; title?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 py-20 sm:py-24">
      <div className="wrap max-w-[900px]">
        <h2 id={`${id}-h`} className="h2 text-center">{title}</h2>
        <p className="mt-4 text-center text-[16.5px] text-body">Another question? <Link href="/contact" className="link">Send us a short message</Link> or email <a href={`mailto:${site.email}`} className="link">{site.email}</a>.</p>
        <div className="mt-10 space-y-3">
          {items.map((item) => (
            <details key={item.q} className="group card px-6 open:border-teal-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-darker transition-transform group-open:rotate-45" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="max-w-[68ch] pb-6 text-[16.5px] leading-relaxed text-body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// A grouped list of features as soft cards.
export function FeatureList({ items, columns = 2 }: { items: { title: string; text: string }[]; columns?: 2 | 3 }) {
  return (
    <dl className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item) => (
        <div key={item.title} className="card p-5">
          <dt className="text-[16px] font-semibold text-ink">{item.title}</dt>
          <dd className="mt-1.5 text-[15.5px] leading-relaxed text-body">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

// A short set of related pages at the end of a section. Each item says why you'd go there, so the
// link text stays descriptive and the set stays small (three to six items).
export function RelatedLinks({ title, items, className = "" }: { title: string; items: { href: string; title: string; text: string }[]; className?: string }) {
  return (
    <section aria-labelledby="related-h" className={`py-14 sm:py-16 ${className}`}>
      <div className="wrap">
        <h2 id="related-h" className="h2">{title}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href} className="min-w-0">
              <Link href={item.href} className="card card-hover block h-full p-5">
                <span className="block text-[16.5px] font-semibold text-ink">{item.title}</span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-body">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
