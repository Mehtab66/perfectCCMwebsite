import Link from "next/link";
import { ArticleMeta, CtaBand, Faq, GuideLinks, PageIntro, Sources, Toc } from "@/components/Blocks";
import { JsonLd, articleSchema, breadcrumbs, faqPage, pageMetadata } from "@/lib/seo";

const path = "/ccm-chronic-conditions";
const title = "CCM Qualifying Chronic Conditions and ICD-10 Codes";
const description =
  "Which chronic conditions qualify for Medicare chronic care management (CCM): the CMS rule, common qualifying diseases with ICD-10 codes and how to count them.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["CCM eligible conditions", "chronic conditions list for CCM", "CCM qualifying diagnoses", "chronic care management conditions", "CCM ICD-10 codes", "chronic diseases Medicare CCM", "who qualifies for CCM"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "CCM guides", path: "/ccm-guides" },
  { name: "Qualifying chronic conditions", path },
];

// Common chronic conditions in CCM programs, grouped by body system, with their ICD-10-CM categories.
const groups: { system: string; items: [string, string][] }[] = [
  { system: "Heart and blood vessels", items: [["High blood pressure (hypertension)", "I10 to I16"], ["Heart failure", "I50"], ["Coronary artery disease", "I20 to I25"], ["Atrial fibrillation", "I48"], ["Heart valve or heart muscle disease", "I34, I35, I42"], ["Stroke and its effects", "I63, I69"], ["Peripheral vascular disease", "I70, I73.9"]] },
  { system: "Metabolic and endocrine", items: [["Diabetes (type 1, type 2 and other)", "E08 to E13"], ["High cholesterol", "E78"], ["Obesity", "E66"], ["Thyroid disease", "E03, E05"]] },
  { system: "Lungs and breathing", items: [["COPD and emphysema", "J43, J44"], ["Asthma", "J45"], ["Interstitial lung disease", "J84"], ["Obstructive sleep apnea", "G47.33"]] },
  { system: "Kidneys and urinary", items: [["Chronic kidney disease", "N18"], ["Anemia in chronic kidney disease", "D63"], ["Enlarged prostate", "N40"]] },
  { system: "Brain and nervous system", items: [["Dementia and Alzheimer's disease", "F01 to F03, G30"], ["Parkinson's disease", "G20"], ["Epilepsy", "G40"], ["Multiple sclerosis", "G35"], ["Chronic pain", "G89.2"]] },
  { system: "Mental and behavioral health", items: [["Depression", "F32, F33"], ["Anxiety disorders", "F41"], ["Bipolar disorder and schizophrenia", "F20, F25, F31"], ["Alcohol or drug use disorder", "F10 to F19"]] },
  { system: "Bones, joints and muscles", items: [["Osteoarthritis", "M15 to M19"], ["Rheumatoid arthritis", "M05, M06"], ["Osteoporosis", "M80, M81"]] },
  { system: "Other long-term conditions", items: [["Cancer", "C00 to C96"], ["Chronic liver disease", "K70, K73, K74"], ["Crohn's disease and ulcerative colitis", "K50, K51"], ["HIV", "B20"], ["Chronic viral hepatitis", "B18"], ["Sickle cell disease", "D57"], ["Glaucoma", "H40"], ["Macular degeneration", "H35.3"]] },
];

const faqs = [
  { q: "Does CMS publish a list of CCM-eligible conditions?", a: "No. CMS sets criteria instead of a list: two or more chronic conditions expected to last at least 12 months or until death, that put the patient at significant risk of death, acute exacerbation or decompensation, or functional decline." },
  { q: "Do high blood pressure and high cholesterol count as two conditions?", a: "They are two different conditions, so they can count as two when each meets the criteria for that patient and the record supports it." },
  { q: "Do two diabetes codes count as two conditions?", a: "No. E11.9 and E11.65 describe the same condition, type 2 diabetes, so they count once. Count conditions, not codes." },
  { q: "Can a patient with one chronic condition get CCM?", a: "Not standard CCM, which needs two or more. A patient with one high-risk condition may qualify for principal care management (PCM), and primary care practices can bill APCM level 1 (G0556) for patients with one or no chronic conditions." },
  { q: "Does the diagnosis need to be on the claim?", a: "The qualifying conditions should be documented in the medical record and reported on the claim with the CCM codes, consistent with your coding practices and payer rules." },
];

