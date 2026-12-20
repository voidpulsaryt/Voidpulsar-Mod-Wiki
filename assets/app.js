/* Voidpulsar Mods site: the street, the toys, the command finder and the guide reader. No build step. */
(() => {
  const { GUIDES, CMDS, SHOTS } = window.VP;
  const ico = (n, cls = "px") => n.startsWith("tex:")
    ? `<img class="${cls}" src="/assets/tex/${n.slice(4)}.png" alt="">`
    : `<img class="${cls}" src="data:image/svg+xml,${encodeURIComponent(window.VP_ICONS[n] || "")}" alt="">`;
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ------------------------------------------------------------------ coins
  const COINS = [["n", 100000], ["d", 10000], ["e", 1000], ["g", 100], ["i", 10], ["c", 1]];
  function coinText(copper) {
    if (copper < 10 && copper % 1 !== 0) return (Math.round(copper * 100) / 100) + "c";
    let left = Math.round(copper), out = [];
    for (const [k, v] of COINS) { const n = Math.floor(left / v); if (n) { out.push(n + k); left -= n * v; } }
    return out.length ? out.join(" ") : "0c";
  }
  function coinHTML(copper) {
    if (copper < 10 && copper % 1 !== 0) return `<span class="coin c-c"><i></i>${Math.round(copper * 100) / 100}</span>`;
    let left = Math.round(copper), out = "";
    for (const [k, v] of COINS) { const n = Math.floor(left / v); if (n) { out += `<span class="coin c-${k}" title="${n} ${({ n: "netherite", d: "diamond", e: "emerald", g: "gold", i: "iron", c: "copper" })[k]}"><i></i>${n}${k}</span>`; left -= n * v; } }
    return out || '<span class="coin c-c"><i></i>0</span>';
  }

  window.vpToast = (t) => toast(t);
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  // ------------------------------------------------------------------ the street (pixel SVG)
  const W = 320, H = 140;
  function px(x, y, w, h, fill, cls = "") { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${cls ? ` class="${cls}"` : ""}/>`; }

  function buildStreet() {
    const seed = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    let s = "";
    // sky bands
    const sky = ["#0b1020", "#0f1424", "#121a2e", "#162038", "#1a2643", "#1f2c4c", "#243357", "#2b3a63"];
    sky.forEach((c, i) => { s += px(0, i * 13, W, 14, c); });
    // stars
    for (let i = 0; i < 90; i++) {
      const x = Math.floor(seed() * W), y = Math.floor(seed() * 70), r = seed();
      s += px(x, y, r > .9 ? 2 : 1, r > .9 ? 2 : 1, r > .7 ? "#fff6d8" : "#9fb0d8", r > .8 ? "tw" : r > .6 ? "tw2" : "");
    }
    // moon
    const mx = 178, my = 18;
    s += px(mx + 2, my + 2, 12, 12, "#f3e8cf") + px(mx, my + 4, 2, 8, "#f3e8cf") + px(mx + 14, my + 4, 2, 8, "#f3e8cf") + px(mx + 4, my, 8, 2, "#f3e8cf") + px(mx + 4, my + 14, 8, 2, "#f3e8cf");
    s += px(mx + 7, my + 5, 3, 3, "#d9c7a0") + px(mx + 5, my + 10, 2, 2, "#d9c7a0");
    // far town
    let x = -4;
    while (x < W) {
      const w = 14 + Math.floor(seed() * 20), h = 22 + Math.floor(seed() * 26), top = 118 - h;
      s += px(x, top, w, h, "#141b31");
      if (seed() > .45) for (let k = 0; k < w / 2; k++) s += px(x + k, top - Math.min(k, w - k) * .7, 1, Math.min(k, w - k) * .7 + 1, "#141b31");
      for (let wy = top + 5; wy < 112; wy += 7) for (let wx = x + 3; wx < x + w - 3; wx += 6)
        if (seed() < .22) s += px(wx, wy, 2, 3, "#f0be3a", seed() < .3 ? "flick" : "");
      x += w + 1;
    }
    // street
    s += px(0, 118, W, 4, "#4a4f63") + px(0, 122, W, 18, "#2a2e3d");
    for (let i = 0; i < 80; i++) s += px(Math.floor(seed() * W), 123 + Math.floor(seed() * 16), 2, 1, "#353a4c");
    for (let lx = 20; lx < W; lx += 100) s += px(lx, 96, 2, 22, "#1b1f2c") + px(lx - 2, 92, 6, 5, "#1b1f2c") + px(lx - 1, 93, 4, 3, "#ffe08a", "flick");

    // ------------- Shopfront: a wooden shop with a striped awning
    let shop = "";
    shop += px(64, 50, 86, 68, "#7a5536");                                    // walls
    for (let y = 52; y < 118; y += 4) shop += px(64, y, 86, 1, "#6a482d");     // planks
    for (let k = 0; k < 47; k++) shop += px(60 + k, 50 - Math.floor(k * .45), 94 - k * 2 > 0 ? 94 - k * 2 : 0, 1, "#4a2d22"); // roof
    shop += px(70, 56, 74, 12, "#3a2618", "sign-bg") + px(71, 57, 72, 10, "#4a3020");
    shop += `<text x="107" y="65" text-anchor="middle" font-family="Pixelify Sans, monospace" font-size="8.5" font-weight="700" fill="#f0be3a">SHOPFRONT</text>`;
    for (let k = 0; k < 11; k++) {                                                // awning stripes and scallops
      const c = k % 2 ? "#f3e8cf" : "#b8402f";
      shop += px(62 + k * 8, 70, 8, 8, c) + px(63 + k * 8, 78, 6, 2, c) + px(64 + k * 8, 80, 4, 1, c);
    }
    shop += px(70, 84, 46, 26, "#2a1d14") + px(72, 86, 42, 22, "#ffd87a", "lit");        // window
    shop += px(72, 100, 42, 8, "#8a5a33") + px(74, 96, 4, 4, "#e05a47") + px(80, 95, 5, 5, "#6fd8e0") + px(88, 96, 4, 4, "#f0c63a") + px(95, 95, 6, 5, "#c9894a") + px(104, 96, 4, 4, "#4f9a5e");
    shop += px(122, 86, 18, 32, "#3a2618") + px(124, 88, 14, 30, "#5a3a24") + px(135, 102, 2, 2, "#f0be3a"); // door
    shop += px(118, 84, 2, 4, "#1b1f2c") + px(117, 88, 4, 4, "#ffe08a", "flick");                              // lantern
    s += `<a class="bldg" href="/shopfront" aria-label="Shopfront guide" tabindex="0"><g transform="translate(46,0)">${shop}</g></a>`;

    // ------------- Townhall: a stone hall with a clock tower
    let hall = "";
    hall += px(172, 62, 100, 56, "#8f98ad");
    for (let y = 64; y < 118; y += 6) hall += px(172, y, 100, 1, "#7f889d");
    for (let k = 0; k < 52; k++) hall += px(168 + k, 62 - Math.floor(k * .32), 108 - k * 2 > 0 ? 108 - k * 2 : 0, 1, "#5c6478"); // pediment
    hall += px(200, 47, 44, 10, "#4b5266", "sign-bg") + px(201, 48, 42, 8, "#5c6478");
    hall += `<text x="222" y="55" text-anchor="middle" font-family="Pixelify Sans, monospace" font-size="7.5" font-weight="700" fill="#f0be3a">TOWNHALL</text>`;
    hall += px(211, 12, 22, 36, "#9aa3b5") + px(209, 10, 26, 3, "#5c6478");           // tower
    for (let k = 0; k < 11; k++) hall += px(211 + k, 10 - Math.floor(k * .6), 22 - k * 2, 1, "#5c6478");
    hall += `<g id="clock">${px(215, 18, 14, 14, "#f3e8cf")}${px(214, 20, 1, 10, "#f3e8cf")}${px(229, 20, 1, 10, "#f3e8cf")}<line id="h-hand" x1="222" y1="25" x2="222" y2="21" stroke="#2b2118" stroke-width="1.4"/><line id="m-hand" x1="222" y1="25" x2="226" y2="25" stroke="#2b2118" stroke-width="1"/></g>`;
    hall += px(221, 0, 1, 6, "#2b2118") + `<g id="flag">${px(222, 0, 7, 4, "#4f9a5e")}</g>`;
    for (let c = 0; c < 6; c++) hall += px(178 + c * 16, 70, 5, 44, "#c3c9d6") + px(177 + c * 16, 68, 7, 2, "#d7dce6");
    for (let wy = 74; wy < 108; wy += 18) for (const wx of [186, 202, 234, 250]) hall += px(wx, wy, 6, 10, "#ffd87a", "lit");
    hall += px(214, 88, 16, 26, "#3b2f2a") + px(216, 90, 12, 24, "#5a463c") + px(226, 102, 1, 2, "#f0be3a");
    hall += px(168, 114, 108, 2, "#a7afc2") + px(164, 116, 116, 2, "#b5bccd");
    s += `<a class="bldg" href="/townhall" aria-label="Townhall guide" tabindex="0"><g transform="translate(40,0)">${hall}</g></a>`;

    // bunting across the street
    const cols = ["#b8402f", "#f0be3a", "#f3e8cf", "#4f9a5e", "#5c8ad2"];
    let b = "";
    for (let i = 0; i <= W; i += 2) b += px(i, 4 + Math.round(Math.sin(i / W * Math.PI * 2) * 3 + 3), 2, 1, "#2b2118");
    for (let i = 0, k = 0; i < W; i += 10, k++) {
      const y = 5 + Math.round(Math.sin(i / W * Math.PI * 2) * 3 + 3);
      b += `<polygon points="${i + 1},${y} ${i + 8},${y} ${i + 4.5},${y + 7}" fill="${cols[k % 5]}"/>`;
    }
    s += b;
    // the villager
    s += `<g class="villager" id="villager" role="button" tabindex="0" aria-label="A villager. Click to hear what they need">
      ${px(0, 0, 8, 8, "#c9926b")}${px(3, 3, 2, 4, "#a8704f")}${px(1, 2, 2, 1, "#3a5d2c")}${px(5, 2, 2, 1, "#3a5d2c")}${px(0, -1, 8, 2, "#d8c06a")}${px(-2, -1, 12, 1, "#d8c06a")}
      ${px(0, 8, 8, 10, "#6b4a32")}${px(-1, 9, 10, 4, "#5a3d29")}${px(1, 18, 3, 4, "#4a3020")}${px(4, 18, 3, 4, "#4a3020")}
      <g id="vbang" visibility="hidden">${px(3, -9, 2, 5, "#f0be3a")}${px(3, -3, 2, 1, "#f0be3a")}</g></g>`;

    $("#street").innerHTML = `<svg role="group" aria-label="A pixel-art market street at night with the Shopfront shop and the Townhall hall" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
    tickClock();
    setInterval(tickClock, 30000);
    walkVillager();
  }

  function tickClock() {
    const d = new Date(), m = d.getMinutes(), h = d.getHours() % 12 + m / 60;
    const set = (id, len, a) => { const el = document.getElementById(id); if (!el) return; el.setAttribute("x2", 222 + Math.sin(a) * len); el.setAttribute("y2", 25 - Math.cos(a) * len); };
    set("h-hand", 4, h / 12 * Math.PI * 2);
    set("m-hand", 6, m / 60 * Math.PI * 2);
    const flag = document.getElementById("flag");
    if (flag && !reduced) flag.setAttribute("transform", d.getSeconds() % 2 ? "translate(0,1)" : "");
  }

  const REQUESTS = [
    ["Farmer", "24 × Wheat", "54c"], ["Fletcher", "48 × Sticks", "32c"], ["Librarian", "6 × Books", "8i"],
    ["Fisherman", "8 × Cod", "24c"], ["Mason", "16 × Stone", "36c"], ["Butcher", "16 × Coal", "9i 6c"],
  ];
  let vx = -12, vdir = 1, paused = false;
  function walkVillager() {
    const v = document.getElementById("villager");
    if (!v) return;
    const place = () => v.setAttribute("transform", `translate(${Math.round(vx)},${97 - (Math.floor(vx / 2) % 2 ? 1 : 0)})${vdir < 0 ? ` scale(-1,1) translate(-8,0)` : ""}`);
    if (reduced) { vx = 92; place(); } else {
      let last = performance.now();
      const step = (t) => {
        const dt = Math.min(64, t - last); last = t;
        if (!paused && !document.hidden && !$("#view-home").hidden) {
          vx += vdir * dt * .012;
          if (vx > W + 12) vdir = -1;
          if (vx < -14) vdir = 1;
          place();
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    const talk = () => {
      const r = REQUESTS[rand(0, REQUESTS.length - 1)];
      const bubble = $("#bubble"), wrap = $(".street-wrap").getBoundingClientRect(), box = v.getBoundingClientRect();
      bubble.innerHTML = `<b>${r[0]}:</b> "Could you bring me ${r[1]}? I'll pay ${r[2]}." <br><a href="/play">Help the villagers</a>`;
      bubble.hidden = false;
      const left = Math.max(8, Math.min(wrap.width - 270, box.left - wrap.left - 120));
      bubble.style.left = left + "px";
      bubble.style.top = Math.max(8, box.top - wrap.top - bubble.offsetHeight - 10) + "px";
      paused = true;
      document.getElementById("vbang").setAttribute("visibility", "visible");
      clearTimeout(talk.t);
      talk.t = setTimeout(() => { bubble.hidden = true; paused = false; document.getElementById("vbang").setAttribute("visibility", "hidden"); }, 5000);
    };
    v.addEventListener("click", talk);
    v.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); talk(); } });
  }

  // ------------------------------------------------------------------ toy: crates
  const RARITY = { common: ["Common", "#9aa3b5"], uncommon: ["Uncommon", "#55d16a"], rare: ["Rare", "#55a9ff"], epic: ["Epic", "#c46bff"], legendary: ["Legendary", "#ffb52e"] };
  const CRATES = {
    vote: [
      ["bread", "32 Bread", "common", 30, 32], ["iron_ingot", "16 Iron Ingots", "common", 26, 16], ["coin_iron", "5 iron coins", "uncommon", 16], ["torch", "16 Torches", "common", 20, 16],
      ["diamond", "4 Diamonds", "rare", 7, 4], ["golden_apple", "Golden Apple", "rare", 5], ["tex:townhall/crate_key", "Legendary Key", "epic", 2], ["ticket", "A day of free Market rent", "uncommon", 10],
    ],
    legendary: [
      ["diamond", "16 Diamonds", "uncommon", 30, 16], ["coin_gold", "5 gold coins", "uncommon", 25], ["enchanted_sword", "Enchanted Diamond Sword", "rare", 18], ["enchanted_apple", "Enchanted Golden Apple", "epic", 8],
      ["totem", "Totem of Undying", "epic", 6], ["elytra", "Elytra", "legendary", 2], ["netherite_ingot", "Netherite Ingot", "legendary", 3], ["map", "500 claim blocks", "rare", 14],
    ],
  };
  // The six crate models, drawn from Townhall's own block textures
  const STYLES = [["classic", "Classic"], ["supply", "Supply Crate"], ["iron", "Strongbox"], ["royal", "Royal Coffer"], ["arcane", "Reliquary"], ["ender", "Ender Vault"]];
  const CRATE_LOOK = { vote: { name: "Vote Crate", colour: "#f2c175", style: "classic" }, legendary: { name: "Legendary Crate", colour: "#e06bff", style: "royal" } };
  let crate = "vote", style = "classic", spinning = false, rotY = -32, rotX = -20;
  const opened = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 };

  function buildCrate() {
    // a box is six faces; the lid is a second box hinged along its back edge
    const S = 150, LID = 46, BODY = S - LID;
    const face = (w, h, t, cls) => `<div class="f ${cls}" style="width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:${t}"></div>`;
    const box = (cx, cy, cz, w, h, d, part) =>
      face(w, h, `translate3d(${cx}px,${cy}px,${cz + d / 2}px)`, `${part} front`) +
      face(w, h, `translate3d(${cx}px,${cy}px,${cz - d / 2}px) rotateY(180deg)`, `${part} back`) +
      face(d, h, `translate3d(${cx + w / 2}px,${cy}px,${cz}px) rotateY(90deg)`, `${part} side`) +
      face(d, h, `translate3d(${cx - w / 2}px,${cy}px,${cz}px) rotateY(-90deg)`, `${part} side`) +
      face(w, d, `translate3d(${cx}px,${cy - h / 2}px,${cz}px) rotateX(90deg)`, `${part} top`) +
      face(w, d, `translate3d(${cx}px,${cy + h / 2}px,${cz}px) rotateX(-90deg)`, `${part} bottom`);
    const bodyTop = S / 2 - BODY;
    $("#crate3d").innerHTML =
      `<div class="spin" id="crate-spin">${box(0, S / 2 - BODY / 2, 0, S, BODY, S, "body")}
        <div class="glow" style="transform:translate3d(-65px,${bodyTop - 65 + 1}px,0) rotateX(90deg)"></div>
        <div class="lid" id="lid" style="transform:translate3d(0,${bodyTop}px,${-S / 2}px)"><div class="lid-in">${box(0, -LID / 2, S / 2, S, LID, S, "lidp")}</div></div>
        <div class="plate" style="transform:translate3d(-26px,${bodyTop + 14}px,${S / 2 + 1}px)"><img src="/assets/tex/townhall/crate_gem.png" alt=""></div>
      </div>`;
    setStyle(style);
    turn();
  }
  function turn() { const s = $("#crate-spin"); if (s) s.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; }
  function setStyle(st) {
    style = st;
    const c = $("#crate3d");
    for (const part of ["body", "trim", "accent"]) c.style.setProperty(`--${part}`, `url("${new URL(`/assets/tex/townhall/${st}_${part}.png`, location.href).href}")`);
    $$("#styles button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.style === st)));
    $("#crate3d").setAttribute("aria-label", `A Townhall crate, ${STYLES.find((s) => s[0] === st)[1]} model`);
  }
  function setLid(open, colour) {
    $("#crate-scene").classList.toggle("open", open);
    if (colour) $("#crate-scene").style.setProperty("--glow", colour);
  }
  function dragCrate() {
    const el = $("#crate-scene");
    let down = null;
    el.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY, rotY, rotX]; el.setPointerCapture(e.pointerId); el.classList.add("grab"); });
    el.addEventListener("pointermove", (e) => {
      if (!down) return;
      rotY = down[2] + (e.clientX - down[0]) * .5;
      rotX = Math.max(-60, Math.min(10, down[3] - (e.clientY - down[1]) * .3));
      turn();
    });
    const up = () => { down = null; el.classList.remove("grab"); };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.tabIndex = 0;
    el.setAttribute("aria-label", "Crate. Use the arrow keys to turn it");
    el.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key];
      if (!d) return;
      e.preventDefault(); rotY += d[0]; rotX = Math.max(-60, Math.min(10, rotX - d[1])); turn();
    });
  }

  function pickPrize(list) {
    const total = list.reduce((a, p) => a + p[3], 0);
    let r = Math.random() * total;
    for (const p of list) { r -= p[3]; if (r < 0) return p; }
    return list[0];
  }
  function tileHTML(p) { return `<div class="tile" style="--r:${RARITY[p[2]][1]}" title="${esc(p[1])}">${p[0]}${p[4] ? `<small>${p[4]}</small>` : ""}</div>`; }
  const TILE = 66;
  function fillReel(prize) {
    const list = CRATES[crate], tiles = [];
    for (let i = 0; i < 60; i++) tiles.push(i === 52 && prize ? prize : pickPrize(list));
    const reel = $("#reel");
    reel.style.transition = "none";
    reel.style.transform = "translateX(0)";
    reel.innerHTML = tiles.map(tileHTML).join("");
  }
  function setBar(pct, secs) {
    const b = $("#th-bar");
    b.style.transition = secs ? `width ${secs}s linear` : "none";
    b.style.width = pct + "%";
  }
  function openCrate() {
    if (spinning) return;
    spinning = true;
    const prize = pickPrize(CRATES[crate]);
    setLid(false);
    fillReel(prize);
    $("#won").textContent = "Spinning…";
    $("#open-crate").disabled = true;
    $("#crate-scene").classList.add("shake");
    setBar(0);
    const reel = $("#reel"), win = $(".reel-window").clientWidth;
    const target = 52 * TILE + (TILE - 6) / 2 - win / 2 + rand(-20, 20);
    const done = () => {
      spinning = false;
      $("#open-crate").disabled = false;
      $("#crate-scene").classList.remove("shake");
      const [name, col] = RARITY[prize[2]];
      setLid(true, col);
      $("#won").innerHTML = `<span style="color:${col}">${prize[0]} ${esc(prize[1])}</span><small>${name}</small>`;
      setBar(100);
      opened[prize[2]]++;
      const n = Object.values(opened).reduce((a, b) => a + b, 0);
      $("#tally").textContent = `${n} opened: ` + Object.entries(opened).filter(([, v]) => v).map(([k, v]) => `${v} ${RARITY[k][0].toLowerCase()}`).join(", ") + ".";
      if (prize[2] === "legendary" || prize[2] === "epic") confetti(prize[2] === "legendary" ? 140 : 70);
    };
    if (reduced) { reel.style.transform = `translateX(${-target}px)`; done(); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      reel.style.transition = "transform 4.2s cubic-bezier(.1,.62,.12,1)";
      reel.style.transform = `translateX(${-target}px)`;
      setBar(100, 4.2);
    }));
    reel.addEventListener("transitionend", done, { once: true });
  }
  function pickCrate(c) {
    crate = c;
    const look = CRATE_LOOK[c];
    $$(".crate-toy [data-crate]").forEach((x) => x.setAttribute("aria-checked", String(x.dataset.crate === c)));
    $("#crate-name").textContent = $("#gui-title").textContent = look.name;
    $("#crate-name").style.color = look.colour;
    setStyle(look.style);
    setLid(false);
    setBar(0);
    $("#won").textContent = "Use a key to open the crate.";
    fillReel(null);
  }
  function initCrates() {
    $("#styles").innerHTML = STYLES.map(([k, n]) => `<button role="radio" aria-checked="${k === style}" data-style="${k}"><img src="/assets/tex/townhall/${k}_body.png" alt="" width="32" height="32"><img src="/assets/tex/townhall/${k}_trim.png" alt="" width="16" height="16" class="mini"><span>${n}</span></button>`).join("");
    $("#styles").addEventListener("click", (e) => { const b = e.target.closest("button[data-style]"); if (b && !spinning) { setStyle(b.dataset.style); setLid(false); } });
    buildCrate();
    dragCrate();
    fillReel(null);
    $("#open-crate").addEventListener("click", openCrate);
    $$(".crate-toy [data-crate]").forEach((b) => b.addEventListener("click", () => { if (!spinning) pickCrate(b.dataset.crate); }));
  }

  // ------------------------------------------------------------------ toy: what's it worth
  const BASE = { raw_iron: ["raw_iron", "Raw Iron", 8], raw_gold: ["raw_gold", "Raw Gold", 25], log: ["log", "Oak Log", 3], charcoal: ["charcoal", "Charcoal", 3], sugar_cane: ["sugar_cane", "Sugar Cane", 1],
    leather: ["leather", "Leather", 5], cobblestone: ["cobblestone", "Cobblestone", .5], wheat: ["wheat", "Wheat", 1], egg: ["egg", "Egg", 1], diamond: ["diamond", "Diamond", 250],
    scrap: ["netherite_scrap", "Netherite Scrap", 800], star: ["nether_star", "Nether Star", 5000], obsidian: ["obsidian", "Obsidian", 12], sand: ["sand", "Sand", .5], apple: ["apple", "Apple", 3],
    milk: ["milk", "Milk Bucket", 0, "the bucket comes back"] };
  const RECIPES = {
    planks: ["planks", "Oak Planks", "craft", [["log", 1]], 4], stick: ["stick", "Stick", "craft", [["planks", 2]], 4],
    iron: ["iron_ingot", "Iron Ingot", "smelt", [["raw_iron", 1]], 1], gold: ["gold_ingot", "Gold Ingot", "smelt", [["raw_gold", 1]], 1],
    paper: ["paper", "Paper", "craft", [["sugar_cane", 3]], 3], book: ["book", "Book", "craft", [["paper", 3], ["leather", 1]], 1],
    sugar: ["sugar", "Sugar", "craft", [["sugar_cane", 1]], 1], glass: ["glass", "Glass", "smelt", [["sand", 1]], 1], stone: ["stone", "Stone", "smelt", [["cobblestone", 1]], 1],
    chest: ["chest", "Chest", "craft", [["planks", 8]], 1],
    iron_sword: ["iron_sword", "Iron Sword", "craft", [["iron", 2], ["stick", 1]], 1], diamond_sword: ["diamond_sword", "Diamond Sword", "craft", [["diamond", 2], ["stick", 1]], 1],
    torch: ["torch", "Torch", "craft", [["charcoal", 1], ["stick", 1]], 4], bread: ["bread", "Bread", "craft", [["wheat", 3]], 1],
    cake: ["cake", "Cake", "craft", [["milk", 3], ["sugar", 2], ["egg", 1], ["wheat", 3]], 1], bookshelf: ["bookshelf", "Bookshelf", "craft", [["planks", 6], ["book", 3]], 1],
    hopper: ["hopper", "Hopper", "craft", [["iron", 5], ["chest", 1]], 1], golden_apple: ["golden_apple", "Golden Apple", "craft", [["gold", 8], ["apple", 1]], 1],
    beacon: ["beacon", "Beacon", "craft", [["glass", 5], ["star", 1], ["obsidian", 3]], 1], netherite: ["netherite_ingot", "Netherite Ingot", "craft", [["scrap", 4], ["gold", 4]], 1],
  };
  const CHOICES = ["iron_sword", "diamond_sword", "torch", "bread", "cake", "bookshelf", "hopper", "golden_apple", "beacon", "netherite", "stone"];
  let markup = 1.1, buyM = 1.5, sellR = .4;
  function value(id) {
    if (BASE[id]) return BASE[id][2];
    const [, , how, ins, makes] = RECIPES[id];
    const sum = ins.reduce((a, [k, n]) => a + value(k) * n, 0);
    return how === "smelt" ? (sum + 1) / makes : sum * markup / makes;
  }
  function nodeHTML(id, n, depth) {
    const base = BASE[id], r = RECIPES[id];
    const [em, name] = base || r;
    let how;
    if (base) how = base[3] || "raw material";
    else how = r[2] === "smelt" ? "smelted, +1c fuel" : `crafted${r[4] > 1 ? `, makes ${r[4]}` : ""}, ×${markup.toFixed(2)}`;
    const v = value(id);
    let h = `<div class="node"><span class="em" aria-hidden="true">${em}</span><span><span class="nm">${n > 1 ? n + " × " : ""}${name}</span><br><span class="how">${how}</span></span><span class="val">${coinText(v * n)}</span></div>`;
    if (r && depth < 4) h += `<div class="kids">${r[3].map(([k, c]) => nodeHTML(k, c, depth + 1)).join("")}</div>`;
    return h;
  }
  function renderWorth() {
    const id = $("#worth-item").value, v = value(id);
    $("#worth-tree").innerHTML = nodeHTML(id, 1, 0);
    const r = RECIPES[id], buyP = Math.max(1, Math.round(v * buyM)), sellP = sellR <= 0 ? 0 : Math.max(1, Math.round(v * sellR));
    $("#t-icon").innerHTML = r[0];
    $("#t-name").textContent = r[1];
    $("#t-price").textContent = `Buy ${coinText(buyP)} · ${sellP ? "Sell " + coinText(sellP) : "Not bought"}`;
    $("#t-left").textContent = `${Math.max(2, Math.min(512, Math.floor(4000 / Math.max(v, .01))))} left`;
    $("#p-value").innerHTML = coinHTML(v);
    $("#p-buy").innerHTML = coinHTML(Math.max(1, Math.round(v * buyM)));
    $("#p-sell").innerHTML = sellR <= 0 ? "won't buy" : coinHTML(Math.max(1, Math.round(v * sellR)));
    $("#worth-warn").hidden = sellR < buyM;
  }
  function initWorth() {
    $("#worth-item").innerHTML = CHOICES.map((id) => `<option value="${id}">${RECIPES[id][1]}</option>`).join("");
    const bind = (s, o, set) => $(s).addEventListener("input", (e) => { set(parseFloat(e.target.value)); $(o).textContent = e.target.value; renderWorth(); });
    bind("#s-craft", "#o-craft", (v) => (markup = v));
    bind("#s-buy", "#o-buy", (v) => (buyM = v));
    bind("#s-sell", "#o-sell", (v) => (sellR = v));
    $("#worth-item").addEventListener("change", renderWorth);
    renderWorth();
  }

  // ------------------------------------------------------------------ toy: villagers
  const GOODS = { wheat: ["wheat", "Wheat", 1], carrot: ["carrot", "Carrots", 1], potato: ["potato", "Potatoes", 1], stick: ["stick", "Sticks", .45], feather: ["feather", "Feathers", 1],
    flint: ["flint", "Flint", 1], paper: ["paper", "Paper", 1.1], book: ["book", "Books", 9.13], cod: ["cod", "Cod", 2], salmon: ["salmon", "Salmon", 3],
    clay: ["clay", "Clay", 1], stone: ["stone", "Stone", 1.5], coal: ["coal", "Coal", 4], pork: ["porkchop", "Porkchops", 3] };
  const JOBS = [
    ["farmer", "Farmer", [["wheat", 16, 32], ["carrot", 16, 32], ["potato", 16, 32]]], ["fletcher", "Fletcher", [["stick", 32, 64], ["feather", 8, 16], ["flint", 8, 16]]],
    ["librarian", "Librarian", [["paper", 16, 32], ["book", 4, 8]]], ["fisherman", "Fisherman", [["cod", 6, 12], ["salmon", 4, 10]]],
    ["mason", "Mason", [["clay", 10, 20], ["stone", 16, 32]]], ["butcher", "Butcher", [["coal", 12, 24], ["pork", 6, 12]]],
  ];
  // swap icon names for the pixel icons in assets/icons.js (Townhall's own key texture for "tex:" names)
  for (const list of [...Object.values(CRATES), Object.values(BASE), Object.values(RECIPES), Object.values(GOODS), JOBS]) for (const it of list) it[0] = ico(it[0]);
  let villagers = [], hotbar = [], selected = -1, earned = 0, hearts = 0;
  function newRequest(job) {
    const [k, a, b] = job[2][rand(0, job[2].length - 1)];
    const n = rand(a, b);
    return { item: k, n, reward: Math.max(1, Math.round(GOODS[k][2] * n * 1.5)) };
  }
  function renderVillagers() {
    $("#villagers").innerHTML = villagers.map((v, i) => `<button class="villager-card" data-v="${i}">
      <span class="job">${v.job[1]}</span><span class="sr"> wants </span><span class="wants">${GOODS[v.req.item][0]} ${v.req.n}<span class="sr"> ${GOODS[v.req.item][1]}</span> for ${coinText(v.req.reward)}</span><span class="face" aria-hidden="true">${v.job[0]}</span></button>`).join("");
    $$(".villager-card").forEach((b) => b.addEventListener("click", () => deliver(+b.dataset.v, b)));
  }
  function renderHotbar() {
    $("#hotbar").innerHTML = hotbar.map((s, i) => s
      ? `<button class="slot" role="option" aria-selected="${i === selected}" data-s="${i}" aria-label="${s.n} ${GOODS[s.item][1]}">${GOODS[s.item][0]}<small>${s.n}</small></button>`
      : `<button class="slot" role="option" aria-selected="false" data-s="${i}" aria-label="Empty slot" disabled></button>`).join("");
    $$(".slot").forEach((b) => b.addEventListener("click", () => {
      selected = +b.dataset.s;
      renderHotbar();
      const s = hotbar[selected];
      $("#vill-msg").textContent = `Holding ${s.n} × ${GOODS[s.item][1]}. Now pick the villager who wants it.`;
    }));
  }
  function refill() {
    hotbar = Array(9).fill(null);
    // make sure at least two current requests can be filled, then add some other stacks
    const wanted = villagers.map((v) => v.req);
    const slots = [...Array(9).keys()].sort(() => Math.random() - .5);
    wanted.slice(0, 2).forEach((r, i) => (hotbar[slots[i]] = { item: r.item, n: Math.min(64, r.n + rand(0, 16)) }));
    const keys = Object.keys(GOODS);
    for (let i = 2; i < 7; i++) hotbar[slots[i]] = { item: keys[rand(0, keys.length - 1)], n: rand(4, 64) };
    selected = -1;
    renderHotbar();
  }
  function deliver(i, el) {
    const v = villagers[i], msg = $("#vill-msg");
    if (selected < 0 || !hotbar[selected]) { msg.textContent = `The ${v.job[1].toLowerCase()} wants ${v.req.n} × ${GOODS[v.req.item][1]}. Pick that stack from your hotbar first.`; return; }
    const s = hotbar[selected];
    const bump = (cls) => { el.classList.remove("happy", "nope"); void el.offsetWidth; el.classList.add(cls); };
    if (s.item !== v.req.item) { bump("nope"); msg.textContent = `The ${v.job[1].toLowerCase()} doesn't want ${GOODS[s.item][1].toLowerCase()}. They're after ${v.req.n} × ${GOODS[v.req.item][1]}.`; return; }
    if (s.n < v.req.n) { bump("nope"); msg.textContent = `Needs ${v.req.n} × ${GOODS[v.req.item][1]}; this stack has ${s.n}.`; return; }
    s.n -= v.req.n;
    if (s.n <= 0) { hotbar[selected] = null; selected = -1; }
    earned += v.req.reward;
    hearts = Math.min(5, hearts + 1);
    bump("happy");
    msg.textContent = `Delivered ${v.req.n} × ${GOODS[v.req.item][1]} and got ${coinText(v.req.reward)}. ${hearts === 5 ? "Best friends: trades with them are cheaper now." : ""}`;
    $("#coins").textContent = coinText(earned);
    $("#hearts").innerHTML = ico("heart", "px heart").repeat(hearts) + ico("heart_empty", "px heart").repeat(5 - hearts);
    $("#hearts").setAttribute("aria-label", `${hearts} of 5 hearts`);
    if (earned >= 1000 && !deliver.party) { deliver.party = true; confetti(90); toast("An emerald's worth of deliveries!"); }
    renderHotbar();
    setTimeout(() => { v.req = newRequest(v.job); renderVillagers(); }, reduced ? 0 : 500);
  }
  function initVillagers() {
    $("#hearts").innerHTML = ico("heart_empty", "px heart").repeat(5);
    const jobs = [...JOBS].sort(() => Math.random() - .5).slice(0, 3);
    villagers = jobs.map((job) => ({ job, req: newRequest(job) }));
    renderVillagers();
    refill();
    $("#refill").addEventListener("click", () => { refill(); $("#vill-msg").textContent = "Fresh hotbar. Pick a stack."; });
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
  const VIEWS = ["home", "play", "commands", "config", "screens", "docs", "missing"];
  const TITLES = { play: "Try the mods", commands: "Find a command", screens: "Screenshots", config: "Config editor" };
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
    document.title = view === "missing" ? "Page not found: Voidpulsar Mods" : TITLES[view] ? `${TITLES[view]}: Voidpulsar Mods` : "Voidpulsar Mods: guides for Shopfront and Townhall";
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

  // ------------------------------------------------------------------ coin confetti
  const cv = $("#confetti"), cx = cv.getContext("2d");
  let bits = [], raf = 0;
  function confetti(n) {
    if (reduced) return;
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    const cols = ["#f0c63a", "#ffe08a", "#c9ccd2", "#c87533", "#3fc06a"];
    for (let i = 0; i < n; i++) bits.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, vy: 2 + Math.random() * 4, vx: -1 + Math.random() * 2, s: (6 + Math.random() * 6) * devicePixelRatio, c: cols[i % cols.length], t: Math.random() * 6 });
    if (!raf) raf = requestAnimationFrame(drawBits);
  }
  function drawBits() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter((b) => b.y < cv.height + 20);
    for (const b of bits) {
      b.y += b.vy * devicePixelRatio; b.x += b.vx; b.t += .15;
      const w = Math.abs(Math.cos(b.t)) * b.s;
      cx.fillStyle = b.c; cx.fillRect(b.x - w / 2, b.y, Math.max(1, w), b.s);
      cx.fillStyle = "rgba(0,0,0,.2)"; cx.fillRect(b.x - w / 2, b.y + b.s * .7, Math.max(1, w), b.s * .3);
    }
    raf = bits.length ? requestAnimationFrame(drawBits) : 0;
    if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
  }
  // a little secret for anyone who types the old code
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kpos = 0;
  addEventListener("keydown", (e) => {
    kpos = e.key === KONAMI[kpos] ? kpos + 1 : e.key === KONAMI[0] ? 1 : 0;
    if (kpos === KONAMI.length) { kpos = 0; confetti(220); toast("Vote party!"); }
  });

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
  // each view's toys are set up the first time that view is shown, so a guide page doesn't pay for the crate
  const started = new Set();
  const STARTERS = { home: [buildStreet], play: [initCrates, initWorth, initVillagers], commands: [initCmds], screens: [initShots] };
  window.vpStartView = (view) => {
    if (started.has(view)) return;
    started.add(view);
    (STARTERS[view] || []).forEach((f) => f());
  };
  initSearch();
  initPhone();
  route();
})();
