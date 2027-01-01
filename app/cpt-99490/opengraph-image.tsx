import { ogSize, renderOg } from "@/lib/og";

export const alt = "CPT 99490 billing requirements";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CPT 99490", text: "The 20-minute clinical staff code, with 99439 and examples." });
}
