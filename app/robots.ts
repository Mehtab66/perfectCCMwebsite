import type { MetadataRoute } from "next";
import { indexable, site } from "@/lib/site";

// The live site is open to every crawler. Preview and development copies are closed.
// The Perfect CCM app (app.perfectccm.com) is a separate site and keeps patients' data behind sign-in.
export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
