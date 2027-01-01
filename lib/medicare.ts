// Medicare payment amounts for the care management codes. The billing guide, the APCM guide and
// the revenue calculator all read from this file, so a change here updates every page.
//
// Scope of every amount below:
//   - national average: geographic practice cost indices set to 1.00 (your locality differs)
//   - non-facility (office) setting; facility amounts are lower for the practitioner-time codes
//   - practitioners who are not Qualifying APM Participants (QP amounts are listed separately)
//   - Medicare allowed amount, which includes the patient's 20% coinsurance
//
// Each amount is the code's total non-facility RVU × the conversion factor in force.
// 2026: CY 2026 PFS final rule (CMS-1832-F), conversion factor $33.4009.
// 2027: RVUs from the CY 2027 PFS final rule (CMS-1848-F, RVU27A). The final rule set the
//   conversion factor at $32.6286 ($32.9548 for QPs). Legislation then raised it: the
//   appropriations law signed 12 Dec 2026 added 2.365% (1.864% for QPs) for 1 Jan–31 Mar 2027,
//   and H.R. 2290, signed 29 Dec 2026, extended that increase through 31 Dec 2027. CMS's January
//   2027 files use $33.4002 ($33.5691 for QPs).
// Check against the CMS Physician Fee Schedule Look-Up Tool whenever CMS issues a revised file.

export type ConversionPeriod = {
  from: string; // first date of service, inclusive (ISO)
  to: string; // last date of service, inclusive (ISO)
  standard: number;
  qp: number;
  basis: string;
};

export const conversionFactors: Record<"y2026" | "y2027", ConversionPeriod> = {
  y2026: { from: "2026-01-01", to: "2026-12-31", standard: 33.4009, qp: 33.5675, basis: "CY 2026 PFS final rule (CMS-1832-F)" },
  y2027: { from: "2027-01-01", to: "2027-12-31", standard: 33.4002, qp: 33.5691, basis: "CY 2027 PFS final rule (CMS-1848-F) plus the 2.365% / 1.864% statutory increase, extended through 31 Dec 2027 by H.R. 2290" },
};

// Conversion factors in the CY 2027 final rule before Congress acted. Shown for context only.
export const finalRule2027 = { standard: 32.6286, qp: 32.9548 };

// Total non-facility RVUs (work + practice expense + malpractice).
const rvus = {
  "99490": { y2026: 1.98, y2027: 1.95 },
  "99439": { y2026: 1.51, y2027: 1.52 },
  "99491": { y2026: 2.67, y2027: 2.62 },
  "99437": { y2026: 1.89, y2027: 1.84 },
  "99487": { y2026: 4.32, y2027: 4.31 },
  "99489": { y2026: 2.34, y2027: 2.34 },
  G0556: { y2026: 0.49, y2027: 0.49 },
  G0557: { y2026: 1.61, y2027: 1.62 },
  G0558: { y2026: 3.51, y2027: 3.52 },
} as const;

const labels: Record<keyof typeof rvus, string> = {
  "99490": "CCM, clinical staff, first 20 minutes",
  "99439": "CCM, clinical staff, each additional 20 minutes",
  "99491": "CCM, billing practitioner, first 30 minutes",
  "99437": "CCM, billing practitioner, each additional 30 minutes",
  "99487": "Complex CCM, first 60 minutes",
  "99489": "Complex CCM, each additional 30 minutes",
  G0556: "APCM level 1",
  G0557: "APCM level 2",
  G0558: "APCM level 3",
};

export type RateCode = keyof typeof rvus;

const cents = (n: number) => Math.round(n * 100) / 100;

export const rates = Object.fromEntries(
  (Object.keys(rvus) as RateCode[]).map((code) => [
    code,
    {
      label: labels[code],
      rvu2027: rvus[code].y2027,
      y2026: cents(rvus[code].y2026 * conversionFactors.y2026.standard),
      y2027: cents(rvus[code].y2027 * conversionFactors.y2027.standard),
      y2027Qp: cents(rvus[code].y2027 * conversionFactors.y2027.qp),
    },
  ]),
) as Record<RateCode, { label: string; rvu2027: number; y2026: number; y2027: number; y2027Qp: number }>;

export const ratesChecked = "2027-01-01";

export function usd(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}
