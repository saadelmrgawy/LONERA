"""The collect-the-friends loyalty card and its 6 stickers.
usage: python3 loyalty.py <outdir>
  card_front.png / card_back.png  10 x 15 cm at 300 dpi (1181 x 1772)
  sticker_<friend>.png            3 cm round at 600 dpi (709 x 709), transparent
  stickers_sheet.png              all six side by side, for the printer
"""
import asyncio, sys, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = pathlib.Path("/home/claude/fonts-in")
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)

PAGE = f"""<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Marhey;font-weight:700;src:url(file://{FONTS}/Marhey/static/Marhey-Bold.ttf)}}
@font-face{{font-family:Marhey;font-weight:500;src:url(file://{FONTS}/Marhey/static/Marhey-Medium.ttf)}}
@font-face{{font-family:Lalezar;src:url(file://{FONTS}/Lalezar/Lalezar-Regular.ttf)}}
html,body{{margin:0;background:transparent}}
#c{{width:1000px;height:1500px;font-family:Marhey}}
#s{{width:300px;height:300px}} #sheet{{display:flex;gap:30px;padding:30px;background:#fff;width:max-content}}
</style></head><body><div id="c"></div><div id="s"></div><div id="sheet"></div>
<script src="file://{ROOT}/lunies.js"></script><script src="file://{ROOT}/bonnie.js"></script><script src="file://{ROOT}/scenes.js"></script>
<script>
const TINT = {{bonnie:"#ffe3ee", pingo:"#dfe9ff", fulla:"#fde3ea", tota:"#ffe9c9", baskota:"#fff0d9", dido:"#d9f4e6"}};
const ORDER = ["bonnie","pingo","fulla","tota","baskota","dido"];
function sticker(n, d=300){{
  const f = FRIENDS[n];
  const face = pose(n, {{eyes:"happy", mouth:"open", arms:"wave", at:[70, 50, 160]}});
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="${{d}}" height="${{d}}"><defs>${{BOW_DEFS}}<clipPath id="sc${{n}}"><circle cx="150" cy="150" r="138"/></clipPath></defs>
    <circle cx="150" cy="150" r="148" fill="#fff"/><circle cx="150" cy="150" r="138" fill="${{TINT[n]}}" stroke="${{f.hex === "#fafaf8" ? "#ffbfd4" : f.hex}}" stroke-width="8"/>
    <g clip-path="url(#sc${{n}})">${{twinkle(60,70,10,"#ffd166")}}${{twinkle(244,92,8,"#ff8fb1")}}${{face}}
      <path d="M0 236 H300 V300 H0Z" fill="${{f.hex === "#fafaf8" ? "#ffbfd4" : f.hex}}"/></g>
    <text x="150" y="268" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="34" fill="${{["pingo","tota"].includes(n) ? "#fff" : "#2a1640"}}">${{f.ar}}</text></svg>`;
}}
function spot(n, x, y){{
  const f = FRIENDS[n];
  const ghost = pose(n, {{at:[x-95, y-118, 190]}}).replace('<svg ', '<svg opacity=".16" style="filter:grayscale(1)" ');
  return `<circle cx="${{x}}" cy="${{y}}" r="150" fill="${{TINT[n]}}"/>
    <circle cx="${{x}}" cy="${{y}}" r="150" fill="none" stroke="${{f.hex === "#fafaf8" ? "#ffbfd4" : f.hex}}" stroke-width="7" stroke-dasharray="2 22" stroke-linecap="round"/>
    ${{ghost}}
    <text x="${{x}}" y="${{y + 200}}" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="44" fill="#2a1640">${{f.ar}}</text>`;
}}
function cardFront(){{
  const xs = [735, 265], ys = [450, 830, 1210];
  const spots = ORDER.map((n,i) => spot(n, xs[i%2], ys[Math.floor(i/2)])).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500"><defs>${{BOW_DEFS}}</defs>
    <rect width="1000" height="1500" fill="#fdf6fb"/>
    <path d="M0 0 H1000 V250 C820 300 640 230 500 260 C340 294 160 240 0 270Z" fill="#2b2a6b"/>
    ${{[[80,60,14],[920,50,12],[860,180,9],[50,215,8],[600,40,8],[380,70,6]].map(([x,y,r],i)=>twinkle(x,y,r,i%2?"#fff":"#ffd166",.8)).join("")}}
    <text x="500" y="150" text-anchor="middle" font-family="Lalezar" font-size="100" fill="#fff">لِمّ صحاب بوني</text>
    <text x="500" y="200" text-anchor="middle" font-family="Marhey" font-weight="500" font-size="36" fill="#d9d6ff">مع كل أوردر هتاخد ستيكر صاحب… لزّقه في مكانه</text>
    ${{spots}}</svg>`;
}}
function cardBack(){{
  const parade = ORDER.map((n,i) => pose(n, {{eyes: i%2 ? "happy" : "open", mouth: i%3===0 ? "open" : "keep", arms: i%2 ? "up" : "wave", at:[60 + i*150, 980 - (i%2)*40, 140]}})).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1500" width="1000" height="1500"><defs>${{BOW_DEFS}}</defs>
    <rect width="1000" height="1500" fill="#2b2a6b"/>
    ${{Array.from({{length:34}},(_,i)=>twinkle((i*137)%960+20,(i*89)%880+30,4+(i%4)*3,i%3?"#fff":"#ffd166",.4+(i%3)*.2)).join("")}}
    <text x="500" y="270" text-anchor="middle" font-family="Lalezar" font-size="96" fill="#ffd166">كمّلت الستة؟</text>
    <g font-family="Marhey" font-weight="500" font-size="44" fill="#fff" text-anchor="middle">
      <text x="500" y="410">صوّر الكارت وابعته لنا على الواتساب</text>
      <text x="500" y="485">وخد <tspan font-weight="700" fill="#ffd166">باكدج ٤ قطع هدية</tspan></text>
      <text x="500" y="560">من حلقة الشهر، بالمقاس اللي تحبه</text></g>
    <g transform="translate(500 760)"><rect x="-330" y="-56" width="660" height="112" rx="56" fill="#fff"/>
      <text x="290" y="16" font-family="Marhey" font-weight="700" font-size="42" fill="#2a1640">اسم البطل:</text>
      <path d="M50 26 H-290" stroke="#c9bfee" stroke-width="4" stroke-dasharray="10 10"/></g>
    <path d="M0 1140 C200 1080 380 1100 540 1130 C720 1162 860 1100 1000 1110 V1500 H0Z" fill="#c9b8ef" opacity=".35"/>
    <path d="M0 1190 C240 1150 420 1170 640 1186 C820 1198 920 1180 1000 1184 V1500 H0Z" fill="#fdf6fb"/>
    ${{parade}}
    <image href="${{window.LOGO_PINK}}" x="320" y="1228" width="360" height="149" preserveAspectRatio="xMidYMid meet"/>
    <text x="500" y="1440" text-anchor="middle" font-family="Marhey" font-weight="500" font-size="32" fill="#6e5d86">الكارت ده لطفل واحد، والهدية مرة لكل كارت كامل</text></svg>`;
}}
</script></body></html>"""

