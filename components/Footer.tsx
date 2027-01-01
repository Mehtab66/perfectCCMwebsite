import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const groups = [
  { title: "Product", links: [["/features", "Features"], ["/integrations", "Integrations"], ["/features#time", "CCM time tracking"], ["/features#billing", "Billing and claims"], ["/security", "Security and access"]] },
  { title: "Guides", links: [["/ccm-guides", "All CCM guides"], ["/what-is-chronic-care-management", "What is CCM?"], ["/ccm-chronic-conditions", "Qualifying chronic conditions"], ["/ccm-billing", "CCM billing and CPT codes"], ["/apcm-vs-ccm", "APCM vs CCM"], ["/ccm-audit-checklist", "CCM audit checklist"]] },
  { title: "Integrations", links: [["/integrations/eclinicalworks", "eClinicalWorks"], ["/integrations/athenahealth", "athenahealth"], ["/integrations/epic", "Epic"], ["/integrations/twilio", "Twilio"], ["/integrations/ringcentral", "RingCentral"]] },
  { title: "Company", links: [["/about", "About"], ["/product-tour", "Product tour"], ["/pricing", "Pricing"], ["/contact", "Contact"], ["/demo", "Request a demo"], ["/privacy", "Privacy notice"], ["/terms", "Terms of use"], [site.appUrl, "Sign in"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-leaf-line bg-leaf text-body">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr_1fr]">
        <div>
          <Image src="/brand/logo.svg" alt={site.name} width={156} height={36} unoptimized />
          <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed">
            Chronic care management software for medical practices: enrollment, care plans, time tracking and Medicare CCM claims in one record.
          </p>
          <p className="mt-5 text-[15px]">
            <a href={`mailto:${site.email}`} className="font-semibold text-teal-darker underline decoration-teal-300 underline-offset-4 hover:decoration-teal-darker">{site.email}</a>
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="text-[14px] font-semibold text-ink">{group.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {group.links.map(([href, label]) => (
                <li key={href}>
                  {href.startsWith("http") ? <a href={href} className="hover:text-teal-darker">{label}</a> : <Link href={href} prefetch={false} className="hover:text-teal-darker">{label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-leaf-line">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-body sm:flex-row sm:justify-between">
          <p>© {new Date(site.updated).getFullYear()} {site.name}. All rights reserved.</p>
          <p>CPT is a registered trademark of the American Medical Association.</p>
        </div>
      </div>
    </footer>
  );
}
