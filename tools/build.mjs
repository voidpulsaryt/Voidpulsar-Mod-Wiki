// node tools/build.mjs
//
// Writes a real HTML file for every address on the site (index.html, charter/towns.html, ...) from
// tools/page.html and the guides' Markdown. The site works without this, but search engines and
// Discord link previews only see what's in the HTML. Also writes the search index and sitemap.
// Run it after changing a guide, page.html or anything in src/ (npm run site does both steps).
// The scripts are written in TypeScript in src/ and compiled into assets/js/ first.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, f), "utf8");

// Compile src/*.ts into assets/js/ so the pages are built from the current code.
if (existsSync(join(ROOT, "node_modules/typescript"))) execSync("npx tsc -p .", { cwd: ROOT, stdio: "inherit" });
else console.warn("TypeScript isn't installed (run npm install), so assets/js/ is used as it is.");

require(join(ROOT, "assets/js/data.js"));
require(join(ROOT, "assets/js/guide.js"));
const VP = globalThis.VP;
const { marked } = require(join(ROOT, "assets/js/vendor/marked.min.js"));
const { GUIDES, CMDS, SHOTS, SITE, esc, stripTags } = VP;
const PAGE = read("tools/page.html");
const today = new Date().toISOString().slice(0, 10);

function lastChanged(file) {
  try {
    return execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT }).toString().trim() || today;
  } catch {
    return today;
  }
}

// Reads width and height out of a PNG or WebP header, so pictures keep their space while loading.
function imageSize(file) {
  let b;
  try {
    b = readFileSync(join(ROOT, file));
  } catch {
    return null;
  }
  if (b.toString("ascii", 1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  switch (b.toString("ascii", 12, 16)) {
    case "VP8X": return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    case "VP8L": { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
    case "VP8 ": return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  return null;
}

function sizeImages(html) {
  let first = true;
  return html.replace(/<img loading="lazy" src="(\/[^"]+)"/g, (_, src) => {
    const wh = imageSize(src.slice(1));
    const size = wh ? ` width="${wh[0]}" height="${wh[1]}"` : "";
    const load = first ? 'fetchpriority="high"' : 'loading="lazy"';
    first = false;
    return `<img ${load} src="${src}"${size}`;
  });
}

// First proper paragraph of a page, as plain text, for the meta description.
function describe(md, fallback) {
  const para = md.split(/\n\s*\n/).map((b) => b.trim()).find((b) => b && !/^(#|!\[|\||```|---|>|<)/.test(b));
  const text = para ? stripTags(marked.parseInline(para.replace(/^[-*\d.]+\s+/gm, "")).replace(/\n/g, " ")) : fallback;
  return text.length <= 158 ? text : text.slice(0, 156).replace(/\s+\S*$/, "") + "…";
}

/* Structured data for Google */

const ABOUT = {
  shopfront: "An add-on for Lightman's Currency: shop furniture that trades, a rentable Market dimension, staff, billboards, village markets and a server Shop Terminal.",
  townhall: "Voting with a built-in Votifier listener, crates with a spinning reel, homes, warps, teleport requests, kits and moderation for NeoForge servers.",
  charter: "Towny-style towns and nations, plots, personal claims that replace Flan, and a postal service with a postman, for NeoForge.",
  voidsovereign: "An add-on for Tensura: Reincarnated: a race only one player per server can hold, with a domain expansion, a guardian colossus, a dimension and 3D weapons and armor.",
};

const modLD = (mod) => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE.url}/${mod}#mod`,
  name: GUIDES[mod][0],
  applicationCategory: "GameApplication",
  applicationSubCategory: "Minecraft mod",
  operatingSystem: "Minecraft Java Edition 1.21.1 with NeoForge",
  softwareVersion: SITE.versions[mod],
  url: `${SITE.url}/${mod}`,
  ...(SITE.curseforge[mod] ? { downloadUrl: SITE.curseforge[mod], sameAs: [SITE.curseforge[mod]] } : {}),
  description: ABOUT[mod],
  author: { "@type": "Person", name: "voidpulse" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});

// Each h2 on a FAQ page is a question; everything up to the next h2 is the answer.
function faqLD(html) {
  const body = html.replace(/<nav class="pager"[\s\S]*$/, "");
  const qs = [...body.matchAll(/<h2 id="[^"]+">([\s\S]*?) <a class="hlink"[\s\S]*?<\/h2>([\s\S]*?)(?=<h2 |$)/g)];
  return {
    "@type": "FAQPage",
    mainEntity: qs.map(([, q, a]) => ({
      "@type": "Question",
      name: stripTags(q).trim(),
      acceptedAnswer: { "@type": "Answer", text: stripTags(a).replace(/\s+/g, " ").trim() },
    })),
  };
}

const breadcrumbs = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
});

