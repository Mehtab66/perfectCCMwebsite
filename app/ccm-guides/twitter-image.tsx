import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM guides for practices | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM guides for practices", text: "Eligibility, codes, APCM, consent, care plans and audits in plain language." });
}
