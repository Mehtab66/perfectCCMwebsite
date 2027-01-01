import { ogSize, renderOg } from "@/lib/og";

export const alt = "Chronic care management for FQHCs and rural health clinics | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM for FQHCs and RHCs", text: "The codes that replaced G0511, claims and payment." });
}
