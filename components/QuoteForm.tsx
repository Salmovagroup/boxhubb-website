"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { attribution } from "@/lib/attribution";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

/**
 * The four step quote form from the approved design, adapted to removals only.
 * On submit the request is posted to /api/lead (which forwards it to the CRM or inbox set in LEAD_WEBHOOK_URL).
 * If that is not set up yet, the customer is offered one tap sending by WhatsApp or email, as on the design.
 */

type SvcKey = "home" | "vanman" | "office" | "longdistance" | "luggage";

const SVC: Record<SvcKey, { n: string; d: string; i: string; q: string; h: string; o: [string, string][] }> = {
  home: {
    n: "Home removal",
    d: "Houses and flats",
    i: "home",
    q: "What size is your home?",
    h: "Choose the option closest to the home you are moving from.",
    o: [
      ["Studio flat", "Small move"],
      ["1 bed home", "Small move"],
      ["2 bed home", "Medium move"],
      ["3 bed home", "Large move"],
      ["4+ bed home", "Large move"],
      ["Part of a home", "Room or two"],
    ],
  },
  vanman: {
    n: "Man and van",
    d: "Small moves and items",
    i: "sofa",
    q: "How much needs moving?",
    h: "A rough idea is fine. You can list the items in step 3.",
    o: [
      ["1 item", "Single piece"],
      ["2 to 3 items", "Small load"],
      ["4 to 10 items", "Medium load"],
      ["Room or studio", "Van load"],
    ],
  },
  office: {
    n: "Office move",
    d: "Offices, shops, studios",
    i: "building",
    q: "How big is the move?",
    h: "Choose the option closest to your team or premises.",
    o: [
      ["Up to 5 desks", "Small office"],
      ["6 to 20 desks", "Medium office"],
      ["21 to 50 desks", "Large office"],
      ["50+ desks", "Multi floor"],
      ["Shop or studio", "Fixtures and stock"],
      ["Furniture only", "Part move"],
    ],
  },
  longdistance: {
    n: "Long distance",
    d: "London to anywhere in the UK",
    i: "truck",
    q: "What size is your move?",
    h: "We will confirm the van, crew and timings with your quote.",
    o: [
      ["Studio or 1 bed", "Small move"],
      ["2 bed home", "Medium move"],
      ["3 bed home", "Large move"],
      ["4+ bed home", "Large move"],
      ["A few items", "Part load"],
    ],
  },
  luggage: {
    n: "Luggage and storage",
    d: "Bags, airports, parcels",
    i: "bag",
    q: "Which luggage service do you need?",
    h: "Choose the closest option. You can pick the exact service below.",
    o: [],
  },
};

/** Luggage services, grouped as on the luggage pages. Keys match the ?c= value used by the "Get a Luggage Quote" buttons. */
const LUGGAGE: Record<string, { n: string; d: string; list: string[] }> = {
  storage: { n: "Luggage storage", d: "Suitcases and bags", list: ["Suitcase storage", "Large and oversized luggage", "Cabin bag and hand luggage", "Backpack storage", "Duffel and holdall storage", "Sports bag storage", "Shopping bag storage", "Multiple bags or group"] },
  delivery: { n: "Collection and delivery", d: "Door to door, same day", list: ["Luggage collection", "Luggage delivery", "Door to door delivery", "Same day delivery", "Airport collection", "Storage to airport delivery", "Luggage packing and repacking"] },
  airport: { n: "Airport luggage", d: "All 5 London airports", list: ["Heathrow", "Gatwick", "Stansted", "Luton", "London City"] },
  short: { n: "Left luggage", d: "Hours, overnight, day trips", list: ["Hourly storage", "Overnight storage", "Sightseeing storage"] },
  long: { n: "Long term storage", d: "30 days or more", list: ["Monthly storage", "Student storage", "Expat and relocation storage"] },
  special: { n: "Special items", d: "Bikes, instruments, sports kit", list: ["Guitar", "Musical instrument", "Camera equipment", "Sports equipment", "Golf clubs", "Skis or snowboard", "Bicycle or folding bike", "Camping equipment", "Baby equipment", "Wheelchair or mobility equipment"] },
  business: { n: "Parcels and business", d: "Parcels, events, couriers", list: ["Parcel storage", "Box storage", "Business luggage", "Corporate storage account", "Courier collection and drop off", "Drop off point", "Event equipment storage", "Exhibition and trade show storage"] },
  hotel: { n: "Hotel and Airbnb", d: "Before check in, after check out", list: ["Hotel guest storage", "Airbnb guest storage", "Hotel to storage collection"] },
};
const HOW = ["Collect and deliver", "Collect, store and return", "Long term (30 days or more)", "Business or account enquiry"];
const BAGS = ["Cabin bag", "Suitcase", "Large suitcase", "Backpack", "Duffel or holdall", "Box or carton", "Parcel", "Golf bag", "Skis or snowboard", "Bicycle", "Instrument", "Pram or car seat", "Wheelchair or mobility aid"];
const HEAVY = ["Up to 23 kg", "23 to 32 kg", "Over 32 kg"];
const LUGGAGE_EXTRAS = ["Protective wrap and seal", "Priority two hour collection window", "Airport meet and greet", "Packing or repacking", "Extra cover for valuable items"];

