import { ogSize, renderOg } from "@/lib/og";

export const alt = "How to start a chronic care management program";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "How to start a CCM program", text: "Patients, staff, consent, care plans and the monthly routine." });
}
