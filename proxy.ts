import { NextResponse, type NextRequest } from "next/server";
import { integrationPages } from "@/lib/integrations";

// The hub's own social images live at /integrations/opengraph-image and /integrations/twitter-image.
const known = new Set([...integrationPages.map((item) => item.slug), "opengraph-image", "twitter-image"]);

// Integration pages are generated from a fixed list. Any other /integrations/<name> address gets a real
// 404 status (not a "page not found" screen with a 200), so search engines don't index empty pages.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !known.has(slug)) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/integrations/:slug"] };
