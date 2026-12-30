import { ogSize, renderOg } from "@/lib/og";

export const alt = "Contact Perfect CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Contact", title: "Contact Perfect CCM", text: "Questions about CCM software, integrations, pricing or security." });
}
