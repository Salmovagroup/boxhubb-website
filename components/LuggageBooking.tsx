"use client";

import { useMemo, useRef, useState } from "react";
import { attribution } from "@/lib/attribution";
import { leadConversion } from "@/lib/conversions";
import { HEAVY, HOW, LUGGAGE, LUGGAGE_EXTRAS } from "@/lib/luggage-options";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

/**
 * Quick booking form shown at the top of every luggage page (Google Ads landing pages).
 * Two short steps: the job (service, where, when, bags), then contact details.
 * It posts to /api/lead like the quote page, so each booking lands in the CRM and the inbox,
 * and the customer gets a copy with a WhatsApp button.
 */

const SLOTS = ["Morning, 8am to 12pm", "Afternoon, 12pm to 4pm", "Evening, 4pm to 8pm", "Flexible, any time"];
const COUNTS = [
  { k: "Bag or suitcase", d: "Cases, cabin bags, backpacks" },
  { k: "Box or carton", d: "Boxes and parcels" },
  { k: "Oversized item", d: "Skis, golf, bikes, prams" },
] as const;

type Props = { cat: string; sub?: string; how?: string; page: string };

export function LuggageBooking({ cat, sub = "", how = "Collect, store and return", page }: Props) {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const initial = () => ({
    cat: LUGGAGE[cat] ? cat : "storage",
    sub,
    how,
    from: "",
    to: "",
    date: "",
    slot: "",
    returnDate: "",
    returnSlot: "",
    counts: { "Bag or suitcase": 1, "Box or carton": 0, "Oversized item": 0 } as Record<string, number>,
    heavy: HEAVY[0],
    extras: [] as string[],
    name: "",
    phone: "",
    email: "",
    notes: "",
    consent: false,
    website: "",
  });
  const [f, setF] = useState(initial);
  const [step, setStep] = useState(1);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | "sent" | "manual">(null);
  const box = useRef<HTMLDivElement>(null);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));
  const c = LUGGAGE[f.cat];
  const items = Object.entries(f.counts)
    .filter(([, n]) => n > 0)
    .map(([t, n]) => `${n} x ${t}`);

  const into = () => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 0 || r.top > window.innerHeight * 0.6) {
      const h = document.getElementById("hdr")?.offsetHeight ?? 0;
      window.scrollTo({ top: r.top + window.scrollY - h - 12, behavior: "smooth" });
    }
  };

  const check = () => {
    const e: string[] = [];
    if (step === 1) {
      if (!f.from.trim()) e.push("Please tell us where to collect from: a postcode, hotel or airport is fine.");
      if (!f.date) e.push("Please choose a collection date. A best guess is fine.");
      if (!items.length) e.push("Please add at least one bag or item.");
    } else {
      if (f.name.trim().length < 2) e.push("Please enter your name.");
      if (f.phone.replace(/\D/g, "").length < 9) e.push("Please enter a valid mobile number.");
      if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.push("Please enter a valid email address.");
      if (!f.consent) e.push("Please tick the box so we can contact you about your booking.");
    }
    setErr(e[0] ?? "");
    return !e.length;
  };

  const service = `Luggage: ${c.n}${f.sub ? `, ${f.sub}` : ""}`;
  const text = () =>
    [
      "New luggage booking request (Boxhubb website)",
      "",
      `Service: ${c.n}${f.sub ? `, ${f.sub}` : ""}`,
      `How: ${f.how}`,
      `Collect from: ${f.from}`,
      `Deliver or return to: ${f.to || "To be confirmed"}`,
      `Collection: ${f.date} (${f.slot || "Flexible"})`,
      f.returnDate ? `Return or delivery: ${f.returnDate} (${f.returnSlot || "Flexible"})` : "",
      `Items: ${items.join(", ")}`,
      `Heaviest item: ${f.heavy}`,
      f.extras.length ? `Extras: ${f.extras.join(", ")}` : "",
      "",
      `Name: ${f.name}`,
      `Mobile: ${f.phone}`,
      `Email: ${f.email}`,
      f.notes ? `Notes: ${f.notes}` : "",
    ]
      .filter((l, i, a) => l || (a[i - 1] && a[i + 1]))
      .join("\n");

  const next = async () => {
    if (!check()) return;
    if (step === 1) {
      setStep(2);
      into();
      return;
    }
    setBusy(true);
    let ok = false;
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          form: "booking",
          svc: "luggage",
          service,
          opt: c.n,
          sub: f.sub,
          how: f.how,
          from: f.from,
          to: f.to,
          date: f.date,
          slot: f.slot || "Flexible",
          returnDate: f.returnDate,
          returnSlot: f.returnDate ? f.returnSlot || "Flexible" : "",
          items: f.counts,
          itemsList: items,
          heavy: f.heavy,
          extras: f.extras,
          name: f.name,
          phone: f.phone,
          email: f.email,
          contact: "Phone or WhatsApp",
          notes: f.notes,
          consent: f.consent,
          website: f.website,
          page,
          attr: attribution(),
        }),
      });
      ok = r.ok;
      if (ok) leadConversion();
    } catch {}
    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", form: "luggage_booking", service });
    } catch {}
    setBusy(false);
    setDone(ok ? "sent" : "manual");
    into();
  };

  const wa = `${site.whatsapp.href}?text=${encodeURIComponent(text())}`;

  if (done)
    return (
      <div className="bk" ref={box} id="book">
        <div className="bk-done">
          <div className="done-ic">
            <Icon name="check" />
          </div>
          {done === "sent" ? (
            <>
              <p className="bk-t">Thanks {f.name.split(" ")[0]}, your booking request is in</p>
              <p>
                <b>We will reply within 15 minutes</b> with a fixed price. A copy has gone to {f.email}.
              </p>
              <p>Want it even faster? Send the same details on WhatsApp with one tap.</p>
            </>
          ) : (
            <>
              <p className="bk-t">Thanks {f.name.split(" ")[0]}, one last step</p>
              <p>Our booking line did not answer. Please send your request on WhatsApp or call us and we will reply within 15 minutes.</p>
            </>
          )}
          <a className="btn btn-lime" href={wa} target="_blank" rel="noopener">
            <Icon name="chat" />
            {done === "sent" ? "Also send on WhatsApp" : "Send on WhatsApp"}
          </a>
          <a className="btn btn-line" href={site.phone.href}>
            <Icon name="phone" />
            Call {site.phone.display}
          </a>
        </div>
      </div>
    );

  return (
    <div className="bk" ref={box} id="book">
      <div className="bk-h">
        <p className="bk-t">Book your luggage collection</p>
        <p className="bk-s">
          <span className="dot" aria-hidden="true" /> Fixed price within 15 minutes. No payment now.
        </p>
      </div>
      <ol className="bk-steps" aria-label={`Step ${step} of 2`}>
        <li className={step === 1 ? "cur" : "done"}>
          <i>{step > 1 ? "✓" : 1}</i> Your bags
        </li>
        <li className={step === 2 ? "cur" : ""}>
          <i>2</i> Your details
        </li>
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        {step === 1 ? (
          <div className="bk-g" key="s1">
            <label className="fld m-full">
              Service
              <select value={f.cat} onChange={(e) => setF((x) => ({ ...x, cat: e.target.value, sub: "" }))}>
                {Object.entries(LUGGAGE).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.n}
                  </option>
                ))}
              </select>
            </label>
            <label className="fld m-full">
              {f.cat === "airport" ? "Airport" : "Exact service"}
              <select value={f.sub} onChange={(e) => set("sub", e.target.value)}>
                <option value="">{f.cat === "airport" ? "Any London airport" : "Not sure, help me choose"}</option>
                {c.list.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="fld m-full">
              Collect from *
              <input value={f.from} onChange={(e) => set("from", e.target.value)} placeholder="Postcode, hotel or airport" autoComplete="postal-code" />
            </label>
            <label className="fld m-full">
              Deliver or return to
              <input value={f.to} onChange={(e) => set("to", e.target.value)} placeholder="Same place, or e.g. Heathrow T5" />
            </label>
            <label className="fld">
              Collection date *
              <input type="date" value={f.date} min={today} onChange={(e) => set("date", e.target.value)} />
            </label>
            <label className="fld">
              Collection time
              <select value={f.slot} onChange={(e) => set("slot", e.target.value)}>
                <option value="">Choose a time</option>
                {SLOTS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="fld">
              Return date
              <input type="date" value={f.returnDate} min={f.date || today} onChange={(e) => set("returnDate", e.target.value)} />
            </label>
            <label className="fld">
              Return time
              <select value={f.returnSlot} onChange={(e) => set("returnSlot", e.target.value)}>
                <option value="">Choose a time</option>
                {SLOTS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <div className="bk-cnts full" role="group" aria-label="What are we collecting?">
              <p className="bk-l">What are we collecting?</p>
              {COUNTS.map(({ k, d }) => (
                <div className={`bk-cnt${f.counts[k] ? " has" : ""}`} key={k}>
                  <b title={d}>{k === "Bag or suitcase" ? "Bags" : k === "Box or carton" ? "Boxes" : "Bulky"}</b>
                  <span className="cnt">
                    <button type="button" aria-label={`Remove one ${k.toLowerCase()}`} onClick={() => set("counts", { ...f.counts, [k]: Math.max(0, f.counts[k] - 1) })}>
                      −
                    </button>
                    <span aria-live="polite">{f.counts[k]}</span>
                    <button type="button" aria-label={`Add one ${k.toLowerCase()}`} onClick={() => set("counts", { ...f.counts, [k]: Math.min(50, f.counts[k] + 1) })}>
                      +
                    </button>
                  </span>
                </div>
              ))}
              <small className="bk-hint">Bags include suitcases, cabin bags and backpacks. Bulky means skis, golf bags, bikes, prams or instruments.</small>
            </div>
          </div>
        ) : (
          <div className="bk-g" key="s2">
            <label className="fld full">
              Full name *
              <input value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
            </label>
            <label className="fld m-full">
              Mobile *
              <input type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="07..." />
            </label>
            <label className="fld m-full">
              Email *
              <input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
            </label>
            <label className="fld m-full">
              How should it work?
              <select value={f.how} onChange={(e) => set("how", e.target.value)}>
                {HOW.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="fld m-full">
              Heaviest item
              <select value={f.heavy} onChange={(e) => set("heavy", e.target.value)}>
                {HEAVY.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <div className="full">
              <p className="bk-l">Anything extra? (optional)</p>
              <div className="bk-x">
                {LUGGAGE_EXTRAS.map((o) => (
                  <label className="ck" key={o}>
                    <input
                      type="checkbox"
                      checked={f.extras.includes(o)}
                      onChange={(e) => set("extras", e.target.checked ? [...f.extras, o] : f.extras.filter((x) => x !== o))}
                    />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="fld full">
              Anything else we should know?
              <textarea value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Flight time, hotel name, access, valuable items" />
            </label>
            <label className="sr-only" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
            </label>
            <label className="ck full bk-ok">
              <input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
              <span>
                I agree to be contacted about this booking and accept the <a href="/terms-and-conditions">terms</a>. No cash, valuables, hazardous items or illegal goods. See our{" "}
                <a href="/privacy-policy">privacy policy</a>.
              </span>
            </label>
          </div>
        )}
        <div className={`err${err ? " on" : ""}`} role="alert">
          {err}
        </div>
        <div className="bk-nav">
          {step === 2 ? (
            <button type="button" className="btn btn-line" onClick={() => (setErr(""), setStep(1))}>
              Back
            </button>
          ) : null}
          <button type="submit" className="btn btn-lime" disabled={busy}>
            {step === 1 ? "Continue" : busy ? "Sending..." : "Send my booking request"}
            <Icon name="arr" />
          </button>
        </div>
        <ul className="bk-trust">
          <li>
            <Icon name="check" /> No payment now
          </li>
          <li>
            <Icon name="check" /> Sealed and logged bags
          </li>
          <li>
            <Icon name="check" /> Reply in 15 minutes
          </li>
        </ul>
      </form>
    </div>
  );
}
