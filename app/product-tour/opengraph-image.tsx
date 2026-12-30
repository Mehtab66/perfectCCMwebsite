import { ogSize, renderOg } from "@/lib/og";

export const alt = "A CCM month in Perfect CCM | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Product tour", title: "A CCM month in Perfect CCM", text: "From the first call to the claim files, with sample data." });
}
