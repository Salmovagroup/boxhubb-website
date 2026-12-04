"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";
import { attribution } from "@/lib/attribution";

type Msg = { who: "bot" | "me"; body: ReactNode; replies?: Reply[] };
type Reply = "quote" | "removals" | "office" | "storage" | "human";

const LABEL: Record<Reply, string> = { quote: "Get a quote", removals: "Removals", office: "Office moves", storage: "Luggage storage", human: "Speak to our team" };

function answer(k: Reply): Msg {
  const wa = site.whatsapp.href;
  const a: Record<Reply, Msg> = {
    quote: {
      who: "bot",
      body: (
        <>
          Our quote form takes about a minute, and we reply with a fixed price within 15 minutes.
          <br />
          <Link className="btn btn-lime" href="/get-a-quote">
            <Icon name="quote" />
            Open the quote form
          </Link>
        </>
      ),
      replies: ["storage", "removals", "human"],
    },
    removals: {
      who: "bot",
      body: (
        <>
          We move flats, houses and single items across London and to anywhere in the UK, with packing if you need it.
          <br />
          <Link className="btn btn-lime" href="/get-a-quote">
            Removals quote
          </Link>
          <Link className="btn btn-line" href="/house-removals-london">
            House removals
          </Link>
        </>
      ),
      replies: ["office", "storage", "human"],
    },
    office: {
      who: "bot",
      body: (
        <>
          We plan office moves around your working hours, with IT and furniture labelled by desk.
          <br />
          <Link className="btn btn-lime" href="/get-a-quote">
            Business quote
          </Link>
          <Link className="btn btn-line" href="/office-removals-london">
            Office removals
          </Link>
        </>
      ),
      replies: ["removals", "storage", "human"],
    },
    storage: {
      who: "bot",
      body: (
        <>
          We collect your bags from your hotel, home or office anywhere in London, store them safely and deliver them when and where you need them, including all five London airports.
          <br />
          <Link className="btn btn-lime" href="/get-a-quote?s=luggage">
            Book luggage storage
          </Link>
          <Link className="btn btn-line" href="/luggage-storage-london">
            How it works
          </Link>
        </>
      ),
      replies: ["removals", "quote", "human"],
    },
    human: {
      who: "bot",
      body: (
        <>
          Of course. Type your message below, or reach us directly:
          <br />
          <a className="btn btn-lime" href={wa} target="_blank" rel="noopener">
            <Icon name="chat" />
            WhatsApp
          </a>
          <a className="btn btn-line" href={site.phone.href}>
            <Icon name="phone" />
            {site.phone.display}
          </a>
        </>
      ),
      replies: ["quote"],
    },
  };
  return a[k];
}

/** Call back request inside the chat: sends the visitor's message, name and number to the team (and the CRM). */
function ChatLead({ msg, page }: { msg: string; page: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [err, setErr] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (phone.replace(/\D/g, "").length < 9) return setErr("Please enter a valid phone number.");
    setErr("");
    setState("busy");
    let ok = false;
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ form: "chat", name: name.trim(), phone: phone.trim(), msg, page, attr: attribution() }),
      });
      ok = r.ok;
    } catch {}
    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", form: "chat" });
    } catch {}
    setState(ok ? "sent" : "error");
  };
  if (state === "sent") return <b>Thanks {name.trim().split(" ")[0]}, we have your message and will call you back within 15 minutes.</b>;
  return (
    <form className="chat-lead" onSubmit={submit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" autoComplete="name" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" aria-label="Phone number" autoComplete="tel" inputMode="tel" />
      {err ? <small role="alert">{err}</small> : null}
      {state === "error" ? <small role="alert">Sorry, that did not send. Please use WhatsApp below.</small> : null}
      <button className="btn btn-lime" disabled={state === "busy"}>
        <Icon name="phone" />
        {state === "busy" ? "Sending" : "Call me back"}
      </button>
    </form>
  );
}

