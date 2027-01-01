import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM billing denials and how to prevent them";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM billing denials", text: "Rejected vs denied claims, causes and corrections." });
}
