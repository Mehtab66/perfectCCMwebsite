import { ogSize, renderOg } from "@/lib/og";

export const alt = "APCM vs CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "APCM vs CCM", text: "G0556 to G0558 compared with time-based chronic care management." });
}
