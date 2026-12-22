// Turns a guide's Markdown (already through marked) into a page for this site.
// Used in the browser and by tools/build.mjs, so a page looks the same however it's reached.
(function (root) {
  const VP = root.VP;
  const { GUIDES, SITE } = VP;
  const MODS = Object.keys(GUIDES);

  const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ENTITIES[c]);
  const unesc = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (m, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" }[e]));
  const stripTags = (s) => unesc(String(s).replace(/<[^>]+>/g, ""));
  const slug = (t) => t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

  const guidePath = (mod, page) => (page === "index" ? `/${mod}` : `/${mod}/${page}`);
  const guideFile = (mod, page) => `${mod}/${page === "index" ? "README" : page}.md`;
  const pageTitle = (mod, page) => GUIDES[mod][1].find(([p]) => p === page)?.[1] ?? "Overview";

  const OVERVIEW_TITLES = {
    shopfront: "Shopfront guide: shop furniture and a Market dimension for Lightman's Currency",
    townhall: "Townhall guide: voting, crates and server commands for NeoForge",
    charter: "Charter guide: towns, nations, claims and mail for NeoForge",
  };
  const docTitle = (mod, page, h1) => (page === "index" ? OVERVIEW_TITLES[mod] : `${h1}: ${GUIDES[mod][0]} guide`);

  // The .md files end with a help/donate footer for people reading them on GitHub. The site has its own.
  function cleanMarkdown(md) {
    const cut = md.indexOf("\n---\n\n**Need help");
    return cut > 0 ? md.slice(0, cut) : md;
  }

  const linkRe = new RegExp(`^(?:\\.\\./)?(?:(${MODS.join("|")})/)?([\\w-]+)\\.md(?:#([\\w-]+))?$`);

  function siteLink(href, mod) {
    const m = href.match(linkRe);
    if (!m) return null;
    const [, to = href.startsWith("../") ? "" : mod, file, hash] = m;
    if (!to) return "/";
    return guidePath(to, file === "README" ? "index" : file) + (hash ? "#" + hash : "");
  }

  function finishGuideHTML(html, mod, page, updated) {
    const used = {};
    html = html.replace(/<h([1-3])>([\s\S]*?)<\/h\1>/g, (_, n, inner) => {
      let id = slug(stripTags(inner)) || "section";
      if (used[id]) id += "-" + used[id]++;
      else used[id] = 1;
      if (n === "1") return `<h1 id="${id}">${inner}</h1>`;
      return `<h${n} id="${id}">${inner} <a class="hlink" href="#${id}" aria-label="Link to this section">#</a></h${n}>`;
    });
    html = html.replace(/<img src="([^"]*)"/g, (_, src) =>
      `<img loading="lazy" src="${/^https?:/.test(src) ? src : new URL(src, `https://x/${mod}/`).pathname}"`);
    html = html.replace(/<a href="([^"]*)"/g, (m, href) => {
      if (/^https?:/.test(href)) return `<a href="${href}" target="_blank" rel="noopener"`;
      const to = siteLink(href, mod);
      return to ? `<a href="${to}"` : m;
    });
    html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
    return html + pager(mod, page) + pageMeta(mod, page, updated);
  }

  function pager(mod, page) {
    const pages = GUIDES[mod][1];
    const i = pages.findIndex(([p]) => p === page);
    const link = (p, cls, word) => (p ? `<a class="${cls}" href="${guidePath(mod, p[0])}"><small>${word}</small>${esc(p[1])}</a>` : "<span></span>");
    return `<nav class="pager" aria-label="More pages in this guide">${link(pages[i - 1], "prev", "Previous")}${link(pages[i + 1], "next", "Next")}</nav>`;
  }

  const niceDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  function pageMeta(mod, page, updated) {
    const version = SITE.versions[mod] ? `Written for ${GUIDES[mod][0]} ${SITE.versions[mod]}. ` : "";
    const date = updated ? `Updated <time datetime="${updated}">${niceDate(updated)}</time>. ` : "";
    return `<p class="page-meta">${version}${date}Spotted a mistake? <a href="${SITE.repo}/edit/main/${guideFile(mod, page)}" target="_blank" rel="noopener">Edit this page on GitHub</a> or tell me on <a href="${SITE.discord}" target="_blank" rel="noopener">Discord</a>.</p>`;
  }

  const sectionsOf = (html) => [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?) <a class="hlink"/g)].map((m) => [m[1], stripTags(m[2])]);

  function sideHTML(mod, page, sections) {
    const [title, pages] = GUIDES[mod];
    const toc = sections?.length >= 3
      ? `<ul class="toc" aria-label="On this page">${sections.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("")}</ul>`
      : "";
    const items = pages.map(([p, t]) => {
      const here = p === page;
      return `<li><a href="${guidePath(mod, p)}"${here ? ' aria-current="page"' : ""}>${t}</a>${here ? toc : ""}</li>`;
    }).join("");
    const others = MODS.filter((m) => m !== mod).map((m) => `<a href="/${m}">${GUIDES[m][0]}</a>`).join(" and ");
    return `<h2><a href="/${mod}">${title}</a></h2>
<button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-list"><span>Pages in this guide</span><b>${esc(pageTitle(mod, page))}</b></button>
<div class="side-list" id="side-list"><ul>${items}</ul><p class="other">The ${others} guides are here too, and so is <a href="/commands">every command</a>.</p></div>`;
  }

  const cmdHTML = ([mod, c, what]) =>
    `<li><button class="cmd" data-mod="${mod}" data-c="${esc(c)}"><code>${esc(c)}</code><span class="what">${esc(what)}</span><span class="mod">${mod}</span></button></li>`;

  const shotHTML = ([mod, file, name, about], i) =>
    `<figure class="shot" data-mod="${mod}"><button data-i="${i}" aria-label="Open ${esc(name)} full size"><img src="/images/${file}" alt="${esc(name)}: ${esc(about)}" loading="lazy" width="400" height="250"></button><figcaption><b>${esc(name)}</b> ${esc(about)}</figcaption></figure>`;

  const releaseLink = (r) => `/${r.mod}/changelog#${r.anchor}`;
  const releaseDate = (r) => (r.date ? `<time datetime="${r.date}">${niceDate(r.date)}</time>` : "Before release dates were kept");

  const newsHTML = (r) =>
    `<li data-mod="${r.name}"><a href="${releaseLink(r)}"><b>${r.name} ${r.version}</b>${r.title ? ` ${esc(r.title)}` : ""}</a><span>${releaseDate(r)}</span></li>`;

  const releaseHTML = (r) => `<article class="release" data-mod="${r.name}">
<h2><a href="${releaseLink(r)}">${r.name} ${r.version}</a>${r.title ? ` <span>${esc(r.title)}</span>` : ""}</h2>
<p class="when">${releaseDate(r)}</p>
${r.intro ? `<p>${r.intro}</p>` : ""}
${r.parts.length ? `<p class="parts">In this release: ${r.parts.map(esc).join(", ")}.</p>` : ""}
</article>`;

  Object.assign(VP, { newsHTML, releaseHTML, esc, stripTags, slug, guidePath, guideFile, pageTitle, docTitle, cleanMarkdown, finishGuideHTML, sectionsOf, sideHTML, cmdHTML, shotHTML });
})(typeof window !== "undefined" ? window : globalThis);
