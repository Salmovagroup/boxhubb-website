"use client";

import { useState } from "react";
import { attribution } from "@/lib/attribution";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

/**
 * WebMCP (declarative) annotations, so AI agents in the browser can find and use this form.
 * Spread as plain attributes because React's types do not know them yet.
 */
const WEBMCP_FORM = {
  toolname: "contact_boxhubb",
  tooldescription: "Send an enquiry to Boxhubb London about luggage storage, luggage collection and delivery (including to London airports) or removals. The team replies within 15 minutes.",
} as Record<string, string>;
const param = (d: string) => ({ toolparamdescription: d }) as Record<string, string>;

/** Contact form from the approved design. Posts to /api/lead, with WhatsApp and email as one tap fallbacks. */
export function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", msg: "", consent: false, website: "" });
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "manual">("idle");
  const set = (k: keyof typeof f, v: string | boolean) => setF((x) => ({ ...x, [k]: v }));
  const text = `Message from the Boxhubb website\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\n\n${f.msg}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Values an AI agent filled in through WebMCP may not reach React state, so read the form as a fallback.
    const fd = new FormData(e.currentTarget);
    const pick = (k: "name" | "phone" | "email" | "msg") => f[k] || String(fd.get(k) ?? "");
    const v = { ...f, name: pick("name"), phone: pick("phone"), email: pick("email"), msg: pick("msg"), consent: f.consent || fd.get("consent") === "on" };
    setF(v);
    const problems = [
      v.name.trim().length < 2 && "Please enter your name.",
      v.phone.replace(/\D/g, "").length < 9 && "Please enter a valid phone number.",
      !/^\S+@\S+\.\S+$/.test(v.email.trim()) && "Please enter a valid email address.",
      v.msg.trim().length < 5 && "Please tell us how we can help.",
      !v.consent && "Please tick the box so we can reply to you.",
    ].filter(Boolean) as string[];
    setErr(problems[0] ?? "");
    if (problems.length) return;
    setState("busy");
    let ok = false;
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...v, form: "contact", page: "/contact", attr: attribution() }) });
      ok = r.ok;
    } catch {}
    setState(ok ? "sent" : "manual");
  };

  if (state === "sent" || state === "manual")
    return (
      <div className="q-card">
        <div className="done-ic">
          <Icon name="check" />
        </div>
        <h2 style={{ fontSize: 26, marginBottom: 8 }}>{state === "sent" ? `Thanks ${f.name.split(" ")[0]}, we have received your enquiry` : "Thanks, your message is ready to send"}</h2>
        <p style={{ color: "var(--muted)", marginBottom: 20 }}>
          {state === "sent" ? `Our team will respond in the next 15 minutes. A copy has been sent to ${f.email}. Prefer WhatsApp? Send it there too with one tap.` : "Tap a button below to send it to our team and we will reply within 15 minutes."}
        </p>
        {state === "sent" ? (
          <div className="row">
            <a className="btn btn-lime shine" href={`${site.whatsapp.href}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">
              <Icon name="chat" />
              Also send on WhatsApp
            </a>
          </div>
        ) : null}
        {state === "manual" ? (
          <div className="row">
            <a className="btn btn-lime shine" href={`${site.whatsapp.href}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">
              <Icon name="chat" />
              Send via WhatsApp
            </a>
            <a className="btn btn-dark" href={`mailto:${site.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(text)}`}>
              <Icon name="mail" />
              Send by email
            </a>
          </div>
        ) : null}
      </div>
    );

  return (
    <form className="q-card" onSubmit={submit} noValidate {...WEBMCP_FORM}>
      <h2 style={{ fontSize: 28, marginBottom: 6 }}>Send us a message</h2>
      <p style={{ color: "var(--muted)", marginBottom: 22 }}>Tell us how we can help and we will come straight back to you.</p>
      <div className="fg">
        <label className="fld">
          Full name
          <input name="name" value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" required {...param("Full name of the person making the enquiry")} />
        </label>
        <label className="fld">
          Phone
          <input name="phone" type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" required {...param("UK phone number to call back on")} />
        </label>
        <label className="fld full">
          Email
          <input name="email" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" required {...param("Email address for the reply and a copy of the enquiry")} />
        </label>
        <label className="fld full">
          How can we help?
          <textarea name="msg" {...param("What the customer needs: luggage storage, collection or delivery, airport transfer of bags, or a removal, with dates and postcodes if known")} value={f.msg} onChange={(e) => set("msg", e.target.value)} required placeholder="Your move date, postcodes, or any question" />
        </label>
        <label className="sr-only" aria-hidden="true">
          Website
          <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>
      <label className="ck" style={{ marginTop: 16, display: "flex" }}>
        <input name="consent" type="checkbox" {...param("Must be ticked: the customer agrees to be contacted about this enquiry")} checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span>
          I agree to be contacted about my enquiry. See our <a href="/privacy-policy">privacy policy</a>.
        </span>
      </label>
      <div className={`err${err ? " on" : ""}`} role="alert">
        {err}
      </div>
      <div className="row" style={{ marginTop: 20 }}>
        <button className="btn btn-lime shine" type="submit" disabled={state === "busy"}>
          <Icon name="send" />
          {state === "busy" ? "Sending..." : "Send message"}
        </button>
        <a className="btn btn-dark" href={site.whatsapp.href} target="_blank" rel="noopener">
          <Icon name="chat" />
          WhatsApp instead
        </a>
      </div>
    </form>
  );
}
