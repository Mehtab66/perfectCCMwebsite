import { ogSize, renderOg } from "@/lib/og";

export const alt = "Chronic care management features for the whole care team | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Features", title: "Chronic care management features for the whole care team", text: "Enrollment, care plans, CCM time tracking, billing review and claims." });
}
