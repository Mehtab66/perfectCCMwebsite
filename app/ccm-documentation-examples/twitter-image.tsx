import { ogSize, renderOg } from "@/lib/og";

export const alt = "CCM documentation examples";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "CCM guide", title: "CCM documentation examples", text: "Fictional consent notes, time logs and care plan updates." });
}
