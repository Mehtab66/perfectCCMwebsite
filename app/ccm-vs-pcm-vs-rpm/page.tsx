import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-vs-pcm-vs-rpm";
const title = "CCM vs PCM vs RPM: Which Medicare Program Fits";
const description =
  "How chronic care management, principal care management and remote patient monitoring differ in eligibility, codes and time, and which combine in a month.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM vs PCM", "CCM vs RPM", "principal care management", "remote patient monitoring and CCM", "PCM CPT codes"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "CCM vs PCM vs RPM", path },
];

const compare: [string, string, string, string][] = [
  ["Patient", "Two or more chronic conditions expected to last at least 12 months, or until death", "One high-risk chronic condition expected to last at least 3 months", "An acute or chronic condition that a connected device can monitor"],
  ["What is paid for", "Care management time across all of the patient's conditions", "Care management time for the one condition", "Device supply and data, plus treatment management time"],
  ["Core codes", "99490, 99439, 99491, 99437, 99487, 99489", "99424, 99425 (practitioner); 99426, 99427 (clinical staff)", "99453, 99445, 99454, 99457, 99458, 99470"],
  ["Monthly minimum", "20 minutes of clinical staff time (99490)", "30 minutes (99424 or 99426)", "2 days of data (99445) or 16 days (99454); 10 minutes (99470) or 20 minutes (99457) of management"],
  ["Care plan", "Comprehensive plan covering all conditions", "Plan for the one condition", "Not required by the RPM codes"],
  ["Often billed by", "Primary care", "Specialists managing one condition, or primary care", "Primary care and specialists"],
];

const faqs = [
  { q: "Can CCM and RPM be billed in the same month?", a: "Yes, when both are medically reasonable and necessary and no minute is counted twice. CMS allows CCM with either RPM or remote therapeutic monitoring in the same period, but not both monitoring services." },
  { q: "Can CCM and PCM be billed in the same month?", a: "Not by the same practitioner for the same patient. A patient could receive CCM from their primary care practice and PCM from a specialist managing one condition, if each service meets its own requirements." },
  { q: "What is the difference between 99424 and 99426?", a: "Both are the first 30 minutes of principal care management in a month. 99424 is time the physician or other qualified practitioner spends personally; 99426 is clinical staff time under general supervision." },
  { q: "Does a patient with one chronic condition qualify for CCM?", a: "No. CCM needs two or more chronic conditions. A patient with one high-risk condition may fit principal care management instead." },
  { q: "Can APCM be billed with RPM?", a: "APCM replaces CCM, PCM and TCM for the month, so none of those can be billed with it. Remote monitoring codes aren't part of the APCM bundle." },
];

