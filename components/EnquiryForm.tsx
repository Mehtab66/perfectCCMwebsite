"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { cleanTopic, patientRanges, roles, topicLabels, validateEnquiry, type EnquiryErrors, type EnquiryInput, type EnquiryKind, type EnquiryTopic } from "@/lib/enquiry";

type Status = "idle" | "sending" | "sent" | "unconfigured" | "failed" | "limited";
type FieldKey = "name" | "practice" | "email" | "phone" | "role" | "patients" | "message" | "topic";

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

// Analytics events carry only the form type, a fixed topic label and the landing path, never what a
// visitor typed. They are recorded only when Vercel Web Analytics is turned on for the project.
function trackEvent(name: string, kind: EnquiryKind, topic: EnquiryTopic, extra: Record<string, string> = {}) {
  try {
    track(name, { kind, topic, path: window.location.pathname, ...extra });
  } catch {
    // Analytics must never break the form.
  }
}

export function EnquiryForm({ kind, email }: { kind: EnquiryKind; email: string }) {
  const [values, setValues] = useState({ name: "", practice: "", email: "", phone: "", role: "", patients: "", message: "", website: "" });
  const [topic, setTopic] = useState<EnquiryTopic>("general");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const requestId = useRef<string>("");
  const startedAt = useRef<number>(0);
  const started = useRef(false);

  useEffect(() => {
    // The page that linked here can pass a topic (?topic= or ?integration=) from the fixed list only.
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the address after hydration
    setTopic(cleanTopic(params.get("topic") ?? params.get("integration")));
    requestId.current = newId();
    startedAt.current = Date.now();
  }, []);

  const prefix = kind === "demo" ? "demo" : "ask";
  const set = (key: FieldKey) => (event: { target: { value: string } }) => {
    if (!started.current) {
      started.current = true;
      trackEvent("enquiry_started", kind, topic);
    }
    if (key === "topic") setTopic(cleanTopic(event.target.value));
    else setValues((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const input: EnquiryInput = { kind, topic, ...values, requestId: requestId.current, startedAt: startedAt.current };
    const found = validateEnquiry(input);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${prefix}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input), signal: AbortSignal.timeout(20000) });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        setStatus("sent");
        trackEvent("enquiry_accepted", kind, topic);
        return;
      }
      if (response.status === 422 && result.errors) {
        setErrors(result.errors);
        setStatus("idle");
        return;
      }
      const code = response.status === 503 ? "unconfigured" : response.status === 429 ? "limited" : "failed";
      setStatus(code);
      trackEvent("enquiry_failed", kind, topic, { reason: code });
    } catch {
      setStatus("failed");
      trackEvent("enquiry_failed", kind, topic, { reason: "network" });
    }
  }

  const mailto = () => {
    const subject = kind === "demo" ? `Demo request: ${values.practice}` : `Question: ${topicLabels[topic]}`;
    const lines = [`Name: ${values.name}`, values.practice && `Practice: ${values.practice}`, `Email: ${values.email}`, values.phone && `Phone: ${values.phone}`, values.role && `Role: ${values.role}`, values.patients && `Eligible patients: ${values.patients}`, `Topic: ${topicLabels[topic]}`, values.message && `\n${values.message}`].filter(Boolean);
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-8" role="status" aria-live="polite">
        <h2 className="text-2xl font-semibold">{kind === "demo" ? "Thanks, your demo request is in" : "Thanks, your question is in"}</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-body">We&apos;ll reply to <strong className="text-ink">{values.email}</strong>. If you need to add anything, email <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
      </div>
    );
  }

  const field = "mt-2 block w-full rounded-lg border bg-white px-3.5 text-[16px] text-ink outline-none transition placeholder:text-faint hover:border-faint focus:border-teal focus:ring-4 focus:ring-teal/15";
  const border = (key: FieldKey) => (errors[key] ? "border-danger" : "border-line-strong");
  const label = (text: string, required: boolean) => (
    <>{text} <span className="font-normal text-body">{required ? "(required)" : "(optional)"}</span></>
  );
  const error = (key: FieldKey) => (errors[key] ? <p id={`${prefix}-${key}-error`} className="mt-1.5 text-[13.5px] text-danger">{errors[key]}</p> : null);
  const aria = (key: FieldKey) => ({ "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${prefix}-${key}-error` : undefined });

  const inputs = (kind === "demo"
    ? [["name", "Your name", "text", "name", true], ["practice", "Practice name", "text", "organization", true], ["email", "Work email", "email", "email", true], ["phone", "Phone", "tel", "tel", false]]
    : [["name", "Your name", "text", "name", true], ["email", "Work email", "email", "email", true], ["practice", "Practice name", "text", "organization", false]]) as [FieldKey, string, string, string, boolean][];

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2" aria-label={kind === "demo" ? "Request a demo" : "Send a question"}>
      {inputs.map(([key, text, type, auto, required]) => (
        <div key={key} className="min-w-0">
          <label htmlFor={`${prefix}-${key}`} className="text-[14px] font-semibold text-ink">{label(text, required)}</label>
          <input id={`${prefix}-${key}`} type={type} autoComplete={auto} required={required} value={values[key as keyof typeof values]} onChange={set(key)} {...aria(key)} className={`${field} ${border(key)} h-12`} />
          {error(key)}
        </div>
      ))}
      {kind === "demo" ? (
        <>
          <div className="min-w-0">
            <label htmlFor="demo-role" className="text-[14px] font-semibold text-ink">{label("Your role", false)}</label>
            <select id="demo-role" value={values.role} onChange={set("role")} {...aria("role")} className={`${field} ${border("role")} h-12`}>
              <option value="">Choose one</option>
              {roles.map((role) => <option key={role}>{role}</option>)}
            </select>
            {error("role")}
          </div>
          <div className="min-w-0">
            <label htmlFor="demo-patients" className="text-[14px] font-semibold text-ink">{label("Medicare patients with 2+ chronic conditions", false)}</label>
            <select id="demo-patients" value={values.patients} onChange={set("patients")} {...aria("patients")} className={`${field} ${border("patients")} h-12`}>
              <option value="">Choose a range</option>
              {patientRanges.map((range) => <option key={range}>{range}</option>)}
            </select>
            {error("patients")}
          </div>
        </>
      ) : (
        <div className="min-w-0">
          <label htmlFor="ask-topic" className="text-[14px] font-semibold text-ink">{label("Topic", false)}</label>
          <select id="ask-topic" value={topic} onChange={set("topic")} className={`${field} border-line-strong h-12`}>
            {Object.entries(topicLabels).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={`${prefix}-message`} className="text-[14px] font-semibold text-ink">{label(kind === "demo" ? "Anything we should know?" : "Your question", kind === "question")}</label>
        <textarea id={`${prefix}-message`} rows={4} value={values.message} onChange={set("message")} {...aria("message")} className={`${field} ${border("message")} py-3`} placeholder={kind === "demo" ? "For example, how you track CCM time today." : "For example, whether your EHR version is supported."} />
        {error("message")}
        <p className="mt-1.5 text-[13.5px] text-body">Please don&apos;t include patient names, dates of birth or any other patient information.</p>
      </div>
      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input id={`${prefix}-website`} tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))} />
      </div>

      {status === "unconfigured" || status === "failed" || status === "limited" ? (
        <div role="alert" className="sm:col-span-2 rounded-xl border border-[#f2c48d] bg-[#fdf1dc] p-4 text-[15px] leading-relaxed text-[#6b4200]">
          {status === "limited" ? "Too many requests from this connection. Please wait a few minutes and try again, or email us." : status === "unconfigured" ? "Online sending isn't available right now." : "Your request didn't go through. Your details are still here, so you can try again."}{" "}
          <a className="font-semibold underline" href={mailto()}>Send it by email instead</a> to {email}.
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : kind === "demo" ? "Request a demo" : "Send question"}
        </button>
        <p className="text-[13.5px] text-body">We use your details only to reply. See <Link href="/privacy" className="link">how we handle form details</Link>.</p>
      </div>
    </form>
  );
}
