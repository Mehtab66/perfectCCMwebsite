import { ogSize, renderOg } from "@/lib/og";

export const alt = "Integrations | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Integrations", title: "EHR, phone, calendar and claims integrations", text: "FHIR EHRs such as eClinicalWorks, Twilio calling, Google Calendar and 837P claim files." });
}
