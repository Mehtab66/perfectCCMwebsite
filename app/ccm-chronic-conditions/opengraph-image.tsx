import { ogSize, renderOg } from "@/lib/og";

export const alt = "Chronic conditions that qualify for CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "Chronic conditions that qualify for CCM", text: "The Medicare rule, common conditions and ICD-10 categories." });
}
