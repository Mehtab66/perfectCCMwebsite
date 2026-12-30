import Link from "next/link";
import { PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Website Terms of Use",
  description: "The terms that apply when you use the public Perfect CCM website, its guides, calculator, downloads and forms.",
  path: "/terms",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Website terms of use", path: "/terms" }];

// Covers only the public website. Use of the Perfect CCM application is governed by each customer's agreement.
export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Website terms of use">
        <p>These terms apply to www.perfectccm.com, the public website. Use of the Perfect CCM application is governed by each customer&apos;s own agreement with us.</p>
      </PageIntro>
      <article className="py-14 sm:py-16">
        <div className="wrap max-w-3xl prose-ccm min-w-0">
          <p className="text-[14px]">Effective 31 December 2026.</p>

          <h2>Using this website</h2>
          <p>You may read, print and share pages from this website for your own work and to evaluate Perfect CCM. Please don&apos;t copy the site wholesale, misrepresent where content came from, try to disrupt the site, or use it for anything unlawful.</p>

          <h2>Guides are information, not advice</h2>
          <p>Our guides summarize Medicare rules from CMS and other official sources and show when each was last checked. Rules change, and how they apply depends on each practice and patient. The guides aren&apos;t legal, billing, coding, clinical or financial advice. Confirm current requirements with CMS, your Medicare Administrative Contractor and your own advisers before you act on them.</p>

          <h2>Calculator and downloads</h2>
          <p>The <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link> gives estimates from the assumptions you enter and published national averages. It isn&apos;t a quote or a promise of revenue. The downloadable checklist and care plan template are examples to adapt; your clinicians and compliance lead decide what your records need.</p>

          <h2>Forms</h2>
          <p>Our demo and contact forms are for business enquiries. Don&apos;t send patient information through them. How we handle what you send is described in our <Link href="/privacy">website privacy notice</Link>.</p>

          <h2>Product information</h2>
          <p>We describe Perfect CCM as accurately as we can and mark features that are in progress. Features, integrations and availability can change. What a customer receives is set out in that customer&apos;s agreement.</p>

          <h2>Names and trademarks</h2>
          <p>Perfect CCM and its logo are ours. Names of other companies and products, such as EHR and phone system vendors, belong to their owners and are used only to describe compatibility. CPT codes and descriptions are © American Medical Association.</p>

          <h2>Links to other websites</h2>
          <p>We link to CMS and other sites for reference. We don&apos;t control those sites and aren&apos;t responsible for their content.</p>

          <h2>No warranty</h2>
          <p>This website is provided as it is, without warranties of any kind, to the extent the law allows. We aren&apos;t liable for losses that come from relying on the website&apos;s content, to the extent the law allows.</p>

          <h2>Changes to these terms</h2>
          <p>We may update these terms. The effective date above shows when they last changed.</p>

          <h2>Contact</h2>
          <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </article>
    </>
  );
}
