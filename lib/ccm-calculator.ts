// CCM revenue estimate. Pure functions with no imports, so node --test can run them directly.
//
// Rounding: a practice bills whole patients, so enrolled patients and patients with a 99439 unit
// are rounded to the nearest whole patient before multiplying. The result page says so.

export type CalculatorInput = {
  patients: number; // eligible Medicare patients
  enrolledPct: number; // share who enroll and reach 20 minutes, 0–100
  extraPct: number; // of those, share who reach 40 minutes, 0–100
  rate99490: number; // dollars
  rate99439: number; // dollars
};

export type CalculatorResult = {
  enrolled: number;
  extra: number;
  monthly: number;
  annual: number;
  medicareShare: number; // 80% of the allowed amount, a year
};

export type FieldRule = { min: number; max: number; integer?: boolean };

export const fieldRules: Record<keyof CalculatorInput, FieldRule> = {
  patients: { min: 0, max: 100000, integer: true },
  enrolledPct: { min: 0, max: 100 },
  extraPct: { min: 0, max: 100 },
  rate99490: { min: 0, max: 1000 },
  rate99439: { min: 0, max: 1000 },
};

export type Parsed = { ok: true; value: number } | { ok: false; error: string };

// Turns what the visitor typed into a number, or an error message for the field.
export function parseField(raw: string, rule: FieldRule): Parsed {
  const text = raw.trim().replace(/,/g, "");
  if (text === "") return { ok: false, error: "Enter a number." };
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(text)) return { ok: false, error: "Enter a number, using digits only." };
  const value = Number(text);
  if (!Number.isFinite(value)) return { ok: false, error: "Enter a number." };
  if (value < rule.min) return { ok: false, error: `Enter ${rule.min} or more.` };
  if (value > rule.max) return { ok: false, error: `Enter ${rule.max.toLocaleString("en-US")} or less.` };
  if (rule.integer && !Number.isInteger(value)) return { ok: false, error: "Enter a whole number." };
  return { ok: true, value };
}

const cents = (n: number) => Math.round(n * 100) / 100;

export function estimateCcm(input: CalculatorInput): CalculatorResult {
  const clamp = (n: number, rule: FieldRule) => (Number.isFinite(n) ? Math.min(Math.max(n, rule.min), rule.max) : rule.min);
  const patients = Math.floor(clamp(input.patients, fieldRules.patients));
  const enrolledPct = clamp(input.enrolledPct, fieldRules.enrolledPct);
  const extraPct = clamp(input.extraPct, fieldRules.extraPct);
  const rate99490 = clamp(input.rate99490, fieldRules.rate99490);
  const rate99439 = clamp(input.rate99439, fieldRules.rate99439);

  const enrolled = Math.round((patients * enrolledPct) / 100);
  const extra = Math.round((enrolled * extraPct) / 100);
  const monthly = cents(enrolled * rate99490 + extra * rate99439);
  const annual = cents(monthly * 12);
  return { enrolled, extra, monthly, annual, medicareShare: cents(annual * 0.8) };
}