/* The pages */

const pages = [];
const search = [];
const home = "/assets/og/home.png";

/* Releases, read from the changelogs */

const MOD_IDS = { shopfront: "lcshopfront", townhall: "townhall", charter: "charter", voidsovereign: "voidsovereign" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function readReleases(mod) {
  const name = GUIDES[mod][0];
  const sections = read(`${mod}/changelog.md`).split(/^## /m).slice(1);
  return sections.map((sec) => {
    const [head, ...rest] = sec.split("\n");
    const body = rest.join("\n").replace(/\n---\n\n\*\*Need help[\s\S]*$/, "");
    const m = head.match(/^(?:[\w ]+ )?(\d+\.\d+\.\d+)(?::\s*(.+))?$/);
    if (!m) throw new Error(`${mod}/changelog.md: can't read the heading "## ${head}"`);
    const when = body.match(/^Released (\d{1,2}) (\w+) (\d{4})\.$/m);
    let date = null;
    if (when) {
      const month = MONTHS.indexOf(when[2]);
      if (month < 0) throw new Error(`${mod}/changelog.md: unknown month in "${when[0]}"`);
      date = `${when[3]}-${String(month + 1).padStart(2, "0")}-${when[1].padStart(2, "0")}`;
    }
    const intro = body.split(/\n\s*\n/).map((b) => b.trim())
      .find((b) => b && !/^(#|-|\*|\||Released |For Minecraft)/.test(b)) || "";
    return {
      mod, name, version: m[1], title: m[2] || "", date,
      anchor: VP.slug(stripTags(marked.parseInline(head))),
      intro: marked.parseInline(intro),
      parts: [...body.matchAll(/^### (.+)$/gm)].map((h) => stripTags(marked.parseInline(h[1]))),
      notes: marked.parse(body.replace(/^Released .*$/m, "").replace(/^### /gm, "#### ")),
    };
  });
}

const releasesByMod = Object.fromEntries(Object.keys(GUIDES).map((mod) => [mod, readReleases(mod)]));
const releases = Object.values(releasesByMod).flat().sort((a, b) =>
  (b.date || "").localeCompare(a.date || "") || b.version.localeCompare(a.version, undefined, { numeric: true }));

// The newest changelog entry is the current version, everywhere on the site.
for (const [mod, list] of Object.entries(releasesByMod)) {
  if (SITE.versions[mod] !== list[0].version) {
    console.log(`${GUIDES[mod][0]}: version ${SITE.versions[mod]} -> ${list[0].version} (from the changelog)`);
    SITE.versions[mod] = list[0].version;
  }
}
// The newest version of each mod goes into the source and its compiled copy, so neither falls behind.
const versionsLine = `versions: ${JSON.stringify(SITE.versions).replace(/,/g, ", ").replace(/:/g, ": ")},`;
for (const f of ["src/data.ts", "assets/js/data.js"]) writeFileSync(join(ROOT, f), read(f).replace(/versions: \{[^}]*\},/, versionsLine));

pages.push({
  path: "/updates", file: "updates.html", view: "updates", image: home, title: "Updates: voidpulse",
  description: `Every release of Shopfront, Townhall, Charter and Void Sovereign, newest first. The latest are Shopfront ${SITE.versions.shopfront}, Townhall ${SITE.versions.townhall}, Charter ${SITE.versions.charter} and Void Sovereign ${SITE.versions.voidsovereign}.`,
});


// The home page's own questions (the <details> in page.html), for search results that show answers.
function homeFaqLD() {
  const qs = [...read("tools/page.html").matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)];
  return {
    "@type": "FAQPage",
    mainEntity: qs.map(([, q, a]) => ({ "@type": "Question", name: stripTags(q).trim(), acceptedAnswer: { "@type": "Answer", text: stripTags(a).replace(/\s+/g, " ").trim() } })),
  };
}

pages.push(
  {
    path: "/", file: "index.html", view: "home", image: home,
    title: "voidpulse: guides for Shopfront, Townhall, Charter and Void Sovereign",
    description: "Guides for voidpulse's NeoForge 1.21.1 mods: Shopfront for shops, Townhall for votes and crates, Charter for towns and mail, and Void Sovereign, a race for Tensura: Reincarnated.",
    ld: [{ "@type": "WebSite", "@id": SITE.url + "/#site", name: SITE.name, url: SITE.url + "/" }, ...Object.keys(GUIDES).map(modLD), homeFaqLD()],
  },
  {
    path: "/commands", file: "commands.html", view: "commands", image: home, title: "Find a command: voidpulse",
    description: `All ${CMDS.length} Shopfront, Townhall, Charter and Void Sovereign commands in one searchable list, with what each one does. Click a command to copy it.`,
  },
  {
    path: "/config", file: "config.html", view: "config", image: home, title: "Config editor: voidpulse",
    description: "Edit Townhall, Shopfront and Charter config files with switches and sliders, watch the TOML file change as you go, then download it or apply it without a restart.",
  },
  {
    path: "/screens", file: "screens.html", view: "screens", image: home, title: "Screenshots: voidpulse",
    description: `${SHOTS.length} in-game screenshots of Shopfront, Townhall, Charter and Void Sovereign: crates, the Market, towns, the post office, the Avatar and the Throne of Nothingness.`,
  },
  {
    path: "/rewards", file: "rewards.html", view: "rewards", image: home, title: "Reward files: voidpulse",
    description: "Edit Townhall's votes.json, daily.json and crate files with forms: vote sites and rewards, streaks, vote parties, daily rewards and crate prizes with their chances.",
  },
  {
    path: "/setup", file: "setup.html", view: "setup", image: home, title: "Server setup: voidpulse",
    description: "Pick what you want on your Minecraft server to see which of Shopfront, Townhall and Charter you need, then follow a setup checklist for each.",
  },
  {
    path: "/permissions", file: "permissions.html", view: "permissions", image: home, title: "Townhall permission nodes: voidpulse",
    description: "Every Townhall permission node for LuckPerms, with its default and what it allows. Copy nodes or whole /lp commands.",
  },
  {
    path: "/blocks", file: "blocks.html", view: "blocks", image: home, title: "Shopfront blocks: voidpulse",
    description: "Every Shopfront block: counters, shelves and baskets that trade, market stalls, signs, billboards and decoration, with pictures.",
  },
  {
    path: "/servers", file: "servers.html", view: "servers", image: home, title: "Servers and modpacks: voidpulse",
    description: "Minecraft servers and modpacks that run Shopfront, Townhall, Charter or Void Sovereign, with live server status. Running one? Ask on Discord to be added.",
  },
);

for (const [mod, [name, list]] of Object.entries(GUIDES)) {
  for (const [page, label] of list) {
    const file = VP.guideFile(mod, page);
    const md = VP.cleanMarkdown(read(file));
    const updated = lastChanged(file);
    const html = sizeImages(VP.finishGuideHTML(marked.parse(md), mod, page, updated));
    const h1 = stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? label);
    const path = VP.guidePath(mod, page);
    const description = describe(md, `${label} in the ${name} guide.`);

    const trail = [["Home", "/"], [`${name} guide`, `/${mod}`]];
    if (page !== "index") trail.push([label, path]);
    let ld;
    if (page === "faq") ld = faqLD(html);
    else if (page === "index") ld = modLD(mod);
    else ld = {
      "@type": "TechArticle", headline: h1, description, url: SITE.url + path, dateModified: updated, inLanguage: "en",
      about: { "@id": `${SITE.url}/${mod}#mod` }, isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url + "/" },
    };

    pages.push({
      path, view: "docs", mod, page, html, description, modified: updated,
      file: page === "index" ? `${mod}/index.html` : `${mod}/${page}.html`,
      title: VP.docTitle(mod, page, h1),
      // each guide page has its own card (tools/og-pages.py); the overview uses the mod's card
      image: page !== "index" && existsSync(join(ROOT, `assets/og/${mod}/${page}.jpg`)) ? `/assets/og/${mod}/${page}.jpg`
        : existsSync(join(ROOT, `assets/og/${mod}.png`)) ? `/assets/og/${mod}.png` : home,
      type: page === "index" ? "website" : "article",
      ld: [ld, breadcrumbs(trail)],
    });

    // One search entry per section.
    for (const part of html.split(/(?=<h[23] id=")/)) {
      const hm = part.match(/^<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/) || part.match(/<h(1) id="([^"]+)">([\s\S]*?)<\/h1>/);
      const heading = hm ? stripTags(hm[3]).replace(/\s*#$/, "").trim() : h1;
      const text = stripTags(part.replace(/<nav class="pager"[\s\S]*$/, "").replace(/<h[123][^>]*>[\s\S]*?<\/h[123]>/g, " ")).replace(/\s+/g, " ").trim();
      if (!text && !hm) continue;
      search.push({ m: mod, p: page, t: label, h: heading, a: hm && hm[1] !== "1" ? hm[2] : "", x: text.slice(0, 1200) });
    }
  }
}

pages.push({ path: "/404", file: "404.html", view: "missing", image: home, title: "Page not found: voidpulse", description: "This page doesn't exist.", noindex: true });

// The config editor's file tabs, from config-editor.js itself, so the built page matches what the script draws.
function configParts() {
  const win = {};
  const doc = { querySelector: () => null, querySelectorAll: () => [] };
  new Function("window", "document", "localStorage", "matchMedia", "CSS", read("assets/js/config-editor.js"))(
    win, doc, null, () => ({ matches: false }), { escape: (s) => s });
  return win.vpConfigParts;
}

// Pages with a Spanish version (tools/build-es.mjs), for hreflang links
const SPANISH_OF = (path) => (path === "/" ? "/es" : /^\/(shopfront|townhall|charter)(\/getting-started)?$/.test(path) ? "/es" + path : null);

function render(p) {
  const url = SITE.url + p.path;
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
    p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${p.type || "website"}">`,
    `<meta property="og:site_name" content="${SITE.name}">`,
    `<meta property="og:title" content="${esc(p.title)}">`,
    `<meta property="og:description" content="${esc(p.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE.url}${p.image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(SPANISH_OF(p.path) ? [`<link rel="alternate" hreflang="en" href="${url}">`, `<link rel="alternate" hreflang="es" href="${SITE.url}${SPANISH_OF(p.path)}">`] : []),
    p.ld && `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": p.ld }).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("\n");

  let h = PAGE.replace(/<title>[\s\S]*?<\/title>\n<meta name="description"[^>]*>/, head);
  h = h.replace(/<b data-ver="(\w+)">[^<]*<\/b>/g, (_, mod) => `<b data-ver="${mod}">${SITE.versions[mod] || ""}</b>`);
  h = h.replace(/data-count="(\w+)">[^<]*</g, (_, what) => `data-count="${what}">${{ cmds: CMDS.length, shots: SHOTS.length }[what]}<`);
  h = h.replace('<section id="view-home" class="view">', '<section id="view-home" class="view" hidden>');
  h = h.replace(`<section id="view-${p.view}" class="view" hidden>`, `<section id="view-${p.view}" class="view">`);

  const top = p.path.split("/")[1];
  h = h.replace(/<nav class="links"[\s\S]*?<\/nav>/, (nav) => nav.replace(`<a href="/${top}">`, `<a href="/${top}" aria-current="page">`));

  if (p.view === "docs") {
    h = h.replace('<nav class="side" id="side" aria-label="Guide pages"></nav>',
      `<nav class="side" id="side" aria-label="Guide pages">${VP.sideHTML(p.mod, p.page, VP.sectionsOf(p.html))}</nav>`);
    h = h.replace('<article class="paper" id="paper" aria-live="polite"></article>',
      `<article class="paper" id="paper" data-route="${p.mod}/${p.page}">${p.html}</article>`);
  }
  if (p.view === "commands") {
    h = h.replace('<p class="count" id="cmd-count" aria-live="polite"></p>', `<p class="count" id="cmd-count" aria-live="polite">${CMDS.length} commands</p>`);
    h = h.replace('<ul class="cmds" id="cmds"></ul>', `<ul class="cmds" id="cmds">${CMDS.map(VP.cmdHTML).join("")}</ul>`);
  }
  if (p.view === "config") {
    const cfg = JSON.parse(read("assets/data/configs.json"));
    const { FILES, fileTab, whereText } = configParts();
    h = h.replace('<div class="cfg-files" id="cfg-files" role="tablist" aria-label="Config file"></div>',
      `<div class="cfg-files" id="cfg-files" role="tablist" aria-label="Config file">${FILES.map((f) => fileTab(f, cfg[f])).join("")}</div>`);
    h = h.replace('<p class="cfg-where" id="cfg-where"></p>', `<p class="cfg-where" id="cfg-where">${whereText(cfg["townhall-common"])}</p>`);
  }
  h = h.replace('<ul class="news" id="news"></ul>', `<ul class="news" id="news">${Object.values(releasesByMod).map((l) => VP.newsHTML(l[0])).join("")}</ul>`);
  if (p.view === "updates") {
    h = h.replace('<div class="releases" id="releases"></div>', `<div class="releases" id="releases">${releases.map(VP.releaseHTML).join("")}</div>`);
  }
  // the home page's "Where to play" shows the servers (not modpacks), up to three
  h = h.replace('<div class="listings" id="home-servers"></div>', `<div class="listings" id="home-servers">${VP.LISTINGS.map((l, i) => [l, i]).filter(([l]) => l.kind === "server").slice(0, 3).map(([l, i]) => VP.listingHTML(l, i)).join("")}</div>`);
  if (p.view === "servers") {
    h = h.replace('<div class="listings" id="listings"></div>', `<div class="listings" id="listings">${VP.LISTINGS.map(VP.listingHTML).join("")}</div>`);
  }
  if (p.view === "screens") {
    h = h.replace('<div class="shots" id="shots"></div>', `<div class="shots" id="shots">${SHOTS.map(VP.shotHTML).join("")}</div>`);
  }
  return h;
}

for (const p of pages) {
  const out = join(ROOT, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(p));
}

writeFileSync(join(ROOT, "assets/data/search.json"), JSON.stringify(search));
writeFileSync(join(ROOT, "assets/data/releases.json"), JSON.stringify(releases.map(({ notes, ...r }) => r)));
// the full notes, for "What's new since my version" on /updates, newest first within each mod
writeFileSync(join(ROOT, "assets/data/notes.json"), JSON.stringify(Object.values(releasesByMod).flat()
  .map((r) => ({ mod: r.mod, name: r.name, version: r.version, title: r.title, date: r.date, html: r.notes }))));

// RSS, for anyone who wants to hear about new versions in a feed reader or a Discord bot.
const xml = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const dated = releases.filter((r) => r.date);
const items = dated.slice(0, 30).map((r) => {
  const link = `${SITE.url}/${r.mod}/changelog#${r.anchor}`;
  const parts = r.parts.length ? `<p>In this release: ${r.parts.map(xml).join(", ")}.</p>` : "";
  return `  <item>
    <title>${xml(`${r.name} ${r.version}${r.title ? ": " + r.title : ""}`)}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <pubDate>${new Date(r.date + "T12:00:00Z").toUTCString()}</pubDate>
    <category>${r.name}</category>
    <description>${xml(`<p>${r.intro}</p>${parts}`)}</description>
  </item>`;
});
writeFileSync(join(ROOT, "updates.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>voidpulse mod updates</title>
  <link>${SITE.url}/updates</link>
  <atom:link href="${SITE.url}/updates.xml" rel="self" type="application/rss+xml"/>
  <description>New versions of Shopfront, Townhall, Charter and Void Sovereign.</description>
  <language>en</language>
${items.join("\n")}
</channel>
</rss>
`);

// NeoForge's update checker reads these when a mod's neoforge.mods.toml sets updateJSONURL to one of them,
// and shows an "update available" mark in the game's Mods list.
mkdirSync(join(ROOT, "update"), { recursive: true });
for (const [mod, list] of Object.entries(releasesByMod)) {
  const notes = {};
  for (const r of list) notes[r.version] = `${r.title ? r.title + ". " : ""}${stripTags(r.intro)}`.trim() || `${r.name} ${r.version}`;
  const json = {
    homepage: SITE.curseforge[mod] || `${SITE.url}/${mod}`,
    promos: { "1.21.1-latest": list[0].version, "1.21.1-recommended": list[0].version },
    "1.21.1": notes,
  };
  writeFileSync(join(ROOT, `update/${MOD_IDS[mod]}.json`), JSON.stringify(json, null, 2) + "\n");
}

const listed = pages.filter((p) => !p.noindex);
// The Spanish pages
const { buildSpanish } = await import("./build-es.mjs");
for (const p of buildSpanish({ ROOT, marked, VP, lastChanged })) listed.push(p);
const urls = listed.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${p.modified || today}</lastmod></url>`);
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
writeFileSync(join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`${pages.length} pages, ${search.length} search entries, ${releases.length} releases, ${listed.length} in the sitemap`);
