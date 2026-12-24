import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";

// Only canonical, indexable pages are listed, with the date each one last changed.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: page.path === "/" ? site.url : `${site.url}${page.path}`,
    lastModified: page.updated,
    priority: page.priority,
  }));
}
