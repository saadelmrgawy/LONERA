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
        bad = []
        pst = await b.new_page(viewport={"width": 2200, "height": 1600}, device_scale_factor=614 / 300)
        await pst.goto(tmp.as_uri())
        await pst.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('40px Lalezar')])")
        for n in range(F0, F1 + 1):
            d = glob.glob(f"{PACK}/Episode {n:03d} -*/3 Episode card")[0]
            await pg.evaluate("n => document.getElementById('x').innerHTML = cardFront(n)", n)
            await pg.locator("#x").screenshot(path="/tmp/_cf.png")
            Image.open("/tmp/_cf.png").convert("RGB").save(f"{d}/Card Front.jpg", quality=93, dpi=(300, 300))
            # back, with the QR to the animated episode
            await pg.evaluate("n => document.getElementById('x').innerHTML = cardBack(n)", n)
            await pg.locator("#x").screenshot(path="/tmp/_cb.png")
            im = Image.open("/tmp/_cb.png").convert("RGB")
            url = f"{DOMAIN}/e/{n}"; s_ = 2480 / 2100; box = int(400 * s_); x0, y0 = int(90 * s_), int(990 * s_)
            from qrgen import build
            nm_ = len(build(url, "Q")[0]); mod = (box - int(40 * s_)) // (nm_ + 4)
            qr = qr_render(url, mod, (42, 22, 64, 255), style="liquid", eye="square", center="heart", ecl="Q", q=2)
            im.paste(qr, (x0 + (box - qr.width) // 2, y0 + (box - qr.height) // 2), qr)
            ok, got = check_qr(im.crop((x0, y0, x0 + box, y0 + box)), url)
            if not ok: bad.append(n)
            im.save(f"{d}/Card Back.jpg", quality=93, dpi=(300, 300))
            # stickers at 2.8 cm, and their sheet
            sd = d.replace("3 Episode card", "5 Stickers"); sts = []
            for f in FR:
                await pst.evaluate("([n,f]) => document.getElementById('x').innerHTML = stickerEp(n, f)", [n, f])
                await pst.locator("#x").screenshot(path=f"{sd}/Sticker {NAME_EN[f]}.png", omit_background=True)
                sts.append(Image.open(f"{sd}/Sticker {NAME_EN[f]}.png"))
            sheet = Image.new("RGBA", (6 * 614 + 7 * 60, 614 + 120), (255, 255, 255, 255))
            for i, s2 in enumerate(sts): sheet.alpha_composite(s2, (60 + i * 674, 60))
            sheet.convert("RGB").save(f"{sd}/Stickers sheet.jpg", quality=92, dpi=(600, 600))
        print("cards:", F1 - F0 + 1, "QR failed:", bad, "errors:", errs or "none"); await b.close()
asyncio.run(run())
