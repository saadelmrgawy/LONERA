"""White-ink size labels for dark fabric (black, burgundy).
The art is white; inside the QR box a white square is printed and the dark modules are left as bare fabric,
so the code reads the normal way (dark on light) on black or burgundy cloth."""
import sys, glob, re, numpy as np
from PIL import Image, ImageDraw
sys.argv = ["x", "1", "1", "/tmp/_unused"]
exec(open("/home/claude/lonera/tools/scenes/build_all.py").read().split("async def main():")[0])
from qrgen import build

def white_label(n, i, path):
    UP = 4; b = BOXES[i]; size, code = SIZES[i]
    row = LABEL_SRC.crop((b["cx0"], b["cy0"], b["cx1"], b["cy1"])).resize(((b["cx1"] - b["cx0"]) * UP, (b["cy1"] - b["cy0"]) * UP), Image.LANCZOS)
    alpha = row.split()[-1]
    url = f"{DOMAIN}/k/{n}-{code}"
    M, F, v = build(url, "Q"); q = 2; nm = len(M)
    ix0 = (b["bx"] - b["cx0"] + b["t"]) * UP; iy0 = (b["by"] + b["y0"] - b["cy0"] + b["t"]) * UP
    iw = (b["bw"] - 2 * b["t"]) * UP; ih = (b["bh"] - 2 * b["t"]) * UP
    avail = min(iw, ih) - 2 * int(0.03 * min(iw, ih)); mod = avail // (nm + 2 * q); qr = mod * (nm + 2 * q)
    mods = qr_render(url, mod, (0, 0, 0, 255), style="liquid", eye="square", center="heart", ecl="Q", q=q).split()[-1]
    ox, oy = ix0 + (iw - qr) // 2, iy0 + (ih - qr) // 2
    a = np.array(alpha).astype(np.int16)
    sq = Image.new("L", alpha.size, 0); ImageDraw.Draw(sq).rounded_rectangle([ox, oy, ox + qr, oy + qr], radius=mod, fill=255)
    hole = Image.new("L", alpha.size, 0); hole.paste(mods, (ox, oy))
    a = np.maximum(a, np.array(sq).astype(np.int16)) - np.array(hole).astype(np.int16)
    a = np.clip(a, 0, 255).astype(np.uint8)
    q32 = (a.astype(int) * 31 // 255).astype(np.uint8)
    p = Image.fromarray(q32, mode="P"); p.putpalette([255, 255, 255] * 32 + [0] * (768 - 96))
    p.save(path, transparency=bytes([int(k * 255 / 31) for k in range(32)]), dpi=(300, 300))
    return url

if __name__ == "__main__":
    import cv2
    wc = cv2.wechat_qrcode_WeChatQRCode(); bad = 0; cnt = 0
    for d in sorted(glob.glob("/home/claude/pack/Episode */4 Size labels")):
        n = int(re.search(r"Episode (\d+)", d).group(1))
        for i, (size, code) in enumerate(SIZES):
            path = f"{d}/Label {size} - White ink for Black and Burgundy.png"
            url = white_label(n, i, path); cnt += 1
            im = Image.open(path).convert("RGBA"); W, H = im.size
            for fab in [(26, 26, 30), (112, 22, 44)]:      # check on black and on burgundy cloth
                bg = Image.new("RGB", im.size, fab); bg.paste(im, mask=im.split()[-1])
                g = np.array(bg.crop((int(W * .76), 0, W, H)).convert("L"))
                res, _ = wc.detectAndDecode(g)
                if url not in res: bad += 1; print("BAD", n, size, fab)
    print("white labels:", cnt, "bad checks:", bad)
