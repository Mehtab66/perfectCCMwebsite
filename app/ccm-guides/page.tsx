import Link from "next/link";
import { CtaBand, PageIntro, RelatedLinks } from "@/components/Blocks";
import { related } from "@/lib/related";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { guides, site } from "@/lib/site";

const path = "/ccm-guides";

export const metadata = pageMetadata({
  title: "CCM Guides: Chronic Care Management for Practices",
  description: "Plain-language guides to Medicare chronic care management (CCM): eligibility, qualifying chronic conditions, CPT codes, APCM, consent, care plans and audits.",
  path,
  keywords: ["CCM", "chronic care management guide", "CCM guidelines", "CCM requirements", "Medicare CCM", "CCM resources"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "CCM guides", path }];

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "CCM guides",
  url: `${site.url}${path}`,
  hasPart: guides.map((guide) => ({ "@type": "Article", headline: guide.title, url: `${site.url}${guide.path}` })),
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={collection} />
      <PageIntro crumbs={crumbs} title="CCM guides for practices">
        <p>Chronic care management (CCM) pays practices for the work between visits, as long as the rules are followed. These guides explain each rule in plain language, with sources from CMS.</p>
      </PageIntro>
      <section aria-label="All guides" className="py-16 sm:py-20">
        <div className="wrap">
          <ol className="grid gap-5 md:grid-cols-2">
            {guides.map((guide, index) => (
              <li key={guide.path}>
                <Link href={guide.path} className="card card-hover flex h-full gap-5 p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-100 text-[15px] font-semibold text-teal-darker">{index + 1}</span>
                  <span>
                    <span className="block text-[18px] font-semibold text-ink">{guide.title}</span>
                    <span className="mt-1.5 block text-[15.5px] leading-relaxed text-body">{guide.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[70ch] text-[15px] text-body">New to CCM? Start with <Link href="/what-is-chronic-care-management" className="link">what chronic care management is</Link>, then read the <Link href="/ccm-billing" className="link">CCM billing guide</Link>. When you&apos;re ready to run the program, see <Link href="/features" className="link">Perfect CCM&apos;s features</Link>.</p>
          <p className="mt-4 max-w-[70ch] text-[15px] text-body">Printable resources: the <a href="/resources/ccm-audit-checklist.pdf" className="link">CCM audit checklist (PDF)</a> and the <a href="/resources/ccm-care-plan-template.pdf" className="link">CCM care plan template (PDF)</a>.</p>
        </div>
      </section>
      <RelatedLinks title="Tools for running a program" className="border-t border-line" items={[related.calculator, related.start, related.implementation, related.tour, related.pricing]} />
      <CtaBand />
    </>
  );
}
