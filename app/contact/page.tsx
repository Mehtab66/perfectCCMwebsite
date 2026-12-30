import Link from "next/link";
import { PageIntro } from "@/components/Blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Perfect CCM",
  description: "Ask Perfect CCM a question about chronic care management software, integrations, pricing or security, or email the team directly.",
  path: "/contact",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Contact us">
        <p>Send a short question and we&apos;ll reply by email. For a full walkthrough of the product, <Link href="/demo" className="link">request a demo</Link> instead.</p>
      </PageIntro>
      <section className="py-14 sm:py-16">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div className="min-w-0"><EnquiryForm kind="question" email={site.email} /></div>
          <aside className="min-w-0">
            <h2 className="h3">Email</h2>
            <p className="mt-2 text-[16px] text-body"><a href={`mailto:${site.email}`} className="link">{site.email}</a></p>
            <h2 className="h3 mt-10">Already a customer?</h2>
            <p className="mt-2 text-[16px] text-body"><a href={site.appUrl} className="link">Sign in to Perfect CCM</a></p>
          </aside>
        </div>
      </section>
    </>
  );
}
