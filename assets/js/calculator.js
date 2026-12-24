"use strict";
// The Charter cost calculator on /charter/costs. The maths follows Towns.newDay, Towns.upkeep,
// Towns.maxChunks and Nations.payUpkeep in Charter's source, so the numbers match what the server does.
(() => {
    "use strict";
    // Almost everything looked up here is a form field, so it's typed as one.
    const $ = (s, el = document) => el.querySelector(s);
    const esc = (s) => VP.esc(s);
    /* Money is counted in copper. 1i = 10c, 1g = 10i and so on, like Lightman's Currency's coins. */
    const UNITS = ["c", "i", "g", "e", "d", "n"];
    function parseMoney(text, emeraldWorth) {
        const t = String(text ?? "").trim().toLowerCase().replace(/,/g, " ");
        if (!t || t === "0" || t === "free")
            return 0;
        if (/^\d+$/.test(t))
            return +t;
        let total = 0, end = 0;
        for (const m of t.matchAll(/(\d+)\s*([a-z]+)/g)) {
            if (t.slice(end, m.index).trim())
                return NaN;
            const unit = m[2];
            const mult = unit.startsWith("em") ? emeraldWorth : 10 ** UNITS.indexOf(unit[0]);
            if (!(mult > 0))
                return NaN;
            total += +m[1] * mult;
            end = m.index + m[0].length;
        }
        return end && !t.slice(end).trim() ? total : NaN;
    }
    function coins(copper) {
        if (!copper)
            return "nothing";
        const neg = copper < 0;
        let left = Math.abs(Math.round(copper));
        const out = [];
        for (let i = UNITS.length - 1; i >= 0; i--) {
            const size = 10 ** i;
            if (left >= size) {
                out.push(Math.floor(left / size) + UNITS[i]);
                left %= size;
            }
        }
        return (neg ? "−" : "") + out.join(" ");
    }
    function emeralds(copper, worth) {
        const n = copper / worth;
        const s = Number.isInteger(n) ? String(Math.abs(n)) : Math.abs(n).toFixed(2);
        return (n < 0 ? "−" : "") + s + (Math.abs(n) === 1 ? " emerald" : " emeralds");
    }
    /* Settings: the defaults, then whatever the person changed in the config editor */
    async function loadSettings() {
        const data = await (await fetch("/assets/data/configs.json")).json();
        const cfg = data["charter-common"];
        const defaults = {};
        for (const sec of cfg.sections)
            for (const k of sec.keys)
                defaults[`${sec.name}.${k.key}`] = k.default;
        let mine = {}, from = "";
        try {
            const live = JSON.parse(localStorage.getItem("vp-live") || "null");
            if (live?.file === "charter-common") {
                mine = live.values;
                from = "your server's settings, from the last time you opened the config editor from the game";
            }
            const edited = JSON.parse(localStorage.getItem("vp-cfg-charter-common") || "null");
            if (edited && Object.keys(edited).length) {
                mine = { ...mine, ...edited };
                from = from ? from + ", with your changes in the editor" : "your changes in the config editor";
            }
        }
        catch { /* no storage: defaults it is */ }
        return { defaults, mine, from };
    }
    function levelFor(lines, people, fields) {
        let best = null;
        for (const line of lines || []) {
            const p = String(line).split("|").map((x) => x.trim());
            if (p.length < fields)
                continue;
            const need = parseInt(p[0], 10);
            if (Number.isNaN(need))
                continue;
            if (people >= need && (!best || need >= best.need))
                best = { need, name: p[1], title: p[2], bonus: parseInt(p[3], 10) || 0, outposts: parseInt(p[4], 10) || 0 };
        }
        return best;
    }
    /* The form */
    const PRICE_FIELDS = [
        ["towns.foundingCost", "Founding a town"],
        ["towns.claimCost", "Each extra chunk"],
        ["towns.outpostCost", "Each outpost"],
        ["towns.bonusChunkCost", "Each bought bonus chunk"],
        ["towns.townUpkeep", "Town upkeep a day"],
        ["towns.chunkUpkeep", "Upkeep per chunk a day"],
        ["towns.taxPercentCap", "Most a percent tax takes"],
        ["nations.foundingCost", "Founding a nation"],
        ["nations.nationUpkeep", "Nation upkeep a day"],
    ];
    const NUMBER_FIELDS = [
        ["towns.baseChunks", "Land with only the mayor", "chunks"],
        ["towns.chunksPerResident", "Extra land per resident", "chunks"],
        ["towns.peacefulUpkeepPercent", "Extra upkeep when peaceful", "%"],
        ["towns.maxDebtDays", "Days of upkeep a town may owe", "days"],
        ["towns.missedUpkeepDays", "Missed days before a town falls (no debt)", "days"],
        ["towns.dayHours", "Real hours in a Charter day", "hours"],
        ["nations.neutralUpkeepPercent", "Extra upkeep when neutral", "%"],
        ["money.emeraldWorth", "One emerald is worth", "copper"],
    ];
    const fid = (key) => "p-" + key.replace(".", "_");
    const field = (id, label, value, extra = "") => `<label class="calc-f"><span>${label}</span><span class="calc-u"><input id="${id}" value="${esc(value)}" ${extra}><i></i></span></label>`;
    const num = (id, label, value, unit = "", max = 100000) => `<label class="calc-f"><span>${label}</span><span class="calc-u"><input id="${id}" type="number" min="0" max="${max}" step="1" inputmode="numeric" value="${value}">${unit ? `<i>${unit}</i>` : ""}</span></label>`;
    const check = (id, label, on = false) => `<label class="check calc-c"><input type="checkbox" id="${id}"${on ? " checked" : ""}> ${label}</label>`;
    function formHTML(s) {
        return `
<form class="calc-form" onsubmit="return false">
  <fieldset>
    <legend>Your town</legend>
    ${num("c-res", "Residents, counting the mayor", 6, "", 1000)}
    ${num("c-staff", "Of them, the mayor and anyone with a rank", 2, "", 1000)}
    <p class="calc-hint">The mayor and ranked residents don't pay the town tax.</p>
    ${num("c-chunks", "Chunks claimed, outposts included", 12)}
    ${num("c-outposts", "Of them, outposts", 0)}
    ${num("c-bonus", "Bonus chunks bought", 0)}
    ${check("c-peaceful", "Peaceful town")}
    ${field("c-bank", "Money in the town bank now", "20g")}
  </fieldset>
  <fieldset>
    <legend>Taxes</legend>
    ${check("c-percent", "Tax a percentage of each resident's money")}
    <div id="c-flat">${field("c-tax", "Daily tax per resident", "5i")}</div>
    <div id="c-pct" hidden>
      ${num("c-taxpct", "Percent of their money", 2, "%", 100)}
      ${field("c-balance", "A typical resident has", "20g")}
    </div>
    ${num("c-plots", "Plots owned by residents", 0)}
    ${field("c-plottax", "Plot tax a day", "2i")}
    ${num("c-shops", "Shop plots owned by residents", 0)}
    ${field("c-shoptax", "Shop plot tax a day", "5i")}
    ${num("c-embassies", "Embassy plots owned", 0)}
    ${field("c-embtax", "Embassy tax a day", "5i")}
    <p class="calc-hint">Plots the mayor owns don't pay tax.</p>
  </fieldset>
  <fieldset>
    <legend>Nation</legend>
    ${check("c-nation", "The town is in a nation")}
    <div id="c-nat" hidden>
      ${check("c-capital", "It's the capital")}
      ${num("c-towns", "Towns in the nation", 3, "", 1000)}
      ${num("c-natres", "Residents in the whole nation", 15, "", 100000)}
      ${field("c-nattax", "Nation tax each town pays a day", "5i")}
      ${check("c-neutral", "Neutral nation")}
    </div>
  </fieldset>
  <details class="calc-prices">
    <summary>Server prices and rules</summary>
    <p class="calc-hint" id="c-from"></p>
    <div class="calc-grid">
      ${PRICE_FIELDS.map(([k, label]) => field(fid(k), label, s[k] ?? "")).join("")}
      ${NUMBER_FIELDS.map(([k, label, unit]) => num(fid(k), label, s[k] ?? 0, unit, 1000000)).join("")}
    </div>
    ${check(fid("towns.allowDebt"), "Towns go into debt instead of missing days", s["towns.allowDebt"] !== false)}
    <p><button type="button" class="btn ghost" id="c-reset">Back to these settings' starting values</button></p>
  </details>
</form>
<div class="calc-out" id="c-out" aria-live="polite"></div>`;
    }
    /* The maths */
    function work(el, s) {
        const n = (id) => Math.max(0, parseFloat($("#" + id, el).value) || 0);
        const on = (id) => $("#" + id, el).checked;
        const worth = Math.max(1, n("p-money_emeraldWorth") || 100);
        const bad = [];
        const money = (id, label) => {
            const v = parseMoney($("#" + id, el).value, worth);
            $("#" + id, el).classList.toggle("bad", Number.isNaN(v));
            if (Number.isNaN(v)) {
                bad.push(label);
                return 0;
            }
            return v;
        };
        const price = (k) => money(fid(k), PRICE_FIELDS.find((f) => f[0] === k)[1]);
        const residents = Math.max(1, Math.round(n("c-res")));
        const staff = Math.min(residents, Math.max(1, Math.round(n("c-staff"))));
        const chunks = Math.max(1, Math.round(n("c-chunks")));
        const outposts = Math.min(chunks - 1, Math.round(n("c-outposts")));
        const bonus = Math.round(n("c-bonus"));
        const inNation = on("c-nation"), capital = inNation && on("c-capital");
        // Land, as in Towns.maxChunks
        const level = levelFor(s["towns.levels"], residents, 5) || { name: "Settlement", title: "Mayor", bonus: 0, outposts: 0 };
        const natPeople = Math.max(residents, Math.round(n("c-natres")));
        const natLevel = inNation ? levelFor(s["nations.levels"], natPeople, 4) || { name: "Land", title: "Leader", bonus: 0 } : null;
        const allowance = n("p-towns_baseChunks") + n("p-towns_chunksPerResident") * (residents - 1) + level.bonus + (natLevel?.bonus || 0) + bonus;
        // Income, as in Towns.newDay
        let taxEach;
        if (on("c-percent")) {
            taxEach = Math.min(Math.floor(money("c-balance", "Typical balance") * n("c-taxpct") / 100), price("towns.taxPercentCap"));
        }
        else
            taxEach = money("c-tax", "Daily tax");
        const payers = residents - staff;
        const residentTax = payers * taxEach;
        const plotTax = n("c-plots") * money("c-plottax", "Plot tax") + n("c-shops") * money("c-shoptax", "Shop tax") + n("c-embassies") * money("c-embtax", "Embassy tax");
        // Upkeep, as in Towns.upkeep (whole copper, rounded down like Java's long maths)
        let upkeep = price("towns.townUpkeep") + price("towns.chunkUpkeep") * chunks;
        if (on("c-peaceful"))
            upkeep += Math.floor(upkeep * n("p-towns_peacefulUpkeepPercent") / 100);
        const nationTax = inNation && !capital ? money("c-nattax", "Nation tax") : 0;
        const net = residentTax + plotTax - nationTax - upkeep;
        // Runway: play the days out the way the server does
        const bank = money("c-bank", "Town bank");
        const debt = on("p-towns_allowDebt");
        let left = bank, missed = 0, fallsOn = 0;
        for (let day = 1; day <= 3650 && !fallsOn; day++) {
            left += residentTax + plotTax;
            if (nationTax && left >= nationTax)
                left -= nationTax;
            if (left >= upkeep) {
                left -= upkeep;
                missed = 0;
                continue;
            }
            if (debt) {
                left -= upkeep;
                if (-left > upkeep * n("p-towns_maxDebtDays"))
                    fallsOn = day;
            }
            else if (++missed >= n("p-towns_missedUpkeepDays"))
                fallsOn = day;
        }
        // Starting out
        const setup = price("towns.foundingCost") + price("towns.claimCost") * (chunks - 1 - outposts) + price("towns.outpostCost") * outposts + price("towns.bonusChunkCost") * bonus;
        // Nation, as in Nations.collectTaxes and payUpkeep
        let nation = null;
        if (capital) {
            let natUpkeep = price("nations.nationUpkeep");
            if (on("c-neutral"))
                natUpkeep += Math.floor(natUpkeep * n("p-nations_neutralUpkeepPercent") / 100);
            const income = Math.max(0, Math.round(n("c-towns")) - 1) * money("c-nattax", "Nation tax");
            nation = { upkeep: natUpkeep, income, net: income - natUpkeep, founding: price("nations.foundingCost"), level: natLevel };
        }
        return { residents, payers, taxEach, residentTax, plotTax, upkeep, nationTax, net, allowance, chunks, outposts, level, natLevel, fallsOn, setup, nation, worth, bad, bank, debt, inNation, capital,
            dayHours: n("p-towns_dayHours") || 24, maxOutposts: level.outposts };
    }
    function outHTML(r) {
        const both = (c) => `<b>${coins(c)}</b> <small>${emeralds(c, r.worth)}</small>`;
        const line = (label, c, cls = "") => `<tr class="${cls}"><th scope="row">${label}</th><td>${both(c)}</td></tr>`;
        const realDays = (d) => {
            const hours = d * r.dayHours;
            return hours < 48 ? `${Math.round(hours)} real hours` : `${Math.round(hours / 24)} real days`;
        };
        let warn = "";
        if (r.bad.length)
            warn += `<p class="calc-warn">Couldn't read: ${r.bad.map(esc).join(", ")}. Write amounts like <code>5g</code> or <code>2g 5i</code>.</p>`;
        if (r.chunks > r.allowance)
            warn += `<p class="calc-warn">That's ${r.chunks} chunks, but a town like this may only have ${r.allowance}. It can't claim more until it grows or buys bonus chunks.</p>`;
        if (r.outposts > (r.maxOutposts ?? 0))
            warn += `<p class="calc-warn">A ${esc(r.level.name)} may have ${r.maxOutposts} outpost${r.maxOutposts === 1 ? "" : "s"}, not ${r.outposts}.</p>`;
        let runway;
        if (r.net >= 0)
            runway = `<p class="calc-big good">It pays its way, with ${both(r.net)} left over each day.</p>`;
        else if (!r.fallsOn)
            runway = `<p class="calc-big">It loses ${both(-r.net)} a day, but the bank lasts more than ten years of Charter days.</p>`;
        else {
            const how = r.debt ? "goes into debt, then falls" : "misses its upkeep, then falls";
            runway = `<p class="calc-big bad">It loses ${both(-r.net)} a day. Starting with ${coins(r.bank)} in the bank, it ${how} on day ${r.fallsOn} (${realDays(r.fallsOn)}).</p>`;
        }
        const nation = r.nation ? `
<h3>The nation</h3>
<p class="calc-sub">${esc(r.nation.level?.name || "Land")}. Every member town gets ${r.nation.level?.bonus || 0} bonus chunks.</p>
<table class="calc-t">
  ${line("Tax from member towns", r.nation.income)}
  ${line("Nation upkeep", -r.nation.upkeep)}
  ${line("Each day", r.nation.net, "total")}
</table>
<p class="calc-sub">Founding the nation costs ${both(r.nation.founding)}, from the capital's bank.</p>` : "";
        return `${warn}
<h3>Each day</h3>
<p class="calc-sub">A ${esc(r.level.name)} led by its ${esc(r.level.title)}. One day is ${r.dayHours} real hour${r.dayHours === 1 ? "" : "s"}.</p>
<table class="calc-t">
  ${line(`Tax from ${r.payers} resident${r.payers === 1 ? "" : "s"} (${coins(r.taxEach)} each)`, r.residentTax)}
  ${r.plotTax ? line("Plot taxes", r.plotTax) : ""}
  ${r.nationTax ? line("Nation tax", -r.nationTax) : ""}
  ${line(`Upkeep for ${r.chunks} chunk${r.chunks === 1 ? "" : "s"}`, -r.upkeep)}
  ${line("Left over", r.net, "total")}
</table>
${runway}
<h3>Land</h3>
<p>This town may claim <b>${r.allowance}</b> chunks and has ${r.chunks}.${r.inNation ? ` That includes ${r.natLevel?.bonus || 0} from the nation's level.` : ""}</p>
<h3>Getting started</h3>
<p>Founding it and claiming this much land costs ${both(r.setup)} in all.</p>
${nation}`;
    }
    /* Wiring */
    window.vpCalculator = async function (el) {
        if (el.dataset.ready)
            return;
        el.dataset.ready = "1";
        el.innerHTML = '<p class="loading">Loading Charter\'s settings…</p>';
        let settings;
        try {
            settings = await loadSettings();
        }
        catch {
            el.innerHTML = '<p>The settings didn\'t load. Check your connection and reload the page.</p>';
            return;
        }
        const s = { ...settings.defaults, ...settings.mine };
        el.innerHTML = formHTML(s);
        $("#c-from", el).textContent = settings.from
            ? `These are ${settings.from}. Changes here only affect this calculator.`
            : "These are Charter's defaults. Change them here, or in the config editor, to match your server.";
        const update = () => {
            $("#c-flat", el).hidden = $("#c-percent", el).checked;
            $("#c-pct", el).hidden = !$("#c-percent", el).checked;
            $("#c-nat", el).hidden = !$("#c-nation", el).checked;
            $("#c-out", el).innerHTML = outHTML(work(el, s));
        };
        el.addEventListener("input", update);
        el.addEventListener("change", update);
        $("#c-reset", el).addEventListener("click", () => {
            for (const [k] of PRICE_FIELDS)
                $("#" + fid(k), el).value = String(s[k] ?? "");
            for (const [k] of NUMBER_FIELDS)
                $("#" + fid(k), el).value = String(s[k] ?? 0);
            $("#p-towns_allowDebt", el).checked = s["towns.allowDebt"] !== false;
            update();
        });
        update();
    };
    window.vpCalcMaths = { parseMoney, coins, levelFor, work };
})();
