import Link from "next/link";
import { CheckList, CtaBand, Faq, IntegrationGrid, PageIntro, Shot } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { integrationPages, statusLabel } from "@/lib/integrations";

export const metadata = pageMetadata({
  title: "CCM Integrations: eClinicalWorks, athenahealth, Twilio",
  description:
    "Call patients through Twilio and export CMS-1500 and 837P claims today. Connections for eClinicalWorks, athenahealth, Epic and RingCentral are in progress.",
  path: "/integrations",
  keywords: ["CCM software EHR integration", "eClinicalWorks CCM integration", "eCW chronic care management", "FHIR care plan", "Twilio patient calling", "RingCentral CCM", "athenahealth CCM integration", "837P clearinghouse upload"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Integrations", path: "/integrations" }];

const flow = [
  { step: "Care plan approved", detail: "The provider signs off in Perfect CCM." },
  { step: "Sent to the EHR (in progress)", detail: "Once the EHR connection is ready, the plan goes to the physician's record." },
  { step: "Delivery tracked", detail: "Failed deliveries are retried and shown to the administrator." },
];

const faqs = [
  { q: "Does Perfect CCM work with eClinicalWorks (eCW)?", a: "The eClinicalWorks connection is in progress, as are athenahealth and Epic. Each will send approved care plans to the physician's chart. Tell us which EHR and version your practice runs and we'll share the current timeline." },
  { q: "Do patients' phone minutes count as CCM time?", a: "No. The length of each call is saved on the call record, but qualifying CCM time is logged separately against the activity, because Medicare counts the care work, not the ring time." },
  { q: "Which phone systems can we use?", a: "Patient calls go through Twilio today, and RingCentral calling is in progress. If your practice uses another phone system, ask us about it before you start." },
  { q: "Do you send claims to a clearinghouse?", a: "Perfect CCM produces a validated 837P file and a CMS-1500 PDF for every approved month. Your team uploads the 837P to your clearinghouse or payer portal, then records payments, adjustments and denials back in Perfect CCM." },
  { q: "Is patient information sent to Google?", a: "Only meetings you create go to Google Calendar, and the meeting form reminds staff not to put patient names or health details in titles or notes. ICD-10 searches send only the typed search words, never patient data." },
];

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro
        crumbs={crumbs}
        title="Integrations for your EHR, phone system, calendar and claims"
        actions={<><Link href="/demo" className="btn btn-primary">Ask about your systems</Link><Link href="/features" className="btn btn-ghost">See all features</Link></>}
      >
        <p>Perfect CCM fits around the systems your practice already runs. Available today: phone calling through Twilio, Google Calendar and Meet, and claim files your clearinghouse accepts. In progress: eClinicalWorks, athenahealth, Epic and RingCentral.</p>
      </PageIntro>

      <section aria-labelledby="systems-h" className="pt-16 sm:pt-20">
        <div className="wrap">
          <h2 id="systems-h" className="h2">Find your EHR or phone system</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {integrationPages.map((item) => (
              <li key={item.slug}>
                <Link href={`/integrations/${item.slug}`} className="card card-hover block h-full p-5">
                  <span className="text-[17px] font-semibold text-ink">{item.name}</span>
                  <span className="mt-1 block text-[14px] text-body">{item.kind}: {statusLabel[item.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="all-h" className="py-16 sm:py-20">
        <div className="wrap">
          <h2 id="all-h" className="h2">Every connection</h2>
          <div className="mt-10"><IntegrationGrid /></div>
        </div>
      </section>

      <section aria-labelledby="ehr-h" className="bg-mist-50 py-16 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="ehr-h" className="h2">Care plans that reach the physician&apos;s EHR (in progress)</h2>
            <p className="lede mt-5">The EHR connections being built will deliver each approved care plan to the practice&apos;s EHR, so the doctor sees the same plan the care team is working from.</p>
            <ol className="mt-8 space-y-4">
              {flow.map((item, index) => (
                <li key={item.step} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal text-[15px] font-semibold text-white">{index + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{item.step}</p>
                    <p className="text-[15.5px] text-body">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[14px] text-body">EHR connections in progress: eClinicalWorks (eCW), athenahealth and Epic. Using another EHR? <a href="/contact?topic=integration" className="link">Ask us to confirm your EHR and version</a>.</p>
          </div>
          <div className="rounded-[28px] bg-gradient-to-br from-sky-50 to-white p-4 sm:p-8"><Shot screen="time" /></div>
        </div>
      </section>

      <section aria-labelledby="phone-h" className="py-16 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="rounded-[28px] bg-gradient-to-br from-teal-50 to-white p-4 sm:p-8"><Shot screen="today" /></div>
          <div>
            <h2 id="phone-h" className="h2">Call patients without leaving the chart</h2>
            <p className="lede mt-5">Coordinators call straight from the call list or the patient record. Every call is saved with its outcome and length.</p>
            <CheckList className="mt-7" items={["Patient calls placed through Twilio, RingCentral in progress", "Outcome, length and notes saved to the chart", "Callbacks and reschedules in one step", "Team voice and video calls with AI summaries"]} />
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Integration questions" />
      <p className="wrap -mt-10 pb-12 text-center text-[13px] text-muted">eClinicalWorks, athenahealth, Epic, Twilio, RingCentral, Google Calendar and Google Meet are trademarks of their owners. Named only to describe compatibility.</p>
      <CtaBand title="Tell us which systems your practice uses" text="We'll show Perfect CCM working alongside your EHR, phones and billing in a 30-minute demo." />
    </>
  );
}
