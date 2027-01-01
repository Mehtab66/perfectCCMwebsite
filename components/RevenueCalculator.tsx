"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { estimateCcm, fieldRules, parseField, type CalculatorInput, type CalculatorResult } from "@/lib/ccm-calculator";
import { rates } from "@/lib/medicare";

// Defaults: 2027 Medicare national average office amounts (lib/medicare.ts). They are starting
// points only: the visitor can change every value, and local amounts differ.
const DEFAULTS: Record<keyof CalculatorInput, string> = {
  patients: "300",
  enrolledPct: "50",
  extraPct: "20",
  rate99490: rates["99490"].y2027.toFixed(2),
  rate99439: rates["99439"].y2027.toFixed(2),
};

const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function NumberField({ id, label, hint, value, error, onChange, decimal, prefix, suffix }: { id: string; label: string; hint?: string; value: string; error?: string; onChange: (value: string) => void; decimal?: boolean; prefix?: string; suffix?: string }) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-[14px] font-semibold text-ink">{label}</label>
      <div className={`mt-2 flex items-center rounded-lg border bg-white focus-within:ring-4 ${error ? "border-danger focus-within:ring-danger/15" : "border-line-strong focus-within:border-teal focus-within:ring-teal/15"}`}>
        {prefix ? <span className="pl-3.5 text-[15px] text-body" aria-hidden="true">{prefix}</span> : null}
        <input id={id} type="text" inputMode={decimal ? "decimal" : "numeric"} autoComplete="off" value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined} aria-describedby={describedBy}
          className="h-12 w-full min-w-0 rounded-lg bg-transparent px-3 text-[16px] text-ink outline-none" />
        {suffix ? <span className="pr-3.5 text-[15px] text-body" aria-hidden="true">{suffix}</span> : null}
      </div>
      {hint ? <p id={`${id}-hint`} className="mt-1.5 text-[13.5px] text-body">{hint}</p> : null}
      {error ? <p id={`${id}-error`} className="mt-1.5 text-[13.5px] font-medium text-danger">{error}</p> : null}
    </div>
  );
}

export function RevenueCalculator() {
  const [raw, setRaw] = useState(DEFAULTS);
  const [last, setLast] = useState<CalculatorResult>(() => estimateCcm(parseAll(DEFAULTS).values));
  const set = (key: keyof CalculatorInput) => (value: string) => setRaw((current) => ({ ...current, [key]: value }));

  const { values, errors } = useMemo(() => parseAll(raw), [raw]);
  const valid = Object.keys(errors).length === 0;
  const result = useMemo(() => (valid ? estimateCcm(values) : null), [valid, values]);
  if (result && (result.annual !== last.annual || result.enrolled !== last.enrolled || result.extra !== last.extra)) setLast(result);
  const shown = result ?? last;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8" onSubmit={(event) => event.preventDefault()} aria-label="CCM revenue assumptions" noValidate>
        <NumberField id="calc-patients" label="Eligible Medicare patients" hint="Patients with two or more qualifying chronic conditions." value={raw.patients} error={errors.patients} onChange={set("patients")} />
        <NumberField id="calc-enrolled" label="Share who enroll and reach 20 minutes" value={raw.enrolledPct} error={errors.enrolledPct} onChange={set("enrolledPct")} decimal suffix="%" />
        <NumberField id="calc-extra" label="Of those, share who reach 40 minutes" hint="Adds one 99439 unit each month." value={raw.extraPct} error={errors.extraPct} onChange={set("extraPct")} decimal suffix="%" />
        <div className="hidden sm:block" />
        <NumberField id="calc-99490" label="Payment for 99490" hint="2027 national average, office." value={raw.rate99490} error={errors.rate99490} onChange={set("rate99490")} decimal prefix="$" />
        <NumberField id="calc-99439" label="Payment for 99439" hint="2027 national average, office." value={raw.rate99439} error={errors.rate99439} onChange={set("rate99439")} decimal prefix="$" />
        <div className="sm:col-span-2">
          <button type="button" className="btn btn-ghost" onClick={() => setRaw(DEFAULTS)}>Reset to defaults</button>
        </div>
      </form>
      <div className="min-w-0">
        <div className="rounded-[22px] border border-teal-200 bg-[linear-gradient(160deg,#e3f4f1_0%,#ffffff_80%)] p-6 sm:p-8" aria-live="polite">
          <p className="text-[15px] font-semibold text-leaf-ink">Estimated Medicare allowed amount</p>
          {valid ? null : <p className="mt-2 text-[14px] font-medium text-danger">Fix the highlighted field to update the estimate. The last valid estimate is shown.</p>}
          <p className="mt-2 text-[40px] font-semibold leading-tight tracking-tight text-ink">{money(shown.annual)}<span className="text-[18px] font-medium text-body"> a year</span></p>
          <p className="mt-1 text-[16px] text-body">{money(shown.monthly)} a month</p>
          <dl className="mt-6 divide-y divide-leaf-line rounded-xl border border-leaf-line bg-white text-[15px]">
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Patients billed 99490 each month</dt><dd className="font-semibold tabular-nums text-ink">{shown.enrolled.toLocaleString("en-US")}</dd></div>
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Patients with one 99439 unit</dt><dd className="font-semibold tabular-nums text-ink">{shown.extra.toLocaleString("en-US")}</dd></div>
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Medicare&apos;s 80% share, a year</dt><dd className="font-semibold tabular-nums text-ink">{money(shown.medicareShare)}</dd></div>
          </dl>
          <p className="mt-5 text-[13.5px] leading-relaxed text-body">Patient counts are rounded to whole patients. The allowed amount includes the patient&apos;s 20% coinsurance, which secondary insurance may cover. This is an estimate before staff costs, denials and local payment differences, not a promise of revenue.</p>
        </div>
        <div className="mt-5 rounded-[18px] border border-line bg-white p-5">
          <p className="text-[15px] font-semibold text-ink">Planning a program this size?</p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-body">Tell us your patient numbers and we&apos;ll send a quote for Perfect CCM, or walk through the workflow with a sample patient.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/contact?topic=pricing" className="btn btn-primary">Ask for a quote</Link>
            <Link href="/demo" className="btn btn-outline">Book a demo</Link>
          </div>
          <p className="mt-4 text-[14.5px] text-body"><Link href="/pricing" className="link">View pricing</Link> to see what a quote covers.</p>
        </div>
      </div>
    </div>
  );
}

function parseAll(raw: Record<keyof CalculatorInput, string>) {
  const values = {} as CalculatorInput;
  const errors: Partial<Record<keyof CalculatorInput, string>> = {};
  for (const key of Object.keys(fieldRules) as (keyof CalculatorInput)[]) {
    const parsed = parseField(raw[key], fieldRules[key]);
    if (parsed.ok) values[key] = parsed.value;
    else { errors[key] = parsed.error; values[key] = 0; }
  }
  return { values, errors };
}
