import type { Metadata } from "next";
import { pageUpdated, site } from "./site";

type PageSeo = { title: string; description: string; path: string; keywords?: string[] };

// Title, description, canonical address and social cards for one page.
export function pageMetadata({ title, description, path, keywords = [] }: PageSeo): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title,
    description,
    keywords: [...keywords, ...site.keywords].filter((value, index, all) => all.indexOf(value) === index),
    alternates: { canonical: path },
    openGraph: { type: "website", url, title, description, siteName: site.name, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Structured data for search engines. "<" is escaped so the JSON can't close the script tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? site.url : `${site.url}${item.path}`,
    })),
  };
}

// Article markup for a guide. Dates come from the page list in lib/site.ts, so they stay accurate.
export function articleSchema({ path, title, description, published }: { path: string; title: string; description: string; published: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: published,
    dateModified: pageUpdated(path),
    inLanguage: "en-US",
    image: `${site.url}${path}/opengraph-image`,
    author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/about` },
    publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/icon-512.png` } },
    mainEntityOfPage: `${site.url}${path}`,
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}
