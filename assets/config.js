/* Config editor: edit the mods' config files with forms, see the file change as you go, then copy or download it.
   The settings, descriptions, defaults and ranges come from assets/data/configs.json, made from the files the mods write. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const FILES = ["townhall-common", "lcshopfront-server", "lcshopfront-commerce", "lcshopfront-common"];
  const CHOICE_LABEL = { EVERYONE: "Everyone", OP: "Ops", DISABLED: "Off" };
  let DATA = null, file = "townhall-common", values = {}, query = "", changedOnly = false;

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: keep it in memory */ } },
  };

  const id = (s, k) => (s.name ? s.name + "." : "") + k.key;
  const human = (k) => k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/\b(Op|Tp|Pvp|Rtp|Tpa|Afk)\b/g, (m) => m.toUpperCase()).replace(/\bOP\b(?= )/g, "OP");
  const secTitle = (n) => (n ? n.split(".").map((p) => p.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase())).join(": ") : "General");
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const val = (s, k) => (id(s, k) in values ? values[id(s, k)] : k.default);
  const isChanged = (s, k) => !same(val(s, k), k.default);
  function fmtNum(k, v) {
    if (k.type === "float") { const t = String(+v); return t.includes(".") || t.includes("e") ? t : t + ".0"; }
    return String(Math.round(v));
  }
  function fmt(k, v) {
    if (k.type === "bool") return v ? "true" : "false";
    if (k.type === "int" || k.type === "float") return fmtNum(k, v);
    if (k.type === "list") return "[" + v.map((x) => JSON.stringify(x)).join(", ") + "]";
    return JSON.stringify(v);
  }
  const showDefault = (k) => (k.type === "bool" ? (k.default ? "On" : "Off") : k.type === "list" ? (k.default.length ? k.default.length + " entries" : "empty") : k.type === "choice" ? CHOICE_LABEL[k.default] || k.default : k.type === "string" && !k.default ? "empty" : fmt(k, k.default));

  // ------------------------------------------------------------------ the file, as the mod writes it
  function toml(withMarks) {
    const out = [];
    for (const s of DATA[file].sections) {
      const depth = s.name ? s.name.split(".").length : 0;
      if (s.name) {
        if (out.length) out.push("");
        const hi = "\t".repeat(depth - 1);
        s.raw.forEach((c) => out.push(hi + "#" + c));
        out.push(hi + "[" + s.name + "]");
      }
      const ki = "\t".repeat(depth);
      for (const k of s.keys) {
        k.raw.forEach((c) => out.push(ki + "#" + (/^(Default|Range):/.test(c) ? " " : "") + c));
        const line = ki + k.key + " = " + fmt(k, val(s, k));
        out.push(withMarks && isChanged(s, k) ? "\u0001" + line : line);
      }
    }
    return out.join("\n") + "\n";
  }
  function previewHTML() {
    return toml(true).split("\n").map((l) => {
      if (l.startsWith("\u0001")) return `<mark>${esc(l.slice(1))}</mark>`;
      const t = l.trim();
      if (t.startsWith("#")) return `<span class="c">${esc(l)}</span>`;
      if (t.startsWith("[")) return `<span class="h">${esc(l)}</span>`;
      return esc(l);
    }).join("\n");
  }

  // ------------------------------------------------------------------ checks: settings that fight each other
  function checks() {
    const v = (path) => { for (const s of DATA[file].sections) for (const k of s.keys) if (id(s, k) === path) return val(s, k); };
    const out = [];
    if (file === "lcshopfront-commerce") {
      if (v("shop_terminal.sellRate") >= v("shop_terminal.buyMarkup")) out.push("Sell rate is at or above the buy markup, so players can buy from a terminal and sell straight back for profit.");
      if (v("shop_terminal.minStock") > v("shop_terminal.maxStock")) out.push("Min stock is above max stock.");
    }
    if (file === "townhall-common") {
      if (v("teleport.rtpMinDistance") >= v("teleport.rtpRadius")) out.push("RTP min distance is not below the RTP radius, so /rtp can't find a spot.");
      if (v("teleport.maxHomesOp") < v("teleport.maxHomes")) out.push("Ops get fewer homes than everyone else.");
    }
    if (file === "lcshopfront-server") {
      const b = v("loyalty.bronzePurchases"), s = v("loyalty.silverPurchases"), g = v("loyalty.goldPurchases");
      if (!(b < s && s < g)) out.push("Loyalty tiers should go up: Bronze below Silver below Gold.");
      if (v("rent.mergeDiscountPercent") > v("rent.mergeDiscountMax")) out.push("The merge discount per plot is above the merge discount cap.");
    }
    if (file === "lcshopfront-common" && v("village_markets.playerLimit") > v("village_markets.stock") && v("village_markets.limitedStock")) out.push("The player limit is above the stock, so it never kicks in.");
    return out;
  }

  // ------------------------------------------------------------------ controls
  function control(s, k) {
    const v = val(s, k), name = id(s, k), lab = `aria-labelledby="l-${esc(name)}"`;
    if (k.type === "bool") return `<button class="mc-toggle" role="switch" aria-checked="${v}" data-k="${esc(name)}" ${lab}><span>${v ? "On" : "Off"}</span></button>`;
    if (k.type === "choice") return `<div class="seg small" role="radiogroup" ${lab}>${k.choices.map((c) => `<button role="radio" aria-checked="${c === v}" data-k="${esc(name)}" data-v="${c}" class="ch-${c.toLowerCase()}">${CHOICE_LABEL[c] || c}</button>`).join("")}</div>`;
    if (k.type === "int" || k.type === "float") {
      const lo = k.min ?? "", hi = k.max ?? "", step = k.type === "float" ? (hi !== "" && hi - lo <= 5 ? 0.05 : 0.1) : 1;
      const slider = hi !== "" && lo !== "" && hi - lo <= 1000;
      return `<div class="numrow">${slider ? `<input type="range" min="${lo}" max="${hi}" step="${step}" value="${v}" data-k="${esc(name)}" data-num tabindex="-1" aria-hidden="true">` : ""}<input type="number" class="num" ${lo !== "" ? `min="${lo}"` : ""} ${hi !== "" ? `max="${hi}"` : ""} step="${k.type === "float" ? "any" : 1}" value="${fmtNum(k, v)}" data-k="${esc(name)}" data-num ${lab}></div>`;
    }
    if (k.type === "list") return `<div class="chips" data-list="${esc(name)}">${v.map((x, i) => `<span class="chip"><code>${esc(x)}</code><button aria-label="Remove ${esc(x)}" data-k="${esc(name)}" data-rm="${i}">×</button></span>`).join("")}<input class="chip-in" data-k="${esc(name)}" data-add placeholder="Add an entry and press Enter" ${lab}></div>`;
    return `<input class="txt" value="${esc(v)}" data-k="${esc(name)}" data-str ${lab} spellcheck="false">`;
  }
  function rangeText(k) {
    if (k.min == null && k.max == null) return "";
    const f = (n) => (n >= 1e6 ? n.toExponential(0).replace("e+", "e") : String(n));
    return `${f(k.min)} to ${f(k.max)}`;
  }

  function render() {
    const d = DATA[file];
    $("#cfg-where").innerHTML = whereText(d);
    $$("#cfg-files button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.f === file)));
    const q = query.trim().toLowerCase();
    let html = "", shown = 0, total = 0, changed = 0;
    const toc = [];
    for (const s of d.sections) {
      const keys = s.keys.filter((k) => {
        total++;
        if (isChanged(s, k)) changed++;
        if (changedOnly && !isChanged(s, k)) return false;
        return !q || (k.key + " " + human(k.key) + " " + k.about + " " + s.name).toLowerCase().includes(q);
      });
      if (!keys.length) continue;
      shown += keys.length;
      const sid = "sec-" + (s.name || "general").replace(/\./g, "-");
      const nChanged = s.keys.filter((k) => isChanged(s, k)).length;
      toc.push(`<a href="#${sid}" data-sec="${sid}">${esc(secTitle(s.name))}${nChanged ? ` <b>${nChanged}</b>` : ""}</a>`);
      const perms = s.keys.every((k) => k.type === "choice" && k.choices.join() === "EVERYONE,OP,DISABLED");
      html += `<section class="cfg-sec${perms ? " perms" : ""}" id="${sid}"><header><h2>${esc(secTitle(s.name))}</h2>${s.about ? `<p>${esc(s.about)}</p>` : ""}${perms ? `<p class="setall">Set every command here to <button data-all="${esc(s.name)}" data-v="EVERYONE">Everyone</button> <button data-all="${esc(s.name)}" data-v="OP">Ops</button> <button data-all="${esc(s.name)}" data-v="DISABLED">Off</button></p>` : ""}</header>`;
      for (const k of keys) {
        const name = id(s, k), ch = isChanged(s, k);
        if (perms) {
          html += `<div class="row cmdrow${ch ? " changed" : ""}"><span class="key" id="l-${esc(name)}"><code>/${esc(k.key)}</code></span>${control(s, k)}<button class="reset" data-reset="${esc(name)}" ${ch ? "" : "hidden"}>Reset</button></div>`;
          continue;
        }
        const r = rangeText(k);
        html += `<div class="row${ch ? " changed" : ""}">
          <div class="label"><span class="key" id="l-${esc(name)}">${esc(human(k.key))}</span> <code class="raw">${esc(k.key)}</code>
          ${k.about ? `<p>${esc(k.about)}</p>` : ""}
          <p class="meta">Default ${esc(showDefault(k))}${r ? `. Allowed ${r}` : ""}. <button class="reset" data-reset="${esc(name)}" ${ch ? "" : "hidden"}>Reset to default</button></p>
          <p class="err" id="e-${esc(name)}" hidden></p></div>
          <div class="ctl">${control(s, k)}</div></div>`;
      }
      html += "</section>";
    }
    $("#cfg-form").innerHTML = html || `<p class="empty">${changedOnly && !changed ? "Nothing changed yet. Every setting is at its default." : `No settings match "${esc(query)}".`}</p>`;
    $("#cfg-toc").innerHTML = toc.join("");
    $("#cfg-count").textContent = `${changed} of ${total} settings changed${q || changedOnly ? `, ${shown} shown` : ""}.`;
    renderOut();
  }
  function renderOut() {
    $("#cfg-preview").innerHTML = previewHTML();
    const c = checks();
    $("#cfg-checks").innerHTML = c.map((t) => `<li>${esc(t)}</li>`).join("");
    $("#cfg-checks").hidden = !c.length;
    store.set("vp-cfg-" + file, values);
  }
  function refreshRow(name) {
    // keep focus where it is: update only the bits of the row that show state
    const [s, k] = find(name);
    const ch = isChanged(s, k);
    $$(`[data-k="${CSS.escape(name)}"]`).forEach((el) => {
      const row = el.closest(".row");
      if (row) { row.classList.toggle("changed", ch); const r = $(".reset", row); if (r) r.hidden = !ch; }
    });
    let n = 0, t = 0;
    for (const s2 of DATA[file].sections) for (const k2 of s2.keys) { t++; if (isChanged(s2, k2)) n++; }
    $("#cfg-count").textContent = `${n} of ${t} settings changed.`;
    renderOut();
  }
  function find(name) {
    for (const s of DATA[file].sections) for (const k of s.keys) if (id(s, k) === name) return [s, k];
    return [];
  }
  function set(name, v) {
    const [s, k] = find(name);
    if (!k) return;
    if (same(v, k.default)) delete values[name]; else values[name] = v;
  }

  // ------------------------------------------------------------------ reading a file someone already has
  function importToml(text) {
    let sec = "", n = 0;
    const unknown = [];
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const h = line.match(/^\[(.+)\]$/);
      if (h) { sec = h[1].trim(); continue; }
      const m = line.match(/^"?([A-Za-z0-9_.]+)"?\s*=\s*(.+?)\s*(#.*)?$/);
      if (!m) continue;
      const name = (sec ? sec + "." : "") + m[1];
      const [, k] = find(name);
      if (!k) { unknown.push(name); continue; }
      let v = m[2];
      try {
        if (k.type === "bool") v = v === "true";
        else if (k.type === "int" || k.type === "float") v = Number(v);
        else if (k.type === "list") v = JSON.parse(v.replace(/'/g, '"'));
        else v = v.startsWith('"') || v.startsWith("'") ? JSON.parse(v.replace(/^'(.*)'$/, '"$1"')) : v;
      } catch { continue; }
      if ((k.type === "int" || k.type === "float") && Number.isNaN(v)) continue;
      set(name, v);
      n++;
    }
    render();
    const msg = n ? `Loaded ${n} settings${unknown.length ? `. Skipped ${unknown.length} this version doesn't have: ${unknown.slice(0, 4).join(", ")}${unknown.length > 4 ? "…" : ""}` : ""}.` : "No settings from this file were found. Check you picked the right file above.";
    window.vpToast ? window.vpToast(n ? `Loaded ${n} settings` : "Nothing loaded") : 0;
    $("#cfg-note").textContent = msg;
  }

  // ------------------------------------------------------------------ events
  function bind() {
    $("#cfg-files").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-f]");
      if (!b) return;
      file = b.dataset.f;
      values = store.get("vp-cfg-" + file) || {};
      $("#cfg-note").textContent = "";
      render();
    });
    $("#cfg-q").addEventListener("input", (e) => { query = e.target.value; render(); });
    $("#cfg-changed").addEventListener("change", (e) => { changedOnly = e.target.checked; render(); });
    const form = $("#cfg-form");
    form.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.matches(".mc-toggle")) {
        const on = t.getAttribute("aria-checked") !== "true";
        t.setAttribute("aria-checked", String(on)); t.firstElementChild.textContent = on ? "On" : "Off";
        set(t.dataset.k, on); refreshRow(t.dataset.k);
      } else if (t.matches('[role="radio"][data-k]')) {
        $$(`[data-k="${CSS.escape(t.dataset.k)}"][role="radio"]`).forEach((x) => x.setAttribute("aria-checked", String(x === t)));
        set(t.dataset.k, t.dataset.v); refreshRow(t.dataset.k);
      } else if (t.dataset.reset) {
        delete values[t.dataset.reset]; render();
        const el = $(`[data-k="${CSS.escape(t.dataset.reset)}"]`); if (el) el.focus();
      } else if (t.dataset.rm != null) {
        const [s, k] = find(t.dataset.k), list = [...val(s, k)];
        list.splice(+t.dataset.rm, 1); set(t.dataset.k, list); render();
      } else if (t.dataset.all != null) {
        const s = DATA[file].sections.find((x) => x.name === t.dataset.all);
        s.keys.forEach((k) => set(id(s, k), t.dataset.v)); render();
      }
    });
    form.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.num != null) {
        const [, k] = find(t.dataset.k), n = Number(t.value), err = $(`#e-${CSS.escape(t.dataset.k)}`);
        const bad = t.value === "" || Number.isNaN(n) || (k.min != null && n < k.min) || (k.max != null && n > k.max) || (k.type === "int" && !Number.isInteger(n));
        if (err) { err.hidden = !bad; err.textContent = bad ? `Use ${k.type === "int" ? "a whole number" : "a number"}${k.min != null ? ` from ${rangeText(k)}` : ""}. The file keeps the last good value.` : ""; }
        t.classList.toggle("bad", bad);
        if (bad) return;
        $$(`[data-k="${CSS.escape(t.dataset.k)}"][data-num]`).forEach((x) => { if (x !== t) x.value = t.type === "range" ? fmtNum(k, n) : n; });
        if (t.type === "range") { const e2 = $(`#e-${CSS.escape(t.dataset.k)}`); if (e2) e2.hidden = true; $(`input.num[data-k="${CSS.escape(t.dataset.k)}"]`)?.classList.remove("bad"); }
        set(t.dataset.k, n); refreshRow(t.dataset.k);
      } else if (t.dataset.str != null) { set(t.dataset.k, t.value); refreshRow(t.dataset.k); }
    });
    form.addEventListener("keydown", (e) => {
      const t = e.target;
      if (t.dataset.add != null && e.key === "Enter" && t.value.trim()) {
        e.preventDefault();
        const [s, k] = find(t.dataset.k);
        set(t.dataset.k, [...val(s, k), t.value.trim()]);
        render();
        $(`[data-add][data-k="${CSS.escape(t.dataset.k)}"]`).focus();
      }
    });
    $("#cfg-toc").addEventListener("click", (e) => {
      const a = e.target.closest("a[data-sec]");
      if (!a) return;
      e.preventDefault();
      document.getElementById(a.dataset.sec)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
    $("#cfg-copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(toml(false)); window.vpToast?.("Copied the file"); }
      catch { const r = document.createRange(); r.selectNodeContents($("#cfg-preview")); getSelection().removeAllRanges(); getSelection().addRange(r); window.vpToast?.("Press Ctrl+C to copy"); }
    });
    $("#cfg-download").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([toml(false)], { type: "text/plain" }));
      a.download = DATA[file].file.split("/").pop();
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      window.vpToast?.("Downloaded " + a.download);
    });
    $("#cfg-share").addEventListener("click", async () => {
      if (!Object.keys(values).length) { window.vpToast?.("Change a setting first"); return; }
      const data = btoa(unescape(encodeURIComponent(JSON.stringify({ f: file, v: values })))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      const url = `${location.origin}/config?share=${data}`;
      try { await navigator.clipboard.writeText(url); window.vpToast?.("Link copied. It opens the editor with your changes"); }
      catch { prompt("Copy this link", url); }
    });
    $("#cfg-reset").addEventListener("click", () => {
      if (!Object.keys(values).length) { window.vpToast?.("Already at the defaults"); return; }
      values = {}; render(); window.vpToast?.("Back to the defaults");
    });
    $("#cfg-import").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const name = f.name.replace(/\.toml$/, "");
      if (FILES.includes(name) && name !== file) { file = name; values = store.get("vp-cfg-" + file) || {}; }
      importToml(await f.text());
      e.target.value = "";
    });
    $("#cfg-paste").addEventListener("click", () => {
      const box = $("#cfg-pastebox");
      box.hidden = !box.hidden;
      if (!box.hidden) $("textarea", box).focus();
    });
    $("#cfg-paste-go").addEventListener("click", () => { importToml($("#cfg-pastebox textarea").value); $("#cfg-pastebox").hidden = true; $("#cfg-pastebox textarea").value = ""; });
  }

  // shared with scripts/prerender.mjs, which builds the same tabs into the page so nothing moves when this loads
  function fileTab(f, d) { return `<button role="tab" data-f="${f}" aria-selected="${f === "townhall-common"}"><img src="/assets/tex/${d.mod.toLowerCase()}/logo.png" alt="" width="22" height="22"><span>${d.file.split("/").pop()}</span></button>`; }
  function whereText(d) { return `<b>${esc(d.mod)}</b>: put this file at <code>${esc(d.file)}</code>. ${esc(d.about)}`; }
  window.vpConfigParts = { FILES, fileTab, whereText };

  // a shared link: /config?share=<the changed settings>
  function loadShared() {
    const raw = new URLSearchParams(location.search).get("share");
    if (!raw) return;
    try {
      const { f, v } = JSON.parse(decodeURIComponent(escape(atob(raw.replace(/-/g, "+").replace(/_/g, "/")))));
      if (!FILES.includes(f) || typeof v !== "object") throw 0;
      file = f; values = {};
      for (const [k, x] of Object.entries(v)) { const [, key] = find(k); if (key && typeof x === typeof key.default) values[k] = x; }
      $("#cfg-note").textContent = `Opened from a shared link: ${Object.keys(values).length} changed ${Object.keys(values).length === 1 ? "setting" : "settings"} in ${DATA[f].file.split("/").pop()}. Your own saved changes to this file were replaced.`;
    } catch { $("#cfg-note").textContent = "That shared link is damaged, so nothing was loaded."; }
    history.replaceState(null, "", "/config");
  }

  let started = false;
  window.vpConfigEditor = async function open(anchor) {
    if (!started) {
      started = true;
      try {
        DATA = await (await fetch("/assets/data/configs.json")).json();
      } catch {
        $("#cfg-form").innerHTML = '<p class="empty">The settings list didn\'t load. Refresh the page to try again.</p>';
        started = false;
        return;
      }
      $("#cfg-files").innerHTML = FILES.map((f) => fileTab(f, DATA[f])).join("");
      values = store.get("vp-cfg-" + file) || {};
      bind();
      loadShared();
      render();
    }
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  };
  window.vpConfigEditor.text = (f) => { const keep = file; if (f) file = f; const t = toml(false); file = keep; return t; };
})();
