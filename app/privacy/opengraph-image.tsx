import { ogSize, renderOg } from "@/lib/og";

export const alt = "Website privacy notice | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Privacy", title: "Website privacy notice", text: "How the Perfect CCM website handles form details and analytics." });
}