export default function ConditionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={articleSchema({ path, title, description, published: "2026-12-24" })} />
      <JsonLd data={faqPage(faqs)} />
      <PageIntro crumbs={crumbs} title="Chronic conditions that qualify for CCM">
        <p>Medicare chronic care management is for patients with two or more chronic conditions. Here is the rule, the conditions practices see most often, and how to count them correctly.</p>
      </PageIntro>

      <article className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div className="prose-ccm min-w-0 max-w-3xl">
            <ArticleMeta path="/ccm-chronic-conditions" />
            <h2 id="rule">The Medicare rule</h2>
            <p>A patient qualifies for CCM when they have <strong>two or more chronic conditions</strong> that are:</p>
            <ul>
              <li>expected to last at least 12 months, or until the patient&apos;s death, and</li>
              <li>place the patient at significant risk of death, acute exacerbation or decompensation, or functional decline.</li>
            </ul>
            <p>Complex CCM (CPT 99487) also needs moderate or high complexity medical decision making and at least 60 minutes of clinical staff time in the month. See the <Link href="/ccm-billing#ccm-codes">CCM code table</Link> for every code.</p>

            <h2 id="list">Common qualifying chronic conditions</h2>
            <p>CMS doesn&apos;t keep an official list. These are conditions that commonly meet the criteria, with their ICD-10-CM categories. Whether a condition qualifies depends on the patient, and the record must support it.</p>
            {groups.map((group) => (
              <div key={group.system}>
                <h3>{group.system}</h3>
                <div tabIndex={0} role="region" aria-label={`${group.system}: conditions and ICD-10-CM codes`} className="not-prose my-4 overflow-x-auto rounded-[14px] border border-leaf-line bg-white">
                  <table className="w-full min-w-[420px] text-left text-[15px]">
                    <caption className="sr-only">{`${group.system}: qualifying conditions and example ICD-10-CM codes`}</caption>
                    <thead className="bg-leaf text-[13.5px] font-semibold text-leaf-ink">
                      <tr><th scope="col" className="px-5 py-2.5">Condition</th><th scope="col" className="px-5 py-2.5">ICD-10-CM</th></tr>
                    </thead>
                    <tbody className="divide-y divide-leaf-line">
                      {group.items.map(([name, codes]) => (
                        <tr key={name}><th scope="row" className="px-5 py-2.5 font-medium text-ink">{name}</th><td className="px-5 py-2.5 font-mono text-[14px] text-body">{codes}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <h2 id="count">How to count conditions</h2>
            <ul>
              <li><strong>Count conditions, not codes.</strong> Two diabetes codes are one condition.</li>
              <li><strong>Use the current problem list.</strong> A condition that has resolved doesn&apos;t count.</li>
              <li><strong>Check the risk.</strong> Each condition should put the patient at risk of decline, exacerbation or death, as documented by the practitioner.</li>
              <li><strong>Note the conditions in the care plan.</strong> The <Link href="/ccm-care-plan">CCM care plan</Link> lists each condition with goals and interventions.</li>
            </ul>

            <h2 id="find">Finding eligible patients in your practice</h2>
            <p>A report of Medicare patients with two or more of the conditions above, seen in the past year, is a good way to find candidates. Then confirm eligibility, record <Link href="/ccm-patient-consent">consent</Link> and schedule the initiating visit where needed.</p>
            <p>Perfect CCM&apos;s Revenue finder reads a patient list export with diagnosis codes, groups the codes into chronic conditions like the list above and estimates how many patients qualify for care management. You choose a file on your device and it is processed in your browser; it isn&apos;t sent to Perfect CCM. Or try the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link> with your own assumptions.</p>

            <Sources ids={["cmsCcm", "cmsApcm"]} note="ICD-10-CM categories are examples for orientation, not coding advice; code to the highest specificity the record supports. This guide isn't billing advice." />
          </div>
          <aside className="hidden lg:block">
            <Toc items={[
              { id: "rule", label: "The Medicare rule" },
              { id: "list", label: "Common qualifying conditions" },
              { id: "count", label: "How to count conditions" },
              { id: "find", label: "Finding eligible patients" },
              { id: "faq", label: "Common questions" },
            ]} />
          </aside>
        </div>
      </article>

      <Faq items={faqs} title="Questions about CCM conditions" />
      <GuideLinks current={path} />
      <CtaBand title="Find and enroll eligible patients" text="See how Perfect CCM checks eligibility, records consent and builds the call list in a 30-minute demo." />
    </>
  );
}