export default function CcmPcmRpmPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2027-01-01" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="CCM vs PCM vs RPM: which Medicare program fits">
        <p>Chronic care management, principal care management and remote patient monitoring all pay for work between visits. They differ in who qualifies, what the minutes are for and which can be billed together.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path={path} />
            <p>The short version: <strong>CCM</strong> is for patients with several chronic conditions, <strong>PCM</strong> is for one high-risk condition, and <strong>RPM</strong> pays for monitoring data from a device. A practice can run all three, but the same patient-month has rules about which combine.</p>

            <h2 id="compare">The three programs side by side</h2>
            <div tabIndex={0} role="region" aria-label="CCM, PCM and RPM compared" className="not-prose my-6 overflow-x-auto rounded-[16px] border border-leaf-line bg-white">
              <table className="w-full min-w-[760px] text-left text-[15px]">
                <caption className="sr-only">Chronic care management, principal care management and remote patient monitoring compared</caption>
                <thead className="bg-leaf text-[14px] font-semibold text-leaf-ink">
                  <tr><th scope="col" className="px-5 py-3"> </th><th scope="col" className="px-5 py-3">CCM</th><th scope="col" className="px-5 py-3">PCM</th><th scope="col" className="px-5 py-3">RPM</th></tr>
                </thead>
                <tbody className="divide-y divide-leaf-line align-top">
                  {compare.map(([row, ccm, pcm, rpm]) => (
                    <tr key={row}><th scope="row" className="px-5 py-3 font-semibold text-ink">{row}</th><td className="px-5 py-3 text-body">{ccm}</td><td className="px-5 py-3 text-body">{pcm}</td><td className="px-5 py-3 text-body">{rpm}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="ccm">Chronic care management</h2>
            <p>CCM covers patients with two or more chronic conditions that put them at significant risk of death, acute exacerbation or decompensation, or functional decline. The practice keeps a comprehensive care plan, offers 24/7 access and counts care management minutes each calendar month. See <Link href="/what-is-chronic-care-management">what CCM is</Link>, the <Link href="/ccm-billing">CCM codes and 2027 payment</Link> and <Link href="/ccm-chronic-conditions">which conditions qualify</Link>.</p>

            <h2 id="pcm">Principal care management</h2>
            <p>PCM focuses on a single high-risk condition expected to last at least three months, one that puts the patient at significant risk of hospitalization, acute exacerbation, functional decline or death. It suits a cardiologist managing heart failure or an endocrinologist adjusting insulin, where the condition needs frequent changes to treatment. Months with less than 30 minutes can&apos;t be billed.</p>
            <ul>
              <li><strong>99424</strong>: first 30 minutes of the practitioner&apos;s own time; <strong>99425</strong> for each additional 30 minutes.</li>
              <li><strong>99426</strong>: first 30 minutes of clinical staff time; <strong>99427</strong> for each additional 30 minutes.</li>
            </ul>

            <h2 id="rpm">Remote patient monitoring</h2>
            <p>RPM pays for a connected device that sends physiologic data, such as blood pressure, weight or oxygen saturation, and for the time spent acting on it. Since 2026 there are codes for shorter months:</p>
            <ul>
              <li><strong>99453</strong>: setup and patient education.</li>
              <li><strong>99445</strong>: device supply with 2 to 15 days of data in 30 days; <strong>99454</strong> for 16 to 30 days. Bill one or the other.</li>
              <li><strong>99470</strong>: first 10 minutes of treatment management; <strong>99457</strong> for the first 20 minutes; <strong>99458</strong> for each additional 20 minutes. Management needs at least one real-time interactive conversation with the patient or caregiver in the month.</li>
            </ul>

            <h2 id="together">Which can be billed in the same month</h2>
            <ul>
              <li><strong>CCM and RPM:</strong> yes. CMS allows CCM with either RPM or remote therapeutic monitoring, but not both monitoring services.</li>
              <li><strong>CCM and PCM:</strong> not by the same practitioner for the same patient. Different practitioners can each bill one if requirements are met.</li>
              <li><strong>CCM and TCM:</strong> yes. CCM can be reported during the 30-day transitional care period.</li>
              <li><strong>APCM:</strong> replaces CCM, PCM and TCM for the month. See <Link href="/apcm-vs-ccm">APCM vs CCM</Link>.</li>
            </ul>
            <p>In every combination, one minute can count toward only one code. Time spent reviewing RPM readings can&apos;t also count toward 99490.</p>

            <h2 id="choose">How to choose for a patient</h2>
            <p>Start with the number of chronic conditions. Two or more points to CCM, or APCM if the practice prefers a flat monthly code. One high-risk condition that needs frequent treatment changes points to PCM. Add RPM when a device reading would change what the care team does, such as titrating blood pressure medication.</p>

            <h2 id="perfect-ccm">What Perfect CCM supports</h2>
            <p>Perfect CCM tracks time and prepares billing review for CCM, APCM and transitional care management. It doesn&apos;t bill PCM or RPM today. Its Revenue finder counts patients with one chronic condition in a patient list export, so you can see how many might fit PCM. See <Link href="/features#billing">billing in Perfect CCM</Link>.</p>
            <Sources ids={["cmsCcm", "mlnCcm", "cmsRpmCodes", "cmsApcm"]} />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[{ id: "compare", label: "Side by side" }, { id: "ccm", label: "Chronic care management" }, { id: "pcm", label: "Principal care management" }, { id: "rpm", label: "Remote patient monitoring" }, { id: "together", label: "Billing in the same month" }, { id: "choose", label: "How to choose" }, { id: "perfect-ccm", label: "What Perfect CCM supports" }, { id: "faq", label: "Questions" }]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="CCM, PCM and RPM questions" />
      <GuideLinks current={path} />
      <CtaBand title="See CCM and APCM billing with a sample patient" text="Walk through time tracking, billing review and the audit pack in Perfect CCM." />
    </>
  );
}
