// Finds versions added to the changelogs since the last push and posts each one to a Discord webhook.
// Run by .github/workflows/discord-release.yml. Try it locally without posting:  DRY_RUN=1 BEFORE=HEAD~1 node tools/discord-release.mjs

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const SITE = "https://www.voidpulsemods.dev";
const MODS = {
  shopfront: { name: "Shopfront", colour: 0xffc21a, cf: "https://www.curseforge.com/minecraft/mc-mods/shopfront" },
  townhall: { name: "Townhall", colour: 0x5fd6c5, cf: "https://www.curseforge.com/minecraft/mc-mods/townhall" },
  charter: { name: "Charter", colour: 0xff8f7a, cf: "https://www.curseforge.com/minecraft/mc-mods/charter-towns-nations-claims-mail" },
};
const webhook = process.env.DISCORD_WEBHOOK;
const dry = !!process.env.DRY_RUN;
if (!webhook && !dry) { console.log("No DISCORD_WEBHOOK secret: nothing to do."); process.exit(0); }

let before = process.env.BEFORE || "HEAD~1";
if (/^0+$/.test(before)) before = "HEAD~1";   // a branch's first push

const sections = (text) => text.split(/^## /m).slice(1).map((s) => {
  const [head, ...rest] = s.split("\n");
  return { head: head.trim(), body: rest.join("\n").replace(/\n---\n\n\*\*Need help[\s\S]*$/, "").trim() };
});
const old = (file) => { try { return execFileSync("git", ["show", `${before}:${file}`], { encoding: "utf8" }); } catch { return ""; } };
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");

/** Discord's embed text: links made absolute, headings bold, cut to fit. */
function forDiscord(body, mod) {
  let t = body
    .replace(/^Released .*\n?/m, "")
    .replace(/^### (.+)$/gm, "**$1**")
    .replace(/\]\((?!https?:)([^)]+)\)/g, (_, link) => `](${SITE}/${mod}/${link.replace(/^\.\//, "").replace(/\.md(#|$)/, "$1")})`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (t.length > 3500) t = t.slice(0, t.lastIndexOf("\n", 3500)) + "\n…";
  return t;
}

for (const [mod, info] of Object.entries(MODS)) {
  const file = `${mod}/changelog.md`;
  const known = new Set(sections(old(file)).map((s) => s.head));
  const added = sections(readFileSync(file, "utf8")).filter((s) => !known.has(s.head) && /\d+\.\d+\.\d+/.test(s.head));
  for (const s of added.reverse()) {   // oldest first, if a push adds more than one
    const payload = {
      username: "voidpulse",
      embeds: [{
        title: s.head.startsWith(info.name) ? s.head : `${info.name} ${s.head}`,
        url: `${SITE}/${mod}/changelog#${slug(s.head)}`,
        description: forDiscord(s.body, mod),
        color: info.colour,
        fields: [{ name: "Download", value: `[CurseForge](${info.cf}) · [Full changelog](${SITE}/${mod}/changelog)` }],
      }],
    };
    if (dry) { console.log(JSON.stringify(payload, null, 1)); continue; }
    const r = await fetch(webhook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    console.log(`${payload.embeds[0].title}: ${r.status}`);
    if (!r.ok) process.exitCode = 1;
  }
}
