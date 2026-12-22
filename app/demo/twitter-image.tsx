import { ogSize, renderOg } from "@/lib/og";

export const alt = "See Perfect CCM with your own workflow | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Request a demo", title: "See Perfect CCM with your own workflow", text: "A 30-minute walkthrough of enrollment, time tracking and month-end claims." });
}
