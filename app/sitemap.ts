import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" },
  { path: "/integrations", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ccm-billing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/what-is-chronic-care-management", priority: 0.8, changeFrequency: "monthly" },
  { path: "/who-we-serve", priority: 0.7, changeFrequency: "monthly" },
  { path: "/security", priority: 0.6, changeFrequency: "yearly" },
  { path: "/demo", priority: 0.8, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${site.url}${page.path}`,
    lastModified: site.updated,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
