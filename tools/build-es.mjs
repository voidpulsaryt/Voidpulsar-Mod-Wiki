// The Spanish pages: /es (the front page) and each mod's overview and getting-started page, from the
// Markdown in es/<mod>/. Called by tools/build.mjs, which adds the pages to the sitemap.
//
// These are plain pages without the English site's scripts: links to guides that only exist in English
// go to the English pages. To translate another page, add es/<mod>/<page>.md, put the page in PAGES
// below and in SPANISH in src/guide.ts, and widen SPANISH_OF in tools/build.mjs.

import { readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PAGES = { README: "", "getting-started": "/getting-started" };
const MODS = {
  shopfront: { name: "Shopfront", colour: "var(--shop)", logo: "/assets/tex/shopfront/logo.png", pic: "/images/shopfront/market-town-stone.webp",
    cf: "https://www.curseforge.com/minecraft/mc-mods/shopfront", yt: "WCR0-hhxZLk",
    line: "Un complemento para Lightman's Currency en el que la tienda es algo que construyes. Los mostradores, estanterías y puestos son comerciantes de verdad. Los jugadores alquilan parcelas en la dimensión del Mercado, contratan personal y ponen carteles, y en las aldeas aparecen mercados con comerciantes que venden a cambio de monedas.",
    needs: "Necesita Lightman's Currency 2.3." },
  townhall: { name: "Townhall", colour: "var(--hall)", logo: "/assets/tex/townhall/logo.png", pic: "/images/townhall/00-six-crate-models.webp",
    cf: "https://www.curseforge.com/minecraft/mc-mods/townhall", yt: "6ERnXGMHoFU",
    line: "Lo que todo servidor acaba necesitando, en un solo mod. Votaciones con su propio receptor Votifier, cajas con una ruleta que gira, recompensas diarias, casas, warps, /tpa, kits y moderación. Cada comando tiene su nodo de LuckPerms.",
    needs: "Lightman's Currency y Flan son opcionales." },
  charter: { name: "Charter", colour: "var(--charter)", logo: "/images/charter/logo.png", pic: "/images/charter/postman-on-the-way.webp",
    cf: "https://www.curseforge.com/minecraft/mc-mods/charter-towns-nations-claims-mail", yt: "pphCfeWQfTs",
    line: "Pueblos y naciones al estilo de Towny: reclama terreno, reparte rangos, pon las normas y ve a la guerra. Los jugadores que no quieran unirse a un pueblo tienen sus propias protecciones, así que puedes dejar Flan. Y hay una oficina de correos, con un cartero que lleva el correo hasta tu buzón.",
    needs: "Lightman's Currency es opcional." },
};

export function buildSpanish({ ROOT, marked, VP, lastChanged }) {
  const { SITE, esc } = VP;
  const out = [];
  const shell = ({ path, title, description, english, body, image = "/assets/og/home.png" }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE.url}${path}">
<link rel="alternate" hreflang="es" href="${SITE.url}${path}">
<link rel="alternate" hreflang="en" href="${SITE.url}${english}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#07060d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/jersey-10-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<script>try{var a=localStorage.getItem("vp-accent");if(a)document.documentElement.dataset.accent=a}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="bar es-bar">
  <a class="brand" href="/es" aria-label="voidpulse, inicio"><img src="/assets/brand/voidpulse-96.png" width="26" height="30" alt=""><span>voidpulse</span></a>
  <nav class="links" aria-label="Guías">
    ${Object.entries(MODS).map(([id, m]) => `<a href="/es/${id}"${path.startsWith("/es/" + id) ? ' aria-current="page"' : ""}>${m.name}</a>`).join("\n    ")}
  </nav>
  <div class="cta"><a class="es-lang" href="${english}" hreflang="en" lang="en">English</a></div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="foot-about">
    <a class="brand" href="/es"><img src="/assets/brand/voidpulse-96.png" width="26" height="30" alt=""><span>voidpulse</span></a>
    <p>Shopfront, Townhall y Charter son mods de voidpulse. Los informes de errores, preguntas e ideas son bienvenidos en Discord (en inglés), y si los mods ayudan a tu servidor, puedes colaborar por PayPal.</p>
    <p class="foot-btns">
      <a class="btn discord" href="https://discord.com/invite/tg8KJkvxUn" target="_blank" rel="noopener">Únete al Discord</a>
      <a class="btn donate" href="https://paypal.me/KameronBENNETT672" target="_blank" rel="noopener">Donar con PayPal</a>
    </p>
  </div>
  <nav class="foot-cols" aria-label="Más">
    <div><h2>Guías</h2>${Object.entries(MODS).map(([id, m]) => `<a href="/es/${id}">${m.name}</a>`).join("")}</div>
    <div><h2>Herramientas (en inglés)</h2><a href="/setup">Puesta en marcha</a><a href="/config">Editor de configuración</a><a href="/rewards">Editor de recompensas</a><a href="/permissions">Nodos de permisos</a><a href="/blocks">Bloques de Shopfront</a></div>
    <div><h2>Descargas</h2>${Object.values(MODS).map((m) => `<a href="${m.cf}" target="_blank" rel="noopener">${m.name} en CurseForge</a>`).join("")}</div>
  </nav>
  <p class="fine">No es un producto oficial de Minecraft. No está aprobado por Mojang ni Microsoft, ni asociado con ellos.</p>
</footer>
</body>
</html>
`;

  const write = (file, html) => { mkdirSync(join(ROOT, file, ".."), { recursive: true }); writeFileSync(join(ROOT, file), html); };
  const version = (id) => SITE.versions[id] || "";

  // the front page
  const home = `<div class="page-head">
  <h1>Tiendas, pueblos y cajas para tu servidor</h1>
  <p>Soy voidpulse y hago estos tres mods para NeoForge 1.21.1. Cada uno funciona por sí solo. Si los juntas, las tiendas, los votos, las cajas y los impuestos de los pueblos van todos a la misma cuenta bancaria de Lightman's Currency.</p>
  <p class="hero-go"><a class="btn big" href="/setup">¿Qué mods necesito?</a> <a class="btn big discord" href="https://discord.com/invite/tg8KJkvxUn" target="_blank" rel="noopener">Únete al Discord</a></p>
</div>
<div class="es-mods">
${Object.entries(MODS).map(([id, m]) => `  <article class="es-mod" style="--m: ${m.colour}">
    <a href="/es/${id}" tabindex="-1"><img class="pic" src="${m.pic}" alt="${m.name}" width="640" height="360" loading="lazy"></a>
    <h2><img src="${m.logo}" alt="" width="36" height="36"> ${m.name}</h2>
    <p class="ver">Versión ${version(id)}, para Minecraft 1.21.1. ${m.needs}</p>
    <p>${m.line}</p>
    <p class="go"><a class="btn" href="/es/${id}">Leer la guía</a> <a href="${m.cf}" target="_blank" rel="noopener">Descargar</a> <a href="https://youtu.be/${m.yt}" target="_blank" rel="noopener">Ver el tráiler</a></p>
  </article>`).join("\n")}
</div>`;
  write("es/index.html", shell({ path: "/es", english: "/", title: "voidpulse: guías de Shopfront, Townhall y Charter",
    description: "Guías en español de Shopfront, Townhall y Charter, mods de NeoForge 1.21.1 para servidores de Minecraft con economía, votaciones, pueblos y naciones.", body: home }));
  out.push({ path: "/es", modified: lastChanged("tools/build-es.mjs") });

  // the guide pages
  for (const id of Object.keys(MODS)) {
    for (const [page, suffix] of Object.entries(PAGES)) {
      const src = `es/${id}/${page}.md`;
      const md = readFileSync(join(ROOT, src), "utf8");
      const title = md.match(/^# (.+)$/m)[1];
      const first = md.split(/\n\s*\n/).map((b) => b.trim()).find((b) => b && !/^(#|<|\||-|\*|!)/.test(b)) || "";
      const description = VP.stripTags(marked.parseInline(first)).replace(/\s+/g, " ").slice(0, 155);
      const others = Object.entries(PAGES).filter(([p]) => p !== page)
        .map(([p, s]) => `<a class="btn" href="/es/${id}${s}">${p === "README" ? `Guía de ${MODS[id].name}` : "Primeros pasos"}</a>`).join(" ");
      const body = `<div class="es-docs"><p class="crumbs"><a href="/es/${id}"><span class="mini-slot"><img src="${MODS[id].logo}" alt="" width="16" height="16"></span>Guía de ${MODS[id].name}</a></p><p class="es-note">Esta página está traducida al español. El resto de la guía, de momento, está en inglés.</p>
<article class="paper">${marked.parse(md)}<p class="es-pages">${others} <a class="btn ghost" href="/${id}${suffix}" hreflang="en" lang="en">Read in English</a></p></article></div>`;
      const path = `/es/${id}${suffix}`;
      write(`${path.slice(1)}${suffix ? "" : "/index"}.html`, shell({ path, english: `/${id}${suffix}`,
        title: page === "README" ? `${MODS[id].name}: guía en español` : `${title}: ${MODS[id].name}`, description, body,
        image: page === "README" ? `/assets/og/${id}.png` : `/assets/og/${id}/${page}.jpg` }));
      out.push({ path, modified: lastChanged(src) });
    }
  }
  return out;
}
