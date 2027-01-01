import Link from "next/link";
import { CtaBand, PageIntro, Shot, RelatedLinks } from "@/components/Blocks";
import { related } from "@/lib/related";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Product Tour: A CCM Month in Perfect CCM",
  description: "Follow one fictional patient through a month of chronic care management in Perfect CCM: the call list, time log, care plan, billing review and claim files.",
  path: "/product-tour",
  keywords: ["CCM software demo", "chronic care management software walkthrough", "CCM workflow"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Product tour", path: "/product-tour" }];

const steps = [
  { screen: "dashboard", title: "Start the day with the coordinator dashboard", text: "Each patient's minutes for the month, who is short of 20 and what is due today.", link: ["/features#care", "Care coordination"] },
  { screen: "today", title: "Work the call list", text: "Overdue patients come first. Call, log the outcome and set the next callback in one step.", link: ["/integrations/twilio", "Calling through Twilio"] },
  { screen: "time", title: "Log time against the activity", text: "Each entry records the date, the person, the activity and the minutes. The running total shows progress toward 20 minutes.", link: ["/ccm-billing#ccm-codes", "The CCM codes and minutes"] },
  { screen: "billing", title: "Review the month before billing", text: "Billing review lists each patient's minutes, suggested codes and anything missing, such as consent or an approved care plan.", link: ["/features#billing", "Billing review"] },
  { screen: "reports", title: "Export the claim files and reports", text: "Perfect CCM prepares the CMS-1500 and 837P files. Your team submits them through your clearinghouse or payer portal.", link: ["/ccm-audit-checklist", "CCM audit checklist"] },
] as const;

export default function TourPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="A CCM month in Perfect CCM" actions={<Link href="/demo" className="btn btn-primary">Request a demo</Link>}>
        <p>Five screens, one fictional patient: how a care team goes from the first call of the month to the claim files. All names and details in these screens are sample data.</p>
      </PageIntro>
      <section className="py-14 sm:py-16" aria-label="Tour steps">
        <ol className="wrap space-y-20">
          {steps.map((step, index) => (
            <li key={step.title} className="grid items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
              <div className="min-w-0">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-100 text-[15px] font-semibold text-teal-darker">{index + 1}</span>
                <h2 className="h2 mt-4">{step.title}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-body">{step.text}</p>
                <p className="mt-4"><Link href={step.link[0]} className="link">{step.link[1]}</Link></p>
              </div>
              <div className="min-w-0"><Shot screen={step.screen} priority={index === 0} /></div>
            </li>
          ))}
        </ol>
      </section>
      <RelatedLinks title="After the tour" className="border-t border-line" items={[related.pricing, related.features, related.integrations, related.demo]} />
      <CtaBand />
    </>
  );
}
