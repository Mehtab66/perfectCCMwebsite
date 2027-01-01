import type { ReactNode } from "react";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage } from "@/lib/seo";
import type { SourceId } from "@/lib/sources";

// Shared shell for an educational article: breadcrumbs, byline and dates, table of contents,
// sources, FAQs (visible and in JSON-LD from the same list), related guides and a closing CTA.
export function GuideArticle({
  path, title, h1, description, published, crumb, intro, toc, sources, faqs, faqTitle, cta, children, parent = { name: "CCM guides", path: "/ccm-guides" },
}: {
  path: string;
  title: string;
  h1: string;
  description: string;
  published: string;
  crumb: string;
  intro: ReactNode;
  toc: { id: string; label: string }[];
  sources: SourceId[];
  faqs: { q: string; a: string }[];
  faqTitle: string;
  cta?: { title: string; text: string };
  children: ReactNode;
  parent?: { name: string; path: string };
}) {
  const crumbs = [{ name: "Home", path: "/" }, parent, { name: crumb, path }];
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published })} />
      {faqs.length ? <JsonLd data={faqPage(faqs)} /> : null}
      <PageIntro crumbs={crumbs} title={h1}>{intro}</PageIntro>
      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path={path} />
            {children}
            <Sources ids={sources} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={faqs.length ? [...toc, { id: "faq", label: "Questions" }] : toc} />
          </aside>
        </div>
      </article>
      {faqs.length ? <Faq items={faqs} title={faqTitle} /> : null}
      <GuideLinks current={path} />
      <CtaBand {...(cta ?? {})} />
    </>
  );
}