ORDER = ["bonnie", "pingo", "fulla", "tota", "baskota", "dido"]

async def main():
    tmp = out / "_page.html"; tmp.write_text(PAGE, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 2400, "height": 1600}, device_scale_factor=1.181)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(tmp.as_uri()); await pg.evaluate("document.fonts.ready")
        import base64
        await pg.evaluate("u => window.LOGO_PINK = u", "data:image/png;base64," + base64.b64encode(open("/home/claude/logo-kids-hd.png","rb").read()).decode())
        await pg.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('500 40px Marhey'),document.fonts.load('40px Lalezar')])")
        for name, fn in [("card_front", "cardFront"), ("card_back", "cardBack")]:
            await pg.evaluate(f"document.getElementById('c').innerHTML = {fn}()")
            await pg.locator("#c").screenshot(path=str(out / f"{name}.png"))
        await pg.evaluate("document.getElementById('c').innerHTML=''")
        pg2 = await b.new_page(viewport={"width": 2400, "height": 800}, device_scale_factor=709 / 300)
        pg2.on("pageerror", lambda e: errs.append(str(e)))
        await pg2.goto(tmp.as_uri())
        await pg2.evaluate("Promise.all([document.fonts.load('700 40px Marhey'),document.fonts.load('40px Lalezar')])")
        for n in ORDER:
            await pg2.evaluate("n => document.getElementById('s').innerHTML = sticker(n)", n)
            await pg2.locator("#s").screenshot(path=str(out / f"sticker_{n}.png"), omit_background=True)
        await pg2.evaluate("document.getElementById('s').innerHTML=''; document.getElementById('sheet').innerHTML = ORDER.map(n => sticker(n)).join('')")
        await pg2.locator("#sheet").screenshot(path=str(out / "stickers_sheet.png"))
        tmp.unlink()
        print("errors:", errs or "none")
        await b.close()

asyncio.run(main())
