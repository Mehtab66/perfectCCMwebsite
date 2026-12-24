import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM care plan requirements and template | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM care plan requirements", text: "What goes in the plan, who approves it and how to keep it current." });
}
