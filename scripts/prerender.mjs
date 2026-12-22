// Builds a real HTML page for every address on the site, so search engines and link previews see each page's content
// without running JavaScript. Run after changing a guide, the template or assets/site-data.js:
//   node scripts/prerender.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VP = require(join(ROOT, "assets/site-data.js"));
const { marked } = require(join(ROOT, "assets/marked.min.js"));
const { GUIDES, CMDS, SHOTS, SITE, esc, stripTags, slug } = VP;
const TEMPLATE = readFileSync(join(ROOT, "scripts/template.html"), "utf8");
const today = new Date().toISOString().slice(0, 10);

// width and height of a local PNG or WebP, read from its header, so images reserve their space before they load
function imageSize(path) {
  try {
    const b = readFileSync(join(ROOT, path));
    if (b.toString("ascii", 1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
      if (kind === "VP8L") { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
      if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    }
  } catch { /* not found: leave it unsized */ }
  return null;
}
function sizeImages(html) {
  let first = true;
  return html.replace(/<img loading="lazy" src="(\/[^"]+)"/g, (m, src) => {
    const wh = imageSize(src.slice(1));
    const dims = wh ? ` width="${wh[0]}" height="${wh[1]}"` : "";
    const out = first ? `<img fetchpriority="high" src="${src}"${dims}` : `<img loading="lazy" src="${src}"${dims}`;
    first = false;
    return out;
  });
}
const lastChanged = (file) => {
  try { return execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT }).toString().trim() || today; } catch { return today; }
};
function describe(md, fallback) {
  // the first real paragraph of a page, as plain text, cut at a word near 158 characters
  const text = md.split(/\n\s*\n/).map((b) => b.trim())
    .filter((b) => b && !/^(#|!\[|\||```|---|>)/.test(b))
    .map((b) => stripTags(marked.parseInline(b.replace(/^[-*\d.]+\s+/gm, "")).replace(/\n/g, " ")))[0] || fallback;
  if (text.length <= 158) return text;
  return text.slice(0, 156).replace(/\s+\S*$/, "") + "…";
}

const softwareApp = (mod) => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE.url}/${mod}#mod`,
  name: GUIDES[mod][0],
  applicationCategory: "GameApplication",
  applicationSubCategory: "Minecraft mod",
  operatingSystem: "Minecraft Java Edition 1.21.1 with NeoForge",
  softwareVersion: SITE.versions[mod],
  url: `${SITE.url}/${mod}`,
  downloadUrl: SITE.curseforge[mod],
  sameAs: [SITE.curseforge[mod]],
  description: mod === "shopfront"
    ? "An add-on for Lightman's Currency: shop furniture that trades, a rentable Market dimension, staff, billboards, village markets and a server Shop Terminal."
    : mod === "charter" ? "Towny-style towns and nations, plots, personal claims that replace Flan, and a postal service with a postman, for NeoForge."
    : "Voting with a built-in Votifier listener, crates with a spinning reel, homes, warps, teleport requests, kits and moderation for NeoForge servers.",
  author: { "@type": "Person", name: "voidpulse" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});
// Google's FAQ format: each h2 is a question, the text up to the next h2 is its answer
function faqLD(html) {
  const qs = [...html.replace(/<nav class="pager"[\s\S]*$/, "").matchAll(/<h2 id="[^"]+">([\s\S]*?) <a class="hlink"[\s\S]*?<\/h2>([\s\S]*?)(?=<h2 |$)/g)];
  return { "@type": "FAQPage", mainEntity: qs.map(([, q, a]) => ({ "@type": "Question", name: stripTags(q).trim(), acceptedAnswer: { "@type": "Answer", text: stripTags(a).replace(/\s+/g, " ").trim() } })) };
}
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
});

const pages = [];
const add = (p) => pages.push(p);

