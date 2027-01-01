import Link from "next/link";
import { GuideArticle } from "@/components/GuideArticle";
import { pageMetadata } from "@/lib/seo";

const path = "/ccm-software-for-small-practices";
const title = "CCM Software for Small and Independent Practices";
const description = "How small and independent practices run chronic care management with a small team, what CCM software should handle, and questions to ask vendors.";

export const metadata = pageMetadata({ title, description, path, keywords: ["CCM software for small practices", "CCM software for independent practices", "chronic care management small practice", "in-house CCM program"] });

const faqs = [
  { q: "Can a practice with one nurse run CCM?", a: "Yes, if the patient count fits the time available. Each enrolled patient needs at least 20 minutes of clinical staff time in a billed month, so plan from minutes rather than headcount." },
  { q: "Should a small practice outsource CCM?", a: "It depends on staff time and how much control you want. Running it in-house keeps patient contact with your own team; outsourcing adds capacity. Either way, the billing practitioner stays responsible for supervision and what is billed." },
  { q: "What does CCM software cost?", a: "Vendors price differently. Perfect CCM is quoted for each practice based on users, patients and connections; the pricing page lists what a quote depends on and the costs outside the software." },
];

export default function SmallPracticesPage() {
  return (
    <GuideArticle path={path} title={title} h1="CCM software for small and independent practices" description={description} published="2027-01-01" crumb="Small and independent practices" parent={{ name: "Who we serve", path: "/who-we-serve" }}
      intro={<p>A small practice can run a solid CCM program in-house. The hard part isn&apos;t the clinical work; it&apos;s keeping track of every patient&apos;s month with a team that also runs the front desk and the clinic.</p>}
      toc={[{ id: "challenges", label: "Challenges for small teams" }, { id: "software", label: "What software should handle" }, { id: "control", label: "Keeping control in-house" }, { id: "cost", label: "Costs to weigh" }, { id: "example", label: "An example practice" }, { id: "evaluate", label: "Questions for vendors" }]}
      sources={["mlnCcm", "cmsCcm"]} faqs={faqs} faqTitle="Small practice questions">
      <p>We&apos;ve combined small and independent practices on one page: both usually run CCM with their own staff, own the billing decisions and need software that doesn&apos;t require an IT team.</p>

      <h2 id="challenges">Challenges for small teams</h2>
      <ul>
        <li><strong>Limited clinical time.</strong> The nurse or medical assistant making CCM calls also rooms patients and answers refill requests.</li>
        <li><strong>Finding eligible patients.</strong> Working out which Medicare patients have two or more qualifying conditions from a patient list takes time.</li>
        <li><strong>Missed follow-ups.</strong> Without a call list, patients who didn&apos;t answer in week one are forgotten until month end.</li>
        <li><strong>Month-end billing.</strong> Adding up minutes and checking consent for every patient by hand is slow and easy to get wrong.</li>
      </ul>

      <h2 id="software">What CCM software should handle</h2>
      <ul>
        <li>A patient list that shows who qualifies and who has consented.</li>
        <li>A daily call list so nobody falls through.</li>
        <li>Care plans the practitioner can approve.</li>
        <li>A running total of each patient&apos;s minutes, with staff and practitioner time kept apart.</li>
        <li>A month-end review that suggests codes and units and flags missing consent or care plans.</li>
        <li>Claim files or data your billing service or clearinghouse can use.</li>
      </ul>
      <p>Perfect CCM does each of these; see <Link href="/features">all features</Link> or the five-screen <Link href="/product-tour">product tour</Link>.</p>

      <h2 id="control">Keeping control in-house</h2>
      <p>Independent practices often want CCM run by their own staff, with their own name on the calls. Look for role-based access so billing staff, coordinators and providers see what they need, an audit log of who did what, reports on enrollment and time, and the ability to export your data if you change vendors. For multi-provider practices, time must land under the right rendering provider.</p>

      <h2 id="cost">Costs to weigh</h2>
      <p>The main costs are staff time, the software and any connections such as calling. Estimate the revenue side with the <Link href="/ccm-revenue-calculator">CCM revenue calculator</Link>, then compare it with staff hours from the <Link href="/ccm-staffing-requirements">staffing guide</Link>. Perfect CCM&apos;s <Link href="/pricing">pricing page</Link> lists what a quote depends on and the costs outside the software, such as Twilio call minutes.</p>

      <h2 id="example">An example practice</h2>
      <p>A fictional two-physician practice finds 240 Medicare patients with two or more chronic conditions and enrolls 90 in the first three months. One medical assistant spends about half her week on CCM calls, working from the daily call list. At month end the office manager reviews the suggested codes, checks two patients flagged for missing consent, and sends the claims through the practice&apos;s billing service.</p>

      <h2 id="evaluate">Questions to ask any CCM vendor</h2>
      <ul>
        <li>Which integrations work today, and which are still being built?</li>
        <li>Does the software submit claims, or produce files for your clearinghouse?</li>
        <li>Who can see what, and is every action logged?</li>
        <li>What training and support are included in the quote?</li>
        <li>Can you export all your data, in what format, and at what cost?</li>
      </ul>
      <p>Perfect CCM&apos;s answers: see <Link href="/integrations">integrations</Link>, <Link href="/security">security</Link> and <Link href="/pricing">pricing</Link>, or <Link href="/demo">request a demo</Link>.</p>
    </GuideArticle>
  );
}
