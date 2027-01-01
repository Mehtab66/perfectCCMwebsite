import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM software for small and independent practices";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "Small and independent practices", text: "Running CCM in-house with a small team." });
}
