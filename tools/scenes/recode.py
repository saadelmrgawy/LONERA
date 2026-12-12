"""Stamp the random codes into the print pack: card backs (episode QR) and all size labels (warranty QR), normal and white ink.
usage: python3 recode.py <first> <last> <pack dir> [--cards-only]   — codes come from /home/claude/lonera-private/codes.json (kept out of the repo)"""
import asyncio, sys, glob, json, pathlib, re
import numpy as np, cv2
from PIL import Image, ImageDraw
F0, F1, PACK = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
CARDS_ONLY = "--cards-only" in sys.argv
BOX_SIZES = [3, 6]   # add 9 and 12 here when those boxes start
CODES = json.load(open("/home/claude/lonera-private/codes.json"))
HERE = pathlib.Path(__file__).parent
src = open(HERE / "build_all.py").read().split("async def main():")[0]
src = src.replace('f"{DOMAIN}/k/{n}-{code}"', 'f"{DOMAIN}/k/{CODES[\'label\'][f\'{n}-{code}\']}"')
sys.argv = ["x", "1", "1", "/tmp/_unused"]; exec(src)
wsrc = open(HERE / "labels_white.py").read().split('if __name__ == "__main__":')[0]
wsrc = wsrc.split("from qrgen import build", 1)[1]
wsrc = wsrc.replace('f"{DOMAIN}/k/{n}-{code}"', 'f"{DOMAIN}/k/{CODES[\'label\'][f\'{n}-{code}\']}"')
from qrgen import build
exec(wsrc)
wc = cv2.wechat_qrcode_WeChatQRCode()
def wechat_ok(img_rgb, url):
    res, _ = wc.detectAndDecode(np.array(img_rgb.convert("L"))); return url in res
async def run():
    from playwright.async_api import async_playwright
    tmp = pathlib.Path("/tmp/_recode_page.html"); tmp.write_text(PAGE, encoding="utf-8")
    pink, white = data_url("/home/claude/logo-kids-hd.png"), data_url("/home/claude/logo-kids-hd-white.png")
    bad = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 2200, "height": 1600}, device_scale_factor=2480 / 2100)
        await pg.goto(tmp.as_uri())
        await pg.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('500 40px Marhey'),document.fonts.load('40px Lalezar')])")
        await pg.evaluate("([a,b]) => { LOGO.pink = a; LOGO.white = b; }", [pink, white])
        for n in range(F0, F1 + 1):
            ep = glob.glob(f"{PACK}/Episode {n:03d} -*")[0]
            # card backs: one per box size; its code opens this episode and the ones before it
            old = pathlib.Path(f"{ep}/3 Episode card/Card Back.jpg")
            if old.exists(): old.unlink()
            for k in BOX_SIZES:
                await pg.evaluate("([n,k]) => document.getElementById('x').innerHTML = cardBack(n, k)", [n, k])
                await pg.locator("#x").screenshot(path="/tmp/_rb.png")
                im = Image.open("/tmp/_rb.png").convert("RGB")
                url = f"{DOMAIN}/e/{CODES['card'][f'{n}-{k}']}"; s_ = 2480 / 2100; box = int(400 * s_); x0, y0 = int(90 * s_), int(990 * s_)
                nm_ = len(build(url, "Q")[0]); mod = (box - int(40 * s_)) // (nm_ + 4)
                qr = qr_render(url, mod, (42, 22, 64, 255), style="liquid", eye="square", center="heart", ecl="Q", q=2)
                im.paste(qr, (x0 + (box - qr.width) // 2, y0 + (box - qr.height) // 2), qr)
                crop = im.crop((x0, y0, x0 + box, y0 + box))
                if not (check_qr(crop, url)[0] or wechat_ok(crop, url)): bad.append((n, "card", k))
                im.save(f"{ep}/3 Episode card/Card Back - {k} pieces box.jpg", quality=93, dpi=(300, 300))
            if CARDS_ONLY: continue
            # labels
            for i, (size, code) in enumerate(SIZES):
                pth = f"{ep}/4 Size labels/Label {size}.png"
                u = make_label(n, i, pth)
                L = Image.open(pth); ok = check_qr(L, u)[0]
                if not ok: make_label(n, i, pth, center=None); L = Image.open(pth); ok = check_qr(L, u)[0]
                if not ok:
                    rgb = Image.new("RGB", L.size, "white"); rgb.paste(L, mask=L.split()[-1]); W, H = rgb.size
                    ok = wechat_ok(rgb, u) or wechat_ok(rgb.crop((int(W * .7), 0, W, H)), u)
                if not ok: bad.append((n, size))
                wp = f"{ep}/4 Size labels/Label {size} - White ink for Black and Burgundy.png"
                white_label(n, i, wp)
                wi = Image.open(wp).convert("RGBA"); W, H = wi.size
                for fab in [(26, 26, 30), (112, 22, 44)]:
                    bg = Image.new("RGB", wi.size, fab); bg.paste(wi, mask=wi.split()[-1])
                    if not wechat_ok(bg.crop((int(W * .76), 0, W, H)), u): bad.append((n, size, "white", fab))
            print(n, flush=True) if n % 10 == 0 else None
        await b.close()
    print("done", F0, F1, "bad:", bad)
asyncio.run(run())
