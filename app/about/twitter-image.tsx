import { ogSize, renderOg } from "@/lib/og";

export const alt = "About Perfect CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "About", title: "About Perfect CCM", text: "Chronic care management software for medical practices." });
}
