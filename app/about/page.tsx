import Link from "next/link";
import { CheckList, CtaBand, PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Perfect CCM",
  description: "Perfect CCM is chronic care management software for medical practices: what it does, who it is for, how we write about Medicare rules and how to reach us.",
  path: "/about",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];

const does = [
  "Enrollment, eligibility checks and patient consent",
  "Care plans with practice-set approval and a full version history",
  "A daily call list, calling through Twilio and time logged against each activity",
  "Month-end billing review for CCM, APCM and transitional care",
  "CMS-1500 and 837P claim files your team submits, and an audit pack for each billed month",
  "Reports, team messaging, voice and video calls, and optional AI help",
];

const principles = [
  { title: "Medicare rules come from CMS", text: "Our guides cite CMS pages directly, show when each was last checked, and change when CMS changes. Anything we can't confirm, we leave out." },
  { title: "Patients' data stays in the app", text: "This website never asks for patient information. The Perfect CCM application keeps patient records behind sign-in, with access limited by role and every view and change recorded." },
  { title: "We say what is ready", text: "Features marked in progress are being built. We describe how they will work and don't present them as available until they are." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="About Perfect CCM">
        <p>Perfect CCM is software for medical practices that run Medicare chronic care management programs. It brings the month&apos;s CCM work into one place: patients, care plans, calls, time, billing review and claim files.</p>
      </PageIntro>
      <section className="py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="min-w-0">
            <h2 className="h2">Why we built it</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-body">CCM pays practices for the work between visits, but only when every month&apos;s minutes, consent and care plan are documented. Many teams track that in spreadsheets beside the EHR. Perfect CCM is built around that monthly cycle, so the care team can focus on patients and the billing team can see what is ready to bill.</p>
          </div>
          <div className="min-w-0">
            <h2 className="h2">What Perfect CCM does</h2>
            <div className="mt-6"><CheckList items={does} /></div>
            <p className="mt-6 text-[15.5px] text-body">See every feature on the <Link href="/features" className="link">features page</Link> or follow a sample month in the <Link href="/product-tour" className="link">product tour</Link>.</p>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-mist-50 py-14 sm:py-16" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h" className="h2">How we work</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((item) => (
              <li key={item.title} className="card p-6">
                <h3 className="h3">{item.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="editorial" className="py-14 sm:py-16" aria-labelledby="editorial-h">
        <div className="wrap max-w-3xl">
          <h2 id="editorial-h" className="h2">Our guides</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-body">The <Link href="/ccm-guides" className="link">CCM guides</Link> are written by the Perfect CCM team from CMS manuals, fee schedule rules and MLN booklets, and each shows the date it was last checked against them. The <Link href="/editorial-policy" className="link">editorial policy</Link> explains how we research, update and correct them. They explain Medicare rules; they aren&apos;t billing or legal advice for your practice.</p>
        </div>
      </section>
      <section className="border-t border-line py-14 sm:py-16" aria-labelledby="contact-h">
        <div className="wrap max-w-3xl">
          <h2 id="contact-h" className="h2">Contact</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-body">Email <a href={`mailto:${site.email}`} className="link">{site.email}</a>, send a question through our <Link href="/contact" className="link">contact page</Link>, or <Link href="/demo" className="link">request a demo</Link>. Customers can <a href={site.appUrl} className="link">sign in to Perfect CCM</a>.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
