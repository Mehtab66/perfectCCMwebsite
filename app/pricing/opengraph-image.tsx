import { ogSize, renderOg } from "@/lib/og";

export const alt = "Perfect CCM pricing | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Pricing", title: "Perfect CCM pricing", text: "Quoted for each practice. See what we ask and request a quote." });
}
