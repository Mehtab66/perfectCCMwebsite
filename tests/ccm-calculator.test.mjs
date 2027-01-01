// Run with: npm test  (Node 22.18+ strips TypeScript types, so the .ts modules load directly.)
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateCcm, fieldRules, parseField } from "../lib/ccm-calculator.ts";
import { conversionFactors, rates } from "../lib/medicare.ts";

const base = { patients: 300, enrolledPct: 50, extraPct: 20, rate99490: 65.13, rate99439: 50.77 };

test("default scenario", () => {
  const r = estimateCcm(base);
  assert.equal(r.enrolled, 150);
  assert.equal(r.extra, 30);
  assert.equal(r.monthly, 150 * 65.13 + 30 * 50.77);
  assert.equal(r.annual, Math.round(r.monthly * 12 * 100) / 100);
  assert.equal(r.medicareShare, Math.round(r.annual * 0.8 * 100) / 100);
});

test("zero patients and zero percentages give zero", () => {
  assert.deepEqual(estimateCcm({ ...base, patients: 0 }), { enrolled: 0, extra: 0, monthly: 0, annual: 0, medicareShare: 0 });
  assert.equal(estimateCcm({ ...base, enrolledPct: 0 }).annual, 0);
  assert.equal(estimateCcm({ ...base, extraPct: 0 }).extra, 0);
});

test("patients are rounded to whole patients", () => {
  const r = estimateCcm({ ...base, patients: 7, enrolledPct: 50, extraPct: 50 }); // 3.5 -> 4, 2 -> 2
  assert.equal(r.enrolled, 4);
  assert.equal(r.extra, 2);
  assert.ok(Number.isInteger(estimateCcm({ ...base, patients: 333, enrolledPct: 33.3 }).enrolled));
});

test("out-of-range and invalid numbers are clamped, never NaN", () => {
  const r = estimateCcm({ patients: -5, enrolledPct: 150, extraPct: NaN, rate99490: -1, rate99439: Infinity });
  for (const v of Object.values(r)) assert.ok(Number.isFinite(v) && v >= 0);
  assert.equal(estimateCcm({ ...base, enrolledPct: 150 }).enrolled, 300);
});

test("100% enrolment and 100% extra", () => {
  const r = estimateCcm({ ...base, patients: 10, enrolledPct: 100, extraPct: 100 });
  assert.equal(r.enrolled, 10);
  assert.equal(r.extra, 10);
});

test("parseField rejects empty, negative, text and too-large values", () => {
  assert.equal(parseField("", fieldRules.patients).ok, false);
  assert.equal(parseField("   ", fieldRules.patients).ok, false);
  assert.equal(parseField("-3", fieldRules.patients).ok, false);
  assert.equal(parseField("abc", fieldRules.patients).ok, false);
  assert.equal(parseField("1e3", fieldRules.patients).ok, false);
  assert.equal(parseField("100001", fieldRules.patients).ok, false);
  assert.equal(parseField("101", fieldRules.enrolledPct).ok, false);
});

test("parseField: decimals allowed for percentages and rates, not for patients", () => {
  assert.deepEqual(parseField("12.5", fieldRules.enrolledPct), { ok: true, value: 12.5 });
  assert.deepEqual(parseField("65.13", fieldRules.rate99490), { ok: true, value: 65.13 });
  assert.equal(parseField("10.5", fieldRules.patients).ok, false);
  assert.deepEqual(parseField("1,200", fieldRules.patients), { ok: true, value: 1200 });
  assert.deepEqual(parseField("0", fieldRules.patients), { ok: true, value: 0 });
});

test("2027 rates reproduce RVU x conversion factor", () => {
  assert.equal(conversionFactors.y2027.standard, 33.4002);
  assert.equal(rates["99490"].y2027, 65.13);
  assert.equal(rates["99439"].y2027, 50.77);
  assert.equal(rates.G0557.y2027, 54.11);
  assert.equal(rates["99490"].y2026, 66.13);
  for (const r of Object.values(rates)) assert.equal(r.y2027, Math.round(r.rvu2027 * 33.4002 * 100) / 100);
});
