import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM software implementation guide";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM software implementation", text: "Setup steps and a printable go-live checklist." });
}
