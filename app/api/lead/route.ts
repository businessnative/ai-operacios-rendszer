import { NextResponse, type NextRequest } from "next/server";
import { CONTACT_EMAIL, type LeadPayload } from "../../../lib/lead";

/**
 * Receives a consultation request from /kapcsolat or /kerdoiv and delivers it
 * to the owner through two independent channels: a Resend e-mail (reply-to set
 * to the visitor) and a Telegram message. The request succeeds if at least one
 * channel delivered, so a single provider outage never loses a lead.
 *
 * Env: RESEND_API_KEY + LEAD_TO_EMAIL + LEAD_FROM_EMAIL, TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_ID (all optional
 * individually; at least one channel must be configured).
 */

const FIELD_LABELS: Array<[keyof LeadPayload, string]> = [
  ["name", "Név"],
  ["email", "E-mail"],
  ["company", "Vállalkozás"],
  ["sector", "Szakterület"],
  ["challenge", "Mi viszi el az idejét"],
  ["tried", "Mit próbált eddig"],
  ["capacity", "Kapacitás"],
  ["budget", "Havi keret"],
  ["heardFrom", "Honnan hallott rólunk"],
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LEN = 4000;

// Best-effort throttle: 5 submissions / 10 minutes / IP. It lives in the memory
// of one instance and trusts x-forwarded-for, so a live site needs a shared
// store or the rate limit of the host.
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function clean(v: unknown) {
  return typeof v === "string" ? v.trim().slice(0, MAX_LEN) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Érvénytelen kérés." }, { status: 400 });
  }

  // Honeypot filled → pretend success, deliver nothing.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const lead = Object.fromEntries(FIELD_LABELS.map(([k]) => [k, clean(body[k])])) as Record<string, string>;
  const source = body.source === "kerdoiv" ? "kerdoiv" : "kapcsolat";

  if (!lead.name || !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Add meg a neved és egy érvényes e-mail-címet." }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (throttled(ip)) {
    return NextResponse.json({ error: "Túl sok próbálkozás. Próbáld újra néhány perc múlva." }, { status: 429 });
  }

  const rows = FIELD_LABELS.filter(([k]) => lead[k]).map(([k, label]) => [label, lead[k]] as const);
  const subject = `Új konzultációs kérés — ${lead.name}${lead.company ? ` (${lead.company})` : ""}`;

  const deliveries: Promise<boolean>[] = [];

  const resendKey = process.env.RESEND_API_KEY;
  const leadTo = process.env.LEAD_TO_EMAIL;
  if (resendKey && leadTo) {
    const html = `<h2 style="font-family:Georgia,serif;font-weight:400">${escapeHtml(subject)}</h2>
<p style="color:#666;font-family:Arial,sans-serif;font-size:13px">Forrás: /${source}</p>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
      .map(
        ([l, v]) =>
          `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${escapeHtml(l)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table>`;
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Orma Studio <ertesito@orma.example>",
          to: [leadTo],
          reply_to: lead.email,
          subject,
          html,
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_ADMIN_ID;
  if (tgToken && tgChat) {
    const text = [`🟢 ${subject}`, `forrás: /${source}`, "", ...rows.map(([l, v]) => `${l}: ${v}`)].join("\n").slice(0, 4000);
    deliveries.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text, disable_web_page_preview: true }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  if (deliveries.length === 0) {
    console.error("[lead] no delivery channel configured");
    return NextResponse.json(
      { error: `A küldés most nem elérhető. Írj nekünk közvetlenül: ${CONTACT_EMAIL}` },
      { status: 503 },
    );
  }

  const results = await Promise.all(deliveries);
  if (!results.some(Boolean)) {
    console.error("[lead] all delivery channels failed", results);
    return NextResponse.json(
      { error: `A küldés nem sikerült. Írj nekünk közvetlenül: ${CONTACT_EMAIL}` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
