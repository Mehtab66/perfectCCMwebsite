import { PageIntro } from "@/components/Blocks";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Demo",
  description: "Book a demo of Perfect CCM chronic care management software. See enrollment, care plans, CCM time tracking and month-end claims.",
  path: "/demo",
  keywords: ["CCM software demo", "chronic care management software demo"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Request a demo", path: "/demo" }];

const covers = [
  "Enrolling a patient and recording consent",
  "Building and approving a care plan",
  "Logging time and watching the monthly total",
  "Month-end billing review and the CMS-1500 and 837P claim",
  "Reports for your practice manager",
];

export default function DemoPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Request a demo">
        <p>Tell us a little about your practice and we&apos;ll set up a 30-minute walkthrough of your workflow with a sample patient.</p>
      </PageIntro>
      <section className="py-14 sm:py-16">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div className="min-w-0"><EnquiryForm kind="demo" email={site.email} /></div>
          <aside className="min-w-0">
            <h2 className="h3">In the walkthrough</h2>
            <ol className="mt-4 border-t border-line-strong">
              {covers.map((item, index) => (
                <li key={item} className="flex gap-4 border-b border-line py-3.5 text-[16px] leading-snug text-body">
                  <span className="w-4 shrink-0 font-semibold tabular-nums text-teal-darker">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
            <h2 className="h3 mt-10">Prefer email?</h2>
            <p className="mt-2 text-[16px] text-body">Write to <a href={`mailto:${site.email}`} className="link">{site.email}</a>. Please don&apos;t include patient information.</p>
            <h2 className="h3 mt-10">Just a quick question?</h2>
            <p className="mt-2 text-[16px] text-body"><Link href="/contact" className="link">Send a short message</Link> instead.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
