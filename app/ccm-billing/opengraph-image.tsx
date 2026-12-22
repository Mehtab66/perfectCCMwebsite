import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM billing and CPT codes, explained | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM billing guide", title: "CCM billing and CPT codes, explained", text: "99490, 99439, 99491, 99437, 99487 and 99489: minutes, rules and documentation." });
}
