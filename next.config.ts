import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

// Preview and development deployments also send a noindex header, in case a link to one is ever shared.
const isLive = process.env.SITE_INDEXING !== "off" && (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: isLive ? securityHeaders : [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Fonts, images and brand files never change under the same name, so browsers can keep them.
      { source: "/screens/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/brand/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
  async redirects() {
    // One address for every page: the bare domain goes to www (Vercel's domain settings may already do this).
    return [{ source: "/:path*", has: [{ type: "host", value: "perfectccm.com" }], destination: "https://www.perfectccm.com/:path*", permanent: true }];
  },
};

export default nextConfig;
