import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM staffing requirements";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM staffing requirements", text: "Who can bill, whose time counts and how to plan capacity." });
}
