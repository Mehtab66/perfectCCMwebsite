import { cleanTopic, enquiryKinds, topicLabels, validateEnquiry, type EnquiryInput, type EnquiryKind } from "@/lib/enquiry";
import { site } from "@/lib/site";

// Receives demo requests and short questions and emails them to the practice inbox.
//
// Delivery uses Resend's HTTP API when RESEND_API_KEY and ENQUIRY_FROM are set in Vercel
// (ENQUIRY_FROM must be an address on a domain verified in Resend, for example
// "Perfect CCM website <website@perfectccm.com>"). ENQUIRY_TO defaults to the site's contact address.
// Without those settings the route answers 503 and the form offers the visitor an email link instead.
//
// Spam and duplicates: a hidden honeypot field, a minimum fill time, a per-address rate limit and a
// request ID that is accepted only once. The limits are kept in memory, so they apply per server
// instance; that is enough for a low-volume form.

const seen = new Map<string, number>();
const hits = new Map<string, number[]>();
const TEN_MINUTES = 10 * 60 * 1000;

function prune(now: number) {
  for (const [key, time] of seen) if (now - time > TEN_MINUTES) seen.delete(key);
  for (const [key, times] of hits) {
    const recent = times.filter((time) => now - time < TEN_MINUTES);
    if (recent.length) hits.set(key, recent);
    else hits.delete(key);
  }
}

function text(value: unknown, max = 2000) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

export async function POST(request: Request) {
  const now = Date.now();
  prune(now);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const input: EnquiryInput = {
    kind: (enquiryKinds as readonly string[]).includes(body.kind as string) ? (body.kind as EnquiryKind) : "demo",
    topic: cleanTopic(body.topic),
    name: text(body.name, 200),
    practice: text(body.practice, 200),
    email: text(body.email, 250),
    phone: text(body.phone, 60),
    role: text(body.role, 80),
    patients: text(body.patients, 40),
    message: text(body.message, 2500),
    requestId: text(body.requestId, 80),
    website: text(body.website, 200),
    startedAt: typeof body.startedAt === "number" ? body.startedAt : 0,
  };

  // Bots fill the hidden field or submit instantly. Answer as if accepted so they learn nothing.
  if (input.website || (input.startedAt && now - input.startedAt < 2000)) {
    return Response.json({ ok: true });
  }
  if (!/^[A-Za-z0-9-]{16,80}$/.test(input.requestId)) {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  // The same request ID (a double click or a retry after success) is accepted once.
  if (seen.has(input.requestId)) return Response.json({ ok: true, duplicate: true });

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, code: "invalid", errors }, { status: 422 });

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const recent = hits.get(address) ?? [];
  if (recent.length >= 5) return Response.json({ ok: false, code: "rate_limited" }, { status: 429 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = process.env.ENQUIRY_TO || site.email;
  if (!apiKey || !from) return Response.json({ ok: false, code: "delivery_unconfigured" }, { status: 503 });

  const subject = input.kind === "demo"
    ? `Demo request: ${input.practice.trim()}`
    : `Website question (${topicLabels[input.topic]}): ${input.name.trim()}`;
  const lines = [
    `Type: ${input.kind === "demo" ? "Demo request" : "Question"}`,
    `Topic: ${topicLabels[input.topic]}`,
    `Name: ${input.name.trim()}`,
    input.practice.trim() && `Practice: ${input.practice.trim()}`,
    `Email: ${input.email.trim()}`,
    input.phone.trim() && `Phone: ${input.phone.trim()}`,
    input.role && `Role: ${input.role}`,
    input.patients && `Medicare patients with 2+ chronic conditions: ${input.patients}`,
    input.message.trim() && `\nMessage:\n${input.message.trim()}`,
    `\nRequest ID: ${input.requestId}`,
  ].filter(Boolean);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", "idempotency-key": input.requestId },
      body: JSON.stringify({ from, to: [to], reply_to: input.email.trim(), subject, text: lines.join("\n") }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return Response.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  } catch {
    return Response.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }

  seen.set(input.requestId, now);
  hits.set(address, [...recent, now]);
  return Response.json({ ok: true });
}
