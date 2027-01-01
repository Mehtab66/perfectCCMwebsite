import type { MetadataRoute } from "next";
import { integrationPages } from "@/lib/integrations";
import { pageUpdated, pages, site } from "@/lib/site";

// Only canonical, indexable pages are listed, with the date each one last changed.
export default function sitemap(): MetadataRoute.Sitemap {
  const main = pages.map((page) => ({
    url: page.path === "/" ? site.url : `${site.url}${page.path}`,
    lastModified: pageUpdated(page.path),
    priority: page.priority,
  }));
  const integrations = integrationPages.map((item) => ({ url: `${site.url}/integrations/${item.slug}`, lastModified: item.updated, priority: 0.7 }));
  return [...main, ...integrations];
}
