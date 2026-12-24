"use strict";
(() => {
    const { GUIDES, CMDS, SHOTS } = VP;
    // Lookups here are for elements page.html always has, so they're typed as present.
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    /** the element an event happened on */
    const at = (e) => e.target;
    const esc = VP.esc;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let toastTimer;
    // Pops in from the corner like an advancement. The yellow title line is optional.
    function toast(text, title = "") {
        const t = $("#toast");
        $("b", t).textContent = title;
        $("b", t).hidden = !title;
        $("span", t).textContent = text;
        t.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
    }
    $("#toast").addEventListener("click", () => $("#toast").classList.remove("show"));
    window.vpToast = toast;
    async function copy(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        }
        catch {
            return false;
        }
    }
    /* Commands */
    let cmdMod = "all";
    function showCommands() {
        const q = $("#cmd-q").value.toLowerCase().trim();
        const words = q.split(/\s+/).filter(Boolean);
        const list = CMDS.filter(([mod, c, what]) => (cmdMod === "all" || mod === cmdMod) && words.every((w) => `${c} ${what}`.toLowerCase().includes(w)));
        let count = `${list.length} of ${CMDS.length} commands`;
        if (list.length === CMDS.length)
            count = `${list.length} commands`;
        if (!list.length)
            count = `Nothing matches "${q}". A shorter word might, like "tp" or "shop".`;
        $("#cmd-count").textContent = count;
        $("#cmds").innerHTML = list.map((cmd) => VP.cmdHTML(cmd, words)).join("");
    }
    function setUpCommands() {
        $("#cmd-q").addEventListener("input", showCommands);
        const filters = $$("#view-commands [data-mod]");
        for (const b of filters) {
            b.addEventListener("click", () => {
                cmdMod = b.dataset.mod ?? "all";
                filters.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
                showCommands();
            });
        }
        $("#cmds").addEventListener("click", async (e) => {
            const b = at(e).closest(".cmd");
            const c = b?.dataset.c;
            if (c)
                (await copy(c)) ? toast(c, "Copied to clipboard") : toast(c, "Select it to copy");
        });
        showCommands();
    }
    /* Guides */
    const pageCache = {};
    async function loadGuidePage(mod, page) {
        const key = `${mod}/${page}`;
        if (pageCache[key])
            return pageCache[key];
        // Prefer the page tools/build.mjs made (it has image sizes and the date). Fall back to the Markdown.
        try {
            const r = await fetch(VP.guidePath(mod, page));
            if (!r.ok)
                throw r.status;
            const built = new DOMParser().parseFromString(await r.text(), "text/html").querySelector("#paper");
            if (built?.dataset.route !== key)
                throw "not built";
            return (pageCache[key] = built.innerHTML);
        }
        catch {
            const r = await fetch("/" + VP.guideFile(mod, page));
            if (!r.ok)
                throw new Error(String(r.status));
            const html = VP.finishGuideHTML(marked.parse(VP.cleanMarkdown(await r.text())), mod, page);
            return (pageCache[key] = html);
        }
    }
    // Guide pages someone has opened get a tick in the sidebar. Kept in this browser only.
    function markRead(mod, page) {
        let read = [];
        try {
            read = JSON.parse(localStorage.getItem("vp-read") || "[]");
        }
        catch { /* storage off: no ticks */ }
        const key = `${mod}/${page}`;
        if (!read.includes(key)) {
            read.push(key);
            try {
                localStorage.setItem("vp-read", JSON.stringify(read));
            }
            catch { /* fine */ }
        }
        for (const a of $$(".side-list > ul > li > a")) {
            const parts = new URL(a.href).pathname.split("/").filter(Boolean);
            if (read.includes(`${parts[0]}/${parts[1] || "index"}`)) {
                a.classList.add("read");
                a.title = "You've read this page";
            }
        }
    }
    async function showGuide(mod, page, anchor) {
        const key = `${mod}/${page}`;
        const paper = $("#paper");
        $("#side").innerHTML = VP.sideHTML(mod, page);
        if (paper.dataset.route !== key) {
            paper.innerHTML = `<p class="loading">Opening ${esc(VP.pageTitle(mod, page))}…</p>`;
            let html;
            try {
                html = await loadGuidePage(mod, page);
            }
            catch {
                paper.innerHTML = `<h1>That page didn't load</h1><p>Check your connection and try again, or read it <a href="${VP.SITE.repo}/blob/main/${VP.guideFile(mod, page)}">on GitHub</a>.</p>`;
                return;
            }
            if (shownPath !== VP.guidePath(mod, page))
                return; // they clicked somewhere else while it loaded
            paper.innerHTML = html;
            paper.dataset.route = key;
        }
        $("#side").innerHTML = VP.sideHTML(mod, page, VP.sectionsOf(paper.innerHTML));
        markRead(mod, page);
        addCopyButtons(paper);
        const calc = $("#charter-calc", paper);
        if (calc)
            window.vpCalculator(calc);
        document.title = VP.docTitle(mod, page, $("h1", paper)?.textContent || GUIDES[mod][0]);
        scrollToAnchor(anchor);
    }
    // Commands written inline in a guide copy when clicked.
    function markCommands(root) {
        for (const c of $$(":not(pre) > code", root)) {
            if (!/^\/[a-z]/.test(c.textContent ?? ""))
                continue;
            c.classList.add("cmd-copy");
            c.dataset.tip = "Click to copy|" + c.textContent;
        }
    }
    document.addEventListener("click", async (e) => {
        const c = at(e).closest("code.cmd-copy");
        if (!c)
            return;
        const text = c.textContent ?? "";
        (await copy(text)) ? toast(text, "Copied to clipboard") : toast(text, "Select it to copy");
    });
    function addCopyButtons(root) {
        markCommands(root);
        for (const pre of $$("pre", root)) {
            if ($(".copy", pre))
                continue;
            const b = document.createElement("button");
            b.className = "copy";
            b.type = "button";
            b.textContent = "Copy";
            b.addEventListener("click", async () => {
                const text = ($("code", pre) || pre).innerText.replace(/\n$/, "");
                b.textContent = (await copy(text)) ? "Copied" : "Select and copy";
                setTimeout(() => (b.textContent = "Copy"), 1600);
            });
            pre.append(b);
        }
    }
    function scrollToAnchor(anchor) {
        const target = anchor && document.getElementById(anchor);
        if (target)
            target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        else
            window.scrollTo(0, 0);
    }
    function playTrailer(link) {
        const f = document.createElement("iframe");
        f.className = "trailer";
        f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.yt ?? "")}?autoplay=1&rel=0`;
        f.title = (link.getAttribute("aria-label") ?? "").replace(/^Play the /, "");
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        link.replaceWith(f);
    }
    /* Pages and addresses. Every view lives in this one document; the address decides which one shows. */
    const PAGES = { commands: "Find a command", screens: "Screenshots", config: "Config editor", updates: "Updates", servers: "Servers and modpacks", rewards: "Reward files", setup: "Server setup", permissions: "Permission nodes", blocks: "Shopfront blocks" };
    const VIEWS = ["home", "commands", "config", "screens", "updates", "servers", "rewards", "setup", "permissions", "blocks", "docs", "missing"];
    let shownPath = null;
    const partsOf = (pathname) => pathname.replace(/\.html$/, "").replace(/\/index$/, "").split("/").filter(Boolean);
    function isOurs(url) {
        const [top, sub, ...rest] = partsOf(url.pathname);
        if (!top)
            return true;
        if (PAGES[top])
            return !sub;
        if (!GUIDES[top] || rest.length)
            return false;
        return !sub || GUIDES[top][1].some(([p]) => p === sub);
    }
    let shownOnce = false;
    function route() {
        const parts = partsOf(location.pathname);
        const anchor = decodeURIComponent(location.hash.slice(1));
        const path = "/" + parts.join("/");
        if (path === shownPath) {
            if (anchor)
                scrollToAnchor(anchor);
            return;
        }
        shownPath = path;
        const [top, sub] = parts;
        let view = "home";
        if (!isOurs(location))
            view = "missing";
        else if (PAGES[top])
            view = top;
        else if (GUIDES[top])
            view = "docs";
        for (const v of VIEWS)
            $(`#view-${v}`).hidden = v !== view;
        // a short stepped fade when the page changes (not on the first load)
        if (shownOnce && !reducedMotion) {
            const el = $(`#view-${view}`);
            el.classList.remove("enter");
            void el.offsetWidth;
            el.classList.add("enter");
        }
        shownOnce = true;
        $("#cfg-phonebar").hidden = view !== "config";
        setUp(view);
        closeMenu();
        // the Guides and Tools buttons show which group the open page belongs to
        const costs = top === "charter" && sub === "costs";
        $('.dd[data-dd="guides"] .dd-btn').classList.toggle("here", view === "docs" && !costs);
        $('.dd[data-dd="tools"] .dd-btn').classList.toggle("here", ["commands", "config", "screens", "rewards", "setup", "permissions", "blocks"].includes(view) || costs);
        closeDropdowns();
        for (const a of $$(".links a")) {
            if (a.getAttribute("href") === "/" + (top || ""))
                a.setAttribute("aria-current", "page");
            else
                a.removeAttribute("aria-current");
        }
        if (view === "docs")
            return showGuide(top, sub || "index", anchor);
        if (view === "missing")
            document.title = "Page not found: voidpulse";
        else if (PAGES[view])
            document.title = `${PAGES[view]}: voidpulse`;
        else
            document.title = "voidpulse: guides for Shopfront, Townhall, Charter and Void Sovereign";
        if (view === "config")
            window.vpConfigEditor(anchor);
        if (view === "rewards")
            window.vpRewards();
        if (view === "setup")
            window.vpSetup();
        if (view === "permissions")
            window.vpPermissions();
        if (view === "blocks")
            window.vpBlocks();
        if (view === "updates")
            window.vpSince();
        if (view === "commands") {
            const q = new URLSearchParams(location.search).get("q");
            if (q != null) {
                $("#cmd-q").value = q;
                showCommands();
            }
        }
        scrollToAnchor(anchor);
    }
    let moves = 0; // pages opened inside the site, so Respawn knows whether "back" stays here
    function go(url, replace = false) {
        if (!replace)
            moves++;
        history[replace ? "replaceState" : "pushState"](null, "", url);
        route();
        if (!replace)
            $("#main").focus({ preventScroll: true });
    }
    window.vpGo = go;
    document.addEventListener("click", (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented)
            return;
        const trailer = at(e).closest("a.trailer[data-yt]");
        if (trailer) {
            e.preventDefault();
            return playTrailer(trailer);
        }
        const a = at(e).closest("a[href]");
        if (!a || a.target || a.hasAttribute("download"))
            return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || !isOurs(url))
            return;
        e.preventDefault();
        if (url.pathname === location.pathname && url.search === location.search && url.hash) {
            history.pushState(null, "", url.hash);
            scrollToAnchor(decodeURIComponent(url.hash.slice(1)));
        }
        else {
            go(url.pathname + url.search + url.hash);
        }
    });
    addEventListener("popstate", route);
    // The first version of the site used #/page~section addresses, and people still have those bookmarked.
    if (location.hash.startsWith("#/")) {
        const [page, section] = decodeURIComponent(location.hash.slice(2)).split("~");
        history.replaceState(null, "", "/" + page + (section ? "#" + section : ""));
    }
    /* Screenshots */
    let shotMod = "all", shotAt = 0;
    let shots = [];
    function showShots() {
        shots = SHOTS.filter(([mod]) => shotMod === "all" || mod === shotMod);
        $("#shots").innerHTML = shots.map(VP.shotHTML).join("");
    }
    function openShot(i) {
        shotAt = (i + shots.length) % shots.length;
        const [mod, file, name, about] = shots[shotAt];
        const img = $("#lb-img");
        img.src = "/images/" + file;
        img.alt = name;
        $("#lb-cap").innerHTML = `<b>${esc(name)}</b> ${esc(about)} <span>${mod}</span>`;
    }
    function setUpScreens() {
        showShots();
        const filters = $$("[data-shots]");
        for (const b of filters) {
            b.addEventListener("click", () => {
                shotMod = b.dataset.shots ?? "all";
                filters.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
                showShots();
            });
        }
        const box = $("#lightbox");
        $("#shots").addEventListener("click", (e) => {
            const b = at(e).closest("button[data-i]");
            if (!b)
                return;
            openShot(Number(b.dataset.i));
            box.showModal();
        });
        $("#lb-prev").addEventListener("click", () => openShot(shotAt - 1));
        $("#lb-next").addEventListener("click", () => openShot(shotAt + 1));
        $("#lb-close").addEventListener("click", () => box.close());
        box.addEventListener("click", (e) => e.target === box && box.close());
        box.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft")
                openShot(shotAt - 1);
            if (e.key === "ArrowRight")
                openShot(shotAt + 1);
        });
    }
    /* Updates */
    async function setUpUpdates() {
        const box = $("#releases");
        if (!box.children.length) {
            try {
                const list = await (await fetch("/assets/data/releases.json")).json();
                box.innerHTML = list.map(VP.releaseHTML).join("");
            }
            catch {
                box.innerHTML = '<p class="empty">The list of updates didn\'t load. Try again in a moment.</p>';
            }
        }
        const filters = $$("[data-rel]");
        for (const b of filters) {
            b.addEventListener("click", () => {
                filters.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
                for (const r of $$(".release", box))
                    r.hidden = b.dataset.rel !== "all" && r.dataset.mod !== b.dataset.rel;
            });
        }
    }
    /* Servers and modpacks */
    let listKind = "all";
    function showListings() {
        const list = VP.LISTINGS.map((l, i) => [l, i]).filter(([l]) => listKind === "all" || l.kind === listKind);
        $("#listings").innerHTML = list.length
            ? list.map(([l, i]) => VP.listingHTML(l, i)).join("")
            : `<p class="empty">No ${listKind === "server" ? "servers" : "modpacks"} listed yet. Yours could be the first.</p>`;
        for (const el of $$("[data-address]", $("#listings")))
            checkServer(el);
    }
    const statusCache = new Map();
    async function checkServer(el) {
        const address = el.dataset.address ?? "";
        if (!statusCache.has(address)) {
            statusCache.set(address, fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(address)}`)
                .then((r) => (r.ok ? r.json() : null))
                .catch(() => null));
        }
        const st = await statusCache.get(address);
        el.classList.remove("on", "off");
        if (!st) {
            el.textContent = "Status unknown";
            return;
        }
        el.classList.add(st.online ? "on" : "off");
        el.textContent = st.online
            ? `Online${st.players ? `, ${st.players.online} of ${st.players.max} players` : ""}`
            : "Offline right now";
    }
    // The home page's "Where to play" cards are in the built page already; they only need their status.
    function homeServers() {
        const box = $("#home-servers");
        if (!box.children.length) {
            box.innerHTML = VP.LISTINGS.map((l, i) => [l, i]).filter(([l]) => l.kind === "server").slice(0, 3).map(([l, i]) => VP.listingHTML(l, i)).join("");
        }
        box.closest(".play").hidden = !box.children.length;
        for (const el of $$("[data-address]", box))
            checkServer(el);
    }
    function setUpServers() {
        showListings();
        const filters = $$("[data-list]");
        for (const b of filters) {
            b.addEventListener("click", () => {
                listKind = b.dataset.list ?? "all";
                filters.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
                showListings();
            });
        }
    }
    let index = null, hits = [], hitAt = 0;
    async function loadIndex() {
        try {
            index ??= await (await fetch("/assets/data/search.json")).json();
        }
        catch {
            index = [];
        }
    }
    /* Typos: a word that appears nowhere is swapped for the nearest word that does */
    let corpus = "", vocab = null;
    function buildVocab() {
        const all = [...(index ?? []).map((e) => `${e.h} ${e.t} ${e.x}`), ...CMDS.map(([, c, what]) => `${c} ${what}`)].join(" ").toLowerCase();
        corpus = all;
        vocab = new Map();
        for (const w of all.match(/[a-z][a-z0-9'-]{2,}/g) ?? [])
            vocab.set(w, (vocab.get(w) ?? 0) + 1);
    }
    // Edit distance where swapping two neighbouring letters counts as one mistake ("seige" is one away from "siege").
    function distance(a, b, max) {
        if (Math.abs(a.length - b.length) > max)
            return max + 1;
        const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
        for (let j = 1; j <= b.length; j++)
            d[0][j] = j;
        for (let i = 1; i <= a.length; i++) {
            let best = Infinity;
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
                if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
                    d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
                best = Math.min(best, d[i][j]);
            }
            if (best > max)
                return max + 1;
        }
        return d[a.length][b.length];
    }
    function fixTypos(words) {
        if (!vocab)
            buildVocab();
        let changed = false;
        const fixed = words.map((w) => {
            if (w.length < 3 || corpus.includes(w))
                return w;
            const max = w.length <= 4 ? 1 : 2;
            let best = "", bestD = max + 1, bestLonger = false, bestN = 0;
            for (const [v, n] of vocab) {
                const d = distance(w, v, max);
                if (d > max)
                    continue;
                // on a tie, a word at least as long wins (people drop letters more than they add them), then the commoner one
                const longer = v.length >= w.length;
                if (d < bestD || (d === bestD && (longer && !bestLonger || longer === bestLonger && n > bestN))) {
                    best = v;
                    bestD = d;
                    bestLonger = longer;
                    bestN = n;
                }
            }
            if (!best)
                return w;
            changed = true;
            return best;
        });
        return { fixed, changed };
    }
    function snippet(text, words) {
        const low = text.toLowerCase();
        const first = Math.min(...words.map((w) => low.indexOf(w)).filter((i) => i >= 0));
        const start = Math.max(0, (isFinite(first) ? first : 0) - 50);
        let s = esc((start ? "…" : "") + text.slice(start, start + 150) + (text.length > start + 150 ? "…" : ""));
        for (const w of words)
            s = s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), (m) => `<mark>${m}</mark>`);
        return s;
    }
    function search() {
        const q = $("#search-q").value.trim().toLowerCase();
        const typed = q.split(/\s+/).filter(Boolean);
        const { fixed: words, changed } = index ? fixTypos(typed) : { fixed: typed, changed: false };
        const out = $("#search-results");
        const hint = $("#search-hint");
        if (!words.length) {
            out.innerHTML = "";
            hint.hidden = false;
            hint.innerHTML = `<span class="try">Try ${TRIES.map((t) => `<button type="button" data-try="${esc(t)}">${esc(t)}</button>`).join(" ")}</span>
<span class="keys"><kbd>↑</kbd><kbd>↓</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close</span>`;
            hits = [];
            return;
        }
        const found = [];
        for (const e of index || []) {
            const head = e.h.toLowerCase(), title = e.t.toLowerCase(), body = e.x.toLowerCase();
            if (!words.every((w) => `${head} ${title} ${body}`.includes(w)))
                continue;
            let score = 0;
            for (const w of words)
                score += (head.includes(w) ? 8 : 0) + (title.includes(w) ? 3 : 0) + Math.min(5, body.split(w).length - 1);
            found.push({ score, href: VP.guidePath(e.m, e.p) + (e.a ? "#" + e.a : ""), title: esc(e.h), where: `${VP.slotHTML(e.m)}${esc(GUIDES[e.m][0])}: ${esc(e.t)}`, text: snippet(e.x, words) });
        }
        for (const [mod, c, what] of CMDS) {
            if (!words.every((w) => `${c} ${what}`.toLowerCase().includes(w)))
                continue;
            const score = words.reduce((n, w) => n + (c.toLowerCase().includes(w) ? 9 : 2), 0);
            found.push({ score, href: `/commands?q=${encodeURIComponent(c.split(" ")[0])}`, title: `<code>${esc(c)}</code>`, where: `${VP.slotHTML(mod)}${mod} command`, text: esc(what) });
        }
        hits = found.sort((a, b) => b.score - a.score).slice(0, 14);
        hitAt = 0;
        hint.hidden = hits.length > 0;
        hint.textContent = hits.length ? "" : `Nothing found for "${q}". Fewer or shorter words might help.`;
        const note = changed && hits.length ? `<li class="fix" role="presentation">Showing results for <b>${esc(words.join(" "))}</b></li>` : "";
        out.innerHTML = note + hits.map((h, i) => `<li role="option" id="hit-${i}" aria-selected="${i === 0}"><a href="${h.href}"><span class="where">${h.where}</span><b>${h.title}</b><span class="text">${h.text}</span></a></li>`).join("");
        $("#search-q").setAttribute("aria-activedescendant", hits.length ? "hit-0" : "");
    }
    function moveHit(by) {
        if (!hits.length)
            return;
        hitAt = (hitAt + by + hits.length) % hits.length;
        $$("#search-results li[role=option]").forEach((li, i) => li.setAttribute("aria-selected", String(i === hitAt)));
        $(`#hit-${hitAt}`).scrollIntoView({ block: "nearest" });
        $("#search-q").setAttribute("aria-activedescendant", "hit-" + hitAt);
    }
    async function openSearch() {
        const box = $("#search");
        if (box.open)
            return;
        box.showModal();
        $("#search-q").select();
        await loadIndex();
        search();
    }
    const TRIES = ["vote party", "rent", "/tpa", "siege", "daily", "postman"];
    function setUpSearch() {
        $("#search-hint").addEventListener("click", (e) => {
            const b = at(e).closest("[data-try]");
            if (!b)
                return;
            $("#search-q").value = b.dataset.try ?? "";
            search();
            $("#search-q").focus();
        });
        const box = $("#search");
        $("#search-open").addEventListener("click", openSearch);
        $("#search-q").addEventListener("input", search);
        $("#search-q").addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown")
                moveHit(1);
            else if (e.key === "ArrowUp")
                moveHit(-1);
            else if (e.key === "Enter" && hits.length) {
                box.close();
                go(hits[hitAt].href);
            }
            else
                return;
            e.preventDefault();
        });
        $("#search-results").addEventListener("click", (e) => at(e).closest("a") && box.close());
        box.addEventListener("click", (e) => e.target === box && box.close());
        document.addEventListener("keydown", (e) => {
            const el = document.activeElement;
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? "") || el?.isContentEditable;
            if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
                e.preventDefault();
                openSearch();
            }
        });
    }
    /* Small screens: the menu, the guide's page list, and the config editor's download bar */
    function closeMenu() {
        $("#site-menu").classList.remove("open");
        $("#menu-btn").setAttribute("aria-expanded", "false");
        document.documentElement.classList.remove("menu-open");
    }
    function setUpPhone() {
        const btn = $("#menu-btn"), menu = $("#site-menu"), side = $("#side");
        btn.addEventListener("click", () => {
            const open = menu.classList.toggle("open");
            document.documentElement.classList.toggle("menu-open", open);
            if (open)
                menu.scrollTop = 0;
            btn.setAttribute("aria-expanded", String(open));
            if (open)
                $("a", menu).focus();
        });
        menu.addEventListener("click", (e) => at(e).closest("a") && closeMenu());
        document.addEventListener("click", (e) => menu.classList.contains("open") && !at(e).closest(".bar") && closeMenu());
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape" || !menu.classList.contains("open"))
                return;
            closeMenu();
            btn.focus();
        });
        side.addEventListener("click", (e) => {
            const toggle = at(e).closest(".side-toggle");
            if (toggle) {
                const open = toggle.getAttribute("aria-expanded") !== "true";
                toggle.setAttribute("aria-expanded", String(open));
                side.classList.toggle("open", open);
            }
            else if (at(e).closest(".side-list a")) {
                side.classList.remove("open");
                $(".side-toggle")?.setAttribute("aria-expanded", "false");
            }
        });
        $("#cfg-download2").addEventListener("click", () => $("#cfg-download").click());
    }
    // Commands and screenshots get wired up the first time someone opens them.
    const ready = new Set();
    function setUp(view) {
        if (ready.has(view))
            return;
        ready.add(view);
        if (view === "commands")
            setUpCommands();
        if (view === "screens")
            setUpScreens();
        if (view === "updates")
            setUpUpdates();
        if (view === "servers")
            setUpServers();
    }
    // The 404 page's Respawn goes back where you came from, or home if there's nowhere to go back to.
    $("#respawn").addEventListener("click", () => (moves > 0 ? history.back() : go("/")));
    document.addEventListener("animationend", (e) => at(e).classList?.contains("view") && at(e).classList.remove("enter"));
    /* The Guides and Tools menus: hover with a mouse, otherwise tap or click. Esc closes. */
    function closeDropdowns(except) {
        for (const d of $$(".dd")) {
            if (d === except)
                continue;
            d.classList.remove("open");
            $(".dd-btn", d).setAttribute("aria-expanded", "false");
        }
    }
    function setUpDropdowns() {
        const phoneMenu = matchMedia("(max-width: 900px)");
        const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
        const shut = (d) => { d.classList.remove("open"); $(".dd-btn", d).setAttribute("aria-expanded", "false"); };
        const open = (d) => { closeDropdowns(d); d.classList.add("open"); $(".dd-btn", d).setAttribute("aria-expanded", "true"); };
        for (const d of $$(".dd")) {
            const btn = $(".dd-btn", d);
            let hoveredAt = 0, leave;
            btn.addEventListener("click", () => {
                // a click straight after the pointer opened it means "open", not "close again"
                if (d.classList.contains("open") && Date.now() - hoveredAt > 500)
                    shut(d);
                else
                    open(d);
            });
            if (mouse) {
                d.addEventListener("pointerenter", () => {
                    clearTimeout(leave);
                    if (phoneMenu.matches || d.classList.contains("open"))
                        return;
                    hoveredAt = Date.now();
                    open(d);
                });
                // only this menu closes, so moving across to the next one leaves that one open
                d.addEventListener("pointerleave", () => { leave = setTimeout(() => shut(d), 200); });
            }
            d.addEventListener("click", (e) => at(e).closest("a") && closeDropdowns());
        }
        document.addEventListener("click", (e) => !at(e).closest(".dd") && closeDropdowns());
        document.addEventListener("keydown", (e) => {
            const opened = $$(".dd").find((d) => d.classList.contains("open"));
            if (e.key === "Escape" && opened) {
                closeDropdowns();
                $(".dd-btn", opened).focus();
            }
        });
    }
    // Filter buttons show how many each one has: commands, screenshots and servers.
    function countFilters() {
        const counts = [
            ["data-mod", (v) => (v === "all" ? CMDS.length : CMDS.filter(([m]) => m === v).length)],
            ["data-shots", (v) => (v === "all" ? SHOTS.length : SHOTS.filter(([m]) => m === v).length)],
            ["data-list", (v) => (v === "all" ? VP.LISTINGS.length : VP.LISTINGS.filter((l) => l.kind === v).length)],
        ];
        for (const [attr, count] of counts) {
            for (const b of $$(`.seg button[${attr}]`)) {
                if (b.querySelector(".n"))
                    continue;
                const n = document.createElement("span");
                n.className = "n";
                n.textContent = String(count(b.getAttribute(attr) ?? "all"));
                b.append(n);
            }
        }
    }
    setUpSearch();
    setUpPhone();
    setUpDropdowns();
    countFilters();
    homeServers();
    route();
})();
