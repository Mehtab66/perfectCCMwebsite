import Link from "next/link";
import { CheckList, Faq, PageIntro, RelatedLinks } from "@/components/Blocks";
import { related } from "@/lib/related";
import { JsonLd, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CCM Software Pricing",
  description: "Perfect CCM is quoted for each practice. See what the software includes, which costs sit outside it, and what we ask to prepare your quote.",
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

const included = [
  "Enrollment tracking and consent records, plus a Revenue finder that estimates eligible patients from a patient list export",
  "Care plans with an approval step for the billing practitioner",
  "Time tracking that separates clinical staff time from practitioner time",
  "Month-end billing review for CCM, APCM and TCM, with suggested codes and units",
  "CMS-1500 and 837P claim files built after a billing specialist approves the month",
  "An audit pack PDF for each patient and month",
];

const outside = [
  { title: "Calling", body: "Calls run through Twilio on your practice's own Twilio account, so Twilio bills your practice for call minutes and phone numbers." },
  { title: "Claim submission", body: "Perfect CCM builds the claim file. You submit it through your own clearinghouse or billing service, under your existing agreement." },
  { title: "EHR access", body: "Some EHR vendors charge for API or interface access. Ask your vendor; we'll tell you what the connection needs." },
];

const faqs = [
  { q: "Why isn't there a price list?", a: "Practices differ in team size, patient numbers and the connections they need, so we quote each practice. The quote lists every charge." },
  { q: "What do you need from me for a quote?", a: "Your number of providers and care team members, how many patients you expect to enroll, your EHR, whether you want Twilio calling, and when you'd like to start." },
  { q: "Are calling costs included?", a: "No. Calls use your practice's own Twilio account, and Twilio bills your practice directly for usage." },
  { q: "Does Perfect CCM send claims to Medicare?", a: "No. It builds validated CMS-1500 and 837P files after a billing specialist reviews the month. You submit them through your clearinghouse or billing service." },
  { q: "Can I estimate what CCM could bring in before I ask?", a: "Yes. The CCM revenue calculator uses 2027 Medicare national averages, and you can enter your own local amounts." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM software pricing" actions={<Link href="/contact?topic=pricing" className="btn btn-primary">Ask for a quote</Link>}>
        <p>Perfect CCM is quoted for each practice, so we don&apos;t publish a price list. Tell us about your practice and we&apos;ll send a quote that lists every charge.</p>
      </PageIntro>
      <section className="py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <h2 className="h2">What we&apos;ll ask for your quote</h2>
          <div className="min-w-0">
            <CheckList items={asks} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?topic=pricing" className="btn btn-primary">Ask for a quote</Link>
              <Link href="/demo" className="btn btn-ghost">Request a demo</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-mist py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="h2">What the software includes</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-body">The full workflow, from enrollment to the claim file. <Link href="/features" className="link">See every feature</Link>.</p>
          </div>
          <div className="min-w-0"><CheckList items={included} /></div>
        </div>
      </section>
      <section className="py-14 sm:py-16">
        <div className="wrap">
          <h2 className="h2">Costs outside Perfect CCM</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {outside.map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="text-[17px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[15.5px] text-body">Weighing the cost against what CCM pays? Try the <Link href="/ccm-revenue-calculator" className="link">CCM revenue calculator</Link> or read <Link href="/ccm-billing" className="link">what Medicare pays in 2027</Link>.</p>
        </div>
      </section>
      <RelatedLinks title="Before you ask for a quote" className="border-t border-line" items={[related.tour, related.integrations, related.whoWeServe]} />
      <Faq items={faqs} title="Pricing questions" />
    </>
  );
}
