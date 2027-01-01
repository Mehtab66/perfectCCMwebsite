import { ogSize, renderOg } from "@/lib/og";

export const alt = "Perfect CCM editorial policy";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "About", title: "Editorial policy", text: "How we research, update and correct our Medicare guides." });
}
