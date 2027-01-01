import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM vs PCM vs RPM: which Medicare program fits | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM vs PCM vs RPM", text: "Eligibility, codes and which can be billed in the same month." });
}
