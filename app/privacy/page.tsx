import { PageIntro } from "@/components/Blocks";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Website Privacy Notice",
  description: "How the Perfect CCM website handles the details you send through its forms, and what its analytics record.",
  path: "/privacy",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Website privacy notice", path: "/privacy" }];

// Describes only what this website's code does. The Perfect CCM app has its own agreements with customers.
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <PageIntro crumbs={crumbs} title="Website privacy notice">
        <p>This notice covers www.perfectccm.com, the public website. It doesn&apos;t cover the Perfect CCM application, which customers use under their own agreements.</p>
      </PageIntro>
      <article className="py-14 sm:py-16">
        <div className="wrap max-w-3xl prose-ccm min-w-0">
          <p className="text-[14px]">Effective 31 December 2026.</p>
          <h2>What you send through our forms</h2>
          <p>The demo request and contact forms ask for your name, practice name, work email and, optionally, phone number, role, the size of your CCM program and a message. We use these details only to reply to you and arrange a demo.</p>
          <p>The forms are not for patient information. Please don&apos;t include patient names, dates of birth or other health details.</p>
          <h2>Where it goes</h2>
          <p>Your details are sent by email to {site.email} through our email delivery provider. If online sending isn&apos;t available, the form offers to open your own email app instead, and nothing is sent until you press send there.</p>
          <h2>Analytics</h2>
          <p>If analytics is turned on, the website counts page views and three form events: a form was started, a request was accepted, or a request failed. Those events record only the form type, a fixed topic label and the page path. They never include what you typed. The analytics we use doesn&apos;t set cookies.</p>
          <h2>Your choices</h2>
          <p>To ask what we hold about you, or to have it deleted, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </article>
    </>
  );
}
