import { NextResponse } from "next/server";

/**
 * Receives quote and contact form requests and forwards them to LEAD_WEBHOOK_URL
 * (the Boxhubb CRM, Zapier, Make or an email service). Without that variable it returns 503,
 * and the form offers the customer one tap sending by WhatsApp or email instead, so no lead is lost.
 */
export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  // Honeypot: real people never fill in the hidden "website" field.
  if (typeof data.website === "string" && data.website.trim()) return NextResponse.json({ ok: true });

  const name = String(data.name ?? "").trim();
  const phone = String(data.phone ?? "").replace(/\D/g, "");
  const email = String(data.email ?? "").trim();
  if (name.length < 2 || phone.length < 9 || !/^\S+@\S+\.\S+$/.test(email) || data.consent !== true)
    return NextResponse.json({ ok: false, error: "Missing details" }, { status: 422 });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "Lead webhook not configured" }, { status: 503 });

  const clean = Object.fromEntries(Object.entries(data).filter(([k]) => k !== "website").map(([k, v]) => [k, typeof v === "string" ? v.slice(0, 2000) : v]));
  try {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json", ...(process.env.LEAD_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}) },
      body: JSON.stringify({ source: "boxhubb-website", receivedAt: new Date().toISOString(), ...clean }),
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return NextResponse.json({ ok: false, error: "Could not deliver" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
