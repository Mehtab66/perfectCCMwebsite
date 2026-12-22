import { ogSize, renderOg } from "@/lib/og";

export const alt = "What is chronic care management? | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "What is chronic care management?", text: "Who qualifies, what practices must provide and how to start a CCM program." });
}
