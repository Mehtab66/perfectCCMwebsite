import { ogSize, renderOg } from "@/lib/og";

export const alt = "Built for the practices and people who run CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Who it's for", title: "Built for the practices and people who run CCM", text: "Primary care, specialty practices and every role on the care team." });
}
