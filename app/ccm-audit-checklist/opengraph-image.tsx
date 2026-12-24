import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM audit checklist | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM audit checklist", text: "What to check in every billed patient-month." });
}
