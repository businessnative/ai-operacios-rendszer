/**
 * Shared lead-submission contract used by /kapcsolat, /kerdoiv and /api/lead.
 * Both forms collect the same nine fields under different local names, so each
 * form maps its state onto this shape before posting.
 */

/** Replace with the link of your own booking calendar. */
export const BOOKING_URL = "mailto:hello@orma.example?subject=Időpontfoglalás";

export const CONTACT_EMAIL = "hello@orma.example";

export type LeadSource = "kapcsolat" | "kerdoiv";

export interface LeadPayload {
  source: LeadSource;
  name: string;
  email: string;
  company?: string;
  sector?: string;
  challenge?: string;
  tried?: string;
  capacity?: string;
  budget?: string;
  heardFrom?: string;
  /** Honeypot — real visitors never fill it. */
  website?: string;
}

export async function submitLead(payload: LeadPayload): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    return { ok: false, error: data?.error ?? "A küldés nem sikerült. Próbáld újra egy perc múlva." };
  } catch {
    return { ok: false, error: "Nincs kapcsolat a szerverrel. Ellenőrizd a netet, és próbáld újra." };
  }
}
