// Medicare national average payment amounts for the care management codes, office (non-facility)
// setting, for practices that aren't Qualifying APM Participants. One source for the billing guide,
// the APCM guide and the revenue calculator.
//
// 2026: CY 2026 PFS final rule (CMS-1832-F), conversion factor $33.4009.
// 2027: estimated from the CY 2027 PFS final rule (CMS-1848-F) relative value units × the 2027
// conversion factor $32.6286 with geographic factors set to 1. CMS publishes its own 2027 amounts
// in the Physician Fee Schedule Look-Up Tool; replace these when they differ.
export const rates = {
  "99490": { label: "CCM, clinical staff, first 20 minutes", y2026: 66.13, y2027: 63.63 },
  "99439": { label: "CCM, clinical staff, each additional 20 minutes", y2026: 50.44, y2027: 49.6 },
  "99491": { label: "CCM, billing practitioner, first 30 minutes", y2026: 89.18, y2027: 85.49 },
  "99437": { label: "CCM, billing practitioner, each additional 30 minutes", y2026: 63.13, y2027: 60.04 },
  "99487": { label: "Complex CCM, first 60 minutes", y2026: 144.29, y2027: 140.63 },
  "99489": { label: "Complex CCM, each additional 30 minutes", y2026: 78.16, y2027: 76.35 },
  G0556: { label: "APCM level 1", y2026: 16.37, y2027: 15.99 },
  G0557: { label: "APCM level 2", y2026: 53.78, y2027: 52.86 },
  G0558: { label: "APCM level 3", y2026: 117.24, y2027: 114.85 },
} as const;

export type RateCode = keyof typeof rates;
export const conversionFactor = { y2026: 33.4009, y2027: 32.6286, y2027Qp: 32.9548 };
export const ratesChecked = "2026-12-31";

export function usd(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}
