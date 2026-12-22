"use client";

import { useState, type FormEvent } from "react";

type Values = { name: string; practice: string; email: string; phone: string; role: string; patients: string; message: string };
const empty: Values = { name: "", practice: "", email: "", phone: "", role: "", patients: "", message: "" };

function check(values: Values) {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.practice.trim()) errors.practice = "Enter your practice name.";
  if (!values.email.trim()) errors.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter an email like name@practice.com.";
  return errors;
}

// No patient information is collected here. The request opens in the visitor's email app, addressed to the practice inbox.
export function DemoForm({ email }: { email: string }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof Values) => (event: { target: { value: string } }) => {
    setValues({ ...values, [key]: event.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`demo-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const body = [
      `Name: ${values.name}`,
      `Practice: ${values.practice}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.role && `Role: ${values.role}`,
      values.patients && `Medicare patients with 2+ chronic conditions: ${values.patients}`,
      values.message && `\n${values.message}`,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Demo request: ${values.practice}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "mt-2 block w-full rounded-lg border bg-white px-3.5 text-[15.5px] text-ink outline-none transition placeholder:text-faint hover:border-faint focus:border-teal focus:ring-4 focus:ring-teal/15";
  const border = (key: keyof Values) => (errors[key] ? "border-danger" : "border-line-strong");

  if (sent) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-8" role="status">
        <h2 className="text-2xl font-semibold">Your email is ready to send</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-body">
          Your email app should have opened with your demo request. Press send and we&apos;ll reply within one business day. If nothing opened, email us at{" "}
          <a className="font-semibold text-teal-dark" href={`mailto:${email}`}>{email}</a>.
        </p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setSent(false)}>Edit the request</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2" aria-label="Request a demo">
      {([
        ["name", "Your name", "text", "name", true],
        ["practice", "Practice name", "text", "organization", true],
        ["email", "Work email", "email", "email", true],
        ["phone", "Phone (optional)", "tel", "tel", false],
      ] as const).map(([key, label, type, auto, required]) => (
        <div key={key}>
          <label htmlFor={`demo-${key}`} className="text-[14px] font-semibold text-ink">{label}</label>
          <input id={`demo-${key}`} type={type} autoComplete={auto} required={required} value={values[key]} onChange={set(key)}
            aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `demo-${key}-error` : undefined}
            className={`${field} ${border(key)} h-12`} />
          {errors[key] ? <p id={`demo-${key}-error`} className="mt-1.5 text-[13.5px] text-danger">{errors[key]}</p> : null}
        </div>
      ))}
      <div>
        <label htmlFor="demo-role" className="text-[14px] font-semibold text-ink">Your role</label>
        <select id="demo-role" value={values.role} onChange={set("role")} className={`${field} ${border("role")} h-12`}>
          <option value="">Choose one</option>
          <option>Physician or practitioner</option>
          <option>Practice manager</option>
          <option>Care coordinator or nurse</option>
          <option>Billing</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="demo-patients" className="text-[14px] font-semibold text-ink">Eligible patients</label>
        <select id="demo-patients" value={values.patients} onChange={set("patients")} className={`${field} ${border("patients")} h-12`}>
          <option value="">Not sure yet</option>
          <option>Under 100</option>
          <option>100 to 500</option>
          <option>500 to 2,000</option>
          <option>Over 2,000</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="demo-message" className="text-[14px] font-semibold text-ink">Anything we should know? (optional)</label>
        <textarea id="demo-message" rows={4} value={values.message} onChange={set("message")} className={`${field} ${border("message")} py-3`} placeholder="For example, how you track CCM time today." />
        <p className="mt-1.5 text-[13px] text-muted">Please don&apos;t include patient information.</p>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">Request a demo</button>
      </div>
    </form>
  );
}
