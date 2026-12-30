import { ogSize, renderOg } from "@/lib/og";

export const alt = "Website terms of use | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Terms", title: "Website terms of use", text: "The terms for using the public Perfect CCM website." });
}