add({ path: "/", file: "index.html", view: "home", title: "voidpulse: guides for Shopfront, Townhall and Charter",
  description: "Guides for Shopfront, Townhall and Charter, NeoForge 1.21.1 mods for Minecraft servers: shops and a Market dimension for Lightman's Currency, voting, crates and server commands, and towns, nations and mail.",
  image: "/assets/og/home.png", ld: [{ "@type": "WebSite", "@id": SITE.url + "/#site", name: SITE.name, url: SITE.url + "/" }, softwareApp("shopfront"), softwareApp("townhall"), softwareApp("charter")] });
add({ path: "/commands", file: "commands.html", view: "commands", title: "Find a command: voidpulse",
  description: `All ${CMDS.length} Shopfront, Townhall and Charter commands in one searchable list, with what each one does. Click a command to copy it.`, image: "/assets/og/home.png" });
add({ path: "/config", file: "config.html", view: "config", title: "Config editor: voidpulse",
  description: "Edit Townhall, Shopfront and Charter config files with switches and sliders, watch the TOML file change as you go, then download it for your server.", image: "/assets/og/home.png" });
add({ path: "/screens", file: "screens.html", view: "screens", title: "Screenshots: voidpulse",
  description: `${SHOTS.length} in-game screenshots of Shopfront, Townhall and Charter: crates, the Shop Terminal, the Market, towns, the land map and the post office.`, image: "/assets/og/home.png" });

