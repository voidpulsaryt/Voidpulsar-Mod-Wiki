/* Voidpulsar Mods site: the street, the toys, the command finder and the guide reader. No build step. */
(() => {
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
    s += `<a class="bldg" href="#/shopfront" aria-label="Shopfront guide" tabindex="0"><g transform="translate(46,0)">${shop}</g></a>`;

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
    s += `<a class="bldg" href="#/townhall" aria-label="Townhall guide" tabindex="0"><g transform="translate(40,0)">${hall}</g></a>`;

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

    $("#street").innerHTML = `<svg viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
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
      bubble.innerHTML = `<b>${r[0]}:</b> "Could you bring me ${r[1]}? I'll pay ${r[2]}." <br><a href="#/play">Help the villagers</a>`;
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
      ["🍞", "32 Bread", "common", 30, 32], ["⛓️", "16 Iron Ingots", "common", 26, 16], ["🪙", "5 iron coins", "uncommon", 16], ["🔥", "16 Torches", "common", 20, 16],
      ["💎", "4 Diamonds", "rare", 7, 4], ["🍎", "Golden Apple", "rare", 5], ["🗝️", "Legendary Key", "epic", 2], ["📜", "A day of free Market rent", "uncommon", 10],
    ],
    legendary: [
      ["💎", "16 Diamonds", "uncommon", 30, 16], ["🪙", "5 gold coins", "uncommon", 25], ["⚔️", "Enchanted Diamond Sword", "rare", 18], ["🍏", "Enchanted Golden Apple", "epic", 8],
      ["🛡️", "Totem of Undying", "epic", 6], ["🪽", "Elytra", "legendary", 2], ["⬛", "Netherite Ingot", "legendary", 3], ["🗺️", "500 claim blocks", "rare", 14],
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
        <div class="plate" style="transform:translate3d(-26px,${bodyTop + 14}px,${S / 2 + 1}px)"><img src="assets/tex/townhall/crate_gem.png" alt=""></div>
      </div>`;
    setStyle(style);
    turn();
  }
  function turn() { const s = $("#crate-spin"); if (s) s.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; }
  function setStyle(st) {
    style = st;
    const c = $("#crate3d");
    for (const part of ["body", "trim", "accent"]) c.style.setProperty(`--${part}`, `url("${new URL(`assets/tex/townhall/${st}_${part}.png`, location.href).href}")`);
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
    $("#styles").innerHTML = STYLES.map(([k, n]) => `<button role="radio" aria-checked="${k === style}" data-style="${k}"><img src="assets/tex/townhall/${k}_body.png" alt="" width="32" height="32"><img src="assets/tex/townhall/${k}_trim.png" alt="" width="16" height="16" class="mini"><span>${n}</span></button>`).join("");
    $("#styles").addEventListener("click", (e) => { const b = e.target.closest("button[data-style]"); if (b && !spinning) { setStyle(b.dataset.style); setLid(false); } });
    buildCrate();
    dragCrate();
    fillReel(null);
    $("#open-crate").addEventListener("click", openCrate);
    $$(".crate-toy [data-crate]").forEach((b) => b.addEventListener("click", () => { if (!spinning) pickCrate(b.dataset.crate); }));
  }

  // ------------------------------------------------------------------ toy: what's it worth
  const BASE = { raw_iron: ["🪨", "Raw Iron", 8], raw_gold: ["🟨", "Raw Gold", 25], log: ["🪵", "Oak Log", 3], charcoal: ["⚫", "Charcoal", 3], sugar_cane: ["🎋", "Sugar Cane", 1],
    leather: ["🟫", "Leather", 5], cobblestone: ["🪨", "Cobblestone", .5], wheat: ["🌾", "Wheat", 1], egg: ["🥚", "Egg", 1], diamond: ["💎", "Diamond", 250],
    scrap: ["🟤", "Netherite Scrap", 800], star: ["⭐", "Nether Star", 5000], obsidian: ["🟪", "Obsidian", 12], sand: ["🏖️", "Sand", .5], apple: ["🍎", "Apple", 3],
    milk: ["🥛", "Milk Bucket", 0, "the bucket comes back"] };
  const RECIPES = {
    planks: ["🟧", "Oak Planks", "craft", [["log", 1]], 4], stick: ["🥢", "Stick", "craft", [["planks", 2]], 4],
    iron: ["⛓️", "Iron Ingot", "smelt", [["raw_iron", 1]], 1], gold: ["🥇", "Gold Ingot", "smelt", [["raw_gold", 1]], 1],
    paper: ["📜", "Paper", "craft", [["sugar_cane", 3]], 3], book: ["📘", "Book", "craft", [["paper", 3], ["leather", 1]], 1],
    sugar: ["🍬", "Sugar", "craft", [["sugar_cane", 1]], 1], glass: ["🪟", "Glass", "smelt", [["sand", 1]], 1], stone: ["⬜", "Stone", "smelt", [["cobblestone", 1]], 1],
    chest: ["📦", "Chest", "craft", [["planks", 8]], 1],
    iron_sword: ["🗡️", "Iron Sword", "craft", [["iron", 2], ["stick", 1]], 1], diamond_sword: ["⚔️", "Diamond Sword", "craft", [["diamond", 2], ["stick", 1]], 1],
    torch: ["🔥", "Torch", "craft", [["charcoal", 1], ["stick", 1]], 4], bread: ["🍞", "Bread", "craft", [["wheat", 3]], 1],
    cake: ["🎂", "Cake", "craft", [["milk", 3], ["sugar", 2], ["egg", 1], ["wheat", 3]], 1], bookshelf: ["📚", "Bookshelf", "craft", [["planks", 6], ["book", 3]], 1],
    hopper: ["🪣", "Hopper", "craft", [["iron", 5], ["chest", 1]], 1], golden_apple: ["🍏", "Golden Apple", "craft", [["gold", 8], ["apple", 1]], 1],
    beacon: ["🔆", "Beacon", "craft", [["glass", 5], ["star", 1], ["obsidian", 3]], 1], netherite: ["⬛", "Netherite Ingot", "craft", [["scrap", 4], ["gold", 4]], 1],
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
    $("#t-icon").textContent = r[0];
    $("#t-name").textContent = r[1];
    $("#t-price").textContent = `Buy ${coinText(buyP)} · ${sellP ? "Sell " + coinText(sellP) : "Not bought"}`;
    $("#t-left").textContent = `${Math.max(2, Math.min(512, Math.floor(4000 / Math.max(v, .01))))} left`;
    $("#p-value").innerHTML = coinHTML(v);
    $("#p-buy").innerHTML = coinHTML(Math.max(1, Math.round(v * buyM)));
    $("#p-sell").innerHTML = sellR <= 0 ? "won't buy" : coinHTML(Math.max(1, Math.round(v * sellR)));
    $("#worth-warn").hidden = sellR < buyM;
  }
  function initWorth() {
    $("#worth-item").innerHTML = CHOICES.map((id) => `<option value="${id}">${RECIPES[id][0]} ${RECIPES[id][1]}</option>`).join("");
    const bind = (s, o, set) => $(s).addEventListener("input", (e) => { set(parseFloat(e.target.value)); $(o).textContent = e.target.value; renderWorth(); });
    bind("#s-craft", "#o-craft", (v) => (markup = v));
    bind("#s-buy", "#o-buy", (v) => (buyM = v));
    bind("#s-sell", "#o-sell", (v) => (sellR = v));
    $("#worth-item").addEventListener("change", renderWorth);
    renderWorth();
  }

  // ------------------------------------------------------------------ toy: villagers
  const GOODS = { wheat: ["🌾", "Wheat", 1], carrot: ["🥕", "Carrots", 1], potato: ["🥔", "Potatoes", 1], stick: ["🥢", "Sticks", .45], feather: ["🪶", "Feathers", 1],
    flint: ["🪨", "Flint", 1], paper: ["📜", "Paper", 1.1], book: ["📘", "Books", 9.13], cod: ["🐟", "Cod", 2], salmon: ["🍣", "Salmon", 3],
    clay: ["🧱", "Clay", 1], stone: ["⬜", "Stone", 1.5], coal: ["⚫", "Coal", 4], pork: ["🥓", "Porkchops", 3] };
  const JOBS = [
    ["🧑‍🌾", "Farmer", [["wheat", 16, 32], ["carrot", 16, 32], ["potato", 16, 32]]], ["🏹", "Fletcher", [["stick", 32, 64], ["feather", 8, 16], ["flint", 8, 16]]],
    ["📚", "Librarian", [["paper", 16, 32], ["book", 4, 8]]], ["🎣", "Fisherman", [["cod", 6, 12], ["salmon", 4, 10]]],
    ["⛏️", "Mason", [["clay", 10, 20], ["stone", 16, 32]]], ["🥩", "Butcher", [["coal", 12, 24], ["pork", 6, 12]]],
  ];
  let villagers = [], hotbar = [], selected = -1, earned = 0, hearts = 0;
  function newRequest(job) {
    const [k, a, b] = job[2][rand(0, job[2].length - 1)];
    const n = rand(a, b);
    return { item: k, n, reward: Math.max(1, Math.round(GOODS[k][2] * n * 1.5)) };
  }
  function renderVillagers() {
    $("#villagers").innerHTML = villagers.map((v, i) => `<button class="villager-card" data-v="${i}" aria-label="${v.job[1]} wants ${v.req.n} ${GOODS[v.req.item][1]} for ${coinText(v.req.reward)}">
      <span class="wants">${GOODS[v.req.item][0]} ${v.req.n} for ${coinText(v.req.reward)}</span><span class="face" aria-hidden="true">${v.job[0]}</span><span class="job">${v.job[1]}</span></button>`).join("");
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
    $("#hearts").textContent = "♥".repeat(hearts) + "♡".repeat(5 - hearts);
    if (earned >= 1000 && !deliver.party) { deliver.party = true; confetti(90); toast("An emerald's worth of deliveries!"); }
    renderHotbar();
    setTimeout(() => { v.req = newRequest(v.job); renderVillagers(); }, reduced ? 0 : 500);
  }
  function initVillagers() {
    const jobs = [...JOBS].sort(() => Math.random() - .5).slice(0, 3);
    villagers = jobs.map((job) => ({ job, req: newRequest(job) }));
    renderVillagers();
    refill();
    $("#refill").addEventListener("click", () => { refill(); $("#vill-msg").textContent = "Fresh hotbar. Pick a stack."; });
  }

  // ------------------------------------------------------------------ command finder
  const CMDS = [
    ["Shopfront", "/market", "Travel to the Market Square"], ["Shopfront", "/market leave", "Go back to where you came from"],
    ["Shopfront", "/market rent", "Rent the plot you stand on"], ["Shopfront", "/market extend", "Pay rent ahead"],
    ["Shopfront", "/market autorenew on", "Renew your rent automatically"], ["Shopfront", "/market plots", "List your plots"],
    ["Shopfront", "/market home", "Go to your plot"], ["Shopfront", "/market trust <player>", "Let someone build on your plot"],
    ["Shopfront", "/market name <name>", "Name your shop"], ["Shopfront", "/market greeting <text>", "Set the greeting visitors see"],
    ["Shopfront", "/market merge <direction>", "Merge plots into one shop"], ["Shopfront", "/market unmerge <direction>", "Split a merged shop"],
    ["Shopfront", "/market transfer <player>", "Hand a plot over"], ["Shopfront", "/market abandon", "Give a plot up"],
    ["Shopfront", "/market directory", "Open the Market Directory"], ["Shopfront", "/market dashboard", "Open the Merchant Dashboard"],
    ["Shopfront", "/market employee <player> <role>", "Hire a manager, stockkeeper or cashier"], ["Shopfront", "/market fire <player>", "Let an employee go"],
    ["Shopfront", "/market salary <name> <amount>", "Pay an employee every salary period"], ["Shopfront", "/market stock threshold <n>", "Set the low-stock alert"],
    ["Shopfront", "/market ship [count]", "Send the held stack to your Delivery Crate"], ["Shopfront", "/market loyalty card", "See your loyalty tier at a shop"],
    ["Shopfront", "/market discount <tier> <percent>", "Give loyal customers a discount"], ["Shopfront", "/market history", "Recent sales"],
    ["Shopfront", "/market report", "Takings, salaries and taxes"], ["Shopfront", "/market open", "Open your shop"], ["Shopfront", "/market close", "Close your shop"],
    ["Shopfront", "/market promote", "Promote your shop in the Directory"], ["Shopfront", "/market review <stars> [comment]", "Review a shop you bought from"],
    ["Shopfront", "/market reviews", "Read a shop's reviews"], ["Shopfront", "/market shopoftheweek", "This week's best-selling shop"],
    ["Shopfront", "/market wanted", "Open the Wanted board of buy orders"], ["Shopfront", "/market wanted post <count> <price each>", "Post a buy order for the held item"],
    ["Shopfront", "/market pickup", "Collect items bought for you"], ["Shopfront", "/market prices", "Price check for the held item"],
    ["Shopfront", "/market help", "Every Market command, grouped"], ["Shopfront", "/shop", "Open the Shop Terminal catalogue (if allowed)"],
    ["Shopfront", "/shop value", "What the held item is worth"], ["Shopfront", "/shop admin price <item> <price>", "Set a Shop Terminal price (operator)"],
    ["Shopfront", "/shop admin restock", "Refill the Shop Terminal now (operator)"], ["Shopfront", "/market event start <type> <minutes>", "Run a festival or rent sale (operator)"],
    ["Shopfront", "/market admin rebuild streets", "Rebuild the Market's streets (operator)"], ["Shopfront", "/market admin wipe", "A fresh Market at the next restart (operator)"],
    ["Townhall", "/vote", "Vote links, your votes and streak"], ["Townhall", "/votetop", "This month's top voters"], ["Townhall", "/voteparty", "Votes until the next vote party"],
    ["Townhall", "/keys", "Your virtual crate keys"], ["Townhall", "/crates", "Browse every crate and its prizes"],
    ["Townhall", "/crate set <crate>", "Point the crate you look at to a crate file (operator)"], ["Townhall", "/crate give <player> <crate> [count]", "Give crate keys (operator)"],
    ["Townhall", "/townhall info", "Votifier key and token, ready to copy (operator)"], ["Townhall", "/townhall testvote <player>", "Send a real test vote (operator)"],
    ["Townhall", "/townhall reload", "Reload votes, crates and buttons (operator)"], ["Townhall", "/home", "Your homes in a list screen"],
    ["Townhall", "/sethome [name]", "Save a home where you stand"], ["Townhall", "/delhome <name>", "Delete a home"], ["Townhall", "/spawn", "Go to spawn"],
    ["Townhall", "/setspawn", "Set spawn to the exact block you stand on (operator)"], ["Townhall", "/warp", "The server's warps in a list screen"],
    ["Townhall", "/setwarp <name>", "Create a warp (operator)"], ["Townhall", "/tpa", "Ask to teleport to someone, or ask them over"],
    ["Townhall", "/tpaccept", "Accept a teleport request"], ["Townhall", "/back", "Go back to where you were, or where you died"], ["Townhall", "/rtp", "Teleport somewhere random and safe"],
    ["Townhall", "/heal", "Heal yourself"], ["Townhall", "/feed", "Fill your hunger"], ["Townhall", "/fly", "Toggle flying"], ["Townhall", "/gmc", "Creative mode"],
    ["Townhall", "/repair all", "Repair everything you carry"], ["Townhall", "/invsee <player>", "Look in someone's inventory"], ["Townhall", "/ec", "Open your ender chest"],
    ["Townhall", "/workbench", "A crafting table anywhere"], ["Townhall", "/trash", "Throw items away"], ["Townhall", "/inventory", "Your personal backpack"],
    ["Townhall", "/kit <name>", "Claim a kit"], ["Townhall", "/kit create <name> [cooldown]", "Save your hotbar as a kit (operator)"],
    ["Townhall", "/rename <name>", "Rename the held item"], ["Townhall", "/addlore <text>", "Add a lore line to the held item"], ["Townhall", "/skull <player>", "Get a player's head"],
    ["Townhall", "/r <message>", "Reply to your last whisper"], ["Townhall", "/nick <name>", "Set a nickname"], ["Townhall", "/afk", "Mark yourself away"],
    ["Townhall", "/seen <player>", "When someone was last online"], ["Townhall", "/playtime", "How long you've played"],
    ["Townhall", "/mute <player>", "Mute a player (operator)"], ["Townhall", "/tempban <player> <time>", "Ban someone for a while (operator)"],
    ["Townhall", "/vanish", "Disappear from the tab list and the world (operator)"], ["Townhall", "/staffchat", "Talk to staff only"],
    ["Townhall", "/freeze <player>", "Stop a player moving (operator)"], ["Townhall", "/clean", "Clear dropped items nearby (operator)"],
    ["Townhall", "/day", "Make it day (operator)"], ["Townhall", "/balance", "Your money, history and the Pay tab"], ["Townhall", "/pay <player> <amount>", "Pay another player"],
    ["Townhall", "/eco give <player> <amount>", "Give someone money (operator)"], ["Townhall", "/claims", "Your Flan claims, trust and the claim block shop"],
  ];
  let modFilter = "all";
  function renderCmds() {
    const q = $("#cmd-q").value.toLowerCase().trim();
    const words = q.split(/\s+/).filter(Boolean);
    const list = CMDS.filter(([mod, c, w]) => (modFilter === "all" || mod === modFilter) && words.every((x) => (c + " " + w).toLowerCase().includes(x)));
    $("#cmd-count").textContent = list.length === CMDS.length ? `${list.length} commands` : list.length ? `${list.length} of ${CMDS.length} commands` : `Nothing matches "${q}". Try a shorter word, like "tp" or "shop".`;
    $("#cmds").innerHTML = list.map(([mod, c, w]) => `<li><button class="cmd" data-mod="${mod}" data-c="${esc(c)}"><code>${esc(c)}</code><span class="what">${esc(w)}</span><span class="mod">${mod}</span></button></li>`).join("");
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
  const GUIDES = {
    shopfront: ["Shopfront", [["index", "Overview"], ["getting-started", "Getting started"], ["furniture", "Shop furniture"], ["the-market", "The Market"],
      ["running-a-shop", "Running a shop"], ["advertising", "Advertising"], ["trading", "Trading between players"], ["village-commerce", "Village commerce"],
      ["commands", "Commands"], ["configuration", "Configuration"], ["data-packs", "Data packs"], ["admin", "Server admin"]]],
    townhall: ["Townhall", [["index", "Overview"], ["getting-started", "Getting started"], ["voting", "Voting"], ["crates", "Crates"], ["commands", "Commands"],
      ["teleports", "Spawn and teleports"], ["money-and-claims", "Money and claims"], ["permissions", "Permissions and LuckPerms"], ["configuration", "Configuration"]]],
  };
  const slug = (t) => t.toLowerCase().trim().replace(/<[^>]+>/g, "").replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
  const cache = {};

  function sideHTML(mod, page) {
    const other = mod === "shopfront" ? "townhall" : "shopfront";
    const [title, pages] = GUIDES[mod];
    return `<h2><a href="#/${mod}">${title}</a></h2><ul>${pages.map(([p, t]) => `<li><a href="#/${mod}${p === "index" ? "" : "/" + p}"${p === page ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
      <p class="other">Also see the <a href="#/${other}">${GUIDES[other][0]} guide</a>, or <a href="#/commands">find a command</a>.</p>`;
  }

  async function showDoc(mod, page, anchor) {
    $("#side").innerHTML = sideHTML(mod, page);
    const paper = $("#paper");
    const path = `${mod}/${page === "index" ? "README" : page}.md`;
    paper.innerHTML = `<p class="loading">Opening ${esc(GUIDES[mod][1].find((p) => p[0] === page)?.[1] || "page")}…</p>`;
    try {
      if (!cache[path]) {
        const r = await fetch(path);
        if (!r.ok) throw new Error(r.status);
        cache[path] = await r.text();
      }
    } catch (e) {
      paper.innerHTML = `<h1>That page didn't load</h1><p>Check your connection and try again, or read it on <a href="https://github.com/voidpulsaryt/Voidpulsar-Mod-Wiki/blob/main/${path}">GitHub</a>.</p>`;
      return;
    }
    let md = cache[path];
    const cut = md.indexOf("\n---\n\n**Need help");
    if (cut > 0) md = md.slice(0, cut);
    paper.innerHTML = marked.parse(md);
    const baseUrl = new URL(path, location.href.split("#")[0]);
    $$("h1, h2, h3", paper).forEach((h) => (h.id = slug(h.textContent)));
    $$("img", paper).forEach((img) => {
      const src = img.getAttribute("src");
      if (src && !/^https?:/.test(src)) img.src = new URL(src, baseUrl).href;
      img.loading = "lazy";
    });
    $$("a", paper).forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; return; }
      const m = href.match(/^(?:\.\.\/)?(?:(shopfront|townhall)\/)?([\w-]+)\.md(?:#([\w-]+))?$/);
      if (m) {
        if (m[2] === "README") m[2] = "index";
        const toMod = m[1] || (href.startsWith("../") ? "" : mod);
        if (!toMod && m[2] === "index") { a.setAttribute("href", "#/"); return; }
        a.setAttribute("href", `#/${toMod || mod}${m[2] === "index" ? "" : "/" + m[2]}${m[3] ? "~" + m[3] : ""}`);
      } else if (href.startsWith("#")) a.setAttribute("href", `#/${mod}${page === "index" ? "" : "/" + page}~${href.slice(1)}`);
    });
    document.title = `${$("h1", paper)?.textContent || GUIDES[mod][0]}: ${GUIDES[mod][0]} guide`;
    if (anchor) { const t = document.getElementById(anchor); if (t) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }
    else window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------------ routing
  const VIEWS = ["home", "play", "commands", "config", "screens", "docs"];
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [pathPart, anchor] = h.split("~");
    const parts = pathPart.split("/").filter(Boolean);
    let view = "home";
    if (parts[0] === "play") view = "play";
    else if (parts[0] === "commands") view = "commands";
    else if (parts[0] === "config") view = "config";
    else if (parts[0] === "screens") view = "screens";
    else if (GUIDES[parts[0]]) view = "docs";
    VIEWS.forEach((v) => ($(`#view-${v}`).hidden = v !== view));
    $$(".links a").forEach((a) => {
      const target = a.getAttribute("href").slice(2);
      a.toggleAttribute("aria-current", target === parts[0]);
      if (target === parts[0]) a.setAttribute("aria-current", "page");
    });
    if (view === "docs") {
      const page = parts[1] && GUIDES[parts[0]][1].some((p) => p[0] === parts[1]) ? parts[1] : "index";
      showDoc(parts[0], page, anchor);
    } else if (view === "config") {
      document.title = "Config editor: Voidpulsar Mods";
      if (!anchor) window.scrollTo(0, 0);
      window.vpConfigEditor(anchor);
    } else {
      document.title = { play: "Try the mods", commands: "Find a command", screens: "Screenshots" }[view] ? `${{ play: "Try the mods", commands: "Find a command", screens: "Screenshots" }[view]}: Voidpulsar Mods` : "Voidpulsar Mods: Shopfront and Townhall";
      if (!anchor) window.scrollTo(0, 0);
    }
  }

  // ------------------------------------------------------------------ screenshots
  const SHOTS = [
    ["Townhall", "townhall/00-six-crate-models.png", "The six crate models", "Classic, Supply Crate, Strongbox, Royal Coffer, Reliquary and Ender Vault, each with its name floating above it."],
    ["Townhall", "townhall/01-crate-catalog.png", "Crate catalogue", "/crates shows every crate. Pick one to see its rewards."],
    ["Townhall", "townhall/02-crate-preview.png", "Crate preview", "Every prize, your keys and how many you've opened. Hover a prize to see its chance."],
    ["Townhall", "townhall/03-crate-spinning.png", "The reel spinning", "The prize is already picked on the server; the reel just shows it."],
    ["Townhall", "townhall/04-crate-won.png", "A prize won", "The reel lands on your prize. Open again if you have more keys."],
    ["Townhall", "townhall/05-configurator-models.png", "Crate setup: models", "Admins pick a crate's model with the crate wand. It changes the look, not the rewards."],
    ["Townhall", "townhall/06-configurator-rewards.png", "Crate setup: rewards", "Pick which reward profile a crate uses."],
    ["Townhall", "townhall/07-configurator-settings.png", "Crate setup: settings", "Turn opening on or off and set the floating label."],
    ["Townhall", "townhall/08-homes.png", "Homes", "Search, teleport to or delete your homes, or set one where you stand."],
    ["Townhall", "townhall/09-teleport-requests.png", "Teleport to a player", "Send a /tpa or /tpahere request to anyone online."],
    ["Townhall", "townhall/10-warps.png", "Warps", "Search the server's warps and go to one."],
    ["Townhall", "townhall/11-money-balance.png", "Balance", "Your bank balance and your recent payments and rewards."],
    ["Townhall", "townhall/12-money-pay.png", "Paying a player", "Pick a player and send them money from your bank."],
    ["Townhall", "townhall/13-money-admin.png", "Money admin", "Ops see a player's history and give, take or set their money."],
    ["Townhall", "townhall/14-claims-overview.png", "Claims overview", "With Flan, /claims shows your claim blocks and claims, with Teleport buttons."],
    ["Townhall", "townhall/15-claims-trust.png", "Trusting players", "Make players co-owners of a claim or change their group."],
    ["Townhall", "townhall/16-claims-shop.png", "Buying claim blocks", "Packs of claim blocks, paid from your bank."],
    ["Shopfront", "shopfront/shop-terminal.webp", "Shop Terminal", "Buy and sell anything that has a value, by category, with restocks."],
    ["Shopfront", "shopfront/shop-terminal-history.webp", "Terminal history", "Everything you've bought and sold at the terminal."],
    ["Shopfront", "shopfront/supply-requests.webp", "Villager supply requests", "Villagers show what they want, and how many, above their heads."],
    ["Shopfront", "shopfront/village-market.webp", "A village market", "A market hall can generate in villages, with stalls, lanterns and bunting."],
    ["Shopfront", "shopfront/village-merchants.webp", "Village merchants", "Farmer, butcher, blacksmith, mason, gardener, jeweler and two vending machines."],
    ["Shopfront", "shopfront/village-farmer.webp", "Buying from a merchant", "Merchants sell food, tools and blocks for coins, and buy crops, ore and stone."],
    ["Shopfront", "shopfront/desert-market.webp", "Desert market", "Plains, desert, savanna, taiga and snowy villages each get their own style."],
    ["Shopfront", "shopfront/snowy-market.webp", "Snowy market", "Spruce, stone and an icy path."],
    ["Shopfront", "shopfront/furniture-that-trades.webp", "Furniture that trades", "Counters, shelves and baskets that are real Lightman's Currency traders."],
    ["Shopfront", "shopfront/connected-furniture.webp", "Connected furniture", "Counters, glass cases and awnings join into one long shopfront."],
    ["Shopfront", "shopfront/market-stalls.webp", "Market stalls", "Frames and canopies in every wood and all 16 colours."],
    ["Shopfront", "shopfront/billboards.webp", "Billboards", "Show an item and a few lines of text. Glowing ones light up at night."],
    ["Shopfront", "shopfront/dashboard.webp", "Merchant Dashboard", "Every plot, visitor and restock alert in one screen."],
    ["Shopfront", "shopfront/staff.webp", "Staff", "Hire managers, stockkeepers and cashiers and pay them a salary."],
    ["Shopfront", "shopfront/customer-discount.webp", "Loyal customers", "Loyal customers see their discounted price before they buy."],
    ["Shopfront", "shopfront/market-square.webp", "Market Square", "A fountain, benches and the Plot Office where you arrive in the Market."],
    ["Shopfront", "shopfront/market-streets.webp", "Market streets", "Sidewalks, street lamps and a For Rent sign at every plot."],
    ["Shopfront", "shopfront/new-blocks.webp", "The blocks", "Bunting, benches, planters, scales, crates and more."],
  ];
  let shotFilter = "all", shotList = [], shotAt = 0;
  function renderShots() {
    shotList = SHOTS.filter((s) => shotFilter === "all" || s[0] === shotFilter);
    $("#shots").innerHTML = shotList.map((s, i) => `<figure class="shot" data-mod="${s[0]}"><button data-i="${i}" aria-label="Open ${esc(s[2])} full size"><img src="images/${s[1]}" alt="${esc(s[2])}: ${esc(s[3])}" loading="lazy"></button><figcaption><b>${esc(s[2])}</b> ${esc(s[3])}</figcaption></figure>`).join("");
  }
  function showShot(i) {
    shotAt = (i + shotList.length) % shotList.length;
    const s = shotList[shotAt];
    $("#lb-img").src = "images/" + s[1];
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

  // ------------------------------------------------------------------ go
  buildStreet();
  initCrates();
  initWorth();
  initVillagers();
  initCmds();
  initShots();
  addEventListener("hashchange", route);
  route();
})();
