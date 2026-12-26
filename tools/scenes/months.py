"""Group the 100 episodes into months of 6 and build one combined print sheet per colour, per label size and for stickers.
usage: python3 months.py <episode pack dir> <out dir>"""
import sys, glob, re, pathlib, json
from PIL import Image, ImageDraw, ImageFont
SRC, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
DPI = (300, 300); GAP = 118   # 1 cm between prints
FR = [("Bonnie", "White"), ("Pingo", "Black"), ("Fulla", "Rose Powder"), ("Kooki", "Burgundy"), ("Baskota", "Beige"), ("Dido", "Mint Green")]
SIZES = ["5-6Y", "7-8Y", "9-10Y", "11-12Y"]
eps = {int(re.search(r"Episode (\d+)", p.name).group(1)): p for p in SRC.glob("Episode *")}
N = max(eps); months = [list(range(i, min(i + 6, N + 1))) for i in range(1, N + 1, 6)]
FONT = ImageFont.truetype(glob.glob("/usr/share/fonts/**/DejaVuSans-Bold.ttf", recursive=True)[0], 46)
def sheet(files, cols, out, mode="RGBA", bg=(0, 0, 0, 0)):
    ims = [Image.open(f) for f in files]
    ims = [i.convert("RGBA") if i.mode == "P" else i for i in ims]
    w = max(i.width for i in ims); h = max(i.height for i in ims); rows = -(-len(ims) // cols)
    S = Image.new(mode, (cols * w + (cols + 1) * GAP, rows * h + (rows + 1) * GAP), bg)
    for k, im in enumerate(ims):
        x = GAP + (k % cols) * (w + GAP); y = GAP + (k // cols) * (h + GAP)
        S.paste(im, (x, y), im if im.mode == "RGBA" else None)
    if out.suffix == ".png": S.save(out, dpi=DPI)
    else: S.convert("RGB").save(out, quality=92, dpi=DPI)
def key_map(lst, cols, w, h, out, label):
    rows = -(-len(lst) // cols); sc = 0.18 if w < 2000 else 0.12
    K = Image.new("RGB", (int((cols * w + (cols + 1) * GAP) * sc), int((rows * h + (rows + 1) * GAP) * sc) + 70), "white")
    d = ImageDraw.Draw(K); d.text((10, 10), label, fill="black", font=FONT)
    for k, n in enumerate(lst):
        x = int((GAP + (k % cols) * (w + GAP)) * sc); y = int((GAP + (k // cols) * (h + GAP)) * sc) + 70
        d.rectangle([x, y, x + int(w * sc), y + int(h * sc)], outline="#dc0050", width=3)
        d.text((x + 8, y + 4), f"Ep {n:03d}", fill="#dc0050", font=FONT)
    K.save(out, quality=88)
plan = []
for m, lst in enumerate(months, 1):
    M = OUT / f"Month {m:02d} - Episodes {lst[0]:03d} to {lst[-1]:03d}"
    dirs = {k: M / k for k in ["1 Front prints", "2 Back prints", "3 Cards", "4 Size labels", "5 Stickers", "6 Episode previews"]}
    for d in dirs.values(): d.mkdir(parents=True, exist_ok=True)
    E = [eps[n] for n in lst]; k = len(lst)
    for name, col in FR:
        sheet([e / "1 Front prints" / f"{name} - {col}.png" for e in E], 3, dirs["1 Front prints"] / f"{name} - {col} - {k} episodes.png")
        sheet([e / "2 Back prints" / f"{name} - {col}.png" for e in E], 1, dirs["2 Back prints"] / f"{name} - {col} - {k} episodes.png")
    key_map(lst, 3, 1200, 1200, dirs["1 Front prints"] / "Which episode is where.jpg", f"Month {m:02d} front sheet")
    key_map(lst, 1, 1650, 260, dirs["2 Back prints"] / "Which episode is where.jpg", f"Month {m:02d} back sheet")
    for size in SIZES:
        sheet([e / "4 Size labels" / f"Label {size}.png" for e in E], 1, dirs["4 Size labels"] / f"Labels {size} - {k} episodes.png")
        sheet([e / "4 Size labels" / f"Label {size} - White ink for Black and Burgundy.png" for e in E], 1, dirs["4 Size labels"] / f"Labels {size} - White ink for Black and Burgundy - {k} episodes.png")
    key_map(lst, 1, 3548, 944, dirs["4 Size labels"] / "Which episode is where.jpg", f"Month {m:02d} labels")
    st = [e / "5 Stickers" / f"Sticker {name}.png" for e in E for name, _ in FR]
    sheet(st, 6, dirs["5 Stickers"] / f"Stickers - {k} episodes.jpg", "RGB", (255, 255, 255))
    for n, e in zip(lst, E):
        for f in (e / "3 Episode card").glob("*.jpg"):
            (dirs["3 Cards"] / f"Episode {n:03d} - {f.name}").write_bytes(f.read_bytes())
        (dirs["6 Episode previews"] / f"Episode {n:03d} - {e.name.split(' - ', 1)[1]}.jpg").write_bytes((e / "Preview.jpg").read_bytes())
    pv = [Image.open(e / "Preview.jpg") for e in E]; w, h = pv[0].size; sc = .5
    P = Image.new("RGB", (int(3 * w * sc) + 40, int(-(-len(pv) // 3) * h * sc) + 40), "#f4f4f4")
    for i, im in enumerate(pv): P.paste(im.resize((int(w * sc), int(h * sc))), (10 + (i % 3) * (int(w * sc) + 10), 10 + (i // 3) * (int(h * sc) + 10)))
    P.save(M / "Month preview.jpg", quality=85)
    plan.append((m, lst, [e.name.split(" - ", 1)[1] for e in E]))
    print("month", m, lst[0], "-", lst[-1], flush=True)
json.dump(plan, open(OUT / "_plan.json", "w"), ensure_ascii=False)
