"""Re-render only the episode card fronts into an existing pack.
usage: python3 cards_only.py <first> <last> <pack dir>"""
import asyncio, sys, glob, pathlib
from PIL import Image
F0, F1, PACK = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
sys.argv = ["x", "1", "1", "/tmp/_unused"]
exec(open(pathlib.Path(__file__).with_name("build_all.py")).read().split("async def main():")[0])
async def run():
    tmp = pathlib.Path("/tmp/_cards_page.html"); tmp.write_text(PAGE, encoding="utf-8")
    pink, white = data_url("/home/claude/logo-kids-hd.png"), data_url("/home/claude/logo-kids-hd-white.png")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 2200, "height": 1600}, device_scale_factor=2480 / 2100)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(tmp.as_uri())
        await pg.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('500 40px Marhey'),document.fonts.load('40px Lalezar')])")
        await pg.evaluate("([a,b]) => { LOGO.pink = a; LOGO.white = b; }", [pink, white])
        for n in range(F0, F1 + 1):
            d = glob.glob(f"{PACK}/Episode {n:03d} -*/3 Episode card")[0]
            await pg.evaluate("n => document.getElementById('x').innerHTML = cardFront(n)", n)
            await pg.locator("#x").screenshot(path="/tmp/_cf.png")
            Image.open("/tmp/_cf.png").convert("RGB").save(f"{d}/Card Front.jpg", quality=93, dpi=(300, 300))
        print("cards:", F1 - F0 + 1, "errors:", errs or "none"); await b.close()
asyncio.run(run())
