import Link from "next/link";
import { PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Editorial Policy for CCM Guides",
  description: "How the Perfect CCM team researches Medicare rules, chooses sources, updates guides when CMS changes them, and handles corrections.",
  path: "/editorial-policy",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Editorial policy", path: "/editorial-policy" }];

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Editorial policy">
        <p>How we write, check and correct the <Link href="/ccm-guides" className="link">CCM guides</Link> and the Medicare information elsewhere on this site.</p>
      </PageIntro>
      <article className="py-14 sm:py-16">
        <div className="wrap max-w-3xl prose-ccm min-w-0">
          <p className="text-[14px]">Effective 1 January 2027.</p>

          <h2 id="who">Who writes the guides</h2>
          <p>The guides are written by the Perfect CCM team, the people who build the product. Each guide shows the date it was published and the date it was last checked against CMS guidance. If a qualified billing specialist reviews a guide, the guide will name them and their credentials. Until then we don&apos;t show a reviewer.</p>

          <h2 id="sources">How we choose sources</h2>
          <p>We start from primary sources: the Physician Fee Schedule final rules in the Federal Register, CMS manuals, Medicare Learning Network booklets, CMS fee schedule files and CMS web pages. We use professional bodies such as the AAFP to explain how a rule works in practice, and we don&apos;t rely on vendor blogs for rules or payment amounts. Every guide lists its sources at the end, with a link to each.</p>

          <h2 id="payment">How payment amounts are calculated</h2>
          <p>Medicare amounts on this site are national averages for the office setting. They are each code&apos;s relative value units from the CMS file multiplied by the conversion factor in force, and the guide says which year, setting and conversion factor it uses. Amounts for your practice differ by payment locality and setting.</p>

          <h2 id="updates">How we handle updates</h2>
          <p>We recheck the guides when CMS publishes a fee schedule proposed or final rule, when CMS releases a revised payment file, and when a law changes Medicare payment. A change to a rule, code or amount updates the guide and its &ldquo;last checked&rdquo; date. We don&apos;t change dates on pages whose content didn&apos;t change.</p>

          <h2 id="advice">Information, not billing advice</h2>
          <p>The guides explain Medicare rules in plain English. They aren&apos;t billing, coding or legal advice for a particular practice or patient. Before you change how you bill, confirm with your billing specialist and your Medicare Administrative Contractor. CPT codes and descriptions are &copy; American Medical Association.</p>

          <h2 id="product">How we describe the product</h2>
          <p>When a guide describes what Perfect CCM does, we check it against the software itself. Integrations and features that aren&apos;t finished are labeled &ldquo;in progress&rdquo;, and we don&apos;t publish reviews, customer numbers or results we can&apos;t verify.</p>

          <h2 id="corrections">Corrections</h2>
          <p>If you find a mistake, email <a href={`mailto:${site.email}?subject=Guide%20correction`}>{site.email}</a> or use the <Link href="/contact">contact page</Link> with the page address and, if you can, the source that shows the correct information. We check every report against the primary source and update the guide if it was wrong. Please don&apos;t include patient information.</p>
        </div>
      </article>
    </>
  );
}
