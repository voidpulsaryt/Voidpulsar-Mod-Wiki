// Turns a guide's Markdown (already through marked) into a page for this site.
// Used in the browser and by tools/build.mjs, so a page looks the same however it's reached.
(function (root: { VP: VPApi }) {
  const VP = root.VP;
  const { GUIDES, SITE } = VP;
  const MODS = Object.keys(GUIDES);

  const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const esc = (s: unknown): string => String(s).replace(/[&<>"]/g, (c) => ENTITIES[c]);
  const UNESC: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" };
  const unesc = (s: string) => s.replace(/&(amp|lt|gt|quot|#39);/g, (_, e: string) => UNESC[e]);
  const stripTags = (s: string) => unesc(String(s).replace(/<[^>]+>/g, ""));
  const slug = (t: string) => t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

  const guidePath = (mod: string, page: string) => (page === "index" ? `/${mod}` : `/${mod}/${page}`);
  const guideFile = (mod: string, page: string) => `${mod}/${page === "index" ? "README" : page}.md`;
  const pageTitle = (mod: string, page: string) => GUIDES[mod][1].find(([p]) => p === page)?.[1] ?? "Overview";

  const OVERVIEW_TITLES: Record<string, string> = {
    shopfront: "Shopfront guide: shop furniture and a Market dimension for Lightman's Currency",
    townhall: "Townhall guide: voting, crates and server commands for NeoForge",
    charter: "Charter guide: towns, nations, claims and mail for NeoForge",
    voidsovereign: "Void Sovereign guide: a one-of-a-kind race for Tensura: Reincarnated",
  };
  const docTitle = (mod: string, page: string, h1: string) => (page === "index" ? OVERVIEW_TITLES[mod] : `${h1}: ${GUIDES[mod][0]} guide`);

  // The .md files end with a help/donate footer for people reading them on GitHub. The site has its own.
  function cleanMarkdown(md: string) {
    const cut = md.indexOf("\n---\n\n**Need help");
    return cut > 0 ? md.slice(0, cut) : md;
  }

  const linkRe = new RegExp(`^(?:\\.\\./)?(?:(${MODS.join("|")})/)?([\\w-]+)\\.md(?:#([\\w-]+))?$`);

  function siteLink(href: string, mod: string) {
    const m = href.match(linkRe);
    if (!m) return null;
    const [, to = href.startsWith("../") ? "" : mod, file, hash] = m;
    if (!to) return "/";
    return guidePath(to, file === "README" ? "index" : file) + (hash ? "#" + hash : "");
  }

  function finishGuideHTML(html: string, mod: string, page: string, updated?: string) {
    const used: Record<string, number> = {};
    html = html.replace(/<h([1-3])>([\s\S]*?)<\/h\1>/g, (_, n: string, inner: string) => {
      let id = slug(stripTags(inner)) || "section";
      if (used[id]) id += "-" + used[id]++;
      else used[id] = 1;
      if (n === "1") return `<h1 id="${id}">${inner}</h1>`;
      return `<h${n} id="${id}">${inner} <a class="hlink" href="#${id}" aria-label="Link to this section">#</a></h${n}>`;
    });
    html = html.replace(/<img src="([^"]*)"/g, (_, src: string) =>
      `<img loading="lazy" src="${/^https?:/.test(src) ? src : new URL(src, `https://x/${mod}/`).pathname}"`);
    html = html.replace(/<a href="([^"]*)"/g, (m, href: string) => {
      if (/^https?:/.test(href)) return `<a href="${href}" target="_blank" rel="noopener"`;
      const to = siteLink(href, mod);
      return to ? `<a href="${to}"` : m;
    });
    // tables can scroll sideways on phones, so they can take keyboard focus too
    // each table is named after the heading above it, so two tables on a page don't share a name
    let lastHeading = "", tableNo = 0;
    html = html.replace(/<h[23][^>]*>([\s\S]*?)<\/h[23]>|<table>/g, (m, heading?: string) => {
      if (heading !== undefined) { lastHeading = heading.replace(/<a class="hlink"[\s\S]*?<\/a>/g, "").replace(/<[^>]+>/g, "").trim(); return m; }
      tableNo++;
      const name = lastHeading ? `${lastHeading} table` : tableNo > 1 ? `Table ${tableNo}` : "Table";
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(name)}"><table>`;
    }).replace(/<\/table>/g, "</table></div>");
    // a download link on a line of its own becomes a button
    html = html.replace(/<p><strong>(<a href="https:\/\/www\.curseforge\.com[^"]*" target="_blank" rel="noopener")>([^<]*)<\/a><\/strong><\/p>/g,
      '<p class="dl">$1 class="btn big">$2</a></p>');
    // colour JSON examples: written as ```json, or a plain block that starts with { or [
    html = html.replace(/<pre><code( class="language-json")?>([\s\S]*?)<\/code><\/pre>/g, (m, json: string | undefined, body: string) =>
      json || /^\s*[{[]/.test(body) ? `<pre><code class="language-json">${colourJSON(body)}</code></pre>` : m);
    return crumbs(mod, page, html) + html + pager(mod, page) + pageMeta(mod, page, updated);
  }

  // Above the title: which guide this is, the page, and roughly how long it takes to read.
  /** Guide pages that also have a Spanish version under /es/ (the same for each mod except Void Sovereign, which has none yet). */
  const SPANISH = ["index", "getting-started"];

  function crumbs(mod: string, page: string, html: string) {
    const words = stripTags(html).split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 220));
    const here = page === "index" ? "" : `<span class="sep" aria-hidden="true">›</span><span>${esc(pageTitle(mod, page))}</span>`;
    const es = SPANISH.includes(page) && mod !== "voidsovereign" ? `<a class="lang" href="/es/${mod}${page === "index" ? "" : "/" + page}" hreflang="es" lang="es">En español</a>` : "";
    return `<p class="crumbs" data-mod="${GUIDES[mod][0]}"><a href="/${mod}">${slotHTML(mod)}${GUIDES[mod][0]} guide</a>${here}<span class="read">${minutes} min read</span>${es}</p>`;
  }

  // The code arrives already escaped, so quotes are &quot; and entities are skipped whole.
  function colourJSON(code: string) {
    return code.replace(/(&quot;[\s\S]*?&quot;)(\s*:)?|(&#?\w+;)|\b(true|false|null)\b|(-?\b\d+(?:\.\d+)?\b)/g, (_, str?: string, colon?: string, ent?: string, word?: string, num?: string) => {
      if (str) return colon ? `<span class="j-k">${str}</span>${colon}` : `<span class="j-s">${str}</span>`;
      if (ent) return ent;
      if (word) return `<span class="j-w">${word}</span>`;
      return `<span class="j-n">${num}</span>`;
    });
  }

  function pager(mod: string, page: string) {
    const pages = GUIDES[mod][1];
    const i = pages.findIndex(([p]) => p === page);
    const link = (p: GuidePage | undefined, cls: string, word: string) => (p ? `<a class="${cls}" href="${guidePath(mod, p[0])}"><small>${word}</small>${esc(p[1])}</a>` : "<span></span>");
    return `<nav class="pager" aria-label="More pages in this guide">${link(pages[i - 1], "prev", "Previous")}${link(pages[i + 1], "next", "Next")}</nav>`;
  }

  const niceDate = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  function pageMeta(mod: string, page: string, updated?: string) {
    const version = SITE.versions[mod] ? `Written for ${GUIDES[mod][0]} ${SITE.versions[mod]}. ` : "";
    const date = updated ? `Updated <time datetime="${updated}">${niceDate(updated)}</time>. ` : "";
    return `<p class="page-meta">${version}${date}Spotted a mistake? <a href="${SITE.repo}/edit/main/${guideFile(mod, page)}" target="_blank" rel="noopener">Edit this page on GitHub</a> or tell me on <a href="${SITE.discord}" target="_blank" rel="noopener">Discord</a>.</p>`;
  }

  const sectionsOf = (html: string): [string, string][] => [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?) <a class="hlink"/g)].map((m) => [m[1], stripTags(m[2])]);

  // Each mod's icon, shown in a small inventory slot next to its name
  const ICONS: Record<string, string> = { shopfront: "/assets/tex/shopfront/logo.png", townhall: "/assets/tex/townhall/logo.png", charter: "/images/charter/logo.png", voidsovereign: "/assets/tex/voidsovereign/logo.png" };
  const iconOf = (mod: string) => ICONS[mod.toLowerCase().replace(/ /g, "")];
  const slotHTML = (mod: string) => (iconOf(mod) ? `<span class="mini-slot"><img src="${iconOf(mod)}" alt="" width="16" height="16"></span>` : "");

  function sideHTML(mod: string, page: string, sections?: [string, string][]) {
    const [title, pages] = GUIDES[mod];
    const toc = sections && sections.length >= 3
      ? `<ul class="toc" aria-label="On this page">${sections.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("")}</ul>`
      : "";
    const items = pages.map(([p, t]) => {
      const here = p === page;
      return `<li><a href="${guidePath(mod, p)}"${here ? ' aria-current="page"' : ""}>${t}</a>${here ? toc : ""}</li>`;
    }).join("");
    const others = MODS.filter((m) => m !== mod).map((m) => `<a href="/${m}">${GUIDES[m][0]}</a>`).join(", ").replace(/, ([^,]*)$/, " and $1");
    return `<h2><a href="/${mod}">${slotHTML(mod)}${title}</a></h2>
<button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-list"><span>Pages in this guide</span><b>${esc(pageTitle(mod, page))}</b></button>
<div class="side-list" id="side-list"><ul>${items}</ul><p class="other">The ${others} guides are here too, and so is <a href="/commands">every command</a>.</p></div>`;
  }

  // Mark the words someone searched for. Matches are found in the plain text and each piece is
  // escaped on its own, so a search can never cut into an escaped character.
  const marked = (text: string, words?: unknown): string => {
    if (!Array.isArray(words) || !words.length) return esc(text);
    const low = text.toLowerCase(), hit = new Array(text.length).fill(false);
    for (const w of words as string[]) for (let at = low.indexOf(w); w && at !== -1; at = low.indexOf(w, at + 1)) hit.fill(true, at, at + w.length);
    let h = "", run = "";
    for (let k = 0; k <= text.length; k++) {
      if (k === text.length || (k > 0 && hit[k] !== hit[k - 1])) {
        h += hit[k - 1] ? `<mark>${esc(run)}</mark>` : esc(run);
        run = "";
      }
      if (k < text.length) run += text[k];
    }
    return h;
  };
  const cmdHTML = ([mod, c, what]: Command, words?: unknown) =>
    `<li><button class="cmd" data-mod="${mod}" data-c="${esc(c)}" data-tip="Click to copy|${esc(what)}"><code>${marked(c, words)}</code><span class="what">${marked(what, words)}</span><span class="mod">${slotHTML(mod)}${mod}</span></button></li>`;

  const shotHTML = ([mod, file, name, about]: Shot, i: number) =>
    `<figure class="shot" data-mod="${mod}"><button data-i="${i}" aria-label="Open ${esc(name)} full size"><img src="/images/${file}" alt="${esc(name)}: ${esc(about)}" loading="lazy" width="400" height="250"></button><figcaption><b>${esc(name)}</b> ${esc(about)}</figcaption></figure>`;

  const releaseLink = (r: Release) => `/${r.mod}/changelog#${r.anchor}`;
  const releaseDate = (r: Release) => (r.date ? `<time datetime="${r.date}">${niceDate(r.date)}</time>` : "Before release dates were kept");

  const newsHTML = (r: Release) =>
    `<li data-mod="${r.name}"><a href="${releaseLink(r)}"><b>${r.name} ${r.version}</b>${r.title ? ` ${esc(r.title)}` : ""}</a><span>${releaseDate(r)}</span></li>`;

  // used with Array.map, so it can tell whether this is the newest release of its mod
  const releaseHTML = (r: Release, i?: number, all?: Release[]) => `<article class="release" data-mod="${r.name}">
<h2>${slotHTML(r.mod)}<a href="${releaseLink(r)}">${r.name} ${r.version}</a>${r.title ? ` <span>${esc(r.title)}</span>` : ""}${all && all.findIndex((x) => x.mod === r.mod) === i ? ' <em class="latest-tag">Latest</em>' : ""}</h2>
<p class="when">${releaseDate(r)}</p>
${r.intro ? `<p>${r.intro}</p>` : ""}
${r.parts.length ? `<p class="parts">In this release: ${r.parts.map(esc).join(", ")}.</p>` : ""}
</article>`;

  // A server or modpack on /servers. Live status is filled in later by app.ts, from data-address.
  const KIND: Record<Listing["kind"], string> = { server: "Server", modpack: "Modpack" };
  const listingHTML = (l: Listing, i: number) => {
    const icon = l.icon
      ? `<img src="${esc(l.icon)}" alt="" width="72" height="72" loading="lazy">`
      : `<span class="listing-blank" aria-hidden="true">${esc(l.name.charAt(0))}</span>`;
    const facts = [KIND[l.kind], l.version, l.by ? `by ${l.by}` : ""].filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join("");
    const uses = l.mods.length
      ? `<p class="uses">Uses ${l.mods.map((m) => `<span data-mod="${m}">${slotHTML(m)}${m}</span>`).join("")}</p>`
      : "";
    const address = l.address
      ? `<button class="address" type="button" data-copy="${esc(l.address)}" data-tip="Click to copy|Paste it into Add Server">${esc(l.address)}</button><span class="status" data-address="${esc(l.address)}">Checking...</span>`
      : "";
    const link = l.link
      ? `<a class="btn" href="${esc(l.link)}" target="_blank" rel="noopener">${!/curseforge\.com/.test(l.link) ? "Visit" : l.kind === "server" ? "Get the modpack" : "View on CurseForge"}</a>`
      : "";
    return `<article class="listing" data-kind="${l.kind}" data-i="${i}">
<div class="listing-icon">${icon}</div>
<div class="listing-body"><h2>${esc(l.name)}</h2><p class="facts">${facts}</p><p class="about">${esc(l.about)}</p>${uses}</div>
<div class="listing-go">${address}${link}</div>
</article>`;
  };

  Object.assign(VP, { listingHTML, slotHTML, marked, newsHTML, releaseHTML, esc, stripTags, slug, guidePath, guideFile, pageTitle, docTitle, cleanMarkdown, finishGuideHTML, sectionsOf, sideHTML, cmdHTML, shotHTML });
})(typeof window !== "undefined" ? window : globalThis);