/** Floating quote button, call and chat buttons, the chat popup and the mobile quick bar. */
export function Fab() {
  const pathname = usePathname();
  const [chat, setChat] = useState(false);
  const [tease, setTease] = useState(false);
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    attribution(); // note the landing page and source of this visit for the CRM
    const t = setTimeout(() => {
      let seen = false;
      try {
        seen = !!sessionStorage.getItem("bxTease");
      } catch {}
      if (!seen) setTease(true);
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => setChat(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("chat-open", chat);
  }, [chat]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [msgs, typing]);

  const dismiss = () => {
    setTease(false);
    try {
      sessionStorage.setItem("bxTease", "1");
    } catch {}
  };

  const bot = (m: Msg) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((x) => [...x, m]);
    }, 750);
  };

  const toggle = (o: boolean) => {
    setChat(o);
    dismiss();
    if (o && !msgs.length) bot({ who: "bot", body: "Hi, welcome to Boxhubb. How can we help you today?", replies: ["storage", "quote", "removals", "office", "human"] });
  };

  const pick = (k: Reply) => {
    setMsgs((x) => [...x.map((m) => ({ ...m, replies: undefined })), { who: "me", body: LABEL[k] }]);
    bot(answer(k));
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setText("");
    setMsgs((x) => [...x.map((m) => ({ ...m, replies: undefined })), { who: "me", body: t }]);
    bot({
      who: "bot",
      body: (
        <>
          Thanks. Leave your name and number and our team will call you back within 15 minutes, or send it on WhatsApp.
          <ChatLead msg={t} page={pathname} />
          <a className="btn btn-lime" href={`${site.whatsapp.href}?text=${encodeURIComponent(t)}`} target="_blank" rel="noopener">
            <Icon name="chat" />
            Send on WhatsApp
          </a>
          <a className="btn btn-line" href={site.phone.href}>
            <Icon name="phone" />
            Call us
          </a>
        </>
      ),
      replies: ["quote", "human"],
    });
  };

  return (
    <>
      <div className="dock">
        <button className={`tease${tease ? " on" : ""}`} type="button" onClick={() => toggle(true)}>
          <span>
            Hi there. Need a quote or have a question? <b>Chat with us.</b>
          </span>
          <span
            className="x"
            role="button"
            aria-label="Dismiss"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
          >
            <Icon name="x" />
          </span>
        </button>
        <button className="dock-m" type="button" aria-label="Open live chat" title="Chat with us" onClick={() => toggle(!chat)}>
          <Icon name="chat" />
        </button>
        <a className="dock-m" href={site.phone.href} aria-label="Call us" title={`Call ${site.phone.display}`}>
          <Icon name="phone" className="ring" />
        </a>
        <Link className="fab" href="/get-a-quote" aria-label="Get a free quote">
          <span className="ic">
            <Icon name="quote" />
          </span>
          <span>
            <b>Get a Free Quote</b>
            <small>Replies in 15 mins</small>
          </span>
        </Link>
      </div>

      <nav className="mbar" aria-label="Quick contact">
        <a href={site.phone.href}>
          <Icon name="phone" className="ring" />
          Call
        </a>
        <a href={site.whatsapp.href} target="_blank" rel="noopener">
          <Icon name="chat" />
          WhatsApp
        </a>
        <Link className="mq-q shine" href="/get-a-quote">
          <Icon name="quote" />
          Free Quote
        </Link>
      </nav>

      <section className={`chat${chat ? " on" : ""}`} aria-label="Chat with Boxhubb" aria-hidden={!chat}>
        <div className="chat-h">
          <span className="av">B</span>
          <span>
            <b>Boxhubb team</b>
            <small>
              <span className="dot" />
              Replies within 15 mins
            </small>
          </span>
          <button type="button" aria-label="Close chat" onClick={() => toggle(false)}>
            <Icon name="x" />
          </button>
        </div>
        <div className="chat-b" ref={body} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className={`msg ${m.who}`}>{m.body}</div>
              {m.replies ? (
                <div className="qr">
                  {m.replies.map((k) => (
                    <button key={k} type="button" onClick={() => pick(k)}>
                      {LABEL[k]}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          {typing ? (
            <div className="msg bot">
              <span className="typing">
                <i />
                <i />
                <i />
              </span>
            </div>
          ) : null}
        </div>
        <form className="chat-f" onSubmit={send}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message" aria-label="Your message" autoComplete="off" />
          <button aria-label="Send message">
            <Icon name="send" />
          </button>
        </form>
      </section>
    </>
  );
}
