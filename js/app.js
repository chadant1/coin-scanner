/* Coin Scanner — app logic (views, matching, valuation, saved coins). */
(function () {
  const D = window.COIN_DATA;
  const S = window.Scanner;
  const $ = (sel, el) => (el || document).querySelector(sel);
  const view = $("#view");
  const BY_ID = Object.fromEntries(D.SERIES.map(s => [s.id, s]));
  const DENOM_LABEL = Object.fromEntries(D.DENOMS.map(d => [d.id, d.label]));
  const METAL_LABEL = { copper: "Copper", silver: "Silver-colored", gold: "Gold-colored" };
  const DEFAULT_SPOT = 47;

  /* ---------- small helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("coinscan:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("coinscan:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  function money(v) {
    if (v == null || isNaN(v)) return "—";
    if (v < 1) return Math.round(v * 100) + "¢";
    if (v < 10) return "$" + v.toFixed(2).replace(/\.00$/, "");
    return "$" + Math.round(v).toLocaleString("en-US");
  }
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const q = Object.fromEntries(new URLSearchParams(qs || ""));
    return { parts, q };
  }
  function go(hash, replace) {
    if (replace) location.replace(hash); else location.hash = hash;
  }
  function coinHash(id, q) {
    const p = new URLSearchParams();
    Object.entries(q || {}).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "") p.set(k, v); });
    const s = p.toString();
    return "#/coin/" + id + (s ? "?" + s : "");
  }
  function yearFits(s, y) {
    if (!y) return true;
    if ((s.altYears || []).includes(y)) return true;
    return y >= s.years[0] && y <= s.years[1] && !(s.skipYears || []).includes(y);
  }
  function yearsLabel(s) { return s.years[0] === s.years[1] ? String(s.years[0]) : s.years[0] + "–" + s.years[1]; }

  /* ---------- silver price ---------- */
  function spot() { return store.get("spot", { price: DEFAULT_SPOT, mode: "auto", ts: 0 }); }
  async function refreshSpot(force) {
    const sp = spot();
    if (sp.mode !== "auto") return sp;
    if (!force && Date.now() - sp.ts < 6 * 3600e3) return sp;
    try {
      const r = await fetch("https://api.gold-api.com/price/XAG", { cache: "no-store" });
      const j = await r.json();
      const p = +j.price;
      if (p > 5 && p < 500) { const n = { price: +p.toFixed(2), mode: "auto", ts: Date.now() }; store.set("spot", n); renderSpotChip(); return n; }
    } catch (e) { /* offline or blocked: keep last value */ }
    return sp;
  }
  function renderSpotChip() {
    const el = $("#spotChip");
    if (el) el.textContent = "Silver $" + spot().price.toFixed(2);
  }
  function melt(s) { return s.silverOz ? s.silverOz * spot().price : null; }

  /* ---------- valuation ---------- */
  function gradesOf(s) { return s.grades || D.GRADES; }
  function rowValues(s, key) {
    const vals = key ? key.v : s.common;
    const m = melt(s);
    const floor = m && !s.noMeltDefault && !(key && key.v.every(v => v == null));
    return gradesOf(s).map((g, i) => {
      const v = vals[i];
      if (floor) {
        if (v == null) return { g, v: m, melt: true };
        return v < m ? { g, v: m, melt: true } : { g, v, melt: false };
      }
      return { g, v: v == null ? null : v, melt: false };
    });
  }
  function rangeOf(rows, from, to) {
    const vs = rows.slice(from, to + 1).map(r => r.v).filter(v => v != null);
    if (!vs.length) return null;
    return [Math.min(...vs), Math.max(...vs)];
  }
  function rangeText(r) { if (!r) return "—"; return r[0] === r[1] ? money(r[0]) : money(r[0]) + " – " + money(r[1]); }
  function keysFor(s, year) {
    if (!year) return [];
    return s.keys.map((k, i) => ({ k, i })).filter(({ k }) => (k.years || [k.year]).includes(year));
  }
  function keyMatchesMint(k, mint) { return k.mintsAny || k.mint === (mint || "P"); }

  /* ---------- matching scanned info to series ---------- */
  const ALL_KEYWORDS = Array.from(new Set([].concat(
    ...D.SERIES.map(s => s.keywords), ...D.DENOMS.map(d => d.words), D.STATE_NAMES,
    ["TRVST", "TRUST", "PEACE", "MONTICELLO", "FINE SILVER", "1 OZ"]
  )));

  function denomFromWords(words) {
    const hit = D.DENOMS.filter(d => d.words.some(w => words.includes(w)));
    return hit.length === 1 ? hit[0].id : (hit.find(d => d.id !== "nickel") || hit[0] || {}).id || null;
  }

  function rank(scan) {
    const { year, metal, denom, words = [] } = scan;
    const wordDenom = denomFromWords(words);
    const states = words.filter(w => D.STATE_NAMES.includes(w));
    const out = [];
    for (const s of D.SERIES) {
      let score = 0; const why = [];
      if (year) {
        if (!yearFits(s, year)) continue;
        score += 5; why.push("Year " + year + " fits");
      }
      if (denom) {
        if (s.denom !== denom) continue;
        score += 4;
      } else if (wordDenom) {
        if (s.denom === wordDenom) { score += 4; why.push("Read “" + DENOM_LABEL[wordDenom] + "” text"); } else score -= 4;
      }
      if (metal) {
        const special1943 = s.id === "wheat-cent" && year === 1943 && metal === "silver";
        if (s.metal === metal || special1943) { score += 2; why.push(METAL_LABEL[metal]); }
        else score -= 3;
      }
      const kw = s.keywords.filter(k => words.includes(k));
      score += Math.min(kw.length, 4) * 0.5;
      if (s.stateWords && states.length) { score += 6; why.push("Read “" + states[0] + "”"); }
      if (s.id === "peace-dollar" && (words.includes("PEACE") || words.includes("TRVST"))) { score += 6; why.push("Read “PEACE”"); }
      if ((s.id === "jefferson-nickel" || s.id === "war-nickel") && words.includes("MONTICELLO")) score += 3;
      if (s.id === "silver-eagle" && (words.includes("FINE SILVER") || words.includes("1 OZ"))) { score += 6; why.push("Read “FINE SILVER”"); }
      if (year === 1976 && (s.id === "bicentennial-quarter" || s.id === "bicentennial-half" || s.id === "ike-dollar")) score += 1;
      if (year === 2026 && s.id === "semiq-2026") score += 2;
      out.push({ s, score, why });
    }
    out.sort((a, b) => b.score - a.score || a.s.years[0] - b.s.years[0]);
    return out;
  }

  /* ---------- app state ---------- */
  let lastScan = null;     // { img, year, metal, denom, words, years, status, pct, error }
  let cameraOn = false;
  let deferredInstall = null;


  /* ---------- mintages (OpenNumismat catalogue) ---------- */
  function fmtMintage(n) {
    if (n >= 1e9) return (n / 1e9).toFixed(2).replace(/\.?0+$/, "") + " billion";
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + " million";
    return n.toLocaleString("en-US");
  }
  function mintageHtml(s, year, mint) {
    const M = window.MINTAGES && window.MINTAGES[s.id];
    const y = year && M && M[String(year)];
    if (!y) return "";
    const label = m => m === "P" ? "No mark/P" : m;
    const one = (m, v) => Array.isArray(v)
      ? v.map(([t, n]) => `<span><b>${esc(t)}${m !== "P" ? "-" + m : ""}</b> ${fmtMintage(n)}</span>`).join("")
      : `<span class="${mint && (mint === m) ? "on" : ""}"><b>${label(m)}</b> ${fmtMintage(v)}</span>`;
    const keys = mint && y[mint] ? [mint] : Object.keys(y);
    const low = keys.some(m => !Array.isArray(y[m]) && y[m] < 1e6);
    return `<div class="mintage"><div class="mlabel">Mintage ${year}${low ? ` <em class="pill gold">Low</em>` : ""}</div>${keys.map(m => one(m, y[m])).join("")}</div>`;
  }

  /* ---------- views ---------- */
  function setActiveTab(name) {
    document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === name));
  }

  function viewScan() {
    setActiveTab("scan");
    view.innerHTML = `
      <section class="scan">
        <div class="cam" id="cam">
          <video id="video" playsinline muted autoplay></video>
          <div class="ring" aria-hidden="true"></div>
          <div class="cam-msg" id="camMsg">Starting camera…</div>
        </div>
        <p class="hint">Fill the ring with the <b>date side</b> of the coin. Use bright, even light and avoid glare.</p>
        <div class="cam-actions">
          <label class="btn ghost round" title="Upload a photo">
            <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M19 5h-3.2l-1.8-2h-4L8.2 5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm-7 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>
            <span>Photo</span>
            <input type="file" accept="image/*" id="fileIn" hidden>
          </label>
          <button class="shutter" id="shutter" aria-label="Scan coin" disabled></button>
          <button class="btn ghost round" id="torchBtn" hidden title="Light">
            <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M7 2h10v3l-2 4v13H9V9L7 5V2Zm5 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg>
            <span>Light</span>
          </button>
        </div>
        <a href="#/browse" class="textlink">Or look up a coin by hand →</a>
      </section>`;
    const video = $("#video"), msg = $("#camMsg"), shutter = $("#shutter"), torchBtn = $("#torchBtn");
    let torchOn = false;
    S.startCamera(video).then(caps => {
      cameraOn = true;
      msg.hidden = true; shutter.disabled = false;
      if (caps.torch) torchBtn.hidden = false;
    }).catch(() => {
      msg.innerHTML = `Camera not available.<br><label class="btn gold small">Take a photo<input type="file" accept="image/*" capture="environment" id="fileIn2" hidden></label>`;
      const f2 = $("#fileIn2"); if (f2) f2.onchange = e => handleFile(e.target.files[0]);
    });
    shutter.onclick = () => {
      try {
        const canvas = S.captureFromVideo(video);
        $("#cam").classList.add("flash");
        startAnalysis(canvas);
      } catch (e) { msg.hidden = false; msg.textContent = "Camera not ready — try again."; }
    };
    torchBtn.onclick = async () => { torchOn = !torchOn; await S.setTorch(torchOn); torchBtn.classList.toggle("on", torchOn); };
    $("#fileIn").onchange = e => handleFile(e.target.files[0]);
  }

  async function handleFile(file) {
    if (!file) return;
    try { startAnalysis(await S.captureFromFile(file)); }
    catch (e) { alertBox("Couldn't open that photo. Try another one."); }
  }

  function alertBox(text) {
    const el = document.createElement("div"); el.className = "toast"; el.textContent = text;
    document.body.appendChild(el); setTimeout(() => el.remove(), 3200);
  }

  async function startAnalysis(canvas) {
    S.stopCamera(); cameraOn = false;
    const color = S.analyzeColor(canvas);
    lastScan = { canvas, img: canvas.toDataURL("image/jpeg", 0.85), metal: color.metal, autoMetal: color.metal, year: null, years: [], words: [], denom: null, status: "Reading the coin…", pct: 0, busy: true };
    go("#/result");
    const scan = lastScan;
    try {
      const res = await window.CoinOCR.readCoin(canvas, {
        onLoad: p => { if (lastScan !== scan) return; scan.status = "Getting the reader ready (one-time download)…"; scan.pct = Math.round(p * 0.4); updateProgress(); },
        onProgress: p => { if (lastScan !== scan) return; scan.status = "Reading the date and lettering…"; scan.pct = 40 + Math.round(p * 0.6); updateProgress(); }
      });
      const parsed = S.parseText(res.text, ALL_KEYWORDS);
      let years = res.years.slice();
      let year = years[0] || null;
      if (year === 1776) year = years.includes(2026) ? 2026 : 1976;
      Object.assign(scan, { year, years: years.filter(y => y !== 1776), autoScores: res.scores || {}, words: parsed.words, busy: false, pct: 100,
        status: year ? "Read the date. Check it below — or tap the date on your photo to re-read." : "Couldn't find the date. Tap the date on your photo, or type it in." });
    } catch (e) {
      Object.assign(scan, { busy: false, pct: 100, error: true,
        status: navigator.onLine ? "The reader couldn't start. Type the year below." : "You're offline — the reader needs a one-time download. Type the year below." });
    }
    if (lastScan === scan && parseHash().parts[0] === "result") viewResult();
  }

  async function readAtTap(fx, fy) {
    const sc = lastScan; if (!sc || !sc.canvas || sc.tapBusy) return;
    sc.tapBusy = true; sc.tap = [fx, fy];
    sc.status = "Reading the spot you tapped…"; sc.busy = true; sc.pct = 20;
    viewResult();
    try {
      const tapRes = await window.CoinOCR.readAt(sc.canvas, fx, fy, {
        onLoad: p => { sc.status = "Getting the reader ready (one-time download)…"; sc.pct = Math.round(p * 0.3); updateProgress(); },
        onProgress: p => { sc.status = "Reading the spot you tapped…"; sc.pct = 30 + Math.round(p * 0.7); updateProgress(); }
      });
      // combine what the tap read with the automatic read: agreement wins
      const norm = o => { const m = Math.max(0, ...Object.values(o || {})); const r = {}; for (const k in o) r[k] = m ? o[k] / m : 0; return r; };
      const t = norm(tapRes.scores), a = norm(sc.autoScores), all = {};
      for (const k in t) all[k] = (all[k] || 0) + t[k];
      for (const k in a) all[k] = (all[k] || 0) + 0.8 * a[k];
      const ys = Object.keys(all).map(Number).sort((x, y) => all[y] - all[x]);
      if (tapRes.years.length) {
        sc.year = ys[0]; sc.years = ys.slice(0, 4);
        sc.status = "Read " + ys[0] + " — tap again elsewhere on the date, or pick another below.";
      } else sc.status = "Couldn't read that spot. Try tapping right on the date, or type it in.";
    } catch (e) { sc.status = "The reader couldn't start. Type the year below."; }
    sc.busy = false; sc.tapBusy = false; sc.pct = 100;
    if (lastScan === sc && parseHash().parts[0] === "result") viewResult();
  }

  function updateProgress() {
    const st = $("#scanStatus"), bar = $("#scanBar");
    if (st) st.textContent = lastScan.status;
    if (bar) bar.style.width = lastScan.pct + "%";
  }

  function chips(group, options, current) {
    return `<div class="chips" data-group="${group}">` + options.map(([v, label]) =>
      `<button class="chip${String(current ?? "") === String(v) ? " on" : ""}" data-v="${esc(v)}">${esc(label)}</button>`).join("") + `</div>`;
  }

  function viewResult() {
    setActiveTab("scan");
    if (!lastScan) return go("#/scan", true);
    const sc = lastScan;
    view.innerHTML = `
      <section class="result">
        <h2 class="rtitle">Scan results</h2>
        <div class="tapwrap">
          <div class="tapimg" id="tapImg">
            <img src="${sc.img}" alt="Your coin — tap the date">
            ${sc.tap ? `<i class="tapdot" style="left:${sc.tap[0] * 100}%;top:${sc.tap[1] * 100}%"></i>` : ""}
          </div>
          <div class="taphint">👆 <b>Tap the date</b> on your photo to read it</div>
        </div>
        <div class="status" id="scanStatus">${esc(sc.status)}</div>
        <div class="bar${sc.busy ? " busy" : ""}"><i id="scanBar" style="width:${sc.pct}%"></i></div>
        <div class="card">
          <div class="field">
            <label for="yearIn">Year on coin</label>
            <input id="yearIn" type="number" inputmode="numeric" min="1793" max="2026" placeholder="e.g. 1964" value="${sc.year || ""}">
            ${sc.years.length > 1 ? `<div class="alt">Also read: ${sc.years.slice(1, 4).map(y => `<button class="link" data-year="${y}">${y}</button>`).join(" ")}</div>` : ""}
          </div>
          <div class="field"><label>Color ${sc.autoMetal ? `<small>(detected: ${METAL_LABEL[sc.autoMetal]})</small>` : ""}</label>
            ${chips("metal", [["copper", "Copper"], ["silver", "Silver-colored"], ["gold", "Gold-colored"], ["", "Not sure"]], sc.metal || "")}
          </div>
          <div class="field"><label>Coin type</label>
            ${chips("denom", [["", "Any"]].concat(D.DENOMS.map(d => [d.id, d.label])), sc.denom || "")}
          </div>
          ${sc.words.length ? `<div class="words">Words read: ${sc.words.slice(0, 8).map(w => `<span>${esc(w)}</span>`).join("")}</div>` : ""}
        </div>
        <h3 class="sect">${sc.busy ? "Possible matches so far" : "Best matches"}</h3>
        <div id="matches"></div>
        <div class="row-actions">
          <a class="btn ghost" href="#/scan">Scan again</a>
          <a class="btn ghost" href="#/browse">Browse all coins</a>
        </div>
      </section>`;
    renderMatches();
    $("#tapImg").onclick = e => {
      const r = e.currentTarget.getBoundingClientRect();
      readAtTap((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    };
    $("#yearIn").oninput = e => { const y = parseInt(e.target.value, 10); sc.year = y >= 1776 && y <= 2026 ? y : null; renderMatches(); };
    view.querySelectorAll("[data-year]").forEach(b => b.onclick = () => { sc.year = +b.dataset.year; $("#yearIn").value = sc.year; renderMatches(); });
    view.querySelectorAll(".chips").forEach(box => box.onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      box.querySelectorAll(".chip").forEach(c => c.classList.remove("on")); b.classList.add("on");
      sc[box.dataset.group] = b.dataset.v || null; renderMatches();
    });
  }

  function renderMatches() {
    const box = $("#matches"); if (!box) return;
    const sc = lastScan;
    const list = rank(sc).slice(0, 6);
    if (!list.length) { box.innerHTML = `<div class="empty">No U.S. coin series matches those details. Check the year or set “Coin type” to Any.</div>`; return; }
    const clear = list.length === 1 || list[0].score - list[1].score >= 2;
    box.innerHTML = list.map((m, i) => seriesCard(m.s, { year: sc.year, best: i === 0 && m.score >= 7 && clear, why: m.why })).join("");
  }

  function swatch(metal) { return `<i class="sw ${metal}"></i>`; }

  function seriesCard(s, opt) {
    opt = opt || {};
    const ks = keysFor(s, opt.year);
    const href = coinHash(s.id, { y: opt.year });
    return `<a class="scard" href="${href}">
      <div class="coin-ico ${s.metal}"><span>${esc(DENOM_LABEL[s.denom].replace(" dollar", "").slice(0, 1))}</span></div>
      <div class="grow">
        <div class="t">${esc(s.name)} ${opt.best ? `<em class="pill gold">Best match</em>` : ""}</div>
        <div class="m">${swatch(s.metal)} ${yearsLabel(s)} · ${esc(DENOM_LABEL[s.denom])}${ks.length ? ` · <b class="hot">${ks.length} special ${ks.length > 1 ? "varieties" : "variety"} for ${opt.year}</b>` : ""}</div>
        ${opt.why && opt.why.length ? `<div class="why">${opt.why.map(esc).join(" · ")}</div>` : ""}
      </div>
      <span class="chev">›</span>
    </a>`;
  }

  function viewBrowse() {
    setActiveTab("browse");
    const q = parseHash().q;
    view.innerHTML = `
      <section>
        <h1 class="page">Look up a coin</h1>
        <div class="search"><input id="searchIn" type="search" placeholder="Try “1955 penny”, “Morgan”, “Wisconsin”" value="${esc(q.q || "")}" autocomplete="off"></div>
        ${chips("bdenom", [["", "All"]].concat(D.DENOMS.map(d => [d.id, d.label])), q.d || "")}
        <div id="browseList"></div>
      </section>`;
    let denom = q.d || "";
    const draw = () => {
      const text = $("#searchIn").value.trim();
      const m = text.match(/\b(17|18|19|20)\d{2}\b/);
      const year = m ? +m[0] : null;
      let rest = text.replace(/\b\d{4}\b/, "").toLowerCase().trim();
      const syn = { penny: "cent", pennies: "cent", cent: "cent", cents: "cent", nickel: "nickel", nickels: "nickel", dime: "dime", dimes: "dime", quarter: "quarter", quarters: "quarter", half: "half", halves: "half", dollar: "dollar", dollars: "dollar" };
      let tDen = null;
      rest = rest.split(/\s+/).filter(w => { if (syn[w]) { tDen = syn[w]; return false; } return w; }).join(" ");
      const d = denom || tDen;
      let list = D.SERIES.filter(s => (!d || s.denom === d) && yearFits(s, year));
      if (rest) {
        const isState = D.STATE_NAMES.some(n => n.toLowerCase().includes(rest));
        list = list.filter(s => (s.name + " " + s.nick + " " + s.about + " " + s.keys.map(k => k.label).join(" ") + " " + s.errors.map(e => e.name).join(" ")).toLowerCase().includes(rest) || (isState && s.stateWords));
      }
      const groups = D.DENOMS.map(dn => ({ dn, items: list.filter(s => s.denom === dn.id) })).filter(g => g.items.length);
      $("#browseList").innerHTML = groups.length ? groups.map(g => `<h3 class="sect">${esc(g.dn.label)}</h3>` + g.items.map(s => seriesCard(s, { year })).join("")).join("")
        : `<div class="empty">No matches. Try just a year, or a name like “Buffalo”.</div>`;
    };
    $("#searchIn").oninput = draw;
    view.querySelector(".chips").onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      view.querySelectorAll(".chips .chip").forEach(c => c.classList.remove("on")); b.classList.add("on");
      denom = b.dataset.v; draw();
    };
    draw();
  }

  function viewCoin(id, q) {
    const s = BY_ID[id];
    if (!s) return go("#/browse", true);
    setActiveTab(parseHash().q.from === "mine" ? "mine" : "browse");
    const year = q.y ? +q.y : null;
    const mint = q.m || null;
    const grades = gradesOf(s);
    const ks = keysFor(s, year);
    let keyIdx = null;
    if (q.k === "none") keyIdx = null;
    else if (q.k != null && q.k !== "" && s.keys[+q.k]) keyIdx = +q.k;
    else {
      // auto-select a plain key date (e.g. "1914-D") when the year + mint mark match exactly
      const auto = ks.find(({ k }) => keyMatchesMint(k, mint || "P") && /^\d{4}(-[A-Z]{1,2})?$/.test(k.label.trim()));
      if (auto) keyIdx = auto.i;
    }
    const key = keyIdx != null ? s.keys[keyIdx] : null;
    const rows = rowValues(s, key);
    const custom = !!s.grades;
    const circ = custom ? null : rangeOf(rows, 0, 3);
    const high = custom ? rangeOf(rows, 0, rows.length - 1) : rangeOf(rows, 6, 8);
    const maxV = Math.max(1, ...rows.map(r => r.v || 0));
    const myGrade = q.g != null ? +q.g : null;
    const m = melt(s);
    const yearErrs = year ? s.errors.filter(e => e.years.includes(year)) : [];
    const outOfRange = year && !yearFits(s, year);
    const qBase = { y: year, m: mint, k: keyIdx, g: myGrade, from: q.from };
    const linkWith = changes => coinHash(s.id, Object.assign({}, qBase, changes));
    const searchName = (year ? year + (mint && mint !== "P" ? "-" + mint : "") + " " : "") + (key ? key.label.replace(/^\d{4}(-\w+)?\s*/, "") + " " : "") + s.name.replace(/\(.*?\)/g, "").trim();

    view.innerHTML = `
      <section class="detail">
        <button class="back" id="backBtn">‹ Back</button>
        <div class="hero">
          <div class="coin-ico big ${s.metal}"><span>${esc(DENOM_LABEL[s.denom].slice(0, 1))}</span></div>
          <div>
            <h1>${esc(s.name)}</h1>
            <div class="sub">${yearsLabel(s)} · ${esc(DENOM_LABEL[s.denom])} · ${esc(s.designer)}</div>
          </div>
        </div>

        <div class="card">
          <div class="pick-row">
            <div class="field narrow">
              <label for="dYear">Year</label>
              <input id="dYear" type="number" inputmode="numeric" placeholder="${s.years[0]}" value="${year || ""}">
            </div>
            <div class="field grow">
              <label>Mint mark</label>
              ${chips("mint", s.mints.map(x => [x, x === "P" ? "None / P" : x]), mint || "")}
            </div>
          </div>
          ${mintageHtml(s, year, mint)}
          ${outOfRange ? `<div class="warn">This series was made ${yearsLabel(s)}. Double-check the year or go back to other matches.</div>` : ""}
          <p class="note">${esc(s.mintNote)}</p>
        </div>

        ${ks.length ? `
        <div class="card keys">
          <h3>Is it one of these? <small>Special ${ks.length > 1 ? "varieties" : "variety"} for ${year}</small></h3>
          ${ks.some(({ k }) => keyMatchesMint(k, mint || "P") && /^\d{4}(-[A-Z]{1,2})?$/.test(k.label.trim())) ? "" : `<a class="keyopt${key ? "" : " on"}" href="${linkWith({ k: "none" })}" data-replace>
            <b>Regular ${year}${mint && mint !== "P" ? "-" + esc(mint) : ""}</b><span>${rangeText(rangeOf(rowValues(s, null), 0, rows.length - 1))}</span></a>`}
          ${ks.map(({ k, i }) => `
            <a class="keyopt${keyIdx === i ? " on" : ""}${keyMatchesMint(k, mint) ? " mintmatch" : ""}" href="${linkWith({ k: i, m: k.mintsAny ? mint : k.mint })}" data-replace>
              <b>${esc(k.label)}</b><span>${rangeText(rangeOf(rowValues(s, k), 0, rows.length - 1))}</span>
              ${k.note ? `<small>${esc(k.note)}</small>` : ""}
            </a>`).join("")}
        </div>` : ""}

        <div class="card value">
          <h3>${key ? esc(key.label) : "Estimated value"} ${key ? "" : `<small>${year ? "regular " + year : esc(s.commonNote || "")}</small>`}</h3>
          ${key && key.note && !ks.length ? `<p class="note">${esc(key.note)}</p>` : ""}
          <div class="split">
            ${custom ? `
              <div><span>Raw / ungraded</span><b>${money(rows[0].v)}</b><small>${grades[0]}</small></div>
              <div><span>Top graded</span><b>${money(rows[rows.length - 1].v)}</b><small>${grades[grades.length - 1]}</small></div>` : `
              <div><span>Circulated (worn)</span><b>${rangeText(circ)}</b><small>G-4 to XF-40</small></div>
              <div class="hi"><span>High grade (uncirculated)</span><b>${rangeText(high)}</b><small>MS-63 to MS-67</small></div>`}
          </div>
          <table class="grades">
            <tbody>
            ${rows.map((r, i) => `
              <tr class="${myGrade === i ? "mine" : ""}${i >= 5 && !custom ? " ms" : ""}" data-g="${i}">
                <th><span class="gname">${esc(r.g)}</span></th>
                <td class="barcell"><i style="width:${r.v ? Math.max(4, Math.log10(r.v + 1) / Math.log10(maxV + 1) * 100) : 0}%"></i></td>
                <td class="val">${money(r.v)}${r.melt ? `<em>melt</em>` : ""}</td>
              </tr>
              <tr class="gdesc${myGrade === i ? " show" : ""}"><td colspan="3">${esc(D.GRADE_INFO[r.g] || "")}</td></tr>`).join("")}
            </tbody>
          </table>
          <p class="fine">Tap a grade to see what it means and mark it as your coin’s condition. ${m ? `Silver melt value: <b>${money(m)}</b> at $${spot().price.toFixed(2)}/oz${s.noMeltDefault ? " (applies to 40% silver ‘S’ coins only)" : ""}.` : ""} Prices are approximate retail for problem-free coins (${D.PRICES_AS_OF}); cleaned or damaged coins sell for much less.</p>
        </div>

        <a class="btn errors" href="#/errors/${s.id}?${year ? "y=" + year : ""}${mint ? "&m=" + mint : ""}">
          <span class="eicon">!</span>
          <span class="grow"><b>Errors & varieties</b><small>${yearErrs.length ? `<span class="hot">${yearErrs.length} for ${year}</span> · ` : ""}${s.errors.length} listed · DDO/DDR, die chips, cracks, RPMs & full variety databases</small></span>
          <span class="chev">›</span>
        </a>

        <div class="card">
          <h3>Check live sold prices</h3>
          <div class="links">
            <a target="_blank" rel="noopener" href="https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(searchName)}&LH_Sold=1&LH_Complete=1">eBay sold</a>
            <a target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent("PCGS price guide " + searchName)}">PCGS prices</a>
            <a target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent("Heritage Auctions " + searchName)}">Auction records</a>
          </div>
        </div>

        <div class="card about">
          <h3>About this coin</h3>
          <p>${esc(s.about)}</p>
          <dl>
            <dt>Made</dt><dd>${yearsLabel(s)}</dd>
            <dt>Composition</dt><dd>${esc(s.composition)}</dd>
            <dt>Weight</dt><dd>${esc(s.weight)}</dd>
            <dt>Diameter</dt><dd>${esc(s.diameter)}</dd>
            <dt>Designer</dt><dd>${esc(s.designer)}</dd>
            <dt>Grading tip</dt><dd>${esc(s.wear)}</dd>
          </dl>
          ${s.keys.length ? `<details><summary>All key dates & rarities (${s.keys.length})</summary>
            ${s.keys.map((k, i) => `<a class="keyline" href="${coinHash(s.id, { y: k.year, m: k.mint, k: i })}"><b>${esc(k.label)}</b><span>${rangeText(rangeOf(rowValues(s, k), 0, rows.length - 1))}</span></a>`).join("")}
          </details>` : ""}
        </div>

        <button class="btn gold wide" id="saveBtn">＋ Save to My Coins</button>
      </section>`;

    $("#backBtn").onclick = () => history.length > 1 ? history.back() : go("#/browse");
    let yt;
    $("#dYear").oninput = e => {
      clearTimeout(yt);
      const v = parseInt(e.target.value, 10);
      if (String(v).length === 4 || !e.target.value) yt = setTimeout(() => go(linkWith({ y: v || "", k: "" }), true), 350);
    };
    view.querySelector('[data-group="mint"]').onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      go(linkWith({ m: b.dataset.v === mint ? "" : b.dataset.v, k: null }), true);
    };
    view.querySelectorAll("[data-replace]").forEach(a => a.onclick = e => { e.preventDefault(); go(a.getAttribute("href"), true); });
    view.querySelectorAll("tr[data-g]").forEach(tr => tr.onclick = () => {
      const g = +tr.dataset.g;
      go(linkWith({ g: myGrade === g ? "" : g }), true);
    });
    $("#saveBtn").onclick = () => {
      const list = store.get("mine", []);
      list.unshift({ id: Date.now(), sid: s.id, year, mint, key: keyIdx, g: myGrade != null ? myGrade : (custom ? 0 : 3) });
      store.set("mine", list);
      alertBox("Saved to My Coins");
    };
    window.scrollTo(0, 0);
  }

  const SEARCH_NAMES = {
    "indian-cent": "Indian cent", "wheat-cent": "Lincoln cent", "memorial-cent": "Lincoln cent", "bicentennial-cent": "Lincoln cent", "shield-cent": "Lincoln cent",
    "liberty-nickel": "Liberty nickel", "buffalo-nickel": "Buffalo nickel", "jefferson-nickel": "Jefferson nickel", "war-nickel": "Jefferson nickel",
    "barber-dime": "Barber dime", "mercury-dime": "Mercury dime", "roosevelt-silver": "Roosevelt dime", "roosevelt-clad": "Roosevelt dime",
    "barber-quarter": "Barber quarter", "standing-liberty": "Standing Liberty quarter", "washington-silver": "Washington quarter", "washington-clad": "Washington quarter",
    "bicentennial-quarter": "Washington quarter", "state-quarters": "state quarter", "dc-territories": "quarter", "atb-quarters": "quarter", "modern-quarters": "quarter", "semiq-2026": "2026",
    "barber-half": "Barber half", "walking-liberty": "Walking Liberty half", "franklin-half": "Franklin half", "kennedy-1964": "Kennedy half", "kennedy-40": "Kennedy half",
    "kennedy-clad": "Kennedy half", "bicentennial-half": "Kennedy half", "morgan-dollar": "Morgan dollar", "peace-dollar": "Peace dollar", "ike-dollar": "Eisenhower dollar",
    "sba-dollar": "Susan B Anthony dollar", "sacagawea": "Sacagawea dollar", "presidential": "Presidential dollar", "silver-eagle": "Silver Eagle"
  };
  function sourceUrl(src, s, year, mint) {
    const nm = SEARCH_NAMES[s.id] || s.name;
    const date = year ? String(year) + (mint && mint !== "P" ? "-" + mint : "") : "";
    const q = {
      wexler: `site:doubleddie.com ${date} ${nm}`,
      coneca: `site:conecaonline.org ${nm} doubled dies ${year || ""}`,
      ngc: `site:ngccoin.com variety-plus ${nm} ${date}`,
      pcgs: `site:pcgs.com coinfacts ${date} ${nm} doubled die`,
      vv: `site:varietyvista.com ${nm} ${date}`
    }[src.id];
    return "https://www.google.com/search?q=" + encodeURIComponent(q.replace(/\s+/g, " ").trim());
  }

  function viewErrors(id, q) {
    const s = BY_ID[id];
    if (!s) return go("#/browse", true);
    setActiveTab("browse");
    const V = window.VARIETY_DATA || { MINOR_ERRORS: [], SOURCES: [] };
    const year = q.y ? +q.y : null;
    const mint = q.m || null;
    const forYear = year ? s.errors.filter(e => e.years.includes(year)) : [];
    const general = s.errors.filter(e => !e.years.length);
    const other = s.errors.filter(e => e.years.length && !forYear.includes(e));
    const sname = s.name.replace(/\(.*?\)/g, "").trim();
    const photo = t => "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(t);
    const card = e => `
      <div class="ecard">
        <div class="et"><b>${esc(e.name)}</b>${e.years.length ? `<span class="yrs">${e.years.slice(0, 6).join(", ")}${e.years.length > 6 ? "…" : ""}</span>` : ""}</div>
        <div class="ev">${esc(e.value)}</div>
        <p><span>What to look for:</span> ${esc(e.look)}</p>
        <a target="_blank" rel="noopener" href="${photo(sname + " " + e.name)}">See photos ↗</a>
      </div>`;
    const dateLabel = year ? year + (mint && mint !== "P" ? "-" + mint : "") : "";
    view.innerHTML = `
      <section class="errors-view">
        <button class="back" id="backBtn">‹ Back</button>
        <h1 class="page">Errors & varieties</h1>
        <div class="sub">${esc(s.name)} · ${yearsLabel(s)}</div>

        <div class="card">
          <div class="pick-row">
            <div class="field narrow"><label for="eYear">Year</label>
              <input id="eYear" type="number" inputmode="numeric" placeholder="${s.years[0]}" value="${year || ""}"></div>
            <div class="field grow"><label>Mint mark</label>
              ${chips("emint", s.mints.map(x => [x, x === "P" ? "None / P" : x]), mint || "")}</div>
          </div>
        </div>

        ${forYear.length ? `<h3 class="sect hot">Known varieties for ${year}</h3>${forYear.map(card).join("")}`
          : year ? `<div class="empty small">No famous varieties in this app's list for ${year}. Use the full databases below — most years have minor doubled dies and RPMs listed there.</div>` : ""}

        <div class="card sources">
          <h3>Every listed variety${dateLabel ? " for " + esc(dateLabel) : ""}</h3>
          <p class="note">These free databases list minor doubled dies (DDO/DDR), repunched mint marks and dates year by year, with photos and the die markers to match your coin. Each link searches for your exact coin.</p>
          ${V.SOURCES.map(src => `
            <a class="srcline" target="_blank" rel="noopener" href="${sourceUrl(src, s, year, mint)}">
              <span class="grow"><b>${esc(src.name)}</b><small>${esc(src.note)}</small></span><span class="chev">↗</span>
            </a>`).join("")}
          <p class="fine">The <i>Cherrypickers' Guide to Rare Die Varieties</i> is a paid book (Whitman) and isn't available as a free database, but NGC VarietyPlus and PCGS show many of its varieties with their “FS” numbers. <a target="_blank" rel="noopener" href="${V.CPG_URL}">Get the book ↗</a></p>
        </div>

        ${s.hotspots ? `<div class="card hotspots"><h3>Where to look on this coin</h3><p>${esc(s.hotspots)}</p></div>` : ""}

        <h3 class="sect">Minor errors to check on any ${esc(SEARCH_NAMES[s.id] || "coin")}</h3>
        <div class="minor">
          ${V.MINOR_ERRORS.map(m => `
            <details class="mcard">
              <summary><span class="grow"><b>${esc(m.name)}</b><small>${esc(m.kind)}</small></span><span class="mval">${esc(m.value.split(".")[0])}</span></summary>
              <p><span>What it is:</span> ${esc(m.what)}</p>
              <p><span>How to spot it:</span> ${esc(m.look)}</p>
              <p><span>Typical value:</span> ${esc(m.value)}</p>
              <a target="_blank" rel="noopener" href="${photo((SEARCH_NAMES[s.id] || sname) + " " + m.name.replace(/\(.*?\)/g, "") + " example")}">See examples ↗</a>
            </details>`).join("")}
        </div>

        ${other.length ? `<h3 class="sect">Famous varieties in other years</h3>${other.map(card).join("")}` : ""}
        ${general.length ? `<h3 class="sect">Any year</h3>${general.map(card).join("")}` : ""}

        <div class="card tip">
          <h3>Real doubling or worthless?</h3>
          <p>True doubled dies show <b>rounded, raised</b> second images with notches or split serifs, and every coin from that die looks the same. <b>Machine doubling</b> looks flat and shelf-like and adds no value. Scratches cut into the coin, dents, plating bubbles and green spots are damage after minting. For anything that looks valuable, have it checked by CONECA, a dealer or a grading service (PCGS, NGC, ANACS).</p>
        </div>
      </section>`;
    $("#backBtn").onclick = () => history.length > 1 ? history.back() : go(coinHash(s.id, { y: year }));
    const eh = (y, m) => "#/errors/" + s.id + "?" + (y ? "y=" + y : "") + (m ? "&m=" + m : "");
    let et;
    $("#eYear").oninput = e => {
      clearTimeout(et);
      const v = parseInt(e.target.value, 10);
      if (String(v).length === 4 || !e.target.value) et = setTimeout(() => go(eh(v || "", mint), true), 400);
    };
    view.querySelector('[data-group="emint"]').onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      go(eh(year, b.dataset.v === mint ? "" : b.dataset.v), true);
    };
    window.scrollTo(0, 0);
  }

  function viewMine() {
    setActiveTab("mine");
    const list = store.get("mine", []);
    let total = 0;
    const rows = list.map(it => {
      const s = BY_ID[it.sid]; if (!s) return "";
      const key = it.key != null ? s.keys[it.key] : null;
      const vals = rowValues(s, key);
      const g = Math.min(it.g || 0, vals.length - 1);
      const v = vals[g].v; total += v || 0;
      return `<div class="mine-row">
        <a class="grow" href="${coinHash(s.id, { y: it.year, m: it.mint, k: it.key, g, from: "mine" })}">
          <b>${it.year || ""}${it.mint && it.mint !== "P" ? "-" + esc(it.mint) : ""} ${esc(key ? key.label.replace(/^\d{4}(-\w+)?\s*/, "") || s.name : s.name)}</b>
          <small>${esc(s.name)}</small>
        </a>
        <select data-id="${it.id}">${gradesOf(s).map((gr, i) => `<option value="${i}"${i === g ? " selected" : ""}>${gr}</option>`).join("")}</select>
        <span class="val">${money(v)}</span>
        <button class="x" data-del="${it.id}" aria-label="Remove">×</button>
      </div>`;
    }).join("");
    view.innerHTML = `
      <section>
        <h1 class="page">My Coins</h1>
        ${list.length ? `
          <div class="card total"><span>Estimated total</span><b>${money(total)}</b><small>${list.length} coin${list.length > 1 ? "s" : ""} · saved only on this phone</small></div>
          <div class="card">${rows}</div>` :
          `<div class="empty">No saved coins yet. Scan or look up a coin and tap <b>Save to My Coins</b>.</div>`}
      </section>`;
    view.querySelectorAll("select[data-id]").forEach(sel => sel.onchange = () => {
      const l = store.get("mine", []); const it = l.find(x => String(x.id) === sel.dataset.id); if (it) it.g = +sel.value; store.set("mine", l); viewMine();
    });
    view.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      store.set("mine", store.get("mine", []).filter(x => String(x.id) !== b.dataset.del)); viewMine();
    });
  }

  function viewInfo() {
    setActiveTab("info");
    const sp = spot();
    view.innerHTML = `
      <section class="info">
        <h1 class="page">Info & settings</h1>
        <div class="card">
          <h3>Silver price</h3>
          <p class="note">Used for melt values of silver coins. ${sp.mode === "auto" ? (sp.ts ? "Updated automatically " + new Date(sp.ts).toLocaleString() + "." : "Will update automatically when online.") : "Set by you."}</p>
          <div class="pick-row">
            <div class="field grow"><label for="spotIn">$ per troy ounce</label><input id="spotIn" type="number" step="0.01" value="${sp.price.toFixed(2)}"></div>
            <button class="btn gold" id="spotSave">Set</button>
            <button class="btn ghost" id="spotAuto">Auto</button>
          </div>
        </div>
        ${deferredInstall ? `<button class="btn gold wide" id="installBtn">Install app on this phone</button>` : ""}
        <div class="card">
          <h3>Add to your home screen</h3>
          <p><b>iPhone:</b> open in Safari → Share button → <i>Add to Home Screen</i>.<br><b>Android:</b> Chrome menu ⋮ → <i>Install app</i> or <i>Add to Home screen</i>.</p>
          <p class="note">After the first scan the app works offline.</p>
        </div>
        <div class="card">
          <h3>Scanning tips</h3>
          <ul>
            <li>Scan the <b>date side</b>, filling the ring.</li>
            <li>Use soft daylight or a lamp from the side — avoid direct glare.</li>
            <li>If the date isn't picked up automatically, <b>tap the date on your photo</b> and the app reads just that spot.</li>
            <li>Worn coins may still need the year typed in.</li>
            <li>Mint marks are tiny — pick them yourself (a magnifier helps).</li>
          </ul>
        </div>
        <div class="card">
          <h3>About values</h3>
          <p>Values are built-in estimates of typical retail prices for problem-free U.S. coins (${D.PRICES_AS_OF}). Dealers usually pay less than retail. Cleaned, scratched or damaged coins are worth much less. Always check live sold prices and use a professional grader for valuable coins.</p>
        </div>
        <div class="card">
          <h3>Privacy</h3>
          <p>Free, no account, no ads, no tracking. Photos never leave your phone — the text reader runs on the phone itself. The app only goes online to download the reader once (about 15 MB) and to check the silver price.</p>
        </div>
        <p class="fine center">Coin Scanner · U.S. coins 1859–2026 · ${D.SERIES.length} series<br>Mintage figures: OpenNumismat “Circulation coins of USA” catalogue.<br>Text reader: PaddleOCR models (Apache-2.0) on ONNX Runtime Web (MIT).</p>
      </section>`;
    $("#spotSave").onclick = () => { const p = parseFloat($("#spotIn").value); if (p > 0) { store.set("spot", { price: p, mode: "manual", ts: Date.now() }); renderSpotChip(); alertBox("Silver price set"); viewInfo(); } };
    $("#spotAuto").onclick = async () => { store.set("spot", { price: spot().price, mode: "auto", ts: 0 }); await refreshSpot(true); renderSpotChip(); viewInfo(); };
    const ib = $("#installBtn"); if (ib) ib.onclick = async () => { deferredInstall.prompt(); deferredInstall = null; viewInfo(); };
  }

  /* ---------- router ---------- */
  function render() {
    const { parts, q } = parseHash();
    const page = parts[0] || "scan";
    if (page !== "scan" && cameraOn) { S.stopCamera(); cameraOn = false; }
    switch (page) {
      case "scan": return viewScan();
      case "result": return viewResult();
      case "browse": return viewBrowse();
      case "coin": return viewCoin(parts[1], q);
      case "errors": return viewErrors(parts[1], q);
      case "mine": return viewMine();
      case "info": return viewInfo();
      default: return go("#/scan", true);
    }
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && cameraOn) { S.stopCamera(); cameraOn = false; }
    else if (!document.hidden && (parseHash().parts[0] || "scan") === "scan") render();
  });
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; });
  renderSpotChip();
  refreshSpot(false);
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  window.__coinApp = { rank, rowValues, keysFor, BY_ID };
})();
