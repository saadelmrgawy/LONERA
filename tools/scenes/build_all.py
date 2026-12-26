"""Build the print pack for the Lunies world episodes (kids collection).
usage: python3 build_all.py <first> <last> <outdir>

Per episode folder:
  1 Front prints   6 transparent PNGs, 1200x1200 (10x10 cm, 300 dpi), one per fabric colour
  2 Back prints    6 transparent PNGs, 1650x260 (14x2.2 cm), the phrase along the waistband
  3 Episode card   front + back, A5 landscape 2480x1748 (21x14.8 cm, 300 dpi), QR on the back opens the animated episode
  4 Size labels    4 labels (5-6Y .. 11-12Y), QR opens this episode's warranty page
  5 Stickers       6 round stickers 2.6 cm (614 px, 600 dpi) + one sheet
  Preview.jpg      every print on its fabric colour
"""
import asyncio, sys, os, re, json, base64, io, pathlib
from PIL import Image
sys.path.insert(0, "/home/claude/qr")
from style import render as qr_render
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = pathlib.Path("/home/claude/fonts-in")
DOMAIN = "https://lonera-egypt.vercel.app"
first, last, OUT = int(sys.argv[1]), int(sys.argv[2]), pathlib.Path(sys.argv[3])
FR = ["bonnie", "pingo", "fulla", "tota", "baskota", "dido"]
COLOR = {"bonnie": "White", "pingo": "Black", "fulla": "Rose Powder", "tota": "Burgundy", "baskota": "Beige", "dido": "Mint Green"}
NAME_EN = {"bonnie": "Bonnie", "pingo": "Pingo", "fulla": "Fulla", "tota": "Kooki", "baskota": "Baskota", "dido": "Dido"}
HEX = {"bonnie": "#fafaf8", "pingo": "#1a1a1e", "fulla": "#e8c0c0", "tota": "#70162c", "baskota": "#e2ceb6", "dido": "#bce2ce"}
SIZES = [("5-6Y", "56"), ("7-8Y", "78"), ("9-10Y", "910"), ("11-12Y", "1112")]
DATA = json.loads(re.search(r"const EP_DATA = (\{.*\});", (ROOT / "episodes.js").read_text(encoding="utf-8"), re.S).group(1))

def clean(t):  # file-name safe: letters, digits, spaces, . _ -
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s.\-]", "", t)).strip()

def data_url(path):
    return "data:image/png;base64," + base64.b64encode(open(path, "rb").read()).decode()

PAGE = f"""<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Marhey;font-weight:700;src:url(file://{FONTS}/Marhey/static/Marhey-Bold.ttf)}}
@font-face{{font-family:Marhey;font-weight:500;src:url(file://{FONTS}/Marhey/static/Marhey-Medium.ttf)}}
@font-face{{font-family:Lalezar;src:url(file://{FONTS}/Lalezar/Lalezar-Regular.ttf)}}
html,body{{margin:0;background:transparent}} #x{{display:inline-block;line-height:0}}
</style></head><body><div id="x"></div>
<script src="file://{ROOT}/lunies.js"></script><script src="file://{ROOT}/bonnie.js"></script>
<script src="file://{ROOT}/episodes.js"></script><script src="file://{ROOT}/scenes.js"></script>
<script src="file://{ROOT}/tools/scenes/print.js"></script></body></html>"""

