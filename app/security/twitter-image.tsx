import { ogSize, renderOg } from "@/lib/og";

export const alt = "Security built for patient health information | Perfect CCM";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Security", title: "Security built for patient health information", text: "Role-based access, an audit log of every action and encrypted connections." });
}
