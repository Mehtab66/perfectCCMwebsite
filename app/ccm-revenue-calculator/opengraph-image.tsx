import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM revenue calculator | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Calculator", title: "CCM revenue calculator", text: "Estimate Medicare CCM revenue from your own assumptions." });
}
