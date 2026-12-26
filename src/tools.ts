"use strict";

// The smaller tool pages: /permissions (Townhall's permission nodes), /setup (which mods you need and a
// checklist for setting them up), /blocks (Shopfront's blocks) and "What's new since my version" on /updates.

(() => {
  const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector(s) as T;
  const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
  const esc = (s: unknown) => VP.esc(s);
  const store = {
    get<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; } },
    set(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* kept for this visit */ } },
  };
  const json = async <T>(url: string): Promise<T> => (await fetch(url)).json();
  async function copy(text: string, title = "Copied to clipboard") {
    try { await navigator.clipboard.writeText(text); window.vpToast(text.length > 160 ? text.slice(0, 160) + "…" : text, title); }
    catch { window.vpToast(text, "Select it to copy"); }
  }
  /** A radio-style row of buttons: calls back with the chosen data value. */
  function seg(el: HTMLElement, key: string, onPick: (v: string) => void) {
    el.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
      if (!b) return;
      for (const x of $$("button", el)) x.setAttribute("aria-checked", String(x === b));
      onPick(b.dataset[key]!);
    });
  }
  const words = (s: string) => s.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string, q: string) => words(q).every((w) => text.toLowerCase().includes(w));

  /* ---------- /permissions ---------- */

  interface PermCmd { group: string; name: string; node: string; everyone: boolean; about: string }
  interface PermData { commands: PermCmd[]; extras: { node: string; everyone: boolean; about: string }[] }
  const GROUP_NAMES: Record<string, string> = {
    voting: "Voting and daily rewards", crates: "Crates", teleport: "Homes, warps and teleports", players: "Player tools",
    items: "Items", chat: "Chat", moderation: "Moderation", world: "Time and weather", economy: "Money (Lightman's Currency)",
    claims: "Claims (Flan)", admin: "Admin",
  };
  let perms: PermData | null = null;
  const permState = { who: "all", as: "node" };

  function permText(node: string) {
    const group = ($<HTMLInputElement>("#perm-group").value.trim() || "default").replace(/\s+/g, "_");
    return permState.as === "lp" ? `/lp group ${group} permission set ${node} true` : node;
  }

  function showPerms() {
    if (!perms) return;
    const q = $<HTMLInputElement>("#perm-q").value;
    const keep = (p: { node: string; everyone: boolean; about: string }, extra = "") =>
      (permState.who === "all" || (permState.who === "everyone") === p.everyone) && matches(`${p.node} ${p.about} ${extra}`, q);
    const row = (p: { node: string; everyone: boolean; about: string }) => `<tr>
        <td><button class="perm-node" type="button" data-node="${esc(p.node)}" title="Copy"><code>${esc(p.node)}</code></button></td>
        <td><span class="perm-who ${p.everyone ? "all" : "op"}">${p.everyone ? "Everyone" : "Operators"}</span></td>
        <td>${esc(p.about)}</td></tr>`;
    const table = (rows: string, label: string) => `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(label)}"><table class="perm-table">
        <thead><tr><th>Node</th><th>Default</th><th>Allows</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    let html = "", shown = 0;
    const groups = [...new Set(perms.commands.map((c) => c.group))];
    for (const g of groups) {
      const list = perms.commands.filter((c) => c.group === g && keep(c, `/${c.name}`));
      if (!list.length) continue;
      shown += list.length;
      html += `<h2>${esc(GROUP_NAMES[g] || g)}</h2>${table(list.map(row).join(""), `${GROUP_NAMES[g] || g} nodes`)}`;
    }
    const extras = perms.extras.filter((x) => keep(x, "extra"));
    if (extras.length) { shown += extras.length; html += `<h2>Extra nodes</h2><p class="perm-note">Not tied to one command.</p>${table(extras.map(row).join(""), "Extra nodes")}`; }
    $("#perm-list").innerHTML = html || `<p class="empty">No node matches "${esc(q)}". Try a command name, like "home".</p>`;
    $("#perm-count").textContent = `${shown} of ${perms.commands.length + perms.extras.length} nodes`;
  }

  let permsReady = false;
  window.vpPermissions = async () => {
    if (permsReady) return;
    permsReady = true;
    perms = await json<PermData>("/assets/data/townhall-perms.json");
    $("#perm-q").addEventListener("input", showPerms);
    $("#perm-group").addEventListener("input", () => { if (permState.as === "lp") showPerms(); });
    seg($("#perm-who"), "who", (v) => { permState.who = v; showPerms(); });
    seg($("#perm-as"), "as", (v) => { permState.as = v; $("#perm-group-row").hidden = v !== "lp"; showPerms(); });
    $("#perm-list").addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-node]");
      if (b) copy(permText(b.dataset.node!));
    });
    $("#perm-copy-all").addEventListener("click", () => {
      const nodes = $$<HTMLElement>("#perm-list [data-node]").map((b) => permText(b.dataset.node!));
      if (nodes.length) copy(nodes.join("\n"), `Copied ${nodes.length} lines`);
    });
    showPerms();
  };

  /* ---------- /setup: which mods, then a checklist ---------- */

  type Mod = "shopfront" | "townhall" | "charter";
  const WANTS: [id: string, label: string, mods: Mod[]][] = [
    ["shops", "Player shops and a market", ["shopfront"]],
    ["terminal", "A server shop with prices that change", ["shopfront"]],
    ["furniture", "Shop furniture and market stalls", ["shopfront"]],
    ["votes", "Rewards for voting", ["townhall"]],
    ["crates", "Crates and keys", ["townhall"]],
    ["daily", "Daily login rewards", ["townhall"]],
    ["essentials", "Homes, warps, /tpa, /rtp and /back", ["townhall"]],
    ["staff", "Staff tools: vanish, mute, freeze, kits", ["townhall"]],
    ["lobby", "A lobby where new players start", ["townhall"]],
    ["towns", "Towns and nations", ["charter"]],
    ["claims", "Land claims", ["charter"]],
    ["mail", "Mail, parcels and couriers", ["charter"]],
    ["sieges", "Wars and sieges", ["charter"]],
  ];
  const MODS: Record<Mod, { name: string; colour: string; line: string; needs: string }> = {
    shopfront: { name: "Shopfront", colour: "var(--shop)", line: "Shops, the Market, furniture and the Shop Terminal.", needs: "Needs <b>Lightman's Currency</b> 2.3.x. Flan is optional, for claims." },
    townhall: { name: "Townhall", colour: "var(--hall)", line: "Voting, crates, daily rewards and server commands.", needs: "Nothing else needed. Lightman's Currency adds money rewards and <code>/pay</code>; Flan adds <code>/claims</code>." },
    charter: { name: "Charter", colour: "var(--charter)", line: "Towns, nations, claims, mail and sieges.", needs: "Nothing else needed. Players pay in emeralds, or from their bank with Lightman's Currency." },
  };
  const STEPS: Record<Mod, [id: string, html: string][]> = {
    shopfront: [
      ["lc", `Install <b>Lightman's Currency</b> 2.3.x (1.21-2.3.0.6 or newer) on the server and every client.`],
      ["jar", `Put the same version of Shopfront on the server and every client. Minecraft 1.21.1, NeoForge 21.1.197 or newer.`],
      ["start", `Start the server once so Shopfront writes its three config files.`],
      ["config", `Check the settings in the <a href="/config">config editor</a>: plot rent, the Market, village prices.`],
      ["market", `Join and run <code>/market</code>. Check that the Plot Office in the Market Square lists the plots.`],
      ["terminal", `Place a Shop Terminal somewhere central if you want a server shop (<a href="/shopfront/village-commerce">Village commerce</a>).`],
      ["trader", `Try a shop: put an LC Trading Core on a Shop Counter and add a trade (<a href="/shopfront/furniture">Shop furniture</a>).`],
    ],
    townhall: [
      ["jar", `Put Townhall on the server and every client. Minecraft 1.21.1, NeoForge 21.1.197 or newer.`],
      ["start", `Start the server once. It makes <code>config/townhall/</code> with the vote keys, <code>votes.json</code>, <code>daily.json</code> and two example crates.`],
      ["port", `Open the vote port (8192, TCP) in your host's panel or firewall.`],
      ["lists", `Add your server to the vote lists. <code>/townhall info</code> shows the public key and token to give them.`],
      ["rewards", `Set the vote sites, vote rewards and daily rewards in the <a href="/rewards">reward files editor</a>, then <code>/townhall reload</code>.`],
      ["test", `Send a test vote with <code>/townhall testvote &lt;player&gt;</code>.`],
      ["lobby", `Join: new players start in <a href="/townhall/lobby">the lobby</a>, with the vote and legendary crates already there. Walk through its gate to reach spawn. Don't want a lobby? Turn it off in the <a href="/config">config editor</a>.`],
      ["spawn", `Stand where the lobby's gate should lead and run <code>/setspawn</code>.`],
      ["crate", `For more crates, place a Crate block, look at it and run <code>/crate set &lt;crate&gt;</code>.`],
      ["perms", `Decide who gets which commands in the <a href="/config">config editor</a>, or with LuckPerms using the <a href="/permissions">permission nodes</a>.`],
    ],
    charter: [
      ["jar", `Put Charter on the server and every client. Minecraft 1.21.1, NeoForge 21.1.197 or newer.`],
      ["start", `Start the server once so Charter writes <code>config/charter-common.toml</code>.`],
      ["money", `Decide how players pay: from their bank with Lightman's Currency, or in emeralds.`],
      ["prices", `Set town, claim and upkeep prices. Try them out in the <a href="/charter/costs">cost calculator</a> first.`],
      ["flan", `Moving from Flan? While Flan is still installed, run <code>/charter importflan</code> once, then remove Flan.`],
      ["town", `Join and make a test town with <code>/town new &lt;name&gt;</code>, then open <code>/town</code>.`],
      ["mail", `Craft a post box (three iron ingots, a chest and a fence) and send yourself a letter.`],
    ],
  };
  interface SetupSave { wants: string[]; done: Record<string, boolean> }
  let setup: SetupSave = { wants: [], done: {} };

  function chosenMods(): Mod[] {
    const mods = new Set<Mod>();
    for (const [id, , m] of WANTS) if (setup.wants.includes(id)) m.forEach((x) => mods.add(x));
    return (["shopfront", "townhall", "charter"] as Mod[]).filter((m) => mods.has(m));
  }

  function showSetup() {
    const mods = chosenMods();
    $("#setup-result").innerHTML = mods.length ? mods.map((m) => {
      const why = WANTS.filter(([id, , ms]) => ms.includes(m) && setup.wants.includes(id)).map(([, l]) => l.toLowerCase());
      return `<a class="setup-mod" href="/${m}" style="--c:${MODS[m].colour}">
        <span class="slot"><img src="/assets/tex/${m}/logo.png" alt="" width="32" height="32"></span>
        <b>${MODS[m].name}</b><span>For ${esc(why.join(", "))}.</span><small>${MODS[m].needs}</small></a>`;
    }).join("") : `<p class="empty">Tick what you want on your server and the mods for it show here.</p>`;

    const lists = mods.length ? mods : (["shopfront", "townhall", "charter"] as Mod[]);
    $("#setup-steps").innerHTML = lists.map((m) => {
      const steps = STEPS[m];
      const done = steps.filter(([id]) => setup.done[`${m}.${id}`]).length;
      return `<section class="setup-list" style="--c:${MODS[m].colour}">
        <h2>${MODS[m].name} <small>${done} of ${steps.length} done</small></h2>
        <div class="setup-bar" role="progressbar" aria-label="${MODS[m].name} setup" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${done}"><i style="width:${(done / steps.length) * 100}%"></i></div>
        <ol>${steps.map(([id, html]) => `<li><label><input type="checkbox" data-step="${m}.${id}"${setup.done[`${m}.${id}`] ? " checked" : ""}><span>${html}</span></label></li>`).join("")}</ol>
      </section>`;
    }).join("");
    $("#setup-steps-note").textContent = mods.length ? "Your ticks stay in this browser." : "Showing Shopfront, Townhall and Charter. Tick what you want above to see only the ones you need.";
  }

  let setupReady = false;
  window.vpSetup = () => {
    if (setupReady) return;
    setupReady = true;
    setup = { ...setup, ...store.get<Partial<SetupSave>>("vp-setup", {}) };
    $("#setup-wants").innerHTML = WANTS.map(([id, label, [m]]) =>
      `<label class="setup-want" style="--c:${MODS[m].colour}"><input type="checkbox" value="${id}"${setup.wants.includes(id) ? " checked" : ""}><span>${esc(label)}</span></label>`).join("");
    $("#setup-wants").addEventListener("change", () => {
      setup.wants = $$<HTMLInputElement>("#setup-wants input:checked").map((i) => i.value);
      store.set("vp-setup", setup);
      showSetup();
    });
    $("#setup-steps").addEventListener("change", (e) => {
      const box = e.target as HTMLInputElement;
      if (!box.dataset.step) return;
      setup.done[box.dataset.step] = box.checked;
      store.set("vp-setup", setup);
      const y = window.scrollY;
      showSetup();
      $<HTMLInputElement>(`[data-step="${box.dataset.step}"]`)?.focus({ preventScroll: true });
      window.scrollTo({ top: y });
    });
    $("#setup-clear").addEventListener("click", () => { setup.done = {}; store.set("vp-setup", setup); showSetup(); });
    showSetup();
  };

  /* ---------- /blocks: Shopfront's blocks ---------- */

  interface Block { id: string; name: string; kind: string; about: string; looks: number; trader: boolean; pic: boolean }
  let blocks: Block[] = [];
  let blockKind = "all";

  function showBlocks() {
    const q = $<HTMLInputElement>("#blk-q").value;
    const list = blocks.filter((b) => (blockKind === "all" || b.kind === blockKind) && matches(`${b.name} ${b.kind} ${b.about}`, q));
    $("#blk-grid").innerHTML = list.map((b) => `<article class="blk">
        <div class="blk-pic">${b.pic ? `<img src="/assets/blocks/${b.id}.png" alt="" width="120" height="120" loading="lazy">` : `<span aria-hidden="true">?</span>`}</div>
        <h2>${esc(b.name)}</h2>
        <p>${esc(b.about)}</p>
        <p class="blk-tags">${b.trader ? `<span class="trades">Can trade</span>` : `<span>${esc(b.kind)}</span>`}${b.looks > 1 ? `<span>${b.looks} looks</span>` : ""}</p>
      </article>`).join("") || `<p class="empty">Nothing matches "${esc(q)}".</p>`;
    $("#blk-count").textContent = `${list.length} of ${blocks.length} pieces`;
  }

  let blocksReady = false;
  window.vpBlocks = async () => {
    if (blocksReady) return;
    blocksReady = true;
    blocks = await json<Block[]>("/assets/data/shopfront-blocks.json");
    const kinds = [...new Set(blocks.map((b) => b.kind))];
    $("#blk-kinds").innerHTML = `<button role="radio" aria-checked="true" data-kind="all">All</button>` +
      kinds.map((k) => `<button role="radio" aria-checked="false" data-kind="${esc(k)}">${esc(k)}</button>`).join("");
    seg($("#blk-kinds"), "kind", (v) => { blockKind = v; showBlocks(); });
    $("#blk-q").addEventListener("input", showBlocks);
    showBlocks();
  };

  /* ---------- Download counts from CurseForge (api/downloads.js), shown once they arrive ---------- */

  (async () => {
    try {
      const r = await fetch("/api/downloads");
      if (!r.ok) return;
      const counts = await r.json() as Record<string, number>;
      const fmt = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
      for (const el of $$("[data-dl]")) {
        const n = counts[el.dataset.dl!];
        if (typeof n !== "number" || n <= 0) continue;
        el.textContent = ` ${fmt.format(n)} downloads on CurseForge.`;
        el.hidden = false;
      }
    } catch { /* no counts: nothing shows */ }
  })();

  /* ---------- What's new since my version (on /updates) ---------- */

  interface Note { mod: string; name: string; version: string; title: string; date: string | null; html: string }
  let notes: Note[] = [];
  const newer = (a: string, b: string) => {
    const x = a.split(".").map(Number), y = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  };

  function showSince() {
    const mod = $<HTMLSelectElement>("#since-mod").value;
    const vSel = $<HTMLSelectElement>("#since-ver");
    const versions = notes.filter((n) => n.mod === mod).map((n) => n.version);
    if (![...vSel.options].some((o) => o.value === vSel.value) || vSel.dataset.mod !== mod) {
      vSel.dataset.mod = mod;
      vSel.innerHTML = versions.map((v, i) => `<option value="${v}"${i === Math.min(1, versions.length - 1) ? " selected" : ""}>${v}</option>`).join("");
    }
    const mine = vSel.value;
    const list = notes.filter((n) => n.mod === mod && newer(n.version, mine));
    const out = $("#since-out");
    out.innerHTML = list.length
      ? `<p class="since-sum">${list.length} ${list.length === 1 ? "version" : "versions"} newer than ${esc(mine)}.</p>` +
        list.map((n) => `<details class="since-rel"${list.length < 3 ? " open" : ""}><summary><b>${esc(n.name)} ${esc(n.version)}</b>${n.title ? ` ${esc(n.title)}` : ""}${n.date ? ` <small>${esc(n.date)}</small>` : ""}</summary><div class="paper">${n.html}</div></details>`).join("")
      : `<p class="since-sum">${esc(mine)} is the newest version. Nothing to update.</p>`;
  }

  let sinceReady = false;
  window.vpSince = async () => {
    if (sinceReady || !document.getElementById("since")) return;
    sinceReady = true;
    notes = await json<Note[]>("/assets/data/notes.json");
    $("#since-mod").addEventListener("change", showSince);
    $("#since-ver").addEventListener("change", showSince);
    showSince();
  };
})();
