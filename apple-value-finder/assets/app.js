/* Apple Value Finder — shared logic for the stack-rank and compare pages.
   Consumes window.DEVICES (data/devices.js). No dependencies. */
(function () {
  "use strict";

  // Point-in-time the dataset was researched; remaining-support math anchors here,
  // not at page-load time, so ranks match the cited prices.
  const NOW = window.DATA_NOW || 2026.5;

  const CATS = ["iPhone", "iPad", "Mac", "Watch"];
  const CAT_COLOR = {
    iPhone: "var(--cat-iphone)",
    iPad: "var(--cat-ipad)",
    Mac: "var(--cat-mac)",
    Watch: "var(--cat-watch)",
  };
  // Marker shape per category = secondary (non-color) identity channel for the
  // scatter, required because the dark palette's worst CVD pair sits in the floor band.
  const CAT_SHAPE = { iPhone: "circle", iPad: "square", Mac: "triangle", Watch: "diamond" };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === "class") n.className = attrs[k];
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    for (const kid of kids) n.append(kid);
    return n;
  };
  const svgEl = (tag, attrs, ...kids) => {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs || {}) n.setAttribute(k, attrs[k]);
    for (const kid of kids) n.append(kid);
    return n;
  };
  const fmt$ = (v) => "$" + Math.round(v).toLocaleString("en-US");
  const fmtYr = (v) => v.toFixed(1) + " yr";

  // ---------- metrics ----------
  function metrics(d) {
    const priced = d.prices.filter((p) => typeof p.priceUSD === "number");
    const best = priced.slice().sort((a, b) => a.priceUSD - b.priceUSD)[0] || null;
    const remaining = Math.max(0, d.securityEndYear + 0.5 - NOW); // "into securityEndYear"
    const remainingMajor = Math.max(0, d.lastMajorOSYear + 0.5 - NOW);
    const costPerYear = best && remaining > 0 ? best.priceUSD / remaining : null;
    const yearsPer100 = best && best.priceUSD > 0 ? remaining / (best.priceUSD / 100) : null;
    return { best, remaining, remainingMajor, costPerYear, yearsPer100 };
  }
  const enrich = () => window.DEVICES.map((d) => ({ ...d, m: metrics(d) }));

  // ---------- tooltip ----------
  let tipNode;
  function tip() {
    if (!tipNode) { tipNode = el("div", { class: "tooltip" }); document.body.append(tipNode); }
    return tipNode;
  }
  function showTip(html, ev) {
    const t = tip();
    t.innerHTML = html;
    t.style.display = "block";
    const pad = 14;
    let x = ev.clientX + pad, y = ev.clientY + pad;
    const r = t.getBoundingClientRect();
    if (x + r.width > window.innerWidth - 8) x = ev.clientX - r.width - pad;
    if (y + r.height > window.innerHeight - 8) y = ev.clientY - r.height - pad;
    t.style.left = x + "px"; t.style.top = y + "px";
  }
  function hideTip() { if (tipNode) tipNode.style.display = "none"; }

  function deviceTipHTML(d) {
    const m = d.m;
    return (
      `<div class="t-title">${d.model}</div>` +
      `<div class="t-dim">${d.config} · ${d.category} · released ${d.releaseYear}</div>` +
      `<div>Best used price: <b>${m.best ? fmt$(m.best.priceUSD) : "—"}</b>` +
      (m.best ? ` <span class="t-dim">(${m.best.vendor})</span>` : "") + `</div>` +
      `<div>Updates left: <b>~${fmtYr(m.remaining)}</b> <span class="t-dim">(security into ${d.securityEndYear})</span></div>` +
      (m.costPerYear ? `<div>Cost per update-year: <b>${fmt$(m.costPerYear)}</b></div>` : "")
    );
  }

  // ---------- shared: shape marker ----------
  function marker(shape, cx, cy, r, fill, extra) {
    let node;
    if (shape === "circle") node = svgEl("circle", { cx, cy, r });
    else if (shape === "square") node = svgEl("rect", { x: cx - r, y: cy - r, width: 2 * r, height: 2 * r, rx: 1.5 });
    else if (shape === "triangle")
      node = svgEl("path", { d: `M ${cx} ${cy - r * 1.2} L ${cx + r * 1.1} ${cy + r} L ${cx - r * 1.1} ${cy + r} Z` });
    else node = svgEl("path", { d: `M ${cx} ${cy - r * 1.25} L ${cx + r * 1.25} ${cy} L ${cx} ${cy + r * 1.25} L ${cx - r * 1.25} ${cy} Z` });
    node.setAttribute("fill", fill);
    for (const k in extra || {}) node.setAttribute(k, extra[k]);
    return node;
  }

  function legendNode(cats) {
    const lg = el("div", { class: "legend", role: "list" });
    for (const c of cats) {
      lg.append(el("span", { class: "key", role: "listitem" },
        el("span", { class: "swatch", style: `background:${CAT_COLOR[c]}` }), c));
    }
    return lg;
  }

  // =========================================================
  //  STACK RANK PAGE
  // =========================================================
  const METRICS = {
    costPerYear: { label: "Cost per year of updates", short: "$ / update-year", fmt: fmt$, asc: true },
    remaining: { label: "Years of updates left", short: "years left", fmt: fmtYr, asc: false },
    price: { label: "Best used price", short: "best price", fmt: fmt$, asc: true },
  };

  function rankValue(d, key) {
    if (key === "costPerYear") return d.m.costPerYear ?? Infinity;
    if (key === "remaining") return d.m.remaining;
    return d.m.best ? d.m.best.priceUSD : Infinity;
  }

  function initRankPage() {
    const state = { cat: "All", metric: "costPerYear" };
    const chips = $("#cat-chips");
    for (const c of ["All", ...CATS]) {
      chips.append(el("button", {
        class: "chip" + (c === state.cat ? " on" : ""),
        onclick: (e) => {
          state.cat = c;
          chips.querySelectorAll(".chip").forEach((n) => n.classList.remove("on"));
          e.currentTarget.classList.add("on");
          render();
        },
      }, c));
    }
    $("#metric-select").addEventListener("change", (e) => { state.metric = e.target.value; render(); });

    function current() {
      let list = enrich().filter((d) => state.cat === "All" || d.category === state.cat);
      const mk = state.metric;
      list.sort((a, b) => (METRICS[mk].asc ? rankValue(a, mk) - rankValue(b, mk) : rankValue(b, mk) - rankValue(a, mk)));
      return list;
    }

    function render() {
      const list = current();
      renderBarChart(list, state.metric);
      renderScatter(list);
      renderTable(list, state.metric);
    }
    render();
  }

  // ----- horizontal bar ranking -----
  function renderBarChart(list, metricKey) {
    const box = $("#rank-chart");
    box.innerHTML = "";
    const M = METRICS[metricKey];
    $("#rank-metric-label").textContent = M.label + (M.asc ? " — lower is better" : " — higher is better");

    const rowH = 26, barH = 14, left = 210, right = 70, topPad = 6;
    const W = Math.min(1040, box.clientWidth || 1040);
    const H = topPad + list.length * rowH + 8;
    const plotW = W - left - right;
    const vals = list.map((d) => rankValue(d, metricKey)).filter((v) => isFinite(v));
    const max = Math.max(...vals, 1);

    const svg = svgEl("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, role: "img",
      "aria-label": "Ranked bar chart of " + M.label });

    list.forEach((d, i) => {
      const y = topPad + i * rowH;
      const v = rankValue(d, metricKey);
      const w = isFinite(v) ? Math.max(2, (v / max) * plotW) : 0;
      const g = svgEl("g", { cursor: "default" });
      g.append(svgEl("text", { x: left - 10, y: y + barH - 2, "text-anchor": "end",
        "font-size": 12.5, fill: "var(--text-primary)" }, `${i + 1}. ${d.model}`));
      // 4px rounded data-end, flat baseline end (two rects trick: clip via rx on full bar is fine at this size)
      g.append(svgEl("rect", { x: left, y, width: w, height: barH, rx: 4, fill: CAT_COLOR[d.category] }));
      // direct value label (relief channel for sub-3:1 fills in light mode)
      g.append(svgEl("text", { x: left + w + 7, y: y + barH - 2, "font-size": 12,
        fill: "var(--text-secondary)", "font-variant-numeric": "tabular-nums" },
        isFinite(v) ? M.fmt(v) : "n/a"));
      // hover hit target bigger than the mark
      const hit = svgEl("rect", { x: 0, y: y - (rowH - barH) / 2, width: W, height: rowH, fill: "transparent" });
      hit.addEventListener("mousemove", (ev) => showTip(deviceTipHTML(d), ev));
      hit.addEventListener("mouseleave", hideTip);
      g.append(hit);
      svg.append(g);
    });
    // baseline
    svg.append(svgEl("line", { x1: left, y1: topPad - 2, x2: left, y2: H - 6, stroke: "var(--baseline)", "stroke-width": 1 }));
    box.append(svg);
    box.append(legendNode(CATS));
  }

  // ----- scatter: price vs years of updates left -----
  function renderScatter(list) {
    const box = $("#scatter-chart");
    box.innerHTML = "";
    const pts = list.filter((d) => d.m.best);
    const W = Math.min(1040, box.clientWidth || 1040), H = 380;
    const m = { l: 56, r: 20, t: 14, b: 40 };
    const maxX = Math.max(...pts.map((d) => d.m.best.priceUSD)) * 1.08;
    const maxY = Math.max(...pts.map((d) => d.m.remaining)) * 1.12;
    const sx = (v) => m.l + (v / maxX) * (W - m.l - m.r);
    const sy = (v) => H - m.b - (v / maxY) * (H - m.t - m.b);

    const svg = svgEl("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, role: "img",
      "aria-label": "Scatter plot of used price versus years of remaining updates" });

    // grid + axes (recessive)
    const xTicks = 6, yTicks = 5;
    for (let i = 0; i <= yTicks; i++) {
      const v = (maxY / yTicks) * i, y = sy(v);
      svg.append(svgEl("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: "var(--grid)", "stroke-width": 1 }));
      svg.append(svgEl("text", { x: m.l - 8, y: y + 4, "text-anchor": "end", "font-size": 11,
        fill: "var(--text-muted)", "font-variant-numeric": "tabular-nums" }, v.toFixed(0)));
    }
    for (let i = 0; i <= xTicks; i++) {
      const v = (maxX / xTicks) * i, x = sx(v);
      svg.append(svgEl("text", { x, y: H - m.b + 18, "text-anchor": "middle", "font-size": 11,
        fill: "var(--text-muted)", "font-variant-numeric": "tabular-nums" }, "$" + Math.round(v / 10) * 10));
    }
    svg.append(svgEl("line", { x1: m.l, y1: H - m.b, x2: W - m.r, y2: H - m.b, stroke: "var(--baseline)" }));
    svg.append(svgEl("text", { x: (m.l + W - m.r) / 2, y: H - 6, "text-anchor": "middle", "font-size": 12, fill: "var(--text-secondary)" }, "Best used price (USD)"));
    const ylab = svgEl("text", { x: 14, y: (H - m.b + m.t) / 2, "font-size": 12, fill: "var(--text-secondary)",
      transform: `rotate(-90 14 ${(H - m.b + m.t) / 2})`, "text-anchor": "middle" }, "Years of updates left");
    svg.append(ylab);

    // best-value frontier labels: top 5 by years-per-$100, labeled directly (selective),
    // with collision avoidance so labels never overprint each other
    const labeled = new Set(pts.slice().sort((a, b) => (b.m.yearsPer100 ?? 0) - (a.m.yearsPer100 ?? 0)).slice(0, 5).map((d) => d.id));
    const placed = [];
    const collides = (r) => placed.some((p) => r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y);

    for (const d of pts) {
      const cx = sx(d.m.best.priceUSD), cy = sy(d.m.remaining);
      // 2px surface ring so overlapping marks stay separable
      const node = marker(CAT_SHAPE[d.category], cx, cy, 5.5, CAT_COLOR[d.category],
        { stroke: "var(--surface-1)", "stroke-width": 2 });
      const hit = svgEl("circle", { cx, cy, r: 12, fill: "transparent" });
      hit.addEventListener("mousemove", (ev) => showTip(deviceTipHTML(d), ev));
      hit.addEventListener("mouseleave", hideTip);
      svg.append(node, hit);
      if (labeled.has(d.id)) {
        const w = d.model.length * 6.2, h = 13;
        const spots = [
          { x: cx + 9, y: cy - 7, anchor: "start" },
          { x: cx + 9, y: cy + 15, anchor: "start" },
          { x: cx - 9 - w, y: cy - 7, anchor: "end" },
          { x: cx + 9, y: cy - 21, anchor: "start" },
        ];
        let spot = spots.find((s) => !collides({ x: s.anchor === "end" ? s.x : s.x, y: s.y - h + 3, w, h })) || spots[0];
        placed.push({ x: spot.x, y: spot.y - h + 3, w, h });
        svg.append(svgEl("text", { x: spot.anchor === "end" ? spot.x + w : spot.x, y: spot.y, "font-size": 11,
          "text-anchor": spot.anchor, fill: "var(--text-secondary)" }, d.model));
      }
    }
    box.append(svg);
    const lg = el("div", { class: "legend" });
    for (const c of CATS) {
      const sw = svgEl("svg", { width: 14, height: 14, viewBox: "0 0 14 14" });
      sw.append(marker(CAT_SHAPE[c], 7, 7, 4.5, CAT_COLOR[c]));
      lg.append(el("span", { class: "key" }, sw, c));
    }
    box.append(lg);
  }

  // ----- full ranked table -----
  function priceLinks(d) {
    const cell = el("span", {});
    for (const p of d.prices.slice().sort((a, b) => a.priceUSD - b.priceUSD)) {
      cell.append(el("a", { class: "buy", href: p.url, target: "_blank", rel: "noopener" },
        el("span", { class: "p" }, (p.approx ? "~" : "") + fmt$(p.priceUSD)),
        " " + p.vendor));
    }
    return cell;
  }

  function renderTable(list, metricKey) {
    const box = $("#rank-table");
    box.innerHTML = "";
    const t = el("table", { class: "data" });
    t.append(el("thead", {}, el("tr", {},
      el("th", {}, "#"), el("th", {}, "Device"),
      el("th", { class: "num" }, "Best price"),
      el("th", { class: "num" }, "Updates left"),
      el("th", { class: "num" }, "$ / update-yr"),
      el("th", {}, "Support outlook"),
      el("th", {}, "Buy it used"),
      el("th", {}, ""))));
    const tb = el("tbody", {});
    list.forEach((d, i) => {
      const m = d.m;
      const tr = el("tr", i === 0 && METRICS[metricKey].asc !== undefined && metricKey === "costPerYear" ? { class: "best-pick" } : {});
      tr.append(
        el("td", { class: "rank-cell" }, String(i + 1)),
        el("td", {},
          el("div", { class: "device-name" }, el("span", { class: "cat-dot", style: `background:${CAT_COLOR[d.category]}` }), d.model),
          el("div", { class: "device-sub" }, `${d.config} · ${d.category} · ${d.releaseYear}`)),
        el("td", { class: "num" }, m.best ? fmt$(m.best.priceUSD) : "—"),
        el("td", { class: "num" }, "~" + fmtYr(m.remaining)),
        el("td", { class: "num" }, m.costPerYear ? fmt$(m.costPerYear) : "—"),
        el("td", {},
          el("div", {}, `Major OS into ${d.lastMajorOSYear}, security into ${d.securityEndYear} `,
            el("span", { class: "badge" }, d.supportConfidence)),
          el("div", { class: "device-sub" }, d.supportNote || "")),
        el("td", {}, priceLinks(d)),
        el("td", {}, el("a", { class: "plain", href: `compare.html?d=${d.id}` }, "Compare →")));
      tb.append(tr);
    });
    t.append(tb);
    box.append(t);
  }

  // =========================================================
  //  COMPARE PAGE
  // =========================================================
  function initComparePage() {
    const list = enrich();
    const byId = Object.fromEntries(list.map((d) => [d.id, d]));
    const params = new URLSearchParams(location.search);
    const preset = (params.get("d") || "").split(",").filter((id) => byId[id]);
    const slots = [preset[0] || "", preset[1] || "", preset[2] || "", preset[3] || ""];

    const pickerBox = $("#pickers");
    function buildPickers() {
      pickerBox.innerHTML = "";
      slots.forEach((val, idx) => {
        const sel = el("select", { class: "control", onchange: (e) => { slots[idx] = e.target.value; sync(); } });
        sel.append(el("option", { value: "" }, idx === 0 ? "Choose a device…" : "Add a device…"));
        for (const c of CATS) {
          const og = el("optgroup", { label: c });
          for (const d of list.filter((x) => x.category === c)) og.append(el("option", { value: d.id }, `${d.model} (${d.config})`));
          sel.append(og);
        }
        sel.value = val;
        pickerBox.append(sel);
      });
    }

    function sync() {
      const chosen = slots.filter(Boolean);
      const qs = chosen.length ? "?d=" + chosen.join(",") : "";
      history.replaceState(null, "", location.pathname + qs);
      buildPickers();
      renderCompare(chosen.map((id) => byId[id]));
    }
    buildPickers();
    renderCompare(slots.filter(Boolean).map((id) => byId[id]));

    function renderCompare(devs) {
      const grid = $("#compare-grid"), tl = $("#timeline");
      grid.innerHTML = ""; tl.innerHTML = "";
      if (!devs.length) {
        grid.append(el("div", { class: "empty-hint panel" }, "Pick two or more devices above to compare update runway, price, and where to buy."));
        return;
      }
      const bestCPY = Math.min(...devs.map((d) => d.m.costPerYear ?? Infinity));
      const bestYears = Math.max(...devs.map((d) => d.m.remaining));
      const bestPrice = Math.min(...devs.map((d) => (d.m.best ? d.m.best.priceUSD : Infinity)));

      for (const d of devs) {
        const m = d.m;
        const card = el("div", { class: "panel dev-card" });
        card.append(
          el("h3", {}, el("span", { class: "cat-dot", style: `background:${CAT_COLOR[d.category]}` }), d.model),
          el("div", { class: "cat" }, `${d.config} · ${d.category} · released ${d.releaseYear}`),
          stat("Cost per year of updates", m.costPerYear ? fmt$(m.costPerYear) : "—",
            m.costPerYear === bestCPY && devs.length > 1 ? "best value" : "", true),
          stat("Best used price", m.best ? fmt$(m.best.priceUSD) : "—",
            m.best && m.best.priceUSD === bestPrice && devs.length > 1 ? "cheapest" : ""),
          stat("Updates left", "~" + fmtYr(m.remaining),
            m.remaining === bestYears && devs.length > 1 ? "longest runway" : ""),
          stat("Major OS updates", "into " + d.lastMajorOSYear, ""),
          statBadge("Security updates", "into " + d.securityEndYear, d.supportConfidence));
        const buys = el("div", { class: "buy-list" }, el("div", { class: "stat" }, el("div", { class: "k" }, "Where to buy")));
        buys.append(priceLinks(d));
        card.append(buys);
        if (d.supportNote) card.append(el("div", { class: "sub", style: "margin-top:8px;font-size:12px;color:var(--text-muted)" }, d.supportNote));
        grid.append(card);
      }
      renderTimeline(devs, tl);
    }

    function stat(k, v, note, hero) {
      return el("div", { class: "stat" },
        el("div", { class: "k" }, k),
        el("div", { class: "v" + (hero ? " hero" : "") }, v, note ? el("span", { class: "win" }, " ✓ " + note) : ""));
    }
    function statBadge(k, v, badge) {
      return el("div", { class: "stat" },
        el("div", { class: "k" }, k),
        el("div", { class: "v" }, v, " ", el("span", { class: "badge" }, badge)));
    }
  }

  // support-runway timeline: one bar per device, release → last major OS → security end
  function renderTimeline(devs, box) {
    const minYr = Math.min(...devs.map((d) => d.releaseYear)) - 0.3;
    const maxYr = Math.max(...devs.map((d) => d.securityEndYear)) + 1.3;
    const W = Math.min(1040, box.clientWidth || 1040);
    const rowH = 34, barH = 14, left = 200, right = 24, topPad = 26;
    const H = topPad + devs.length * rowH + 30;
    const sx = (yr) => left + ((yr - minYr) / (maxYr - minYr)) * (W - left - right);

    const svg = svgEl("svg", { width: "100%", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Support runway timeline" });
    // year gridlines
    for (let y = Math.ceil(minYr); y < maxYr; y++) {
      const x = sx(y);
      svg.append(svgEl("line", { x1: x, y1: topPad - 8, x2: x, y2: H - 24, stroke: "var(--grid)" }));
      svg.append(svgEl("text", { x, y: H - 8, "text-anchor": "middle", "font-size": 11, fill: "var(--text-muted)" }, String(y)));
    }
    devs.forEach((d, i) => {
      const y = topPad + i * rowH;
      const xRel = sx(d.releaseYear), xMaj = sx(d.lastMajorOSYear + 1), xSec = sx(d.securityEndYear + 1);
      svg.append(svgEl("text", { x: left - 10, y: y + barH - 2, "text-anchor": "end", "font-size": 12.5, fill: "var(--text-primary)" }, d.model));
      // major-OS phase: full category color; security-only tail: muted gray (phase, not identity)
      svg.append(svgEl("rect", { x: xRel, y, width: Math.max(2, xMaj - xRel), height: barH, rx: 4, fill: CAT_COLOR[d.category] }));
      svg.append(svgEl("rect", { x: xMaj + 2, y, width: Math.max(2, xSec - xMaj - 2), height: barH, rx: 4, fill: "var(--baseline)" }));
      const hit = svgEl("rect", { x: 0, y: y - 8, width: W, height: rowH, fill: "transparent" });
      hit.addEventListener("mousemove", (ev) => showTip(deviceTipHTML(d), ev));
      hit.addEventListener("mouseleave", hideTip);
      svg.append(hit);
    });
    // today marker
    const xNow = sx(NOW);
    svg.append(svgEl("line", { x1: xNow, y1: topPad - 12, x2: xNow, y2: H - 24, stroke: "var(--text-primary)", "stroke-dasharray": "3 3" }));
    svg.append(svgEl("text", { x: xNow, y: topPad - 16, "text-anchor": "middle", "font-size": 11, fill: "var(--text-secondary)" }, "today"));
    box.append(svg);
    box.append(el("div", { class: "legend" },
      el("span", { class: "key" }, el("span", { class: "swatch", style: "background:var(--cat-iphone)" }), "major OS updates (colored by category)"),
      el("span", { class: "key" }, el("span", { class: "swatch", style: "background:var(--baseline)" }), "security-only updates")));
  }

  // ---------- boot ----------
  document.addEventListener("DOMContentLoaded", () => {
    const asof = document.querySelectorAll(".asof-date");
    asof.forEach((n) => (n.textContent = window.DATA_ASOF || ""));
    const page = document.body.dataset.page;
    if (page === "rank") initRankPage();
    if (page === "compare") initComparePage();
  });
})();
