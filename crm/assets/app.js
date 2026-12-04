/* Boxhubb CRM front end. Plain JavaScript, no build step. Every value shown is escaped with h(). */
(function () {
  "use strict";
  const $app = document.getElementById("app");
  let CSRF = document.querySelector('meta[name="csrf"]').content;
  const S = { me: null, stages: {}, cats: {}, roles: {}, users: [], leads: [], filters: { stage: "open", cat: "", mine: false, due: false, q: "" }, pipeCat: "", newCount: 0, lastTop: 0 };

  /* ---------- helpers ---------- */
  const h = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ref = (id) => "BX-" + (1000 + Number(id));
  const money = (v) => (v == null || v === "" ? "" : "£" + Number(v).toLocaleString("en-GB", { minimumFractionDigits: Number(v) % 1 ? 2 : 0, maximumFractionDigits: 2 }));
  const TZ = "Europe/London";
  const dt = (iso) => (iso ? new Date(iso).toLocaleString("en-GB", { timeZone: TZ, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "");
  const dOnly = (ymd) => (ymd ? new Date(ymd + "T12:00:00Z").toLocaleDateString("en-GB", { timeZone: TZ, weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "");
  const todayYmd = () => new Date().toLocaleDateString("en-CA", { timeZone: TZ });
  const ago = (iso) => {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago";
    if (s < 86400 * 7) return Math.floor(s / 86400) + " d ago";
    return new Date(iso).toLocaleDateString("en-GB", { timeZone: TZ, day: "numeric", month: "short" });
  };
  const initials = (n) => String(n || "?").split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const phoneHref = (p) => {
    let d = String(p || "").replace(/[^\d+]/g, "");
    if (d.startsWith("+")) return d;
    d = d.replace(/^00/, "");
    if (d.startsWith("44")) return "+" + d;
    if (d.startsWith("0")) return "+44" + d.slice(1);
    return d;
  };
  const waHref = (p) => "https://wa.me/" + phoneHref(p).replace(/\D/g, "");
  const stPill = (s) => `<span class="pill st-${h(s)}">${h(S.stages[s] || s)}</span>`;
  const catPill = (c) => `<span class="pill ct-${h(c)}">${h(S.cats[c] || c)}</span>`;
  const I = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    cols: '<rect x="3" y="3" width="5" height="18" rx="1.5"/><rect x="10" y="3" width="5" height="12" rx="1.5"/><rect x="17" y="3" width="4" height="8" rx="1.5"/>',
    bag: '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M9 20v1M15 20v1"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
    pound: '<path d="M18 20H6c2-2 3-4 3-7V8a4 4 0 0 1 7.5-2"/><path d="M5 13h9"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2V2l-3 2-3-2-3 2-3-2z"/><path d="M8 8h8M8 12h8"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    msgs: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  };
  const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;

  async function api(action, data, params) {
    const qs = new URLSearchParams(Object.assign({ a: action }, params || {})).toString();
    const opt = data === undefined ? { headers: {} } : { method: "POST", headers: { "content-type": "application/json", "x-csrf": CSRF }, body: JSON.stringify(data) };
    opt.credentials = "same-origin";
    let r, j;
    try {
      r = await fetch("api.php?" + qs, opt);
      j = await r.json();
    } catch (e) {
      throw new Error("Could not reach the server. Please check your connection.");
    }
    if (r.status === 401 && action !== "login") { location.reload(); throw new Error("Please sign in."); }
    if (!j.ok) throw new Error(j.error || "Something went wrong.");
    return j;
  }

  function toast(html, ms) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms || 3500);
  }

  /* ---------- sign in and password ---------- */
  function viewLogin() {
    $app.innerHTML = `<div class="auth">
      <div class="auth-side"><img src="/images/boxhubb-logo-white.png" alt="Boxhubb London">
        <div><h1>Every enquiry, every follow up, in one place.</h1><p>The Boxhubb London CRM for luggage storage and removals. Staff access only.</p></div>
        <p class="small" style="color:#7f9b8d">Built by Salmova Group</p></div>
      <div class="auth-main"><form class="auth-box" id="lf" autocomplete="on">
        <div><h2>Sign in</h2><p class="muted">Use the username and password you were given.</p></div>
        <label class="f">Username<input class="in" name="username" autocomplete="username" required autofocus></label>
        <label class="f">Password<input class="in" name="password" type="password" autocomplete="current-password" required></label>
        <p class="err" id="le" role="alert"></p>
        <button class="btn btn-brand">${ic("lock")} Sign in</button>
        <p class="muted small">Forgotten your password? Ask your Boxhubb admin to reset it.</p>
      </form></div></div>`;
    const f = document.getElementById("lf");
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = f.querySelector("button");
      b.disabled = true;
      document.getElementById("le").textContent = "";
      try {
        await api("login", { username: f.username.value, password: f.password.value });
        location.reload();
      } catch (err) {
        document.getElementById("le").textContent = err.message;
        b.disabled = false;
      }
    };
  }

  function passwordForm(forced) {
    return `<form class="card" id="pf" style="max-width:460px">
      <div class="card-h"><h2>${forced ? "Choose your own password" : "Change password"}</h2></div>
      <div class="card-b" style="display:grid;gap:14px">
        ${forced ? '<p class="muted">You signed in with a temporary password. Please choose a new one before you continue. Use at least 10 characters with letters and a number.</p>' : '<p class="muted">Use at least 10 characters with letters and a number.</p>'}
        <label class="f">Current password<input class="in" type="password" name="current" autocomplete="current-password" required></label>
        <label class="f">New password<input class="in" type="password" name="new" autocomplete="new-password" minlength="10" required></label>
        <label class="f">New password again<input class="in" type="password" name="again" autocomplete="new-password" minlength="10" required></label>
        <p class="err" id="pe" role="alert"></p>
        <div class="row"><button class="btn btn-brand">Save password</button>${forced ? '<button type="button" class="btn btn-ghost" id="so">Sign out</button>' : ""}</div>
      </div></form>`;
  }
  function bindPassword(forced) {
    const f = document.getElementById("pf");
    f.onsubmit = async (e) => {
      e.preventDefault();
      const pe = document.getElementById("pe");
      pe.textContent = "";
      if (f.new.value !== f.again.value) { pe.textContent = "The two new passwords do not match."; return; }
      try {
        await api("password", { current: f.current.value, new: f.new.value });
        if (forced) location.reload();
        else { f.reset(); toast("Password changed."); }
      } catch (err) { pe.textContent = err.message; }
    };
    const so = document.getElementById("so");
    if (so) so.onclick = logout;
  }
  function viewForcedPassword() {
    $app.innerHTML = `<div class="auth"><div class="auth-side"><img src="/images/boxhubb-logo-white.png" alt="Boxhubb London"><div><h1>One quick step.</h1><p>Set a password only you know. Nobody at Boxhubb or Salmova Group will ever ask you for it.</p></div><span></span></div>
      <div class="auth-main">${passwordForm(true)}</div></div>`;
    bindPassword(true);
  }
  async function logout() {
    try { await api("logout", {}); } catch (e) {}
    location.href = "./";
  }

  /* ---------- app shell ---------- */
  const SOON = [
    ["Operations", [["bag", "Luggage bookings"], ["truck", "Removal jobs"], ["cal", "Calendar"], ["nav", "Live tracking"], ["box", "Storage units"]]],
    ["Customers and money", [["users", "Customers"], ["file", "Quotes"], ["pound", "Invoices"], ["receipt", "Expenses and receipts"]]],
    ["Team", [["truck", "Crew and vans"], ["phone", "Dialer"], ["chat", "WhatsApp and SMS"], ["msgs", "Team chat"], ["check", "Tasks"], ["chart", "Reports"], ["cog", "Settings"]]],
  ];
  function shell() {
    const me = S.me;
    $app.innerHTML = `<div class="shell">
      <aside class="side" id="side" aria-label="Main menu">
        <div class="logo"><img src="/images/boxhubb-logo-white.png" alt="Boxhubb London"><small>CRM</small></div>
        <nav class="nav">
          <h4>Sales</h4>
          <a href="#/sales" data-r="sales">${ic("grid")} Sales overview</a>
          <a href="#/leads" data-r="leads">${ic("inbox")} Leads <span class="badge" id="nb" hidden></span></a>
          <a href="#/pipeline" data-r="pipeline">${ic("cols")} Pipeline</a>
          ${SOON.map(([g, items]) => `<h4>${h(g)}</h4>` + items.map(([i, n]) => `<span class="off" aria-disabled="true" title="Coming soon">${ic(i)} ${h(n)} <em>Soon</em></span>`).join("")).join("")}
        </nav>
      </aside>
      <div class="main">
        <header class="top">
          <button class="btn btn-line btn-sm menu-btn" id="mb" aria-label="Open menu">${ic("menu")}</button>
          <h1 id="ttl">Sales</h1>
          <form class="search" id="sf" role="search"><svg class="i" viewBox="0 0 24 24">${I.search}</svg><input class="in" id="sq" placeholder="Search name, phone, email, BX ref" aria-label="Search leads"></form>
          <button class="btn btn-brand" id="nl" aria-label="New lead">${ic("plus")} <span class="lbl">New lead</span></button>
          <div class="user"><button id="ub" aria-haspopup="true" aria-expanded="false"><span class="av">${h(initials(me.name))}</span></button>
            <div class="pop" id="up">
              <div class="who"><b>${h(me.name)}</b><div class="muted small">${h(me.username)} · ${h(S.roles[me.role] || me.role)}</div></div>
              <a href="#/account">${ic("lock")} Change password</a>
              ${me.role === "admin" ? `<a href="#/team">${ic("users")} Team logins</a><a href="api.php?a=export">${ic("dl")} Export leads (CSV)</a>` : ""}
              <button id="lo">${ic("out")} Sign out</button>
            </div></div>
        </header>
        <main class="page" id="pg"></main>
      </div></div>`;
    const side = document.getElementById("side");
    document.getElementById("mb").onclick = (e) => { e.stopPropagation(); side.classList.toggle("on"); };
    document.addEventListener("click", (e) => { if (!side.contains(e.target)) side.classList.remove("on"); const up = document.getElementById("up"); if (up && !e.target.closest(".user")) { up.classList.remove("on"); document.getElementById("ub").setAttribute("aria-expanded", "false"); } });
    document.getElementById("ub").onclick = () => { const up = document.getElementById("up"); const on = up.classList.toggle("on"); document.getElementById("ub").setAttribute("aria-expanded", String(on)); };
    document.getElementById("lo").onclick = logout;
    document.getElementById("nl").onclick = () => leadModal();
    document.getElementById("sf").onsubmit = (e) => { e.preventDefault(); S.filters.q = document.getElementById("sq").value.trim(); S.filters.stage = S.filters.q ? "" : "open"; location.hash = "#/leads"; route(true); };
  }
  const setTitle = (t) => { document.getElementById("ttl").textContent = t; document.title = t + " | Boxhubb CRM"; };
  const page = () => document.getElementById("pg");

  async function refreshBadge() {
    try {
      const s = await api("stats");
      const nb = document.getElementById("nb");
      if (nb) { nb.hidden = !s.unanswered; nb.textContent = s.unanswered; }
      const top = s.recent && s.recent[0] ? s.recent[0].id : 0;
      if (S.lastTop && top > S.lastTop) toast(`${ic("inbox")} <span>New lead: <b>${h(s.recent[0].name)}</b>. <a href="#/lead/${top}">Open</a></span>`, 8000);
      S.lastTop = top;
      return s;
    } catch (e) { return null; }
  }

  /* ---------- router ---------- */
  async function route(keepScroll) {
    const hsh = location.hash || "#/sales";
    const [, name, arg] = hsh.split("/");
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === name || (name === "lead" && a.dataset.r === "leads")));
    document.getElementById("side").classList.remove("on");
    document.getElementById("up").classList.remove("on");
    page().innerHTML = '<div class="spin">Loading…</div>';
    if (!keepScroll) window.scrollTo(0, 0);
    try {
      if (name === "leads") await viewLeads();
      else if (name === "pipeline") await viewPipeline();
      else if (name === "lead" && arg) await viewLead(Number(arg));
      else if (name === "account") viewAccount();
      else if (name === "team" && S.me.role === "admin") await viewTeam();
      else await viewOverview();
    } catch (e) {
      page().innerHTML = `<div class="card empty"><b>That did not load</b>${h(e.message)}</div>`;
    }
  }

  /* ---------- overview ---------- */
  async function viewOverview() {
    setTitle("Sales overview");
    const s = await refreshBadge();
    if (!s) throw new Error("Could not load the figures.");
    const st = Object.fromEntries(s.byStage.map((r) => [r.stage, r]));
    const openTotal = ["new", "contacted", "quoted"].reduce((a, k) => a + Number((st[k] || {}).n || 0), 0);
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const ymd = d.toISOString().slice(0, 10);
      const row = s.days.find((r) => r.d === ymd);
      days.push({ lbl: d.toLocaleDateString("en-GB", { day: "numeric" }), wd: d.toLocaleDateString("en-GB", { weekday: "narrow" }), n: row ? Number(row.n) : 0 });
    }
    const max = Math.max(1, ...days.map((d) => d.n));
    const catTotal = s.byCat.reduce((a, r) => a + Number(r.n), 0) || 1;
    const chTotal = s.byChannel.reduce((a, r) => a + Number(r.n), 0) || 1;
    const maxStage = Math.max(1, ...Object.keys(S.stages).map((k) => Number((st[k] || {}).n || 0)));
    page().innerHTML = `
      <div class="kpis">
        <a class="card kpi" href="#/leads" data-f='{"stage":""}'><b>${s.today}</b><span>New leads today</span></a>
        <a class="card kpi" href="#/leads" data-f='{"stage":""}'><b>${s.week}</b><span>Leads in the last 7 days</span></a>
        <a class="card kpi ${s.unanswered ? "alert" : ""}" href="#/leads" data-f='{"stage":"new"}'><b>${s.unanswered}</b><span>Waiting for first contact</span></a>
        <a class="card kpi ${s.due ? "alert" : ""}" href="#/leads" data-f='{"stage":"","due":true}'><b>${s.due}</b><span>Follow ups due</span></a>
        <a class="card kpi" href="#/leads" data-f='{"stage":"won"}'><b>${s.wonMonth}</b><span>Booked this month${s.wonValueMonth ? " · " + h(money(s.wonValueMonth)) : ""}</span></a>
      </div>
      <div class="cols">
        <div style="display:grid;gap:18px">
          <section class="card"><div class="card-h"><h2>Enquiries, last 14 days</h2><span class="muted small">${openTotal} open in the pipeline</span></div>
            <div class="card-b"><div class="bars">${days.map((d) => `<div title="${d.n} leads"><b>${d.n || ""}</b><i class="${d.n ? "" : "zero"}" style="height:${Math.round((d.n / max) * 90)}px"></i><span>${h(d.lbl)}</span></div>`).join("")}</div></div></section>
          <section class="card"><div class="card-h"><h2>Pipeline</h2><a class="btn btn-line btn-sm" href="#/pipeline">Open pipeline</a></div>
            <div class="card-b meter">${Object.keys(S.stages).map((k) => { const n = Number((st[k] || {}).n || 0), v = Number((st[k] || {}).v || 0); return `<a href="#/leads" data-f='{"stage":"${k}"}'><span>${h(S.stages[k])}</span><span class="tr"><i style="width:${(n / maxStage) * 100}%"></i></span><em>${n}</em></a>`; }).join("")}
              <p class="muted small">Quote value in the pipeline: <b>${h(money(["new", "contacted", "quoted"].reduce((a, k) => a + Number((st[k] || {}).v || 0), 0)) || "£0")}</b></p></div></section>
          <section class="card"><div class="card-h"><h2>Newest leads</h2><a class="btn btn-line btn-sm" href="#/leads" data-f='{"stage":""}'>All leads</a></div>
            <div class="card-b list">${s.recent.length ? s.recent.map((l) => `<a href="#/lead/${l.id}"><span class="av">${h(initials(l.name))}</span><span><span class="nm">${h(l.name)}</span><div class="muted small">${h(l.service || "")}</div></span><span class="r">${stPill(l.stage)}<div class="muted small">${h(ago(l.created_at))}</div></span></a>`).join("") : '<div class="empty"><b>No leads yet</b>New website enquiries will appear here straight away.</div>'}</div></section>
        </div>
        <div style="display:grid;gap:18px">
          <section class="card"><div class="card-h"><h2>Follow ups</h2></div>
            <div class="card-b list">${s.followUps.length ? s.followUps.map((l) => `<a href="#/lead/${l.id}"><span><span class="nm">${h(l.name)}</span><div class="muted small">${h(l.service || "")}</div></span><span class="r"><span class="small ${l.follow_up <= todayYmd() ? "err" : "muted"}">${h(dOnly(l.follow_up))}</span><div>${stPill(l.stage)}</div></span></a>`).join("") : '<p class="muted">Nothing due in the next two days.</p>'}</div></section>
          <section class="card"><div class="card-h"><h2>By service, last 30 days</h2></div>
            <div class="card-b meter">${s.byCat.length ? s.byCat.map((r) => `<a href="#/leads" data-f='{"stage":"","cat":"${h(r.category)}"}'><span>${h(S.cats[r.category] || r.category)}</span><span class="tr"><i style="width:${(r.n / catTotal) * 100}%"></i></span><em>${r.n}</em></a>`).join("") : '<p class="muted">No leads in the last 30 days.</p>'}</div></section>
          <section class="card"><div class="card-h"><h2>Where leads came from, last 30 days</h2></div>
            <div class="card-b meter">${s.byChannel.length ? s.byChannel.map((r) => `<div class="m"><span>${h(r.channel || "Unknown")}</span><span class="tr"><i style="width:${(r.n / chTotal) * 100}%"></i></span><em>${r.n}</em></div>`).join("") : '<p class="muted">No leads in the last 30 days.</p>'}</div></section>
        </div>
      </div>`;
    bindFilterLinks();
  }
  function bindFilterLinks() {
    page().querySelectorAll("[data-f]").forEach((a) => a.addEventListener("click", () => {
      const f = JSON.parse(a.dataset.f);
      S.filters = Object.assign({ stage: "open", cat: "", mine: false, due: false, q: "" }, f);
    }));
  }

  /* ---------- leads list ---------- */
  async function viewLeads() {
    setTitle("Leads");
    const f = S.filters;
    const params = { q: f.q, stage: f.stage, cat: f.cat };
    if (f.mine) params.mine = 1;
    if (f.due) params.due = 1;
    const { leads } = await api("leads", undefined, params);
    S.leads = leads;
    const chips = [["open", "Open"], ["new", "New"], ["contacted", "Contacted"], ["quoted", "Quote sent"], ["won", "Booked"], ["lost", "Lost"], ["", "All"]];
    const today = todayYmd();
    page().innerHTML = `
      <form class="m-search" id="msf" role="search"><input class="in" id="msq" value="${h(f.q)}" placeholder="Search name, phone, email, BX ref" aria-label="Search leads"></form>
      <div class="filters">
        ${chips.map(([k, n]) => `<button class="chip ${f.stage === k ? "on" : ""}" data-stage="${k}">${h(n)}</button>`).join("")}
        <select class="in" id="fc" aria-label="Service type"><option value="">All services</option>${Object.entries(S.cats).map(([k, n]) => `<option value="${h(k)}" ${f.cat === k ? "selected" : ""}>${h(n)}</option>`).join("")}</select>
        <button class="chip ${f.mine ? "on" : ""}" id="fm">My leads</button>
        <button class="chip ${f.due ? "on" : ""}" id="fd">Follow up due</button>
        ${f.q ? `<button class="chip on" id="fq">Search: ${h(f.q)} ✕</button>` : ""}
        <span class="muted small" style="margin-left:auto">${leads.length} lead${leads.length === 1 ? "" : "s"}</span>
      </div>
      <section class="card" style="overflow:auto">
        ${leads.length ? `<table class="tbl"><thead><tr><th>Customer</th><th>Service</th><th>When and where</th><th class="hide-m">Came from</th><th>Stage</th><th class="hide-m">Owner</th><th>Received</th></tr></thead><tbody>
        ${leads.map((l) => `<tr class="lead ${l.stage === "new" ? "is-new" : ""}" data-id="${l.id}" tabindex="0">
          <td><div class="nm">${h(l.name)}</div><div class="sub">${h(l.phone || l.email || "")} · ${ref(l.id)}</div></td>
          <td>${catPill(l.category)}<div class="sub" style="margin-top:4px">${h(l.service || "")}</div></td>
          <td>${l.job_date ? `<div>${h(dOnly(l.job_date))}${l.return_date ? " to " + h(dOnly(l.return_date)) : ""}</div>` : '<div class="sub">No date</div>'}<div class="sub">${h([l.from_addr, l.to_addr].filter(Boolean).join(" → "))}${l.bags ? ` · ${l.bags} bag${l.bags == 1 ? "" : "s"}` : ""}</div></td>
          <td class="hide-m"><div class="sub">${h(l.channel || l.source)}</div></td>
          <td>${stPill(l.stage)}${l.value ? `<div class="sub" style="margin-top:4px">${h(money(l.value))}</div>` : ""}${l.follow_up && ["new", "contacted", "quoted"].includes(l.stage) ? `<div class="sub ${l.follow_up <= today ? "err" : ""}">Follow up ${h(dOnly(l.follow_up))}</div>` : ""}</td>
          <td class="hide-m">${h(l.owner || "")}</td>
          <td><span title="${h(dt(l.created_at))}">${h(ago(l.created_at))}</span></td></tr>`).join("")}
        </tbody></table>` : `<div class="empty"><b>No leads here</b>${f.q || f.cat || f.due || f.mine ? "Try clearing a filter." : "New website enquiries will appear here straight away."}</div>`}
      </section>`;
    page().querySelectorAll("[data-stage]").forEach((b) => (b.onclick = () => { f.stage = b.dataset.stage; route(true); }));
    document.getElementById("fc").onchange = (e) => { f.cat = e.target.value; route(true); };
    document.getElementById("fm").onclick = () => { f.mine = !f.mine; route(true); };
    document.getElementById("fd").onclick = () => { f.due = !f.due; route(true); };
    document.getElementById("msf").onsubmit = (e) => { e.preventDefault(); f.q = document.getElementById("msq").value.trim(); f.stage = f.q ? "" : "open"; route(true); };
    const fq = document.getElementById("fq");
    if (fq) fq.onclick = () => { f.q = ""; document.getElementById("sq").value = ""; route(true); };
    page().querySelectorAll("tr.lead").forEach((tr) => {
      tr.onclick = () => (location.hash = "#/lead/" + tr.dataset.id);
      tr.onkeydown = (e) => { if (e.key === "Enter") tr.onclick(); };
    });
  }

  /* ---------- pipeline ---------- */
  async function viewPipeline() {
    setTitle("Pipeline");
    const { leads } = await api("leads", undefined, S.pipeCat ? { cat: S.pipeCat } : {});
    const since = new Date(Date.now() - 30 * 86400000).toISOString();
    const colors = { new: "#175cd3", contacted: "#b54708", quoted: "#6941c6", won: "#3b6d00", lost: "#8a958f" };
    const today = todayYmd();
    const col = (k) => {
      let items = leads.filter((l) => l.stage === k);
      if (k === "won" || k === "lost") items = items.filter((l) => l.updated_at >= since);
      const total = items.reduce((a, l) => a + Number(l.value || 0), 0);
      const shown = items.slice(0, 60);
      return `<div class="colm" data-col="${k}"><div class="colm-h"><i style="background:${colors[k]}"></i><b>${h(S.stages[k])}</b><span>${items.length}${total ? " · " + h(money(total)) : ""}</span></div>
        ${shown.map((l) => `<a class="kc" draggable="true" data-id="${l.id}" href="#/lead/${l.id}">
          <span class="nm">${h(l.name)}</span>
          <span class="sub">${h(l.service || "")}</span>
          ${l.job_date ? `<span class="sub">${ic("cal").replace('class="i"', 'class="i" style="width:12px;height:12px;vertical-align:-2px"')} ${h(dOnly(l.job_date))}${l.bags ? ` · ${l.bags} bag${l.bags == 1 ? "" : "s"}` : ""}</span>` : ""}
          <span class="ft">${catPill(l.category)}${l.follow_up && k !== "won" && k !== "lost" && l.follow_up <= today ? '<span class="due">Follow up</span>' : ""}<b>${h(money(l.value))}</b></span></a>`).join("")}
        ${items.length > shown.length ? `<div class="more">${items.length - shown.length} more in Leads</div>` : ""}
        ${!items.length ? '<div class="more">Nothing here</div>' : ""}</div>`;
    };
    page().innerHTML = `<div class="filters">
        <button class="chip ${!S.pipeCat ? "on" : ""}" data-pc="">All services</button>
        ${Object.entries(S.cats).map(([k, n]) => `<button class="chip ${S.pipeCat === k ? "on" : ""}" data-pc="${h(k)}">${h(n)}</button>`).join("")}
        <span class="muted small" style="margin-left:auto">Drag a card to move it. Booked and Lost show the last 30 days.</span></div>
      <div class="board">${Object.keys(S.stages).map(col).join("")}</div>`;
    page().querySelectorAll("[data-pc]").forEach((b) => (b.onclick = () => { S.pipeCat = b.dataset.pc; route(true); }));
    let dragId = null;
    page().querySelectorAll(".kc").forEach((c) => {
      c.addEventListener("dragstart", (e) => { dragId = c.dataset.id; c.classList.add("drag"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragId); });
      c.addEventListener("dragend", () => c.classList.remove("drag"));
    });
    page().querySelectorAll(".colm").forEach((cl) => {
      cl.addEventListener("dragover", (e) => { e.preventDefault(); cl.classList.add("drop"); });
      cl.addEventListener("dragleave", () => cl.classList.remove("drop"));
      cl.addEventListener("drop", async (e) => {
        e.preventDefault();
        cl.classList.remove("drop");
        const id = Number(e.dataTransfer.getData("text/plain") || dragId);
        const stage = cl.dataset.col;
        const lead = leads.find((l) => l.id == id);
        if (!lead || lead.stage === stage) return;
        let extra = {};
        if (stage === "lost") { const why = await askLostReason(); if (why === null) return; extra.lost_reason = why; }
        try { await api("lead_save", Object.assign({ id, stage }, extra)); toast(`${h(lead.name)} moved to ${h(S.stages[stage])}.`); route(true); refreshBadge(); } catch (err) { toast(h(err.message)); }
      });
    });
  }

  const LOST = ["Price too high", "Booked with someone else", "No reply from customer", "Dates do not work", "Outside our area", "Not a real enquiry", "Other"];
  function askLostReason() {
    return new Promise((resolve) => {
      const m = document.createElement("div");
      m.className = "modal";
      m.innerHTML = `<form class="card" style="max-width:420px"><div class="card-h"><h2>Why was this lead lost?</h2></div><div class="card-b" style="display:grid;gap:12px">
        <select class="in" name="r">${LOST.map((r) => `<option>${h(r)}</option>`).join("")}</select>
        <div class="row"><button class="btn btn-dark">Mark as lost</button><button type="button" class="btn btn-ghost" data-x>Cancel</button></div></div></form>`;
      document.body.appendChild(m);
      const f = m.querySelector("form");
      f.onsubmit = (e) => { e.preventDefault(); m.remove(); resolve(f.r.value); };
      m.querySelector("[data-x]").onclick = () => { m.remove(); resolve(null); };
    });
  }

  /* ---------- lead page ---------- */
  async function viewLead(id) {
    const { lead: l, activity, others } = await api("lead", undefined, { id });
    setTitle(`${l.name} · ${ref(l.id)}`);
    const det = l.details || {};
    const rows = [
      ["Service", l.service], ["Type", S.cats[l.category]],
      [l.category === "luggage" ? "Collect from" : "From", l.from_addr], [l.category === "luggage" ? "Deliver or return to" : "To", l.to_addr],
      [l.category === "luggage" ? "Collection date" : "Date", dOnly(l.job_date)], ["Time", l.time_slot],
      [l.category === "luggage" ? "Return or delivery date" : "Return date", dOnly(l.return_date)],
      ["Number of bags", l.bags], [l.category === "luggage" ? "Bags and items" : "Items", l.items], ["Extras", l.extras],
      ...Object.entries(det),
      ["Phone", l.phone], ["Email", l.email], ["Preferred contact", l.contact_pref],
      ["Source", l.source], ["Came from", l.channel], ["Sent from page", l.page], ["Received", dt(l.created_at)],
      ...(l.emailed === 0 ? [["Email alert", "Failed to send"]] : []),
    ].filter(([, v]) => v !== null && v !== undefined && v !== "");
    const order = Object.keys(S.stages);
    const idx = order.indexOf(l.stage);
    const kindIc = { note: "note", call: "phone", whatsapp: "chat", email: "mail", stage: "flag", system: "inbox" };
    const kindName = { note: "Note", call: "Call", whatsapp: "WhatsApp", email: "Email", stage: "Stage", system: "" };
    page().innerHTML = `
      <div><a href="#/leads" class="btn btn-ghost btn-sm">${ic("back")} Back to leads</a></div>
      <section class="card card-b">
        <div class="lead-h">
          <span class="av" style="width:48px;height:48px;font-size:16px">${h(initials(l.name))}</span>
          <div><h2>${h(l.name)}</h2><div class="meta">${stPill(l.stage)} ${catPill(l.category)} <span>${ref(l.id)}</span> <span>· ${h(l.source)}</span> <span>· ${h(ago(l.created_at))}</span></div></div>
          <div class="acts">
            ${l.phone ? `<a class="btn btn-dark" href="tel:${h(phoneHref(l.phone))}" data-log="call">${ic("phone")} Call</a><a class="btn btn-wa" href="${h(waHref(l.phone))}" target="_blank" rel="noopener" data-log="whatsapp">${ic("chat")} WhatsApp</a>` : ""}
            ${l.email ? `<a class="btn btn-line" href="mailto:${h(l.email)}?subject=${encodeURIComponent("Your Boxhubb London enquiry " + ref(l.id))}" data-log="email">${ic("mail")} Email</a>` : ""}
          </div>
        </div>
        <div class="stages" style="margin-top:16px" role="group" aria-label="Stage">${order.map((k, i) => `<button data-st="${k}" class="${k === l.stage ? "on" + (k === "lost" ? " lost" : "") : i < idx && l.stage !== "lost" ? "done" : ""}">${h(S.stages[k])}</button>`).join("")}</div>
        ${l.stage === "lost" && l.lost_reason ? `<p class="muted small" style="margin-top:8px">Lost because: ${h(l.lost_reason)}</p>` : ""}
      </section>
      <div class="cols">
        <div style="display:grid;gap:18px">
          <section class="card"><div class="card-h"><h2>Enquiry</h2><button class="btn btn-line btn-sm" id="ed">${ic("note")} Edit</button></div>
            <div class="card-b"><dl class="kv">${rows.map(([k, v]) => `<dt>${h(k)}</dt><dd>${h(v)}</dd>`).join("")}</dl>
            ${l.message ? `<div class="msgbox"><b>Message</b>\n${h(l.message)}</div>` : ""}</div></section>
          ${others.length ? `<section class="card"><div class="card-h"><h2>Other enquiries from this customer</h2></div><div class="card-b list">${others.map((o) => `<a href="#/lead/${o.id}"><span><span class="nm">${h(o.service || o.name)}</span><div class="muted small">${ref(o.id)} · ${h(dt(o.created_at))}</div></span><span class="r">${stPill(o.stage)}</span></a>`).join("")}</div></section>` : ""}
        </div>
        <div style="display:grid;gap:18px">
          <form class="card" id="sales"><div class="card-h"><h2>Sales</h2></div>
            <div class="card-b" style="display:grid;gap:12px">
              <label class="f">Owner<select class="in" name="owner_id"><option value="">Nobody yet</option>${S.users.map((u) => `<option value="${u.id}" ${u.id == l.owner_id ? "selected" : ""}>${h(u.name)}</option>`).join("")}</select></label>
              <div class="grid2"><label class="f">Quote value (£)<input class="in" name="value" type="number" min="0" step="0.01" inputmode="decimal" value="${h(l.value ?? "")}"></label>
              <label class="f">Follow up on<input class="in" name="follow_up" type="date" value="${h(l.follow_up || "")}"></label></div>
              <div class="row"><button class="btn btn-brand">Save</button><span class="ok" id="sok"></span></div>
            </div></form>
          <section class="card"><div class="card-h"><h2>Activity</h2></div>
            <div class="card-b">
              <form id="nf"><div class="tabs" role="tablist">${["note", "call", "whatsapp", "email"].map((k, i) => `<button type="button" data-k="${k}" class="${i ? "" : "on"}">${h(kindName[k])}</button>`).join("")}</div>
                <textarea class="in" name="body" placeholder="Add a note, or log what was said on a call" required></textarea>
                <div class="row" style="margin-top:8px"><button class="btn btn-dark btn-sm">Add to activity</button><span class="muted small">Logging a call, WhatsApp or email moves a new lead to Contacted.</span></div></form>
              <div class="tl" style="margin-top:12px">${activity.map((a) => `<div class="tl-i k-${h(a.kind)}"><span class="tl-ic">${ic(kindIc[a.kind] || "note")}</span><div><div class="tl-b">${kindName[a.kind] ? `<b>${h(kindName[a.kind])}:</b> ` : ""}${h(a.body)}</div><div class="tl-m">${h(a.user || "Boxhubb CRM")} · ${h(dt(a.created_at))}</div></div></div>`).join("")}</div>
            </div></section>
          ${S.me.role === "admin" ? `<div><button class="btn btn-red btn-sm" id="del">Delete this lead</button></div>` : ""}
        </div>
      </div>`;
    page().querySelectorAll("[data-st]").forEach((b) => (b.onclick = async () => {
      const stage = b.dataset.st;
      if (stage === l.stage) return;
      const extra = {};
      if (stage === "lost") { const why = await askLostReason(); if (why === null) return; extra.lost_reason = why; }
      try { await api("lead_save", Object.assign({ id, stage }, extra)); toast(`Moved to ${h(S.stages[stage])}.`); route(true); refreshBadge(); } catch (e) { toast(h(e.message)); }
    }));
    const sf = document.getElementById("sales");
    sf.onsubmit = async (e) => {
      e.preventDefault();
      try { await api("lead_save", { id, owner_id: sf.owner_id.value, value: sf.value.value, follow_up: sf.follow_up.value }); toast("Saved."); route(true); } catch (err) { toast(h(err.message)); }
    };
    let kind = "note";
    const nf = document.getElementById("nf");
    nf.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { kind = b.dataset.k; nf.querySelectorAll("[data-k]").forEach((x) => x.classList.toggle("on", x === b)); nf.body.focus(); }));
    nf.onsubmit = async (e) => {
      e.preventDefault();
      try { await api("note", { id, kind, body: nf.body.value }); route(true); refreshBadge(); } catch (err) { toast(h(err.message)); }
    };
    // Tapping Call, WhatsApp or Email opens the composer ready to log the outcome.
    page().querySelectorAll("[data-log]").forEach((a) => a.addEventListener("click", () => {
      setTimeout(() => { const b = nf.querySelector(`[data-k="${a.dataset.log}"]`); if (b) b.click(); nf.scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    }));
    document.getElementById("ed").onclick = () => leadModal(l);
    const del = document.getElementById("del");
    if (del) del.onclick = async () => {
      if (!window.confirm(`Delete ${l.name} (${ref(l.id)}) and all its notes? This cannot be undone.`)) return;
      try { await api("lead_delete", { id }); toast("Lead deleted."); location.hash = "#/leads"; refreshBadge(); } catch (err) { toast(h(err.message)); }
    };
  }

  /* ---------- new or edit lead ---------- */
  const SERVICES = {
    luggage: ["Luggage storage", "Luggage collection and delivery", "Airport luggage: Heathrow", "Airport luggage: Gatwick", "Airport luggage: Stansted", "Airport luggage: Luton", "Airport luggage: London City", "Left luggage", "Long term luggage storage", "Special items storage", "Parcel and business storage", "Hotel and Airbnb luggage"],
    removals: ["Home removal", "Man and van", "Office removal", "Long distance removal", "Packing service", "House clearance"],
    storage: ["Household storage", "Furniture storage", "Business storage", "Document storage", "Container storage"],
    general: ["General enquiry"],
  };
  const SOURCES = ["Phone call", "WhatsApp", "Email", "Walk in", "Referral", "Google Business Profile", "Facebook / Instagram", "Partner hotel or Airbnb", "Repeat customer", "Other"];
  function leadModal(l) {
    const edit = !!l;
    l = l || { category: "luggage", source: "Phone call" };
    const m = document.createElement("div");
    m.className = "modal";
    const svcOpts = (cat, cur) => {
      const list = SERVICES[cat] || [];
      const all = cur && !list.includes(cur) ? [cur, ...list] : list;
      return all.map((s) => `<option ${s === cur ? "selected" : ""}>${h(s)}</option>`).join("");
    };
    const srcList = l.source && !SOURCES.includes(l.source) ? [l.source, ...SOURCES] : SOURCES;
    m.innerHTML = `<form class="card" novalidate><div class="card-h"><h2>${edit ? "Edit enquiry" : "New lead"}</h2><button type="button" class="btn btn-ghost btn-sm" data-x aria-label="Close">✕</button></div>
      <div class="card-b grid2">
        <label class="f">Customer name<input class="in" name="name" value="${h(l.name || "")}" required autocomplete="off"></label>
        <label class="f">Phone<input class="in" name="phone" value="${h(l.phone || "")}" inputmode="tel" autocomplete="off"></label>
        <label class="f">Email<input class="in" name="email" type="email" value="${h(l.email || "")}" autocomplete="off"></label>
        <label class="f">Lead source<select class="in" name="source">${srcList.map((s) => `<option ${s === l.source ? "selected" : ""}>${h(s)}</option>`).join("")}</select></label>
        <label class="f">Type<select class="in" name="category">${Object.entries(S.cats).map(([k, n]) => `<option value="${h(k)}" ${k === l.category ? "selected" : ""}>${h(n)}</option>`).join("")}</select></label>
        <label class="f">Service<select class="in" name="service">${svcOpts(l.category, l.service)}</select></label>
        <label class="f"><span data-lbl="from">Collect from</span><input class="in" name="from_addr" value="${h(l.from_addr || "")}" placeholder="Postcode, hotel or airport"></label>
        <label class="f"><span data-lbl="to">Deliver or return to</span><input class="in" name="to_addr" value="${h(l.to_addr || "")}"></label>
        <label class="f"><span data-lbl="date">Collection date</span><input class="in" name="job_date" type="date" value="${h(l.job_date || "")}"></label>
        <label class="f"><span data-lbl="ret">Return or delivery date</span><input class="in" name="return_date" type="date" value="${h(l.return_date || "")}"></label>
        <label class="f" data-only="luggage">Number of bags<input class="in" name="bags" type="number" min="0" max="999" value="${h(l.bags ?? "")}"></label>
        <label class="f">Time<input class="in" name="time_slot" value="${h(l.time_slot || "")}" placeholder="e.g. Morning or 10am"></label>
        <label class="f span2">Items<input class="in" name="items" value="${h(l.items || "")}" placeholder="e.g. 2 x Suitcase, 1 x Golf bag"></label>
        <label class="f span2">Notes or message<textarea class="in" name="message">${h(l.message || "")}</textarea></label>
        <p class="err span2" id="me" role="alert"></p>
        <div class="row span2"><button class="btn btn-brand">${edit ? "Save changes" : "Add lead"}</button><button type="button" class="btn btn-ghost" data-x>Cancel</button></div>
      </div></form>`;
    document.body.appendChild(m);
    const f = m.querySelector("form");
    const syncCat = () => {
      const lug = f.category.value === "luggage";
      m.querySelector('[data-lbl="from"]').textContent = lug ? "Collect from" : "From";
      m.querySelector('[data-lbl="to"]').textContent = lug ? "Deliver or return to" : "To";
      m.querySelector('[data-lbl="date"]').textContent = lug ? "Collection date" : "Date";
      m.querySelector('[data-lbl="ret"]').textContent = lug ? "Return or delivery date" : "Return date (if any)";
      m.querySelector('[data-only="luggage"]').style.display = lug ? "" : "none";
    };
    f.category.onchange = () => { f.service.innerHTML = svcOpts(f.category.value, ""); syncCat(); };
    syncCat();
    const close = () => m.remove();
    m.querySelectorAll("[data-x]").forEach((b) => (b.onclick = close));
    m.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    f.name.focus();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const data = {};
      ["name", "phone", "email", "source", "category", "service", "from_addr", "to_addr", "job_date", "return_date", "bags", "time_slot", "items", "message"].forEach((k) => (data[k] = f[k].value));
      if (data.category !== "luggage") data.bags = "";
      if (edit) data.id = l.id;
      try {
        const r = await api("lead_save", data);
        close();
        toast(edit ? "Enquiry updated." : "Lead added.");
        if (location.hash === "#/lead/" + r.id) route(true); else location.hash = "#/lead/" + r.id;
        refreshBadge();
      } catch (err) { document.getElementById("me").textContent = err.message; }
    };
  }

  /* ---------- account and team ---------- */
  function viewAccount() {
    setTitle("Change password");
    page().innerHTML = passwordForm(false);
    bindPassword(false);
  }
  async function viewTeam() {
    setTitle("Team logins");
    const { users } = await api("users");
    page().innerHTML = `<section class="card" style="overflow:auto"><div class="card-h"><h2>People who can sign in</h2><button class="btn btn-brand btn-sm" id="au">${ic("plus")} Add person</button></div>
      <table class="tbl"><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Last sign in</th><th></th></tr></thead><tbody>
      ${users.map((u) => `<tr><td><b>${h(u.name)}</b><div class="sub">${h(u.email || "")}</div></td><td>${h(u.username)}</td><td>${h(S.roles[u.role] || u.role)}${u.active ? "" : ' <span class="pill st-lost">Disabled</span>'}${u.must_change ? ' <span class="pill st-contacted">Temporary password</span>' : ""}</td><td>${u.last_login ? h(dt(u.last_login)) : '<span class="sub">Never</span>'}</td><td><button class="btn btn-line btn-sm" data-u="${u.id}">Edit</button></td></tr>`).join("")}
      </tbody></table></section>
      <p class="muted small">Admins can see and manage everything, including team logins and deleting leads. Sales users can work all leads. Give each person their own login, and disable it when they leave.</p>`;
    document.getElementById("au").onclick = () => userModal();
    page().querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => userModal(users.find((u) => u.id == b.dataset.u))));
  }
  function userModal(u) {
    const edit = !!u;
    u = u || { role: "sales", active: 1 };
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<form class="card" style="max-width:480px" novalidate><div class="card-h"><h2>${edit ? "Edit " + h(u.name) : "Add person"}</h2></div>
      <div class="card-b" style="display:grid;gap:12px">
        <label class="f">Full name<input class="in" name="name" value="${h(u.name || "")}" required></label>
        <label class="f">Username<input class="in" name="username" value="${h(u.username || "")}" autocapitalize="none" autocomplete="off" required></label>
        <label class="f">Email (optional)<input class="in" name="email" type="email" value="${h(u.email || "")}"></label>
        <label class="f">Role<select class="in" name="role">${Object.entries(S.roles).map(([k, n]) => `<option value="${h(k)}" ${k === u.role ? "selected" : ""}>${h(n)}</option>`).join("")}</select></label>
        <label class="f">${edit ? "Reset password (leave blank to keep)" : "Temporary password"}<input class="in" name="password" type="text" autocomplete="off" placeholder="At least 10 characters with a number"></label>
        <label class="row" style="font-weight:600"><input type="checkbox" name="active" ${u.active ? "checked" : ""}> Can sign in</label>
        <p class="muted small">They will be asked to choose their own password the first time they sign in${edit ? " after a reset" : ""}.</p>
        <p class="err" id="ue" role="alert"></p>
        <div class="row"><button class="btn btn-brand">Save</button><button type="button" class="btn btn-ghost" data-x>Cancel</button></div>
      </div></form>`;
    document.body.appendChild(m);
    const f = m.querySelector("form");
    m.querySelector("[data-x]").onclick = () => m.remove();
    f.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api("user_save", { id: u.id || 0, name: f.name.value, username: f.username.value, email: f.email.value, role: f.role.value, password: f.password.value, active: f.active.checked });
        m.remove();
        toast("Saved.");
        const me = await api("me"); S.users = me.users;
        route(true);
      } catch (err) { document.getElementById("ue").textContent = err.message; }
    };
  }

  /* ---------- start ---------- */
  async function start() {
    const view = document.body.dataset.view;
    if (view === "login") return viewLogin();
    if (view === "password") return viewForcedPassword();
    try {
      const me = await api("me");
      Object.assign(S, { me: me.user, stages: me.stages, cats: me.categories, roles: me.roles, users: me.users });
    } catch (e) { $app.innerHTML = `<div class="spin">${h(e.message)}</div>`; return; }
    shell();
    window.addEventListener("hashchange", () => route());
    await route();
    if (!S.lastTop) refreshBadge();
    setInterval(refreshBadge, 60000);
  }
  start();
})();
