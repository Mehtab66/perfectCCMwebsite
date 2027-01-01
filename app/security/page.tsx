import { CtaBand, FeatureList, PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Security and Access Control for Patient Data",
  description:
    "How Perfect CCM protects patient information: role-based access, an audit log of every view and change, HTTPS, secure sessions and no deleted records.",
  path: "/security",
  keywords: ["CCM software security", "PHI access control", "healthcare audit log", "role-based access healthcare software"],
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Security", path: "/security" }];

const items = [
  { icon: "lock", title: "Access by role", text: "Each person signs in with their own account and sees only what their role needs. Billing specialists don't open clinical charts; partners see only patients they referred." },
  { icon: "audit", title: "Audit log of every action", text: "Viewing a chart, changing a care plan, downloading a claim: each is recorded with who, what and when, and can be reviewed on the page where it happened." },
  { icon: "consent", title: "Encrypted connections", text: "Perfect CCM is served only over HTTPS, so information is encrypted between the browser and the server." },
  { icon: "users", title: "Secure sessions", text: "Sign-in sessions use secure, HTTP-only cookies, and repeated failed sign-ins are slowed down to stop password guessing." },
  { icon: "plan", title: "Records keep their history", text: "Staff can't delete patient records, notes or care plans from the app; patients are ended or discharged instead. Submitted claims keep their history, including corrections and voids. Ask us about returning or removing data when a contract ends." },
  { icon: "claim", title: "No surprise data sharing", text: "Claims are not sent to outside services automatically. Your team decides where each claim file goes." },
  { icon: "spark", title: "AI help for notes is opt-in", text: "AI help for chart notes and care plans is off until an administrator turns it on. Patient names, dates, phone numbers and IDs are removed from that text before it is sent." },
  { icon: "video", title: "Team call summaries are announced", text: "When AI is set up on the server, staff voice and video calls are recorded for an AI summary, with a banner shown to everyone on the call. Call audio isn't de-identified, and the audio itself isn't stored." },
  { icon: "audit", title: "AI use is audited", text: "Each AI request is logged with who made it and the feature used, and call summaries can only be read by the people on the call." },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Security built for patient health information">
        <p>A CCM program handles protected health information every day. Perfect CCM is designed so the right people see the right records, and every access leaves a trace.</p>
      </PageIntro>
      <section aria-labelledby="controls-h" className="py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <h2 id="controls-h" className="h2 max-w-[12ch]">How patient data is protected</h2>
          <FeatureList items={items} />
        </div>
      </section>
      <CtaBand title="Have security questions?" text="Ask us about access control, auditing and hosting during your demo." />
    </>
  );
}