const search = [];
for (const mod of Object.keys(GUIDES)) {
  for (const [page, label] of GUIDES[mod][1]) {
    const file = VP.guideFile(mod, page);
    const md = VP.cleanMarkdown(readFileSync(join(ROOT, file), "utf8"));
    const html = sizeImages(VP.finishGuideHTML(marked.parse(md), mod, page, lastChanged(file)));
    const h1 = stripTags((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, label])[1]);
    const path = VP.guidePath(mod, page);
    const title = VP.docTitle(mod, page, h1);
    const description = describe(md, `${label} in the ${GUIDES[mod][0]} guide.`);
    const trail = [["Home", "/"], [`${GUIDES[mod][0]} guide`, `/${mod}`]];
    if (page !== "index") trail.push([label, path]);
    add({ path, file: page === "index" ? `${mod}/index.html` : `${mod}/${page}.html`, view: "docs", mod, page, html, title, description,
      image: existsSync(join(ROOT, `assets/og/${mod}.png`)) ? `/assets/og/${mod}.png` : "/assets/og/home.png", type: page === "index" ? "website" : "article", modified: lastChanged(file),
      ld: [page === "faq" ? faqLD(html) : page === "index" ? (SITE.curseforge[mod] ? softwareApp(mod) : { "@type": "WebPage", name: h1, description, url: SITE.url + path, inLanguage: "en" }) : { "@type": "TechArticle", headline: h1, description, url: SITE.url + path, dateModified: lastChanged(file), inLanguage: "en", about: { "@id": `${SITE.url}/${mod}#mod` }, isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url + "/" } }, crumbs(trail)] });
    // search index: one entry per section, split at h2/h3
    const parts = html.split(/(?=<h[23] id=")/);
    for (const part of parts) {
      const hm = part.match(/^<h([123]) id="([^"]+)">([\s\S]*?)<\/h\1>/) || part.match(/<h(1) id="([^"]+)">([\s\S]*?)<\/h1>/);
      const heading = hm ? stripTags(hm[3]).replace(/\s*#$/, "").trim() : h1;
      const body = stripTags(part.replace(/<nav class="pager"[\s\S]*$/, "").replace(/<h[123][^>]*>[\s\S]*?<\/h[123]>/g, " ")).replace(/\s+/g, " ").trim();
      if (!body && !hm) continue;
      search.push({ m: mod, p: page, t: label, h: heading, a: hm && hm[1] !== "1" ? hm[2] : "", x: body.slice(0, 1200) });
    }
  }
}
add({ path: "/404", file: "404.html", view: "missing", title: "Page not found: voidpulse", description: "This page doesn't exist.", image: "/assets/og/home.png", noindex: true });

// the config editor's tab and file-note markup, taken from assets/config.js so both stay the same
let _cfgParts = null;
function configParts() {
  if (_cfgParts) return _cfgParts;
  const src = readFileSync(join(ROOT, "assets/config.js"), "utf8");
  const sandbox = { window: {}, document: { querySelector: () => null, querySelectorAll: () => [] }, localStorage: null, matchMedia: () => ({ matches: false }), CSS: { escape: (s) => s } };
  new Function("window", "document", "localStorage", "matchMedia", "CSS", src)(sandbox.window, sandbox.document, sandbox.localStorage, sandbox.matchMedia, sandbox.CSS);
  return (_cfgParts = sandbox.window.vpConfigParts);
}
function build(p) {
  let h = TEMPLATE;
  const url = SITE.url + (p.path === "/" ? "/" : p.path);
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
    p.noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${p.type || "website"}">`,
    `<meta property="og:site_name" content="${SITE.name}">`,
    `<meta property="og:title" content="${esc(p.title)}">`,
    `<meta property="og:description" content="${esc(p.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE.url}${p.image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    p.ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": p.ld }).replace(/</g, "\\u003c")}</script>` : "",
  ].filter(Boolean).join("\n");
  h = h.replace(/<title>[\s\S]*?<\/title>\n<meta name="description"[^>]*>/, head);
  // version labels come from SITE.versions, so a release only needs site-data.js changed
  h = h.replace(/<b data-ver="(\w+)">[^<]*<\/b>/g, (m, mod) => `<b data-ver="${mod}">${SITE.versions[mod] || ""}</b>`);
  // show this page's view
  h = h.replace('<section id="view-home" class="view">', '<section id="view-home" class="view" hidden>');
  h = h.replace(`<section id="view-${p.view}" class="view" hidden>`, `<section id="view-${p.view}" class="view">`);
  const top = p.path.split("/")[1] || "";
  h = h.replace(/(<nav class="links"[\s\S]*?<\/nav>)/, (nav) => nav.replace(`<a href="/${top}">`, `<a href="/${top}" aria-current="page">`));
  if (p.view === "docs") {
    h = h.replace('<nav class="side" id="side" aria-label="Guide pages"></nav>', `<nav class="side" id="side" aria-label="Guide pages">${VP.sideHTML(p.mod, p.page, VP.sectionsOf(p.html))}</nav>`);
    h = h.replace('<article class="paper" id="paper" aria-live="polite"></article>', `<article class="paper" id="paper" data-route="${p.mod}/${p.page}">${p.html}</article>`);
  }
  if (p.view === "commands") {
    h = h.replace('<p class="count" id="cmd-count" aria-live="polite"></p>', `<p class="count" id="cmd-count" aria-live="polite">${CMDS.length} commands</p>`);
    h = h.replace('<ul class="cmds" id="cmds"></ul>', `<ul class="cmds" id="cmds">${CMDS.map(VP.cmdHTML).join("")}</ul>`);
  }
  if (p.view === "config") {
    const CFG = JSON.parse(readFileSync(join(ROOT, "assets/data/configs.json"), "utf8"));
    const parts = configParts();
    h = h.replace('<div class="cfg-files" id="cfg-files" role="tablist" aria-label="Config file"></div>', `<div class="cfg-files" id="cfg-files" role="tablist" aria-label="Config file">${parts.FILES.map((f) => parts.fileTab(f, CFG[f])).join("")}</div>`);
    h = h.replace('<p class="cfg-where" id="cfg-where"></p>', `<p class="cfg-where" id="cfg-where">${parts.whereText(CFG["townhall-common"])}</p>`);
  }
  if (p.view === "screens") h = h.replace('<div class="shots" id="shots"></div>', `<div class="shots" id="shots">${SHOTS.map(VP.shotHTML).join("")}</div>`);
  return h;
}

for (const p of pages) {
  const out = join(ROOT, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, build(p));
}
writeFileSync(join(ROOT, "assets/data/search.json"), JSON.stringify(search));
const listed = pages.filter((p) => !p.noindex);
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((p) => `  <url><loc>${SITE.url}${p.path === "/" ? "/" : p.path}</loc><lastmod>${p.modified || today}</lastmod></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`${pages.length} pages, ${search.length} search entries, sitemap with ${listed.length} addresses`);
