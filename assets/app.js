/* voidpulse site: the command finder, screenshots, search and the guide reader. No build step. */
(() => {
  const { GUIDES, CMDS, SHOTS } = window.VP;
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  window.vpToast = (t) => toast(t);
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  // ------------------------------------------------------------------ command finder
  let modFilter = "all";
  function renderCmds() {
    const q = $("#cmd-q").value.toLowerCase().trim();
    const words = q.split(/\s+/).filter(Boolean);
    const list = CMDS.filter(([mod, c, w]) => (modFilter === "all" || mod === modFilter) && words.every((x) => (c + " " + w).toLowerCase().includes(x)));
    $("#cmd-count").textContent = list.length === CMDS.length ? `${list.length} commands` : list.length ? `${list.length} of ${CMDS.length} commands` : `Nothing matches "${q}". Try a shorter word, like "tp" or "shop".`;
    $("#cmds").innerHTML = list.map(VP.cmdHTML).join("");
    $$(".cmd").forEach((b) => b.addEventListener("click", () => {
      const text = b.dataset.c;
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast(`Copied ${text}`), () => toast(text));
    }));
  }
  function initCmds() {
    $("#cmd-q").addEventListener("input", renderCmds);
    $$("#view-commands [data-mod]").forEach((b) => b.addEventListener("click", () => {
      modFilter = b.dataset.mod;
      $$("#view-commands [data-mod]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      renderCmds();
    }));
    renderCmds();
  }

  // ------------------------------------------------------------------ the guide reader
  const cache = {};
  async function showDoc(mod, page, anchor) {
    const key = mod + "/" + page, paper = $("#paper");
    $("#side").innerHTML = VP.sideHTML(mod, page);
    if (paper.dataset.route !== key) {
      // pages built by scripts/prerender.mjs already hold their guide; others are fetched and built the same way
      // load the page scripts/prerender.mjs built (same content, image sizes and date); fall back to the Markdown file
      paper.innerHTML = `<p class="loading">Opening ${esc(VP.pageTitle(mod, page))}…</p>`;
      try {
        if (!cache[key]) {
          try {
            const r = await fetch(VP.guidePath(mod, page));
            if (!r.ok) throw new Error(r.status);
            const built = new DOMParser().parseFromString(await r.text(), "text/html").querySelector("#paper");
            if (!built || built.dataset.route !== key) throw new Error("not built");
            cache[key] = built.innerHTML;
          } catch {
            const r = await fetch("/" + VP.guideFile(mod, page));
            if (!r.ok) throw new Error(r.status);
            cache[key] = VP.finishGuideHTML(marked.parse(VP.cleanMarkdown(await r.text())), mod, page);
          }
        }
      } catch (e) {
        paper.innerHTML = `<h1>That page didn't load</h1><p>Check your connection and try again, or read it on <a href="${VP.SITE.repo}/blob/main/${VP.guideFile(mod, page)}">GitHub</a>.</p>`;
        return;
      }
      if (shownPath !== "/" + key.replace(/\/index$/, "")) return;   // the reader moved on while this loaded
      paper.innerHTML = cache[key];
      paper.dataset.route = key;
    }
    $("#side").innerHTML = VP.sideHTML(mod, page, VP.sectionsOf(paper.innerHTML));
    addCopyButtons(paper);
    document.title = VP.docTitle(mod, page, $("h1", paper)?.textContent || GUIDES[mod][0]);
    jumpTo(anchor);
  }
  function addCopyButtons(root) {
    $$("pre", root).forEach((pre) => {
      if (pre.querySelector(".copy")) return;
      const b = document.createElement("button");
      b.className = "copy"; b.type = "button"; b.textContent = "Copy";
      b.addEventListener("click", async () => {
        const text = pre.querySelector("code")?.innerText ?? pre.innerText;
        try { await navigator.clipboard.writeText(text.replace(/\n$/, "")); b.textContent = "Copied"; }
        catch { b.textContent = "Select and copy"; }
        setTimeout(() => (b.textContent = "Copy"), 1600);
      });
      pre.appendChild(b);
    });
  }
  function jumpTo(anchor) {
    if (anchor) { const t = document.getElementById(anchor); if (t) { t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); return; } }
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------------ routing: real addresses, like /townhall/crates
  const VIEWS = ["home", "commands", "config", "screens", "docs", "missing"];
  const TITLES = { commands: "Find a command", screens: "Screenshots", config: "Config editor" };
  let shownPath = null;
  function pathParts() { return location.pathname.replace(/\.html$/, "").replace(/\/index$/, "").split("/").filter(Boolean); }
  function isRoute(url) {
    const parts = url.pathname.replace(/\.html$/, "").replace(/\/index$/, "").split("/").filter(Boolean);
    if (!parts.length) return true;
    if (parts.length === 1 && TITLES[parts[0]]) return true;
    return !!GUIDES[parts[0]] && parts.length <= 2 && (!parts[1] || GUIDES[parts[0]][1].some((p) => p[0] === parts[1]));
  }
  function route() {
    const parts = pathParts(), anchor = decodeURIComponent(location.hash.slice(1));
    const path = "/" + parts.join("/");
    if (path === shownPath) { if (anchor) jumpTo(anchor); return; }   // same page, just a #section link
    shownPath = path;
    let view = "home";
    if (!isRoute(location)) view = "missing";
    else if (TITLES[parts[0]]) view = parts[0];
    else if (GUIDES[parts[0]]) view = "docs";
    VIEWS.forEach((v) => ($(`#view-${v}`).hidden = v !== view));
    window.vpStartView(view);
    $("#cfg-phonebar").hidden = view !== "config";
    closeMenu();
    $$(".links a").forEach((a) => {
      if (a.getAttribute("href").slice(1) === (parts[0] || "")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (view === "docs") {
      const page = parts[1] && GUIDES[parts[0]][1].some((p) => p[0] === parts[1]) ? parts[1] : "index";
      showDoc(parts[0], page, anchor);
      return;
    }
    document.title = view === "missing" ? "Page not found: voidpulse" : TITLES[view] ? `${TITLES[view]}: voidpulse` : "voidpulse: guides for Shopfront, Townhall and Charter";
    if (view === "config") window.vpConfigEditor(anchor);
    if (view === "commands") {
      const q = new URLSearchParams(location.search).get("q");
      if (q != null) { $("#cmd-q").value = q; renderCmds(); }
    }
    jumpTo(anchor);
  }
  function go(url, replace) {
    history[replace ? "replaceState" : "pushState"](null, "", url);
    route();
    if (!replace) $("#main").focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("a.trailer[data-yt]");
    if (t && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      const f = document.createElement("iframe");
      f.className = "trailer";
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.dataset.yt)}?autoplay=1&rel=0`;
      f.title = t.getAttribute("aria-label").replace("Play the ", "");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      t.replaceWith(f);
      return;
    }
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !isRoute(url)) return;
    e.preventDefault();
    if (url.pathname === location.pathname && url.search === location.search && url.hash) {
      history.pushState(null, "", url.hash);
      jumpTo(decodeURIComponent(url.hash.slice(1)));
      return;
    }
    go(url.pathname + url.search + url.hash);
  });
  addEventListener("popstate", route);
  window.vpGo = go;
  // old links used #/page~section; send them to the real address
  if (location.hash.startsWith("#/")) {
    const [p, a] = decodeURIComponent(location.hash.slice(2)).split("~");
    history.replaceState(null, "", "/" + p + (a ? "#" + a : ""));
  }

  // ------------------------------------------------------------------ screenshots
  let shotFilter = "all", shotList = [], shotAt = 0;
  function renderShots() {
    shotList = SHOTS.filter((s) => shotFilter === "all" || s[0] === shotFilter);
    $("#shots").innerHTML = shotList.map(VP.shotHTML).join("");
  }
  function showShot(i) {
    shotAt = (i + shotList.length) % shotList.length;
    const s = shotList[shotAt];
    $("#lb-img").src = "/images/" + s[1];
    $("#lb-img").alt = s[2];
    $("#lb-cap").innerHTML = `<b>${esc(s[2])}</b> ${esc(s[3])} <span>${s[0]}</span>`;
  }
  function initShots() {
    renderShots();
    $$("[data-shots]").forEach((b) => b.addEventListener("click", () => {
      shotFilter = b.dataset.shots;
      $$("[data-shots]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      renderShots();
    }));
    const lb = $("#lightbox");
    $("#shots").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { showShot(+b.dataset.i); lb.showModal(); } });
    $("#lb-prev").addEventListener("click", () => showShot(shotAt - 1));
    $("#lb-next").addEventListener("click", () => showShot(shotAt + 1));
    $("#lb-close").addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") showShot(shotAt - 1); if (e.key === "ArrowRight") showShot(shotAt + 1); });
  }

  // ------------------------------------------------------------------ search across every guide and command
  let INDEX = null, hits = [], hitAt = 0;
  async function loadIndex() {
    if (INDEX) return INDEX;
    try { INDEX = await (await fetch("/assets/data/search.json")).json(); } catch { INDEX = []; }
    return INDEX;
  }
  function snippet(text, words) {
    const low = text.toLowerCase();
    let at = Math.min(...words.map((w) => { const i = low.indexOf(w); return i < 0 ? Infinity : i; }));
    if (!isFinite(at)) at = 0;
    const start = Math.max(0, at - 50);
    let s = (start ? "…" : "") + text.slice(start, start + 150) + (text.length > start + 150 ? "…" : "");
    s = esc(s);
    for (const w of words) s = s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), (m) => `<mark>${m}</mark>`);
    return s;
  }
  function runSearch() {
    const q = $("#search-q").value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
    const out = $("#search-results"), hint = $("#search-hint");
    if (!words.length) { out.innerHTML = ""; hint.hidden = false; hint.textContent = 'Try "vote party", "rent", "/tpa" or "luckperms".'; hits = []; return; }
    const scored = [];
    for (const e of INDEX || []) {
      const hay = (e.h + " " + e.t + " " + e.x).toLowerCase();
      if (!words.every((w) => hay.includes(w))) continue;
      let score = 0;
      for (const w of words) score += (e.h.toLowerCase().includes(w) ? 8 : 0) + (e.t.toLowerCase().includes(w) ? 3 : 0) + Math.min(5, e.x.toLowerCase().split(w).length - 1);
      scored.push([score, { href: VP.guidePath(e.m, e.p) + (e.a ? "#" + e.a : ""), title: e.h === e.t ? e.t : `${e.h}`, where: `${GUIDES[e.m][0]}: ${e.t}`, text: snippet(e.x, words) }]);
    }
    for (const [mod, c, w] of CMDS) {
      const hay = (c + " " + w).toLowerCase();
      if (!words.every((x) => hay.includes(x))) continue;
      scored.push([words.reduce((a, x) => a + (c.toLowerCase().includes(x) ? 9 : 2), 0), { href: `/commands?q=${encodeURIComponent(c.split(" ")[0])}`, title: c, where: `${mod} command`, text: esc(w), code: true }]);
    }
    hits = scored.sort((a, b) => b[0] - a[0]).slice(0, 14).map((s) => s[1]);
    hitAt = 0;
    hint.hidden = !!hits.length;
    hint.textContent = hits.length ? "" : `Nothing found for "${q}". Try fewer or shorter words.`;
    out.innerHTML = hits.map((h, i) => `<li role="option" id="hit-${i}" aria-selected="${i === 0}"><a href="${h.href}"><span class="where">${esc(h.where)}</span><b>${h.code ? `<code>${esc(h.title)}</code>` : esc(h.title)}</b><span class="text">${h.text}</span></a></li>`).join("");
    $("#search-q").setAttribute("aria-activedescendant", hits.length ? "hit-0" : "");
  }
  function moveHit(d) {
    if (!hits.length) return;
    hitAt = (hitAt + d + hits.length) % hits.length;
    $$("#search-results li").forEach((li, i) => li.setAttribute("aria-selected", String(i === hitAt)));
    $(`#hit-${hitAt}`).scrollIntoView({ block: "nearest" });
    $("#search-q").setAttribute("aria-activedescendant", "hit-" + hitAt);
  }
  async function openSearch() {
    const d = $("#search");
    if (d.open) return;
    d.showModal();
    $("#search-q").select();
    await loadIndex();
    runSearch();
  }
  function initSearch() {
    const d = $("#search");
    $("#search-open").addEventListener("click", openSearch);
    $("#search-q").addEventListener("input", runSearch);
    $("#search-q").addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); moveHit(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveHit(-1); }
      else if (e.key === "Enter" && hits.length) { e.preventDefault(); d.close(); go(hits[hitAt].href); }
    });
    $("#search-results").addEventListener("click", (e) => { if (e.target.closest("a")) d.close(); });
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    document.addEventListener("keydown", (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openSearch(); }
    });
  }

  // ------------------------------------------------------------------ phones: the menu, the guide page list, the config editor's download bar
  function closeMenu() { $("#site-menu").classList.remove("open"); $("#menu-btn").setAttribute("aria-expanded", "false"); }
  function initPhone() {
    const btn = $("#menu-btn"), menu = $("#site-menu");
    btn.addEventListener("click", () => {
      const open = !menu.classList.contains("open");
      menu.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) $("a", menu).focus();
    });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); btn.focus(); } });
    document.addEventListener("click", (e) => { if (menu.classList.contains("open") && !e.target.closest(".bar")) closeMenu(); });
    $("#side").addEventListener("click", (e) => {
      const t = e.target.closest(".side-toggle");
      if (t) { const open = t.getAttribute("aria-expanded") !== "true"; t.setAttribute("aria-expanded", String(open)); $("#side").classList.toggle("open", open); return; }
      if (e.target.closest(".side-list a")) { $("#side").classList.remove("open"); $(".side-toggle")?.setAttribute("aria-expanded", "false"); }
    });
    $("#cfg-download2").addEventListener("click", () => $("#cfg-download").click());
  }

  // ------------------------------------------------------------------ go
  // each view is set up the first time it is shown
  const started = new Set();
  const STARTERS = { commands: [initCmds], screens: [initShots] };
  window.vpStartView = (view) => {
    if (started.has(view)) return;
    started.add(view);
    (STARTERS[view] || []).forEach((f) => f());
  };
  initSearch();
  initPhone();
  route();
})();
