import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, CtaBand, Faq, PageIntro } from "@/components/Blocks";
import { integrationBySlug, integrationPages, statusLabel } from "@/lib/integrations";
import { JsonLd, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return integrationPages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = integrationBySlug((await params).slug);
  if (!item) return {};
  return pageMetadata({ title: item.title, description: item.description, path: `/integrations/${item.slug}`, keywords: item.keywords });
}

export default async function IntegrationPage({ params }: Props) {
  const item = integrationBySlug((await params).slug);
  if (!item) notFound();
  const path = `/integrations/${item.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Integrations", path: "/integrations" }, { name: item.name, path }];
  const others = integrationPages.filter((other) => other.slug !== item.slug);
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: item.title,
    description: item.description,
    url: `${site.url}${path}`,
    dateModified: item.updated,
    about: { "@type": "SoftwareApplication", name: site.name, applicationCategory: "BusinessApplication", operatingSystem: "Web" },
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  };

  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={webPage} />
      <JsonLd data={faqPage(item.faqs)} />
      <PageIntro
        crumbs={crumbs}
        title={item.h1}
        actions={<><Link href="/demo" className="btn btn-primary">Request a demo</Link><Link href="/integrations" className="btn btn-ghost">All integrations</Link></>}
      >
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-leaf-line bg-white px-3 py-1 text-[13.5px] font-medium text-leaf-ink">
          <span className={`h-2 w-2 rounded-full ${item.status === "soon" ? "bg-[#b26a00]" : "bg-teal"}`} aria-hidden="true" />
          {item.kind}: {statusLabel[item.status]}
        </p>
        <p>{item.intro}</p>
      </PageIntro>

      <section aria-labelledby="why-h" className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="why-h" className="h2">Why connect {item.name} to Perfect CCM</h2>
          <p className="text-[17.5px] leading-relaxed text-body">{item.why}</p>
        </div>
      </section>

      <section aria-labelledby="does-h" className="bg-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <h2 id="does-h" className="h2">What the {item.name} connection does</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {item.does.map((point) => (
              <li key={point.title} className="card p-6">
                <h3 className="h3">{point.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="setup-h" className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="setup-h" className="h2">How setup works</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-body">Read how Perfect CCM handles <Link href="/security" className="link">access and security</Link>, or how care plans are built in our <Link href="/ccm-care-plan" className="link">CCM care plan guide</Link>.</p>
          </div>
          <CheckList items={item.setup} />
        </div>
      </section>

      <Faq items={item.faqs} title={`${item.name} and Perfect CCM: common questions`} />

      <section aria-labelledby="more-h" className="border-t border-line bg-mist-50 py-14">
        <div className="wrap">
          <h2 id="more-h" className="text-[22px] font-semibold tracking-tight text-ink">Other integrations</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/integrations/${other.slug}`} className="card card-hover block h-full p-4">
                  <span className="text-[15.5px] font-semibold text-ink">{other.name}</span>
                  <span className="mt-1 block text-[14px] text-body">{other.kind}: {statusLabel[other.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[13px] text-body">{item.name} is a trademark of its owner. Named only to describe compatibility; Perfect CCM is not affiliated with or endorsed by {item.name}.</p>
        </div>
      </section>

      <CtaBand title={`See Perfect CCM with ${item.name}`} text={`Tell us how your practice uses ${item.name} and we'll walk through enrollment, time tracking and billing review in a 30-minute demo.`} />
    </>
  );
}
