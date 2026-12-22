# Draws the share images (assets/og/*.png), apple-touch-icon.png and favicon.png in the voidpulse style.
# Usage: python3 scripts/make_og.py   (needs Playwright with Chromium)
from playwright.sync_api import sync_playwright
import os
W=os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
cards={
 "home":("Shopfront and Townhall","Minecraft mods by voidpulse","images/shopfront/market-town.webp","#b56cff"),
 "shopfront":("Shopfront","Shops, a Market and market towns for Lightman's Currency","images/shopfront/market-town-stone.webp","#ffc21a"),
 "townhall":("Townhall","Votes, crates and server commands for NeoForge","images/townhall/00-six-crate-models.webp","#5fd6c5"),
}
css=f"""@font-face{{font-family:U;src:url(file://{W}/assets/fonts/unbounded-latin-800-normal.woff2)}}
@font-face{{font-family:J;src:url(file://{W}/assets/fonts/jetbrains-mono-latin-600-normal.woff2)}}
body{{margin:0;width:1200px;height:630px;background:#07060d;color:#f4f2ff;display:grid;grid-template-columns:520px 1fr;align-items:center;overflow:hidden}}
.l{{padding:0 0 0 64px}} .by{{display:flex;align-items:center;gap:14px;font:600 22px J;color:#e2c2ff;margin-bottom:26px}} .by img{{width:52px}}
h1{{font:800 64px/1.03 U;margin:0 0 22px;letter-spacing:-1px}} p{{font:600 22px/1.45 J;color:#c9c6da;margin:0;max-width:430px}}
.r{{position:relative;margin-right:56px}} .r img{{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}}
.r:before,.r:after{{content:"";position:absolute;width:34px;height:34px;border:0 solid var(--a)}}
.r:before{{left:-14px;top:-14px;border-left-width:3px;border-top-width:3px}} .r:after{{right:-14px;bottom:-14px;border-right-width:3px;border-bottom-width:3px}}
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
