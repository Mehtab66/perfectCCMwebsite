import { ogSize, renderOg } from "@/lib/og";
import { integrationBySlug, integrationPages } from "@/lib/integrations";

export const alt = "Perfect CCM integration";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return integrationPages.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const item = integrationBySlug((await params).slug);
  return renderOg({ eyebrow: "Integration", title: item ? item.h1 : "Perfect CCM integrations", text: item ? item.description : undefined });
}
