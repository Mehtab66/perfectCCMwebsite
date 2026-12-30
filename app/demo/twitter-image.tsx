import { ogSize, renderOg } from "@/lib/og";

export const alt = "See your practice's workflow with a sample patient | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Request a demo", title: "See your practice's workflow with a sample patient", text: "A 30-minute walkthrough of enrollment, time tracking and month-end claims." });
}
