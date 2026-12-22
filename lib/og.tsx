import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "Perfect CCM: chronic care management software for medical practices";

type Og = { eyebrow?: string; title?: string; text?: string };

// The social sharing card: brand mark, page headline and the minute bar from the home page.
export function renderOg({
  eyebrow = "Chronic care management software",
  title = "Chronic care management software, from first call to paid claim",
  text = "Consent, care plans, CCM time tracking and Medicare claims in one record.",
}: Og = {}) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 80px", background: "linear-gradient(135deg, #0A2A40 0%, #0A3D62 55%, #0F8A75 120%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <path d="M51.9 15.3 A26 26 0 1 0 51.9 48.7" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
              <path d="M43.3 22.6 A14.5 14.5 0 1 0 43.3 41.4" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
              <polyline points="9,32 20,32 24.5,24 30.5,42 35.5,18 40,36 43,32 55,32" fill="none" stroke="#7FE3C9" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>
              <span>Perfect</span><span style={{ color: "#7FE3C9" }}>CCM</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#7FE3C9", border: "2px solid rgba(127,227,201,.4)", borderRadius: 999, padding: "8px 22px" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 60 ? 62 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "rgba(255,255,255,.75)", maxWidth: 960 }}>{text}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", width: 520, height: 14, borderRadius: 7, background: "rgba(255,255,255,.15)" }}>
            <div style={{ width: 234, height: 14, borderRadius: 7, background: "linear-gradient(90deg, #14A38B, #7FE3C9)" }} />
          </div>
          <div style={{ fontSize: 26, color: "#7FE3C9", fontWeight: 700 }}>27 min</div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,.7)" }}>CPT 99490</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