const ITEMS = ["Small box", "Medium box", "Large box", "Suitcase", "Sofa", "Armchair", "Bed and mattress", "Wardrobe", "Chest of drawers", "Dining table", "Chairs", "Desk", "TV", "Fridge freezer", "Washing machine", "Bicycle"];
const EXTRAS = ["Packing service", "Boxes and materials", "Dismantle and reassemble", "Parking suspension", "Storage between moves"];
const SLOTS: [string, string][] = [
  ["Morning", "8am to 12pm"],
  ["Afternoon", "12pm to 4pm"],
  ["Evening", "4pm to 8pm"],
  ["Flexible", "Any time"],
];
const FLOORS = ["Ground floor", "1st floor", "2nd floor", "3rd floor or higher", "House with stairs"];
const LIFT = ["Not needed", "Yes, there is a lift", "No lift"];
const LABELS = ["Move type", "From and to", "Items", "Your details"];

type State = {
  svc: SvcKey;
  opt: string;
  from: string;
  fromFloor: string;
  fromLift: string;
  to: string;
  toFloor: string;
  toLift: string;
  date: string;
  slot: string;
  items: Record<string, number>;
  extras: string[];
  other: string;
  name: string;
  phone: string;
  email: string;
  contact: string;
  notes: string;
  consent: boolean;
  website: string; // honeypot, hidden from people
  sub: string; // luggage: exact service
  how: string; // luggage: how it should work
  heavy: string; // luggage: heaviest item
  returnDate: string; // luggage: return or delivery date
};

const fresh = (svc: SvcKey = "home"): State => ({
  svc,
  opt: "",
  from: "",
  fromFloor: "Ground floor",
  fromLift: "Not needed",
  to: "",
  toFloor: "Ground floor",
  toLift: "Not needed",
  date: "",
  slot: "",
  items: {},
  extras: [],
  other: "",
  name: "",
  phone: "",
  email: "",
  contact: "Phone call",
  notes: "",
  consent: false,
  website: "",
  sub: "",
  how: "",
  heavy: "",
  returnDate: "",
});

const fmtDate = (d: string) => (d ? new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "");

