# python3 tools/og-images.py
# Draws the link-preview images in assets/og/, plus apple-touch-icon.png and favicon.png. Needs Playwright.
from playwright.sync_api import sync_playwright
import os
W=os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
cards={
 "home":("Shopfront, Townhall and Charter","Minecraft server mods by voidpulse","images/shopfront/market-town.webp","#b56cff"),
 "shopfront":("Shopfront","Shops, a Market and market towns for Lightman's Currency","images/shopfront/market-town-stone.webp","#ffc21a"),
 "townhall":("Townhall","Votes, crates and server commands for NeoForge","images/townhall/00-six-crate-models.webp","#5fd6c5"),
 "charter":("Charter","Towns, nations, claims and mail for NeoForge","images/charter/walking-into-a-town.webp","#ff8f7a"),
 "voidsovereign":("Void Sovereign","A one-of-a-kind race for Tensura: Reincarnated","images/voidsovereign/the-avatar.webp","#ff5fc8"),
}
css=f"""@font-face{{font-family:U;src:url(file://{W}/assets/fonts/jersey-10-latin-400-normal.woff2)}}
@font-face{{font-family:A;src:url(file://{W}/assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2)}}
@font-face{{font-family:J;src:url(file://{W}/assets/fonts/jetbrains-mono-latin-600-normal.woff2)}}
body{{margin:0;width:1200px;height:630px;background:#07060d;color:#f4f2ff;display:grid;grid-template-columns:520px 1fr;align-items:center;overflow:hidden}}
.l{{padding:0 0 0 64px}} .by{{display:flex;align-items:center;gap:14px;font:600 22px J;color:#e2c2ff;margin-bottom:26px}} .by img{{width:52px}}
h1{{font:400 84px/1 U;margin:0 0 22px;text-shadow:4px 4px 0 #2a1450}} p{{font:22px/1.45 A;color:#c9c6da;margin:0;max-width:430px}}
.r{{position:relative;margin-right:56px}} .r img{{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;border:6px solid #241e3c;outline:3px solid #000}}
.bar{{position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--a)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1200,"height":630})
    for k,(t,s,img,a) in cards.items():
        html=f"""<html><head><style>{css}</style></head><body style="--a:{a}"><div class=l><div class=by><img src="file://{W}/assets/brand/voidpulse-96.png">voidpulse</div><h1>{t}</h1><p>{s}</p></div>
        <div class=r><img src="file://{W}/{img}"></div><div class=bar></div></body></html>"""
        open(f"/tmp/og/{k}.html","w").write(html); pg.goto(f"file:///tmp/og/{k}.html"); pg.wait_for_timeout(700); pg.screenshot(path=f"{W}/assets/og/{k}.png")
    pg.set_viewport_size({"width":180,"height":180})
    open("/tmp/og/at.html","w").write(f"<html><body style='margin:0;width:180px;height:180px;background:#07060d;display:grid;place-items:center'><img src='file://{W}/assets/brand/voidpulse-320.png' style='height:160px'></body></html>"); pg.goto("file:///tmp/og/at.html"); pg.wait_for_timeout(300); pg.screenshot(path=f"{W}/apple-touch-icon.png")
    for size,name in ((32,"favicon.png"),):
        pg.set_viewport_size({"width":size,"height":size})
        open("/tmp/og/fi.html","w").write(f"<html><body style='margin:0;background:transparent'><img src='file://{W}/favicon.svg' width={size} height={size}></body></html>"); pg.goto("file:///tmp/og/fi.html"); pg.wait_for_timeout(200); pg.screenshot(path=f"{W}/{name}", omit_background=True)
    b.close()
