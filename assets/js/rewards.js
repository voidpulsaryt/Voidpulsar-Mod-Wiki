"use strict";
// The /rewards page: forms for Townhall's JSON files (votes.json, daily.json and crates/*.json).
// It starts from the files Townhall writes on first start (assets/data/townhall-files.json) or the
// visitor's own, and keeps anything it has no form for, so a loaded file comes back out intact.
(() => {
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const esc = (s) => VP.esc(s);
    const RARITIES = ["common", "uncommon", "rare", "epic", "legendary"];
    const RARITY_COLOUR = { common: "#c9c6da", uncommon: "#7be08a", rare: "#5fc8ff", epic: "#d98cff", legendary: "#ffc93c" };
    /** Each reward type and the fields it reads (from Townhall's Reward.java). */
    const REWARDS = {
        item: { label: "Item", fields: [["item/id", "Item ID", "text", "minecraft:diamond"], ["item/count", "Count", "number"]] },
        money: { label: "Money", needs: "Lightman's Currency", fields: [["amount", "Amount", "text", "5-lightmanscurrency:coin_iron"]] },
        key: { label: "Crate key", fields: [["crate", "Crate", "text", "vote"], ["count", "Count", "number"]] },
        xp: { label: "Experience", fields: [["levels", "Levels", "number"], ["points", "or points", "number"]] },
        command: { label: "Command", fields: [["command", "Command", "text", "give {player} minecraft:cake"], ["description", "Shown to the player", "text", "a cake"]] },
        message: { label: "Message", fields: [["text", "Text", "text", "&aThanks!"]] },
        claim_blocks: { label: "Claim blocks", needs: "Flan", fields: [["amount", "Blocks", "number"]] },
        market_rent: { label: "Free plot rent", needs: "Shopfront", fields: [["periods", "Rent periods", "number"]] },
        promote: { label: "Shop promotion", needs: "Shopfront", fields: [["hours", "Hours", "number"]] },
    };
    /** Vote lists Townhall's default file already knows the link pattern for. Others take a pasted link. */
    const VOTE_SITES = [
        ["PlanetMinecraft", "https://www.planetminecraft.com/server/YOUR-SERVER/vote/"],
        ["Minecraft-MP", "https://minecraft-mp.com/server/YOUR-ID/vote/"],
        ["Minecraft Server List", "https://minecraft-server-list.com/server/YOUR-ID/vote/"],
        ["TopG", "https://topg.org/minecraft-servers/server-YOUR-ID"],
        ["Another site", ""],
    ];
    let files = null, defaults = null;
    let tab = "votes", crateId = "vote";
    /* Paths: "party/rewards/0/count" */
    const parts = (p) => p.split("/").filter(Boolean);
    function getAt(o, p) {
        for (const k of parts(p)) {
            if (o == null)
                return undefined;
            o = o[k];
        }
        return o;
    }
    function setAt(o, p, v) {
        const ks = parts(p);
        for (const [i, k] of ks.slice(0, -1).entries()) {
            if (o[k] == null || typeof o[k] !== "object")
                o[k] = /^\d+$/.test(ks[i + 1]) ? [] : {};
            o = o[k];
        }
        const last = ks[ks.length - 1];
        if (v === undefined) {
            if (Array.isArray(o))
                o.splice(+last, 1);
            else
                delete o[last];
        }
        else
            o[last] = v;
    }
    const current = () => (tab === "votes" ? files.votes : tab === "daily" ? files.daily : files.crates[crateId]);
    /* Saving between visits */
    function save() { try {
        localStorage.setItem("vp-rewards", JSON.stringify({ ...files, open: [tab, crateId] }));
    }
    catch { /* fine, kept for this visit */ } }
    function load() { try {
        return JSON.parse(localStorage.getItem("vp-rewards") || "null");
    }
    catch {
        return null;
    } }
    const clone = (v) => JSON.parse(JSON.stringify(v));
    /* The file, laid out like Townhall's own: short things on one line, long things spread out */
    function format(v, pad = "") {
        const flat = JSON.stringify(v);
        if (v === null || typeof v !== "object" || flat.length <= 96)
            return flat.replace(/","/g, '", "').replace(/":/g, '": ').replace(/,\{/g, ", {").replace(/,\[/g, ", [");
        const inner = pad + "  ";
        if (Array.isArray(v))
            return "[\n" + v.map((x) => inner + format(x, inner)).join(",\n") + "\n" + pad + "]";
        return "{\n" + Object.entries(v).map(([k, x]) => inner + JSON.stringify(k) + ": " + format(x, inner)).join(",\n") + "\n" + pad + "}";
    }
    const fileName = () => (tab === "votes" ? "votes.json" : tab === "daily" ? "daily.json" : `${crateId}.json`);
    const filePath = () => (tab === "crate" ? `config/townhall/crates/${fileName()}` : `config/townhall/${fileName()}`);
    /* Form pieces */
    const field = (label, p, kind = "text", hint = "", wide = false) => {
        const v = getAt(current(), p);
        return `<label class="rw-f${wide ? " wide" : ""}"><span>${label}</span><input class="${kind === "number" ? "num" : "txt"}" data-p="${p}" data-kind="${kind}" ${kind === "number" ? 'type="number" inputmode="numeric"' : 'spellcheck="false"'} value="${esc(v ?? "")}" placeholder="${esc(hint)}"></label>`;
    };
    const toggle = (label, p, def = true) => {
        const v = getAt(current(), p) ?? def;
        return `<div class="rw-f"><span>${label}</span><button type="button" class="mc-toggle" role="switch" aria-checked="${!!v}" data-p="${p}" data-kind="bool"><span>${v ? "On" : "Off"}</span></button></div>`;
    };
    const choice = (label, p, options, def) => {
        const v = getAt(current(), p) ?? def;
        return `<label class="rw-f"><span>${label}</span><select class="txt" data-p="${p}" data-kind="text">${options.map(([val, text]) => `<option value="${val}"${val === v ? " selected" : ""}>${text}</option>`).join("")}</select></label>`;
    };
    const section = (title, about, body) => `<section class="rw-sec"><header><h2>${title}</h2>${about ? `<p>${about}</p>` : ""}</header><div class="rw-body">${body}</div></section>`;
    function rewardsHTML(p) {
        const list = getAt(current(), p) ?? [];
        const rows = list.map((r, i) => {
            const def = REWARDS[r.type] ?? { label: r.type, fields: [] };
            const at = `${p}/${i}`;
            const types = Object.entries(REWARDS).map(([t, d]) => `<option value="${t}"${t === r.type ? " selected" : ""}>${d.label}${d.needs ? ` (${d.needs})` : ""}</option>`).join("");
            return `<div class="rw-reward"><select class="txt rw-type" data-p="${at}/type" data-kind="type" aria-label="Reward type">${types}</select>
        ${def.fields.map(([fp, label, kind, hint]) => field(label, `${at}/${fp}`, kind, hint)).join("")}
        <button type="button" class="rw-x" data-act="remove" data-p="${at}" aria-label="Remove this reward">×</button></div>`;
        }).join("");
        return `<div class="rw-rewards">${rows || '<p class="rw-none">No rewards yet.</p>'}<button type="button" class="btn rw-add" data-act="add-reward" data-p="${p}">Add a reward</button></div>`;
    }
    /* votes.json */
    function votesHTML() {
        const v = files.votes;
        const sites = (v.sites ?? []).map((_, i) => `<div class="rw-row">${field("Name", `sites/${i}/name`)}${field("Vote page link", `sites/${i}/url`, "text", "https://...", true)}<button type="button" class="rw-x" data-act="remove" data-p="sites/${i}" aria-label="Remove this site">×</button></div>`).join("");
        const streaks = Object.keys(v.streaks?.rewards ?? {}).filter((k) => !k.startsWith("_")).sort((a, b) => +a - +b).map((day) => `<div class="rw-card"><div class="rw-card-head"><label class="rw-f"><span>Days in a row</span><input class="num" type="number" min="1" value="${esc(day)}" data-streak="${esc(day)}"></label><button type="button" class="rw-x" data-act="remove" data-p="streaks/rewards/${day}" aria-label="Remove this streak">×</button></div>${rewardsHTML(`streaks/rewards/${day}`)}</div>`).join("");
        return section("Vote sites", "The links players see with <code>/vote</code>.", `${sites}
        <div class="rw-row rw-picker"><label class="rw-f"><span>Add a site</span><select class="txt" id="rw-site">${VOTE_SITES.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select></label><button type="button" class="btn" data-act="add-site">Add</button></div>
        <div class="rw-help"><b>Connecting a vote site.</b> On your server's page on each list, find the Votifier settings and enter your server's address, Townhall's vote port (<code>8192</code> unless you changed <code>port</code> under <code>[votifier]</code> in <code>townhall-common.toml</code>, and open it in your host's firewall), and the public key from <code>config/townhall/votifier/public.key</code>. Sites using NuVotifier v2 ask for a token instead: it's in <code>tokens.json</code> in the same folder. <code>/townhall testvote &lt;player&gt;</code> checks the rewards.</div>`)
            + section("Messages", "<code>{player}</code> and <code>{service}</code> are filled in. Use &amp; colour codes.", field("Told to everyone", "broadcast", "text", "", true) + field("Told to the voter", "thanks", "text", "", true))
            + section("Every vote gives", "", rewardsHTML("perVote"))
            + section("Vote options", "", toggle("Keep votes for offline players", "offlineVotes") + field("Ignore repeat votes within (minutes)", "duplicateMinutes", "number"))
            + section("Streaks", "Days in a row with at least one vote. A streak survives as long as the next vote comes within the grace period.", field("Grace period (hours)", "streaks/graceHours", "number") + streaks + `<button type="button" class="btn rw-add" data-act="add-streak">Add a streak reward</button>`)
            + section("Vote party", "Every so many votes across the server, everyone online gets the party rewards.", field("Votes per party (0 = off)", "party/every", "number") + field("Party message", "party/message", "text", "", true)
                + choice("Progress bar", "party/bossbar", [["vote", "For a while after each vote"], ["always", "Always"], ["off", "Off"]], "vote") + field("Bar shows for (seconds)", "party/bossbarSeconds", "number", "30") + rewardsHTML("party/rewards"))
            + section("Reminders", "", field("Remind players to vote every (minutes, 0 = never)", "reminder/minutes", "number") + toggle("Remind when they join", "reminder/onJoin"));
    }
    /* daily.json */
    function dailyHTML() {
        const days = (files.daily.days ?? []).map((_, i) => `<div class="rw-card"><div class="rw-card-head"><h3>Day ${i + 1}</h3><button type="button" class="rw-x" data-act="remove" data-p="days/${i}" aria-label="Remove day ${i + 1}">×</button></div>${rewardsHTML(`days/${i}`)}</div>`).join("");
        return section("Daily rewards", "Players claim once a day with <code>/daily</code>. Missing a day starts again from day 1.", toggle("On", "enabled") + choice("After the last day", "afterLastDay", [["repeat", "Keep giving the last day's rewards"], ["restart", "Start again from day 1"]], "repeat")
            + toggle("Remind players when they join", "remindOnJoin") + field("Told to everyone on a claim", "claimed", "text", "{player} claimed day {day}", true))
            + section("Days", "", `<div class="rw-days">${days}</div><button type="button" class="btn rw-add" data-act="add-day">Add a day</button>`);
    }
    /* crates/<id>.json */
    function crateHTML() {
        const c = current();
        const total = (c.prizes ?? []).reduce((n, p) => n + Math.max(0, +p.weight || 0), 0);
        const prizes = (c.prizes ?? []).map((p, i) => {
            const pct = total ? ((Math.max(0, +p.weight || 0) / total) * 100) : 0;
            return `<div class="rw-card rw-prize" style="--r:${RARITY_COLOUR[p.rarity] ?? "#c9c6da"}"><div class="rw-card-head">
          ${field("Prize name", `prizes/${i}/name`, "text", "&bDiamonds", true)}
          <button type="button" class="rw-x" data-act="remove" data-p="prizes/${i}" aria-label="Remove this prize">×</button></div>
        <div class="rw-row">${choice("Rarity", `prizes/${i}/rarity`, RARITIES.map((r) => [r, r[0].toUpperCase() + r.slice(1)]), "common")}${field("Weight", `prizes/${i}/weight`, "number")}
          <p class="rw-chance" data-chance="${i}">${pct.toFixed(pct < 1 ? 2 : 1)}% chance</p>${field("Shown as item (optional)", `prizes/${i}/display/id`, "text", "minecraft:gold_nugget")}</div>
        ${rewardsHTML(`prizes/${i}/rewards`)}</div>`;
        }).join("");
        const announce = c.announce ?? [];
        return section("Crate", `Saved as <code>crates/${esc(crateId)}.json</code>. The file name is the crate's ID, used by key rewards and <code>/crate</code> commands.`, field("Name", "name", "text", "&6Vote Crate") + field("Key name", "keyName", "text", "&6Vote Key")
            + `<div class="rw-f wide"><span>Announce wins to the whole server</span><div class="rw-checks">${RARITIES.map((r) => `<label class="check"><input type="checkbox" data-announce="${r}"${announce.includes(r) ? " checked" : ""}> ${r[0].toUpperCase() + r.slice(1)}</label>`).join("")}</div></div>`
            + toggle("Listed in /crates", "inCatalog") + toggle("Can be opened from /crates without the block", "remoteOpen", false) + field("Icon in /crates", "catalogIcon/id", "text", "townhall:crate"))
            + section("Prizes", `The chance of each prize is its weight out of all the weights (${total} in total).`, prizes + `<button type="button" class="btn rw-add" data-act="add-prize">Add a prize</button>`);
    }
    /* Problems worth flagging before the file goes on a server */
    function checks() {
        const out = [], c = current();
        const rewardLists = [];
        if (tab === "votes") {
            for (const s of c.sites ?? [])
                if (/YOUR-/.test(s.url ?? ""))
                    out.push(`Replace the YOUR-... part of the ${s.name} link with your server's page.`);
            rewardLists.push(c.perVote ?? [], c.party?.rewards ?? [], ...Object.values(c.streaks?.rewards ?? {}).filter(Array.isArray));
        }
        if (tab === "daily") {
            if (!(c.days ?? []).length)
                out.push("There are no days, so there's nothing to claim.");
            rewardLists.push(...(c.days ?? []));
        }
        if (tab === "crate") {
            if (!(c.prizes ?? []).some((p) => +p.weight > 0))
                out.push("At least one prize needs a weight above 0, or the crate won't load.");
            for (const p of c.prizes ?? [])
                rewardLists.push(p.rewards ?? []);
        }
        for (const list of rewardLists)
            for (const r of list) {
                if (r.type === "item" && !r.item?.id)
                    out.push("An item reward has no item ID.");
                if (r.type === "key" && !r.crate)
                    out.push("A crate key reward doesn't say which crate.");
                if (r.type === "key" && r.crate && files && !files.crates[r.crate])
                    out.push(`A key reward is for a crate called "${r.crate}", which isn't one of the crates here. That's fine if it's on your server.`);
                if (r.type === "money" && !r.amount)
                    out.push("A money reward has no amount.");
            }
        return [...new Set(out)];
    }
    /* Drawing */
    function render() {
        if (!files)
            return;
        $$("#rw-tabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.file === tab)));
        $("#rw-crate-pick").hidden = tab !== "crate";
        if (tab === "crate") {
            if (!files.crates[crateId])
                crateId = Object.keys(files.crates)[0] ?? "";
            $("#rw-crate").innerHTML = Object.keys(files.crates).map((id) => `<option value="${esc(id)}"${id === crateId ? " selected" : ""}>${esc(id)}</option>`).join("");
        }
        $("#rw-form").innerHTML = tab === "crate" && !crateId ? '<p class="empty">No crates yet. Add one above.</p>' : tab === "votes" ? votesHTML() : tab === "daily" ? dailyHTML() : crateHTML();
        preview();
    }
    function preview() {
        if (!files)
            return;
        const text = tab === "crate" && !crateId ? "" : format(current()) + "\n";
        $("#rw-preview").textContent = text;
        $("#rw-path").textContent = filePath();
        const c = text ? checks() : [];
        $("#rw-checks").innerHTML = c.map((t) => `<li>${esc(t)}</li>`).join("");
        $("#rw-checks").hidden = !c.length;
        save();
    }
    function refreshChances() {
        const c = current(), total = (c.prizes ?? []).reduce((n, p) => n + Math.max(0, +p.weight || 0), 0);
        for (const el of $$("[data-chance]")) {
            const pct = total ? (Math.max(0, +c.prizes[+el.dataset.chance].weight || 0) / total) * 100 : 0;
            el.textContent = `${pct.toFixed(pct < 1 ? 2 : 1)}% chance`;
        }
    }
    // Townhall accepts an item reward written as a bare ID; the form always uses {"id": ...}.
    function tidy(o) {
        if (Array.isArray(o))
            o.forEach(tidy);
        else if (o && typeof o === "object") {
            if (o.type === "item" && typeof o.item === "string")
                o.item = { id: o.item, count: 1 };
            Object.values(o).forEach(tidy);
        }
        return o;
    }
    /* Reading a file someone already has */
    function importText(text, name = "") {
        let o;
        try {
            o = tidy(JSON.parse(text));
        }
        catch {
            return toast("That isn't valid JSON, so nothing was loaded", "Couldn't read it");
        }
        if (!o || typeof o !== "object")
            return toast("That file has no settings in it", "Couldn't read it");
        if (Array.isArray(o.days)) {
            files.daily = o;
            tab = "daily";
        }
        else if (Array.isArray(o.prizes)) {
            let id = name.replace(/\.json$/i, "").toLowerCase().replace(/[^a-z0-9_-]/g, "") || prompt("What's this crate's ID (its file name without .json)?", "vote") || "crate";
            id = id.toLowerCase().replace(/[^a-z0-9_-]/g, "") || "crate";
            files.crates[id] = o;
            crateId = id;
            tab = "crate";
        }
        else if (o.sites || o.perVote || o.party || o.streaks) {
            files.votes = o;
            tab = "votes";
        }
        else
            return toast("It doesn't look like votes.json, daily.json or a crate", "Couldn't tell which file it is");
        render();
        toast(name || fileName(), "Loaded");
    }
    const toast = (text, title = "") => window.vpToast?.(text, title);
    /* Wiring */
    function bind() {
        $("#rw-tabs").addEventListener("click", (e) => {
            const b = e.target.closest("button[data-file]");
            if (!b)
                return;
            tab = b.dataset.file;
            render();
        });
        $("#rw-crate").addEventListener("change", (e) => { crateId = e.target.value; render(); });
        $("#rw-new-crate").addEventListener("click", () => {
            const id = (prompt("A short ID for the new crate (letters, numbers, _ or -). It becomes the file name.", "") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
            if (!id)
                return;
            if (files.crates[id]) {
                crateId = id;
                render();
                return;
            }
            files.crates[id] = { name: `&6${id[0].toUpperCase()}${id.slice(1)} Crate`, keyName: `&6${id[0].toUpperCase()}${id.slice(1)} Key`, announce: ["epic", "legendary"], inCatalog: true, remoteOpen: false,
                prizes: [{ name: "&fIron Ingots", rarity: "common", weight: 10, rewards: [{ type: "item", item: { id: "minecraft:iron_ingot", count: 16 } }] }] };
            crateId = id;
            render();
        });
        $("#rw-del-crate").addEventListener("click", () => {
            if (!crateId || !confirm(`Remove the "${crateId}" crate from this page? Your server's file isn't touched.`))
                return;
            delete files.crates[crateId];
            crateId = Object.keys(files.crates)[0] ?? "";
            render();
        });
        const form = $("#rw-form");
        // typing changes the file without redrawing the form, so the cursor stays put
        form.addEventListener("input", (e) => {
            const t = e.target;
            if (!t.dataset.p || t.dataset.kind === "type")
                return;
            const raw = t.value;
            if (t.dataset.kind === "number")
                setAt(current(), t.dataset.p, raw === "" ? undefined : Number(raw));
            else
                setAt(current(), t.dataset.p, raw === "" && /\/(description|display\/id)$/.test(t.dataset.p) ? undefined : raw);
            if (/^prizes\/\d+\/weight$/.test(t.dataset.p))
                refreshChances();
            preview();
        });
        form.addEventListener("change", (e) => {
            const t = e.target;
            if (t.dataset.kind === "type") { // a new reward type has different fields
                const at = t.dataset.p.replace(/\/type$/, "");
                setAt(current(), at, starter(t.value));
                render();
            }
            else if (t.dataset.streak != null) { // renaming a streak's day keeps its rewards
                const day = String(Math.max(1, Math.round(+t.value || 1))), old = t.dataset.streak, s = current().streaks.rewards;
                if (day !== old && !s[day]) {
                    s[day] = s[old];
                    delete s[old];
                }
                render();
            }
            else if (t.dataset.announce) {
                const list = current().announce ?? (current().announce = []);
                const r = t.dataset.announce;
                if (t.checked && !list.includes(r))
                    list.push(r);
                if (!t.checked)
                    list.splice(list.indexOf(r), 1);
                list.sort((a, b) => RARITIES.indexOf(a) - RARITIES.indexOf(b));
                preview();
            }
            else if (/^prizes\/\d+\/rarity$/.test(t.dataset.p ?? ""))
                render();
        });
        form.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (!b)
                return;
            const c = current();
            if (b.dataset.kind === "bool") {
                const on = b.getAttribute("aria-checked") !== "true";
                b.setAttribute("aria-checked", String(on));
                b.firstElementChild.textContent = on ? "On" : "Off";
                setAt(c, b.dataset.p, on);
                preview();
                return;
            }
            switch (b.dataset.act) {
                case "remove":
                    setAt(c, b.dataset.p, undefined);
                    break;
                case "add-reward": {
                    const list = getAt(c, b.dataset.p) ?? [];
                    list.push(starter("item"));
                    setAt(c, b.dataset.p, list);
                    break;
                }
                case "add-site": {
                    const [name, url] = VOTE_SITES[+$("#rw-site").value];
                    (c.sites ??= []).push({ name: name === "Another site" ? "" : name, url });
                    break;
                }
                case "add-streak": {
                    const s = ((c.streaks ??= {}).rewards ??= {});
                    const days = Object.keys(s).filter((k) => /^\d+$/.test(k)).map(Number);
                    s[String(days.length ? Math.max(...days) + 7 : 7)] = [starter("key")];
                    break;
                }
                case "add-day":
                    (c.days ??= []).push([starter("xp")]);
                    break;
                case "add-prize":
                    (c.prizes ??= []).push({ name: "", rarity: "common", weight: 10, rewards: [starter("item")] });
                    break;
                default: return;
            }
            render();
        });
        $("#rw-copy").addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText($("#rw-preview").textContent ?? "");
                toast(fileName(), "Copied the file");
            }
            catch {
                toast("Select the text and press Ctrl+C", "Couldn't copy");
            }
        });
        $("#rw-download").addEventListener("click", () => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([$("#rw-preview").textContent ?? ""], { type: "application/json" }));
            a.download = fileName();
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 2000);
            toast(`Put it at ${filePath()}, then run /townhall reload`, "Downloaded " + fileName());
        });
        $("#rw-import").addEventListener("change", async (e) => {
            const f = e.target.files?.[0];
            if (f)
                importText(await f.text(), f.name);
            e.target.value = "";
        });
        $("#rw-paste").addEventListener("click", () => { const box = $("#rw-pastebox"); box.hidden = !box.hidden; if (!box.hidden)
            $("textarea", box).focus(); });
        $("#rw-paste-go").addEventListener("click", () => { importText($("#rw-pastebox textarea").value); $("#rw-pastebox").hidden = true; $("#rw-pastebox textarea").value = ""; });
        $("#rw-reset").addEventListener("click", () => {
            if (!confirm(`Put ${fileName()} back to Townhall's default?`))
                return;
            if (tab === "votes")
                files.votes = clone(defaults.votes);
            else if (tab === "daily")
                files.daily = clone(defaults.daily);
            else if (defaults.crates[crateId])
                files.crates[crateId] = clone(defaults.crates[crateId]);
            render();
        });
    }
    /** A new reward of a type, with sensible starting values. */
    function starter(type) {
        return {
            item: { type, item: { id: "minecraft:diamond", count: 1 } }, money: { type, amount: "5-lightmanscurrency:coin_iron" }, key: { type, crate: "vote", count: 1 },
            xp: { type, levels: 5 }, command: { type, command: "", description: "" }, message: { type, text: "" }, claim_blocks: { type, amount: 100 },
            market_rent: { type, periods: 1 }, promote: { type, hours: 24 },
        }[type] ?? { type };
    }
    /* Opened the first time someone visits /rewards */
    let started = false;
    window.vpRewards = async () => {
        if (started)
            return;
        started = true;
        try {
            defaults = await (await fetch("/assets/data/townhall-files.json")).json();
        }
        catch {
            $("#rw-form").innerHTML = '<p class="empty">The default files didn\'t load. Refresh the page to try again.</p>';
            started = false;
            return;
        }
        const saved = load();
        if (saved?.open) {
            [tab, crateId] = saved.open;
            delete saved.open;
        }
        files = tidy(saved ?? clone(defaults));
        bind();
        render();
    };
})();
