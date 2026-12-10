"""Render one episode's print files.
usage: python3 render.py <episode> <outdir>
  front_<friend>.png  1200x1200 transparent (10 cm at 300 dpi)
  back_<friend>.png   1650x260 transparent (14 x 2.2 cm at 300 dpi), runs along the waistband
  preview.png         every print on its own fabric colour
"""
import asyncio, sys, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = pathlib.Path("/home/claude/fonts-in")
ep, out = int(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)

PAGE = f"""<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Marhey;font-weight:700;src:url(file://{FONTS}/Marhey/static/Marhey-Bold.ttf)}}
html,body{{margin:0;background:transparent}}
#f{{width:1000px;height:1000px}} #b{{width:1375px;height:217px}}
#p{{display:grid;grid-template-columns:repeat(3,420px);gap:24px;padding:24px;background:#eee;font-family:Marhey;width:max-content}}
.sw{{border-radius:28px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:14px}}
.sw .fr{{width:300px}} .sw .bk{{width:376px;border-top:4px dashed rgba(128,128,128,.4);padding-top:10px}}
.sw .fr svg,.sw .bk svg{{width:100%;height:auto;display:block}}
</style></head><body><div id="f"></div><div id="b"></div><div id="p"></div>
<script src="file://{ROOT}/lunies.js"></script><script src="file://{ROOT}/bonnie.js"></script><script src="file://{ROOT}/scenes.js"></script>
</body></html>"""

JS_BACK = """(name) => {
  const ph = EPISODES[EP][name].phrase, dark = ["pingo","tota"].includes(name);
  const c = dark ? "#fff4e6" : "#2a1640", a = dark ? "#ffd166" : "#ff5c93";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1375 217" width="1375" height="217">
    ${twinkle(110,108,30,a)}${twinkle(1265,108,30,a)}
    <text x="687" y="146" text-anchor="middle" direction="rtl" font-family="Marhey" font-weight="700" font-size="112" fill="${c}">${ph}</text></svg>`;
}"""

async def main():
    tmp = out / "_page.html"; tmp.write_text(PAGE, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1500, "height": 1100}, device_scale_factor=1.2)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(tmp.as_uri()); await pg.evaluate(f"window.EP={ep}")
        await pg.evaluate("document.fonts.load('700 40px Marhey')")
        names = await pg.evaluate("Object.keys(EPISODES[EP])")
        for n in names:
            await pg.evaluate("n => document.getElementById('f').innerHTML = EPISODES[EP][n].svg", n)
            await pg.locator("#f").screenshot(path=str(out / f"front_{n}.png"), omit_background=True)
            await pg.evaluate(f"n => document.getElementById('b').innerHTML = ({JS_BACK})(n)", n)
            await pg.locator("#b").screenshot(path=str(out / f"back_{n}.png"), omit_background=True)
        await pg.evaluate("document.getElementById('f').innerHTML='';document.getElementById('b').innerHTML=''")
        await pg.evaluate(f"""() => document.getElementById('p').innerHTML = Object.keys(EPISODES[EP]).map(n =>
            `<div class="sw" style="background:${{FRIENDS[n].hex}}"><div class="fr">${{EPISODES[EP][n].svg}}</div><div class="bk">${{({JS_BACK})(n)}}</div></div>`).join('')""")
        await pg.set_viewport_size({"width": 1400, "height": 1400})
        await pg.locator("#p").screenshot(path=str(out / "preview.png"))
        tmp.unlink()
        print("errors:", errs or "none", "| files:", sorted(x.name for x in out.iterdir()))
        await b.close()

asyncio.run(main())
