import Link from "next/link";
import { CheckList, PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing",
  description: "Perfect CCM pricing is quoted for each practice. See what we ask so we can prepare your quote, and request one.",
  path: "/pricing",
  keywords: ["CCM software pricing", "chronic care management software cost"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];

const asks = [
  "How many providers and care team members will use Perfect CCM",
  "Roughly how many patients you expect to enroll",
  "Which EHR you use, and whether you want the EHR connection",
  "Whether you want patient calling through Twilio",
  "When you would like to start",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Pricing" actions={<Link href="/contact?topic=pricing" className="btn btn-primary">Ask for a quote</Link>}>
        <p>Perfect CCM is quoted for each practice, so we don&apos;t publish a price list. Tell us about your practice and we&apos;ll send a quote.</p>
      </PageIntro>
      <section className="py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <h2 className="h2">What we&apos;ll ask for your quote</h2>
          <div className="min-w-0">
            <CheckList items={asks} />
            <p className="mt-6 text-[15.5px] text-body">Calling charges from Twilio are billed by Twilio to your practice&apos;s own account. Estimate what CCM could bring in with the <Link href="/ccm-revenue-calculator" className="link">CCM revenue calculator</Link>.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?topic=pricing" className="btn btn-primary">Ask for a quote</Link>
              <Link href="/demo" className="btn btn-ghost">Request a demo</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
