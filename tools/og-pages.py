# python3 tools/og-pages.py
# Draws a link-preview card for every guide page (assets/og/<mod>/<page>.jpg): the guide's name and icon,
# the page's title, and the page's first screenshot (or the mod's own picture). tools/build.mjs uses them
# when they exist. Run it after adding a guide page or changing a page's title. Needs Playwright.
import json, os, re, subprocess
from playwright.sync_api import sync_playwright

W = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
GUIDES = json.loads(subprocess.check_output(
    ["node", "-e", "require('./assets/js/data.js'); console.log(JSON.stringify(globalThis.VP.GUIDES))"], cwd=W))

MODS = {
    "shopfront": ("#ffc21a", "assets/tex/shopfront/logo.png", "images/shopfront/market-town-stone.webp"),
    "townhall": ("#5fd6c5", "assets/tex/townhall/logo.png", "images/townhall/00-six-crate-models.webp"),
    "charter": ("#ff8f7a", "images/charter/logo.png", "images/charter/walking-into-a-town.webp"),
    "voidsovereign": ("#ff5fc8", "assets/tex/voidsovereign/logo.png", "images/voidsovereign/the-avatar.webp"),
}

CSS = f"""@font-face{{font-family:H;src:url(file://{W}/assets/fonts/jersey-10-latin-400-normal.woff2)}}
@font-face{{font-family:A;src:url(file://{W}/assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2)}}
body{{margin:0;width:1200px;height:630px;background:#07060d;color:#f4f2ff;display:grid;grid-template-columns:540px 1fr;align-items:center;overflow:hidden}}
.l{{padding:0 24px 0 64px}}
.by{{display:flex;align-items:center;gap:16px;font:400 38px H;color:var(--m);margin-bottom:22px}}
.slot{{display:grid;place-items:center;width:64px;height:64px;background:#1a1528;box-shadow:inset 4px 4px 0 #000a,inset -4px -4px 0 #fff2}}
.slot img{{width:44px;height:44px;image-rendering:pixelated}}
h1{{font:400 86px/.95 H;margin:0 0 22px;text-shadow:5px 5px 0 #2a1450}}
p{{font:24px/1.4 A;color:#c9c6da;margin:0}}
.r{{margin-right:56px}} .r img{{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border:7px solid #241e3c;outline:3px solid #000}}
.bar{{position:absolute;left:0;right:0;bottom:0;height:8px;background:var(--m)}}"""


def first_picture(mod, page):
    md = open(os.path.join(W, mod, ("README" if page == "index" else page) + ".md"), encoding="utf-8").read()
    for src in re.findall(r"!\[[^\]]*\]\(([^)\s]+)\)", md):
        path = os.path.join(W, src.lstrip("/"))
        if os.path.exists(path):
            return src.lstrip("/")
    return None


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    made = 0
    for mod, (title, pages) in GUIDES.items():
        colour, icon, fallback = MODS[mod]
        os.makedirs(os.path.join(W, "assets/og", mod), exist_ok=True)
        for page, label in pages:
            if page == "index":
                continue  # the overview uses the mod's own card, assets/og/<mod>.png
            pic = first_picture(mod, page) or fallback
            html = f"""<html><head><style>{CSS}</style></head><body style="--m:{colour}">
<div class=l><div class=by><span class=slot><img src="file://{W}/{icon}"></span>{title} guide</div><h1>{label}</h1><p>voidpulsemods.dev</p></div>
<div class=r><img src="file://{W}/{pic}"></div><div class=bar></div></body></html>"""
            open("/tmp/og-page.html", "w", encoding="utf-8").write(html)
            pg.goto("file:///tmp/og-page.html")
            pg.wait_for_timeout(250)
            pg.screenshot(path=os.path.join(W, "assets/og", mod, page + ".jpg"), type="jpeg", quality=84)
            made += 1
    b.close()
print(f"{made} page cards")