# ---------- size labels: the kids label art with this episode's QR in the empty box ----------
LABEL_SRC = Image.open("/home/claude/labels/src/kids.png").convert("RGBA")
def label_boxes():
    import numpy as np, cv2
    a = np.array(LABEL_SRC); ink = (a[..., 3] > 128) & (a[..., :3].sum(-1) < 600)
    col = tuple(int(c) for c in np.median(a[ink][:, :3], axis=0))
    rows = ink.any(1); bands = []; st = None
    for y, v in enumerate(list(rows) + [False]):
        if v and st is None: st = y
        if not v and st is not None:
            if y - st > 40: bands.append((st, y))
            st = None
    out = []
    for (y0, y1) in bands:
        band = ink[y0:y1]
        cnts, _ = cv2.findContours(band.astype("uint8") * 255, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        bx, by, bw, bh = max((b for b in map(cv2.boundingRect, cnts) if b[2] > 100 and b[3] > 100), key=lambda b: b[0])
        mid = by + bh // 2; e = 0
        while not band[mid, bx + e]: e += 1
        t = e
        while band[mid, bx + t]: t += 1
        pad = 12; xs = np.where(band.any(0))[0]
        out.append(dict(y0=y0, y1=y1, bx=bx, by=by, bw=bw, bh=bh, t=t, cy0=max(0, y0 - pad), cy1=min(a.shape[0], y1 + pad), cx0=max(0, xs[0] - pad), cx1=min(a.shape[1], xs[-1] + pad + 1)))
    return out, col
BOXES, LCOL = label_boxes()
assert len(BOXES) == 4

def make_label(n, i, path, center="heart"):
    UP = 4; b = BOXES[i]; size, code = SIZES[i]
    row = LABEL_SRC.crop((b["cx0"], b["cy0"], b["cx1"], b["cy1"])).resize(((b["cx1"] - b["cx0"]) * UP, (b["cy1"] - b["cy0"]) * UP), Image.LANCZOS)
    url = f"{DOMAIN}/k/{n}-{code}"
    from qrgen import build
    M, F, v = build(url, "Q"); q = 2; nmod = len(M)
    ix0 = (b["bx"] - b["cx0"] + b["t"]) * UP; iy0 = (b["by"] + b["y0"] - b["cy0"] + b["t"]) * UP
    iw = (b["bw"] - 2 * b["t"]) * UP; ih = (b["bh"] - 2 * b["t"]) * UP
    avail = min(iw, ih) - 2 * int(0.03 * min(iw, ih)); mod = avail // (nmod + 2 * q); qr = mod * (nmod + 2 * q)
    img = qr_render(url, mod, LCOL + (255,), style="liquid", eye="square", center=center, ecl="Q", q=q)
    row.alpha_composite(img, (ix0 + (iw - qr) // 2, iy0 + (ih - qr) // 2))
    px = row.load(); W, H = row.size
    flat = Image.new("RGBA", row.size, LCOL + (0,)); flat.putalpha(row.split()[-1])   # one solid colour: smaller file, same look
    flat.save(path, dpi=(300, 300), optimize=False)
    return url

def check_qr(img, want):
    import numpy as np, cv2
    rgb = Image.new("RGB", img.size, "white"); rgb.paste(img, mask=img.split()[-1] if img.mode == "RGBA" else None)
    a = cv2.cvtColor(np.array(rgb), cv2.COLOR_RGB2GRAY)
    if max(a.shape) > 1600: a = cv2.resize(a, None, fx=1600 / max(a.shape), fy=1600 / max(a.shape), interpolation=cv2.INTER_AREA)
    got, _, _ = cv2.QRCodeDetector().detectAndDecode(a)
    return got == want, got

async def main():
    (OUT).mkdir(parents=True, exist_ok=True)
    tmp = OUT / "_page.html"; tmp.write_text(PAGE, encoding="utf-8")
    pink, white = data_url("/home/claude/logo-kids-hd.png"), data_url("/home/claude/logo-kids-hd-white.png")
    report = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        async def page(scale):
            pg = await b.new_page(viewport={"width": 2200, "height": 1600}, device_scale_factor=scale)
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(tmp.as_uri())
            await pg.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('500 40px Marhey'),document.fonts.load('40px Lalezar')])")
            await pg.evaluate("([a,b]) => { LOGO.pink = a; LOGO.white = b; }", [pink, white])
            return pg, errs
        P12, e1 = await page(1.2); PST, e2 = await page(614 / 300); PCD, e3 = await page(2480 / 2100)
        async def shot(pg, js, path, transparent=True, n=None, f=None):
            await pg.evaluate(f"([n,f]) => document.getElementById('x').innerHTML = {js}", [n, f])
            await pg.locator("#x").screenshot(path=str(path), omit_background=transparent)
        for n in range(first, last + 1):
            d = DATA["eps"][n - 1]
            ep = OUT / f"Episode {n:03d} - {clean(d['t'])}"
            dirs = {k: ep / k for k in ["1 Front prints", "2 Back prints", "3 Episode card", "4 Size labels", "5 Stickers"]}
            for x in dirs.values(): x.mkdir(parents=True, exist_ok=True)
            for f in FR:
                nm = f"{NAME_EN[f]} - {COLOR[f]}.png"
                await shot(P12, "EPISODES[n][f].svg", dirs["1 Front prints"] / nm, n=n, f=f)
                await shot(P12, "backStrip(n, f)", dirs["2 Back prints"] / nm, n=n, f=f)
                await shot(PST, "stickerEp(n, f)", dirs["5 Stickers"] / f"Sticker {NAME_EN[f]}.png", n=n, f=f)
            # card: PNG from the browser, then JPEG for the printer, QR stamped on the back
            for side, js in [("Front", "cardFront(n)"), ("Back", "cardBack(n)")]:
                pth = dirs["3 Episode card"] / f"Card {side}.png"
                await shot(PCD, js, pth, transparent=False, n=n)
                im = Image.open(pth).convert("RGB")
                if side == "Back":
                    url = f"{DOMAIN}/e/{n}"; s = 2480 / 2100
                    box = int(400 * s); x0, y0 = int(90 * s), int(990 * s)
                    from qrgen import build
                    nm_ = len(build(url, "Q")[0]); mod = (box - int(40 * s)) // (nm_ + 4)
                    qr = qr_render(url, mod, (42, 22, 64, 255), style="liquid", eye="square", center="heart", ecl="Q", q=2)
                    im.paste(qr, (x0 + (box - qr.width) // 2, y0 + (box - qr.height) // 2), qr)
                    ok, got = check_qr(im.crop((x0, y0, x0 + box, y0 + box)), url)
                    report.append((n, "card QR", ok, url))
                im.save(dirs["3 Episode card"] / f"Card {side}.jpg", quality=93, dpi=(300, 300)); pth.unlink()
            for i, (size, code) in enumerate(SIZES):
                pth = dirs["4 Size labels"] / f"Label {size}.png"
                url = make_label(n, i, pth)
                ok, got = check_qr(Image.open(pth), url)
                if not ok:   # this code reads badly with the heart in the middle: draw it plain
                    make_label(n, i, pth, center=None); ok, got = check_qr(Image.open(pth), url)
                report.append((n, f"label {size}", ok, url))
            # sticker sheet and preview
            st = [Image.open(dirs["5 Stickers"] / f"Sticker {NAME_EN[f]}.png") for f in FR]
            sheet = Image.new("RGBA", (6 * 614 + 7 * 60, 614 + 120), (255, 255, 255, 255))
            for i, s_ in enumerate(st): sheet.alpha_composite(s_, (60 + i * 674, 60))
            sheet.convert("RGB").save(dirs["5 Stickers"] / "Stickers sheet.jpg", quality=92, dpi=(600, 600))
            prev = Image.new("RGB", (3 * 420 + 4 * 20, 2 * 520 + 3 * 20), "#eeeeee")
            for i, f in enumerate(FR):
                tile = Image.new("RGB", (420, 500), HEX[f])
                fr = Image.open(dirs["1 Front prints"] / f"{NAME_EN[f]} - {COLOR[f]}.png").resize((380, 380), Image.LANCZOS)
                bk = Image.open(dirs["2 Back prints"] / f"{NAME_EN[f]} - {COLOR[f]}.png"); bk = bk.resize((400, int(400 * bk.height / bk.width)), Image.LANCZOS)
                tile.paste(fr, (20, 10), fr); tile.paste(bk, (10, 420), bk)
                prev.paste(tile, (20 + (i % 3) * 440, 20 + (i // 3) * 540))
            prev.save(ep / "Preview.jpg", quality=85)
            errs = e1 + e2 + e3
            print(f"{n:3d} {d['t']}  errors:{len(errs)}", flush=True)
            if errs: print("   ", errs[:3]); errs.clear()
        await b.close()
    tmp.unlink()
    bad = [r for r in report if not r[2]]
    json.dump(report, open(OUT / f"_qr_report_{first}_{last}.json", "w"), ensure_ascii=False)
    print("QR checked:", len(report), "failed:", len(bad), bad[:5])

asyncio.run(main())