export function QuoteForm() {
  const params = useSearchParams();
  const preset = params.get("s");
  const cat = params.get("c");
  const [q, setQ] = useState<State>(() => {
    const st = fresh(preset && preset in SVC ? (preset as SvcKey) : "luggage");
    if (st.svc === "luggage" && cat && LUGGAGE[cat]) st.opt = LUGGAGE[cat].n;
    return st;
  });
  const [step, setStep] = useState(1);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<null | "sent" | "manual">(null);
  const [busy, setBusy] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);


  const set = <K extends keyof State>(k: K, v: State[K]) => setQ((x) => ({ ...x, [k]: v }));
  const s = SVC[q.svc];
  const lug = q.svc === "luggage";
  const lugCat = Object.values(LUGGAGE).find((c) => c.n === q.opt);
  const opts: [string, string][] = lug ? Object.values(LUGGAGE).map((c) => [c.n, c.d]) : s.o;
  const itemList = lug ? BAGS : ITEMS;
  const extrasList = lug ? LUGGAGE_EXTRAS : EXTRAS;
  const items = Object.entries(q.items)
    .filter(([, n]) => n > 0)
    .map(([t, n]) => `${n} x ${t}`);

  const top = () => {
    const c = card.current;
    const h = document.getElementById("hdr")?.offsetHeight ?? 0;
    if (c) window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - h - 16, behavior: "smooth" });
  };

  const validate = () => {
    const e: string[] = [];
    if (step === 1 && !q.opt) e.push("Please choose an option to continue.");
    if (step === 2 && lug) {
      if (!q.from.trim()) e.push("Please enter the collection postcode, hotel or airport.");
      if (!q.date) e.push("Please choose a collection date. A rough date is fine.");
    } else if (step === 2) {
      if (!q.from.trim()) e.push("Please enter the postcode you are moving from.");
      if (!q.to.trim()) e.push("Please enter the postcode you are moving to.");
      if (!q.date) e.push("Please choose a preferred moving date. A rough date is fine.");
    }
    if (step === 4) {
      if (q.name.trim().length < 2) e.push("Please enter your name.");
      if (q.phone.replace(/\D/g, "").length < 9) e.push("Please enter a valid phone number.");
      if (!/^\S+@\S+\.\S+$/.test(q.email.trim())) e.push("Please enter a valid email address.");
      if (!q.consent) e.push("Please tick the box so we can contact you about your quote.");
    }
    setErr(e[0] ?? "");
    return !e.length;
  };

  const message = () =>
    (lug
      ? [
          "New luggage quote request (Boxhubb website)",
          "",
          `Service: ${q.opt}${q.sub ? `, ${q.sub}` : ""}`,
          q.how ? `How: ${q.how}` : "",
          `Collect from: ${q.from}`,
          `Deliver or return to: ${q.to || "To be confirmed"}`,
          `Collection: ${q.date} (${q.slot || "Flexible"})`,
          q.returnDate ? `Return or delivery date: ${q.returnDate}` : "",
          `Bags and items: ${items.join(", ") || "Not listed"}`,
          q.heavy ? `Heaviest item: ${q.heavy}` : "",
          q.extras.length ? `Extras: ${q.extras.join(", ")}` : "",
          q.other ? `Other: ${q.other}` : "",
          "",
          `Name: ${q.name}`,
          `Phone: ${q.phone}`,
          `Email: ${q.email}`,
          `Preferred contact: ${q.contact}`,
          q.notes ? `Notes: ${q.notes}` : "",
        ]
      : [
      "New removal quote request (Boxhubb website)",
      "",
      `Service: ${s.n}`,
      `Size: ${q.opt}`,
      `From: ${q.from} (${q.fromFloor}, lift: ${q.fromLift})`,
      `To: ${q.to} (${q.toFloor}, lift: ${q.toLift})`,
      `Date: ${q.date} (${q.slot || "Flexible"})`,
      `Items: ${items.join(", ") || "Not listed"}`,
      q.extras.length ? `Extras: ${q.extras.join(", ")}` : "",
      q.other ? `Other: ${q.other}` : "",
      "",
      `Name: ${q.name}`,
      `Phone: ${q.phone}`,
      `Email: ${q.email}`,
      `Preferred contact: ${q.contact}`,
      q.notes ? `Notes: ${q.notes}` : "",
    ])
      .filter((l, i, a) => l || (a[i - 1] && a[i + 1]))
      .join("\n");

  const next = async () => {
    if (!validate()) return;
    if (step < 4) {
      setStep(step + 1);
      top();
      return;
    }
    setBusy(true);
    let ok = false;
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...q, service: lug ? `Luggage: ${q.opt}${q.sub ? `, ${q.sub}` : ""}` : s.n, itemsList: items, page: "/get-a-quote", attr: attribution() }),
      });
      ok = r.ok;
    } catch {}
    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", form: "quote", service: s.n });
    } catch {}
    setBusy(false);
    setDone(ok ? "sent" : "manual");
    top();
  };

  const row = (a: string, b?: string) => (
    <div>
      <dt>{a}</dt>
      <dd>{b ? b : <span style={{ opacity: 0.5, fontWeight: 500 }}>Not added yet</span>}</dd>
    </div>
  );

  const pick = (on: boolean, t: string, d: string, onClick: () => void, icon?: string) => (
    <button key={t} className={`pick${on ? " on" : ""}`} type="button" aria-pressed={on} onClick={onClick}>
      {icon ? <Icon name={icon} /> : null}
      <b>{t}</b>
      <small>{d}</small>
    </button>
  );

  const m = encodeURIComponent(message());

  return (
    <div className="wrap q">
      <div className="q-card" ref={card}>
        {done ? (
          <div className="q-step" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div className="done-ic">
              <Icon name="check" />
            </div>
            {done === "sent" ? (
              <>
                <h2>Thanks {q.name.split(" ")[0]}, we have received your enquiry</h2>
                <div className="callout info" style={{ margin: "6px 0 14px" }}>
                  <Icon name="clock" />
                  <p>
                    <b>Our team will respond in the next 15 minutes</b> by {q.contact.toLowerCase()}. A copy of your enquiry has been sent to {q.email}.
                  </p>
                </div>
                <p>Prefer WhatsApp? Send the same enquiry to us there with one tap, and add photos of any bulky items.</p>
              </>
            ) : (
              <>
                <h2>Thanks {q.name.split(" ")[0]}, your quote request is ready</h2>
                <p>One last step: send it to our team using a button below and we will reply within 15 minutes.</p>
              </>
            )}
            <div className="row">
              <a className="btn btn-lime shine pulse" href={`${site.whatsapp.href}?text=${m}`} target="_blank" rel="noopener">
                <Icon name="chat" />
                {done === "sent" ? "Also send on WhatsApp" : "Send via WhatsApp"}
              </a>
              {done === "manual" ? (
                <a className="btn btn-dark" href={`mailto:${site.email}?subject=${encodeURIComponent(`Quote request: ${lug ? q.opt || s.n : s.n}`)}&body=${m}`}>
                  <Icon name="mail" />
                  Send by email
                </a>
              ) : null}
              <a className="btn btn-line" href={site.phone.href}>
                <Icon name="phone" />
                Call us
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setQ(fresh());
                setStep(1);
                setDone(null);
              }}
              style={{ marginTop: 22, padding: 0, background: "none", border: 0, color: "var(--muted)", textDecoration: "underline", minHeight: 44, cursor: "pointer" }}
            >
              Start a new quote
            </button>
          </div>
        ) : (
          <>
            <div className="q-svc" role="group" aria-label="Choose a service">
              {(["luggage", "home", "vanman", "office", "longdistance"] as SvcKey[]).map((k) =>
                pick(q.svc === k, SVC[k].n, SVC[k].d, () => setQ((x) => ({ ...x, svc: k, opt: x.svc === k ? x.opt : "", sub: x.svc === k ? x.sub : "", items: x.svc === k ? x.items : {}, extras: x.svc === k ? x.extras : [] })), SVC[k].i),
              )}
            </div>
            <div className="stepper" aria-label={`Step ${step} of 4`}>
              {(lug ? ["Service", "Collection", "Bags", "Your details"] : LABELS).map((l, i) => (
                <div key={l} style={{ display: "contents" }}>
                  <div className={`st${step === i + 1 ? " cur" : ""}${step > i + 1 ? " done" : ""}`}>
                    <i>{step > i + 1 ? "✓" : i + 1}</i>
                    <span>{l}</span>
                  </div>
                  {i < 3 ? <div className={`st-l${step > i + 1 ? " done" : ""}`} /> : null}
                </div>
              ))}
            </div>
            <div className="q-step" key={step}>
              {step === 1 ? (
                <>
                  <h2>{s.q}</h2>
                  <p>{s.h}</p>
                  <div className="opts">{opts.map(([t, d]) => pick(q.opt === t, t, d, () => setQ((x) => ({ ...x, opt: t, sub: x.opt === t ? x.sub : "" }))))}</div>
                  {lug && lugCat ? (
                    <div className="fg" style={{ marginTop: 20 }}>
                      <label className="fld">
                        Exact service (optional)
                        <select value={q.sub} onChange={(e) => set("sub", e.target.value)}>
                          <option value="">Not sure, help me choose</option>
                          {lugCat.list.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </label>
                      <label className="fld">
                        How should it work?
                        <select value={q.how} onChange={(e) => set("how", e.target.value)}>
                          <option value="">Not sure yet</option>
                          {HOW.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                  ) : null}
                </>
              ) : null}
              {step === 2 && lug ? (
                <>
                  <h2>Collection and delivery</h2>
                  <p>A postcode, hotel name or airport is enough for a price.</p>
                  <div className="fg">
                    <label className="fld">
                      Collect from
                      <input value={q.from} onChange={(e) => set("from", e.target.value)} placeholder="Postcode, hotel or airport" autoComplete="postal-code" />
                    </label>
                    <label className="fld">
                      Deliver or return to (optional)
                      <input value={q.to} onChange={(e) => set("to", e.target.value)} placeholder="e.g. Heathrow T5 or W2 1HB" />
                    </label>
                    <label className="fld">
                      Collection date
                      <input type="date" value={q.date} min={today} onChange={(e) => set("date", e.target.value)} />
                    </label>
                    <label className="fld">
                      Return or delivery date (optional)
                      <input type="date" value={q.returnDate} min={q.date || today} onChange={(e) => set("returnDate", e.target.value)} />
                    </label>
                  </div>
                  <p style={{ margin: "22px 0 12px", fontWeight: 700, color: "var(--forest)" }}>Preferred collection time</p>
                  <div className="opts slots">{SLOTS.map(([t, d]) => pick(q.slot === t, t, d, () => set("slot", t)))}</div>
                </>
              ) : null}
              {step === 2 && !lug ? (
                <>
                  <h2>Moving from and to</h2>
                  <p>Postcodes are enough for a price. Floors and lifts help us send the right crew.</p>
                  <div className="fg">
                    <label className="fld">
                      Moving from (postcode)
                      <input value={q.from} onChange={(e) => set("from", e.target.value)} placeholder="e.g. SW11 1AA" autoComplete="postal-code" />
                    </label>
                    <label className="fld">
                      Moving to (postcode)
                      <input value={q.to} onChange={(e) => set("to", e.target.value)} placeholder={q.svc === "longdistance" ? "e.g. M1 1AE" : "e.g. N1 9GU"} />
                    </label>
                    <label className="fld">
                      Floor you are moving from
                      <select value={q.fromFloor} onChange={(e) => set("fromFloor", e.target.value)}>
                        {FLOORS.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fld">
                      Floor you are moving to
                      <select value={q.toFloor} onChange={(e) => set("toFloor", e.target.value)}>
                        {FLOORS.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fld">
                      Lift at the old address?
                      <select value={q.fromLift} onChange={(e) => set("fromLift", e.target.value)}>
                        {LIFT.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fld">
                      Lift at the new address?
                      <select value={q.toLift} onChange={(e) => set("toLift", e.target.value)}>
                        {LIFT.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fld full">
                      Preferred moving date
                      <input type="date" value={q.date} min={today} onChange={(e) => set("date", e.target.value)} />
                    </label>
                  </div>
                  <p style={{ margin: "22px 0 12px", fontWeight: 700, color: "var(--forest)" }}>Preferred start time</p>
                  <div className="opts slots">{SLOTS.map(([t, d]) => pick(q.slot === t, t, d, () => set("slot", t)))}</div>
                </>
              ) : null}
              {step === 3 ? (
                <>
                  <h2>{lug ? "What are we collecting?" : "What are we moving?"}</h2>
                  <p>{lug ? "Add your bags and items. A rough count is fine." : "Add your larger items. A rough list is fine, and you can describe anything else below."}</p>
                  <div className="items">
                    {itemList.map((t) => {
                      const n = q.items[t] ?? 0;
                      return (
                        <div key={t} className={`item${n ? " has" : ""}`}>
                          <span>{t}</span>
                          <span className="cnt">
                            <button type="button" aria-label={`Remove one ${t}`} onClick={() => set("items", { ...q.items, [t]: Math.max(0, n - 1) })}>
                              −
                            </button>
                            <span>{n}</span>
                            <button type="button" aria-label={`Add one ${t}`} onClick={() => set("items", { ...q.items, [t]: n + 1 })}>
                              +
                            </button>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  {lug ? (
                    <label className="fld" style={{ marginTop: 18 }}>
                      Heaviest item
                      <select value={q.heavy} onChange={(e) => set("heavy", e.target.value)}>
                        <option value="">Not sure</option>
                        {HEAVY.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  <p style={{ margin: "22px 0 10px", fontWeight: 700, color: "var(--forest)" }}>Extras</p>
                  <div className="checks">
                    {extrasList.map((e) => (
                      <label key={e} className="ck">
                        <input type="checkbox" checked={q.extras.includes(e)} onChange={(ev) => set("extras", ev.target.checked ? [...q.extras, e] : q.extras.filter((x) => x !== e))} />
                        {e}
                      </label>
                    ))}
                  </div>
                  <label className="fld">
                    Anything else? (optional)
                    <textarea value={q.other} onChange={(e) => set("other", e.target.value)} placeholder={lug ? "Flight number, hotel name, anything fragile or valuable" : "Other items, a piano, fragile pieces, garden furniture"} />
                  </label>
                </>
              ) : null}
              {step === 4 ? (
                <>
                  <h2>Your details</h2>
                  <p>So we can send your fixed price. We reply within 15 minutes.</p>
                  <div className="fg">
                    <label className="fld">
                      Full name
                      <input value={q.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
                    </label>
                    <label className="fld">
                      Phone number
                      <input type="tel" value={q.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
                    </label>
                    <label className="fld">
                      Email
                      <input type="email" value={q.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
                    </label>
                    <label className="fld">
                      Preferred contact
                      <select value={q.contact} onChange={(e) => set("contact", e.target.value)}>
                        {["Phone call", "WhatsApp", "Email"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fld full">
                      Notes (optional)
                      <textarea value={q.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Parking, access, keys, anything we should know" />
                    </label>
                    <label className="sr-only" aria-hidden="true">
                      Website
                      <input tabIndex={-1} autoComplete="off" value={q.website} onChange={(e) => set("website", e.target.value)} />
                    </label>
                  </div>
                  <label className="ck" style={{ marginTop: 16, display: "flex" }}>
                    <input type="checkbox" checked={q.consent} onChange={(e) => set("consent", e.target.checked)} />
                    <span>
                      I agree to be contacted about this quote. See our <a href="/privacy-policy">privacy policy</a>.
                    </span>
                  </label>
                </>
              ) : null}
            </div>
            <div className={`err${err ? " on" : ""}`} role="alert">
              {err}
            </div>
            <div className="q-nav">
              {step > 1 ? (
                <button className="btn btn-line" type="button" onClick={() => (setErr(""), setStep(step - 1))}>
                  Back
                </button>
              ) : (
                <span />
              )}
              <button className={`btn btn-lime shine${step === 4 ? " pulse" : ""}`} type="button" onClick={next} disabled={busy}>
                {step === 4 ? <Icon name="quote" /> : null}
                {step === 4 ? (busy ? "Sending..." : "Get my free quote") : "Continue"}
                {step < 4 ? <Icon name="arr" className="arr" /> : null}
              </button>
            </div>
          </>
        )}
      </div>
      <aside className="q-side">
        <div className="sum">
          <h3>Your quote request</h3>
          <dl>
            {row("Service", s.n)}
            {row(lug ? "Option" : "Size", lug && q.sub ? `${q.opt}, ${q.sub}` : q.opt)}
            {row(lug ? "Collect from" : "From", q.from)}
            {row(lug ? "Deliver to" : "To", q.to)}
            {row("Date", q.date ? `${fmtDate(q.date)}${q.slot ? `, ${q.slot.toLowerCase()}` : ""}` : "")}
            {row(lug ? "Bags" : "Items", items.join(", "))}
            {q.extras.length ? row("Extras", q.extras.join(", ")) : null}
          </dl>
          <div className="note">
            <span className="dot" />
            <span>
              <b>Price confirmed within 15 minutes.</b>
              <br />
              Free and with no obligation.
            </span>
          </div>
        </div>
        <div className="help">
          <b>Prefer to talk?</b>
          <p style={{ fontSize: 14.5, color: "var(--muted)" }}>Our team replies within 15 minutes.</p>
          <a className="btn btn-dark btn-sm" href={site.phone.href}>
            <Icon name="phone" className="ring" />
            {site.phone.display}
          </a>
          <a className="btn btn-line btn-sm" href={site.whatsapp.href} target="_blank" rel="noopener">
            <Icon name="chat" />
            WhatsApp us
          </a>
        </div>
      </aside>
    </div>
  );
}
