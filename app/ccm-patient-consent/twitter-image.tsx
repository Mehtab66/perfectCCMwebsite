import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM patient consent: what Medicare requires | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM patient consent", text: "What to tell patients, verbal or written consent and what to document." });
}
