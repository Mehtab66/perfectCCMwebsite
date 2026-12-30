"use client";

import { useMemo, useState } from "react";
import { rates } from "@/lib/medicare";

// Defaults: estimated 2027 Medicare national average office amounts (lib/medicare.ts).
// They are starting points only: the visitor can change every value, and local amounts differ.
const DEFAULTS = { patients: 300, enrolled: 50, extra: 20, rate99490: rates["99490"].y2027, rate99439: rates["99439"].y2027 };

const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function NumberField({ id, label, hint, value, onChange, min = 0, max, step = 1, prefix, suffix }: { id: string; label: string; hint?: string; value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number; prefix?: string; suffix?: string }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-[14px] font-semibold text-ink">{label}</label>
      <div className="mt-2 flex items-center rounded-lg border border-line-strong bg-white focus-within:border-teal focus-within:ring-4 focus-within:ring-teal/15">
        {prefix ? <span className="pl-3.5 text-[15px] text-body" aria-hidden="true">{prefix}</span> : null}
        <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={Number.isFinite(value) ? value : ""}
          onChange={(event) => { const next = Number(event.target.value); onChange(Number.isFinite(next) ? Math.min(Math.max(next, min), max ?? next) : 0); }}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="h-12 w-full min-w-0 rounded-lg bg-transparent px-3 text-[16px] text-ink outline-none" />
        {suffix ? <span className="pr-3.5 text-[15px] text-body" aria-hidden="true">{suffix}</span> : null}
      </div>
      {hint ? <p id={`${id}-hint`} className="mt-1.5 text-[13.5px] text-body">{hint}</p> : null}
    </div>
  );
}

export function RevenueCalculator() {
  const [values, setValues] = useState(DEFAULTS);
  const set = (key: keyof typeof DEFAULTS) => (value: number) => setValues((current) => ({ ...current, [key]: value }));

  const result = useMemo(() => {
    const enrolled = Math.round(values.patients * (values.enrolled / 100));
    const extra = Math.round(enrolled * (values.extra / 100));
    const monthly = enrolled * values.rate99490 + extra * values.rate99439;
    return { enrolled, extra, monthly, annual: monthly * 12, medicareShare: monthly * 12 * 0.8 };
  }, [values]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8" onSubmit={(event) => event.preventDefault()} aria-label="CCM revenue assumptions">
        <NumberField id="calc-patients" label="Eligible Medicare patients" hint="Patients with two or more qualifying chronic conditions." value={values.patients} onChange={set("patients")} max={100000} />
        <NumberField id="calc-enrolled" label="Share who enroll and reach 20 minutes" value={values.enrolled} onChange={set("enrolled")} max={100} suffix="%" />
        <NumberField id="calc-extra" label="Of those, share who reach 40 minutes" hint="Adds one 99439 unit each month." value={values.extra} onChange={set("extra")} max={100} suffix="%" />
        <div className="hidden sm:block" />
        <NumberField id="calc-99490" label="Payment for 99490" hint="2027 national average (estimate), office." value={values.rate99490} onChange={set("rate99490")} step={0.01} max={1000} prefix="$" />
        <NumberField id="calc-99439" label="Payment for 99439" hint="2027 national average (estimate), office." value={values.rate99439} onChange={set("rate99439")} step={0.01} max={1000} prefix="$" />
        <div className="sm:col-span-2">
          <button type="button" className="btn btn-ghost" onClick={() => setValues(DEFAULTS)}>Reset to defaults</button>
        </div>
      </form>
      <div className="min-w-0" aria-live="polite">
        <div className="rounded-[22px] border border-teal-200 bg-[linear-gradient(160deg,#e3f4f1_0%,#ffffff_80%)] p-6 sm:p-8">
          <p className="text-[15px] font-semibold text-leaf-ink">Estimated Medicare allowed amount</p>
          <p className="mt-2 text-[40px] font-semibold leading-tight tracking-tight text-ink">{money(result.annual)}<span className="text-[18px] font-medium text-body"> a year</span></p>
          <p className="mt-1 text-[16px] text-body">{money(result.monthly)} a month</p>
          <dl className="mt-6 divide-y divide-leaf-line rounded-xl border border-leaf-line bg-white text-[15px]">
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Patients billed 99490 each month</dt><dd className="font-semibold tabular-nums text-ink">{result.enrolled.toLocaleString("en-US")}</dd></div>
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Patients with one 99439 unit</dt><dd className="font-semibold tabular-nums text-ink">{result.extra.toLocaleString("en-US")}</dd></div>
            <div className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">Medicare&apos;s 80% share, a year</dt><dd className="font-semibold tabular-nums text-ink">{money(result.medicareShare)}</dd></div>
          </dl>
          <p className="mt-5 text-[13.5px] leading-relaxed text-body">The allowed amount includes the patient&apos;s 20% coinsurance, which secondary insurance may cover. This is an estimate before staff costs, denials and local payment differences, not a promise of revenue.</p>
        </div>
      </div>
    </div>
  );
}
