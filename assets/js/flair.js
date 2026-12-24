"use strict";
// Small touches: the splash line, the hero's rising specks, the reading bar, tooltips,
// pixel bursts on buttons and full-size guide pictures. None of it is needed to use the site.
(() => {
    const $ = (s, el = document) => el.querySelector(s);
    /** the element an event happened on, so .closest() can be used on it */
    const at = (e) => e.target;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const now = new Date();
    // From December to Twelfth Night the specks turn to snow
    const wintry = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
    const christmas = now.getMonth() === 11 && now.getDate() >= 24 && now.getDate() <= 26;
    /* Splash line */
    const SPLASHES = [
        "Now with sieges!", "Check your mail!", "Rent is due on Friday!", "Claim your daily reward!",
        "Five stars, would trade again!", "The postman is on his way!", "Vote party soon!", "Spin the crate!",
        "Taxes fund the town bank!", "Made for NeoForge 1.21.1!", "Pays in Lightman's Currency!", "Hire a shopkeeper!",
        "Claim it before someone else does!", "All three work together!", "There can only be one Void!", "Ask on Discord!", "Every block hand-placed!",
    ];
    const splash = $("#splash");
    if (wintry)
        SPLASHES.push("Let it snow!", "Warm up by the furnace!");
    let lastSplash = -1;
    function newSplash(first) {
        let i;
        do
            i = Math.floor(Math.random() * SPLASHES.length);
        while (i === lastSplash);
        lastSplash = i;
        splash.firstChild.textContent = first === true && christmas ? "Merry Christmas!" : SPLASHES[i];
        splash.classList.remove("new");
        void splash.offsetWidth;
        splash.classList.add("new");
    }
    if (splash) {
        newSplash(true);
        splash.addEventListener("click", newSplash);
        splash.addEventListener("animationend", () => splash.classList.remove("new"));
    }
    /* Specks rising through the hero */
    const canvas = $("#motes");
    if (canvas && !calm) {
        const cv = canvas;
        const ctx = cv.getContext("2d");
        // portal specks take the site's accent colour (see the footer's colour picker); snow stays white
        const accent = () => {
            const css = getComputedStyle(document.documentElement);
            const pulse = css.getPropertyValue("--pulse").trim(), halo = css.getPropertyValue("--halo").trim();
            return [pulse, halo, css.getPropertyValue("--tip-a").trim(), halo];
        };
        let COLOURS = wintry ? ["#ffffff", "#e8f2ff", "#cfe0ff", "#e2c2ff"] : accent();
        if (!wintry)
            new MutationObserver(() => { COLOURS = accent(); motes.forEach((m, i) => (m.colour = COLOURS[i % COLOURS.length])); })
                .observe(document.documentElement, { attributes: true, attributeFilter: ["data-accent"] });
        let motes = [], w = 0, h = 0, px = 1, running = false, last = 0;
        const spawn = (anywhere) => ({
            x: Math.random() * w,
            y: anywhere ? Math.random() * h : wintry ? -4 : h + 4,
            size: (Math.random() < 0.25 ? 3 : 2) * px * (wintry ? 1.5 : 1),
            speed: (wintry ? -(14 + Math.random() * 22) : 8 + Math.random() * 18) * px,
            drift: (Math.random() - 0.5) * (wintry ? 14 : 6) * px,
            life: 0,
            colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
        });
        function resize() {
            px = Math.min(devicePixelRatio || 1, 2);
            w = cv.width = Math.round(cv.clientWidth * px);
            h = cv.height = Math.round(cv.clientHeight * px);
            const count = Math.round(Math.min(wintry ? 70 : 46, cv.clientWidth / (wintry ? 20 : 30)));
            motes = Array.from({ length: count }, () => spawn(true));
        }
        function frame(t) {
            if (!running)
                return;
            // the first frame's timestamp can be a touch earlier than "last", so never step backwards
            const dt = Math.max(0, Math.min(0.05, (t - last) / 1000 || 0));
            last = t;
            ctx.clearRect(0, 0, w, h);
            for (const m of motes) {
                m.life += dt;
                m.y -= m.speed * dt;
                m.x += m.drift * dt;
                // portal specks fade out near the top; snow sways and melts near the bottom
                const fade = wintry
                    ? Math.min(1, m.life * 1.5) * Math.min(1, (h - m.y) / (h * 0.15))
                    : Math.min(1, m.life * 1.5) * Math.min(1, m.y / (h * 0.35));
                if (wintry)
                    m.x += Math.sin(m.life * 1.7 + m.size) * 0.4 * px;
                if (fade <= 0 || m.y < -4 || m.y > h + 4)
                    Object.assign(m, spawn(false));
                ctx.globalAlpha = Math.max(0, fade) * (wintry ? 0.85 : 0.55 + 0.45 * Math.sin(m.life * 6 + m.x));
                ctx.fillStyle = m.colour;
                // snap to whole pixels so the specks stay square
                ctx.fillRect(Math.round(m.x / px) * px, Math.round(m.y / px) * px, m.size, m.size);
            }
            requestAnimationFrame(frame);
        }
        function setRunning(on) {
            if (on === running)
                return;
            running = on;
            if (on) {
                last = performance.now();
                requestAnimationFrame(frame);
            }
        }
        resize();
        addEventListener("resize", resize);
        let seen = true;
        new IntersectionObserver(([e]) => { seen = e.isIntersecting; setRunning(seen && !document.hidden); }).observe(canvas);
        document.addEventListener("visibilitychange", () => setRunning(seen && !document.hidden));
        setRunning(true);
    }
    /* The hero takes turns showing each mod */
    const cards = [...document.querySelectorAll(".hcard")];
    const pics = [...document.querySelectorAll(".hero-img")];
    if (cards.length && pics.length === 2) {
        const TURN = 7000;
        let shown = 0, front = 0, held = false;
        let timer;
        // load the other pictures once the page itself has finished, so the first view isn't slowed down
        const preload = () => setTimeout(() => cards.forEach((c) => (new Image().src = c.dataset.bg)), 1200);
        if (document.readyState === "complete")
            preload();
        else
            addEventListener("load", preload);
        function show(i) {
            if (i === shown && pics[front].getAttribute("src") === cards[i].dataset.bg)
                return;
            shown = i;
            const back = 1 - front;
            pics[back].src = cards[i].dataset.bg;
            pics[back].classList.add("on");
            pics[front].classList.remove("on");
            front = back;
            cards.forEach((c, n) => c.classList.toggle("on", n === i));
        }
        function restart(c) {
            // replay the card's fill strip from empty
            c.classList.remove("on");
            void c.offsetWidth;
            c.classList.add("on");
        }
        function tick() {
            if (held || document.hidden)
                return;
            show((shown + 1) % cards.length);
        }
        document.documentElement.style.setProperty("--turn", TURN / 1000 + "s");
        if (!calm)
            timer = setInterval(tick, TURN);
        for (const [i, c] of cards.entries()) {
            const hold = () => { held = true; show(i); };
            const release = () => {
                held = false;
                if (timer) {
                    clearInterval(timer);
                    timer = setInterval(tick, TURN);
                    restart(cards[shown]);
                }
            };
            c.addEventListener("pointerenter", hold);
            c.addEventListener("focus", hold);
            c.addEventListener("pointerleave", release);
            c.addEventListener("blur", release);
        }
    }
    /* See it in game: the screens take turns, or show the one picked */
    const showTabs = [...document.querySelectorAll(".show-tab")];
    const showImg = $("#show-pic img");
    if (showTabs.length && showImg) {
        const TURN = 6000;
        const grid = showTabs[0].closest(".show-grid");
        let current = 0, timer;
        document.documentElement.style.setProperty("--show-turn", TURN / 1000 + "s");
        const pick = (i) => {
            current = i;
            showTabs.forEach((t, n) => {
                t.classList.toggle("on", n === i);
                t.setAttribute("aria-selected", String(n === i));
            });
            showTabs.forEach((t, n) => (t.tabIndex = n === i ? 0 : -1));
            showImg.src = showTabs[i].dataset.pic;
            showImg.alt = showTabs[i].dataset.alt;
            showImg.classList.remove("swap");
            void showImg.offsetWidth;
            showImg.classList.add("swap");
        };
        const play = () => { clearInterval(timer); if (!calm)
            timer = setInterval(() => !document.hidden && pick((current + 1) % showTabs.length), TURN); };
        // a picked screen stays until the visitor moves on
        showTabs.forEach((t, i) => t.addEventListener("click", () => { pick(i); grid.classList.add("held"); clearInterval(timer); }));
        // arrow keys move between the screens, as in any set of tabs
        showTabs[0].parentElement.addEventListener("keydown", (e) => {
            const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
            if (!step)
                return;
            e.preventDefault();
            const i = (current + step + showTabs.length) % showTabs.length;
            pick(i);
            grid.classList.add("held");
            clearInterval(timer);
            showTabs[i].focus();
        });
        showTabs.forEach((t, i) => (t.tabIndex = i === 0 ? 0 : -1));
        grid.addEventListener("pointerenter", () => { grid.classList.add("held"); clearInterval(timer); });
        grid.addEventListener("pointerleave", () => { grid.classList.remove("held"); pick(current); play(); });
        // only start once the section has been scrolled to, so it begins at the first screen
        new IntersectionObserver(([e], o) => { if (e.isIntersecting) {
            o.disconnect();
            pick(0);
            play();
        } }, { threshold: 0.4 }).observe(grid);
        // load the other screens' pictures once the page is idle
        addEventListener("load", () => setTimeout(() => showTabs.forEach((t) => (new Image().src = t.dataset.pic)), 2000));
    }
    /* The site's accent colour, picked in the footer and remembered */
    const swatches = [...document.querySelectorAll("[data-accent-pick]")];
    const markAccent = () => {
        const now = document.documentElement.dataset.accent || "";
        swatches.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.accentPick === now)));
    };
    swatches.forEach((b) => b.addEventListener("click", () => {
        const pickName = b.dataset.accentPick || "";
        if (pickName)
            document.documentElement.dataset.accent = pickName;
        else
            delete document.documentElement.dataset.accent;
        try {
            localStorage.setItem("vp-accent", pickName);
        }
        catch { /* not remembered, still applied */ }
        markAccent();
    }));
    markAccent();
    /* The works-with strip loops, so it needs a second copy to scroll into */
    const works = $(".works ul");
    if (works) {
        for (const li of [...works.children]) {
            const copy = li.cloneNode(true);
            copy.setAttribute("aria-hidden", "true");
            works.append(copy);
        }
    }
    /* The partner code copies when clicked */
    // one listener for the whole page, so buttons drawn later (server addresses) copy too
    document.addEventListener("click", async (e) => {
        const b = at(e).closest("[data-copy]");
        if (!b || b.closest("#view-config"))
            return; // the config editor has its own, with its own message
        const text = b.dataset.copy;
        try {
            await navigator.clipboard.writeText(text);
            window.vpToast?.(text, "Copied to clipboard");
        }
        catch {
            window.vpToast?.(text, "Select it to copy");
        }
    });
    /* Reading bar on guide pages */
    const xp = $("#xp");
    function readProgress() {
        if (!xp)
            return;
        const docs = $("#view-docs");
        const paper = docs && !docs.hidden ? $(".paper", docs) : null;
        xp.hidden = !paper;
        if (!paper)
            return;
        const top = paper.getBoundingClientRect().top + scrollY;
        const span = paper.offsetHeight - innerHeight + 120;
        const p = span > 0 ? (scrollY - top + 120) / span : 1;
        xp.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
    }
    if (xp) {
        addEventListener("scroll", readProgress, { passive: true });
        addEventListener("resize", readProgress);
        // pages change without a reload, so check again when the main area changes
        new MutationObserver(readProgress).observe($("#main"), { subtree: true, attributes: true, attributeFilter: ["hidden"], childList: true });
        readProgress();
    }
    /* Back to the top, once you're well down a long page */
    const up = $("#to-top");
    if (up) {
        const check = () => { up.hidden = scrollY < 1400; };
        addEventListener("scroll", check, { passive: true });
        up.addEventListener("click", () => { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); $("#main")?.focus({ preventScroll: true }); });
        check();
    }
    /* Tooltips: data-tip="Title|line" */
    const tip = $("#tip");
    if (tip && finePointer) {
        let on = null;
        const place = (e) => {
            const r = tip.getBoundingClientRect();
            let x = e.clientX + 14, y = e.clientY - r.height - 10;
            if (x + r.width > innerWidth - 8)
                x = e.clientX - r.width - 14;
            if (y < 8)
                y = e.clientY + 18;
            tip.style.left = x + "px";
            tip.style.top = y + "px";
        };
        document.addEventListener("pointerover", (e) => {
            const el = at(e).closest("[data-tip]");
            if (el === on)
                return;
            on = el;
            if (!el) {
                tip.hidden = true;
                return;
            }
            const [title, line] = el.dataset.tip.split("|");
            tip.innerHTML = "";
            const b = document.createElement("b");
            b.textContent = title;
            tip.append(b);
            if (line)
                tip.append(line);
            const m = el.closest("[style*='--m']");
            if (m) {
                tip.dataset.m = "";
                tip.style.setProperty("--m", getComputedStyle(m).getPropertyValue("--m"));
            }
            else
                delete tip.dataset.m;
            tip.hidden = false;
            place(e);
        });
        document.addEventListener("pointermove", (e) => on && place(e));
        document.addEventListener("scroll", () => { on = null; tip.hidden = true; }, { passive: true });
    }
    // The home page's pictures say where they lead.
    for (const a of document.querySelectorAll(".mod-pic")) {
        const mod = a.closest(".mod");
        const name = mod.querySelector("h2").textContent.trim();
        const ver = mod.querySelector("[data-ver]");
        a.dataset.tip = `${name}|Open the guide${ver ? ". Version " + ver.textContent : ""}`;
    }
    /* Pixel bursts on buttons */
    if (!calm) {
        document.addEventListener("pointerdown", (e) => {
            const b = at(e).closest(".btn, .seg button, .mc-toggle");
            if (!b || b.disabled)
                return;
            const colour = getComputedStyle(b).getPropertyValue("--m").trim() || (b.matches(".discord") ? "#aab1ff" : "#e2c2ff");
            for (let i = 0; i < 8; i++) {
                const s = document.createElement("i");
                const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
                const d = 18 + Math.random() * 16;
                s.className = "burst";
                s.style.left = e.clientX - 3 + "px";
                s.style.top = e.clientY - 3 + "px";
                s.style.setProperty("--x", Math.round(Math.cos(a) * d / 3) * 3 + "px");
                s.style.setProperty("--y", Math.round(Math.sin(a) * d / 3) * 3 + "px");
                s.style.setProperty("--c", colour);
                s.addEventListener("animationend", () => s.remove());
                document.body.append(s);
            }
        });
    }
    /* Trailers play in a pop-up instead of leaving for YouTube (the link still works without the script) */
    const video = $("#video");
    if (video) {
        const frame = $(".video-frame", video);
        document.addEventListener("click", (e) => {
            const link = at(e).closest("a[data-video]");
            if (!link || e.ctrlKey || e.metaKey)
                return;
            e.preventDefault();
            const f = document.createElement("iframe");
            f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.video)}?autoplay=1&rel=0`;
            f.title = link.dataset.title || "Trailer";
            f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            f.allowFullscreen = true;
            frame.replaceChildren(f);
            video.showModal();
        });
        // closing stops the video, since the player is removed
        video.addEventListener("close", () => frame.replaceChildren());
        $("#video-close").addEventListener("click", () => video.close());
        video.addEventListener("click", (e) => e.target === video && video.close());
    }
    /* Guide pictures open full size */
    const zoom = $("#zoom");
    if (zoom) {
        document.addEventListener("click", (e) => {
            const img = at(e).closest(".paper img");
            if (!img || img.closest("a"))
                return;
            const big = $("#zoom-img"), cap = $("#zoom-cap");
            big.src = img.currentSrc || img.src;
            big.alt = img.alt;
            cap.textContent = img.alt;
            cap.hidden = !img.alt;
            zoom.showModal();
        });
        zoom.addEventListener("click", () => zoom.close());
    }
})();
