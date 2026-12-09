#!/usr/bin/env python3
"""Build one warranty / authenticity page per size: v/<line>-<size>.html

Product data comes from config.js (LINES), so the main site and the warranty
pages always agree. Run from the repo root:  python3 tools/build_pages.py
"""
import json, os, subprocess, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOMAIN = "https://lonera-egypt.vercel.app"

def load_lines():
    js = open(os.path.join(ROOT, "config.js"), encoding="utf-8").read()
    out = subprocess.run(["node", "-e", js + "\nprocess.stdout.write(JSON.stringify(LINES))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)

def slug(key, size): return f"{key}-{size.lower()}"

ICON = {
 "seam": '<path d="M5 19 19 5M16 5h3v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13l2 2M8 9l2 2M12 5l2 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 "elastic": '<path d="M3 8c2-2 4 2 6 0s4 2 6 0 4 2 6 0M3 15c2-2 4 2 6 0s4 2 6 0 4 2 6 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 "fabric": '<rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 9h16M4 14h16M9 4v16M14 4v16" stroke="currentColor" stroke-width="1" opacity=".5"/><circle cx="15.5" cy="15.5" r="2.4" fill="currentColor"/>',
 "finish": '<circle cx="6" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 8.5 20 18M8.5 15.5 20 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 "stretch": '<path d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 "pill": '<circle cx="7" cy="8" r="2.2" fill="currentColor"/><circle cx="15" cy="7" r="1.6" fill="currentColor"/><circle cx="11" cy="14" r="2.6" fill="currentColor"/><circle cx="18" cy="15" r="1.8" fill="currentColor"/><circle cx="6" cy="17" r="1.4" fill="currentColor"/>',
 "fade": '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 15a3 3 0 0 0 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 "shrink": '<path d="M4 4l6 6M10 5v5H5M20 20l-6-6M14 19v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
}
def icon(k): return f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>'

X = '<path d="M10 10 L46 46 M46 10 L10 46" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'
CARE = [
 ("غسيل على 30° دورة هادية", '<path d="M6 16 q5.5 -6 11 0 t11 0 t11 0 t11 0"/><path d="M7 16 L12 42 H44 L49 16"/><path d="M10 50 H46"/><text x="28" y="36" font-size="13" font-weight="900" font-family="Cairo,sans-serif" fill="currentColor" stroke="none" text-anchor="middle">30</text>'),
 ("ممنوع المبيّض", '<path d="M28 8 L50 46 H6Z"/>' + X),
 ("ممنوع النشّافة", '<rect x="8" y="8" width="40" height="40" rx="3"/><circle cx="28" cy="28" r="13"/>' + X),
 ("نشر في الضل", '<rect x="8" y="8" width="40" height="40" rx="3"/><path d="M28 14 V42"/><path d="M8 20 L20 8 M8 28 L28 8"/>'),
 ("كي على حرارة هادية", '<path d="M8 42 H48 L44 24 H22 Q10 26 8 42Z"/><path d="M24 24 V17 H44"/><circle cx="30" cy="34" r="2.4" fill="currentColor" stroke="none"/>'),
 ("ممنوع التنظيف الجاف", '<circle cx="28" cy="28" r="19"/>' + X),
]
def care_html():
    return "".join(f'<div class="sym"><svg viewBox="0 0 56 56" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" style="color:var(--wine)">{svg}</g></svg><span>{t}</span></div>' for t, svg in CARE)

PAGE = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>منتج أصلي 100% — {line_ar} مقاس {size} | Lonéra</title>
<meta name="description" content="منتج لونيرا أصلي 100%. ضمان 30 يوم ضد عيوب التصنيع و6 شهور ضد عيوب الخامة — {line_ar} مقاس {size}.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{theme}">
<link rel="icon" href="../favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cairo:wght@400;700;800;900&family=Yellowtail&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cairo:wght@400;700;800;900&family=Yellowtail&display=swap"></noscript>
<link rel="stylesheet" href="verify.css">
</head>
<body class="line-{key}" data-line="{key}" data-size="{size}" data-slug="{slug}">
<canvas class="fx" id="fx" aria-hidden="true"></canvas>

<header class="vh">
  <a class="vh__logo" href="../" aria-label="Lonéra — الموقع الرئيسي">Lonéra</a>
  <span class="vh__chip">شهادة المنتج</span>
</header>

<main class="vm">

  <section class="card hero rv" style="--d:0s">
    <div class="stamp" aria-hidden="true">
      <span class="stamp__wave"></span>
      <svg viewBox="0 0 150 150">
        <defs><path id="sp" d="M75 75 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0"/></defs>
        <g class="stamp__disc">
          <circle cx="75" cy="75" r="72" fill="#dc0050"/>
          <circle cx="75" cy="75" r="65" fill="none" stroke="#ffd6e4" stroke-width="1.6" stroke-dasharray="3 5"/>
          <g class="stamp__ring"><text direction="ltr" style="direction:ltr;unicode-bidi:plaintext" font-family="Cairo,sans-serif" font-weight="900" font-size="11" fill="#fff"><textPath href="#sp" textLength="360" lengthAdjust="spacing">ORIGINAL ✦ أصلي 100% ✦ LONÉRA ✦ صناعة مصرية ✦</textPath></text></g>
          <circle cx="75" cy="75" r="42" fill="#fff"/>
          <path class="stamp__check" d="M56 76 l13 13 l25 -27" fill="none" stroke="#0e9f6e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>
    <h1>منتج لونيرا أصلي <bdi dir="ltr">100%</bdi></h1>
    <p class="hero__sub">القطعة دي من إنتاج لونيرا، متصنّعة في مصر بخامة قطن <bdi dir="ltr">100%</bdi> سنجل ليكرا.</p>
    <div class="prod">
      <div class="prod__lu" id="prodLu" aria-hidden="true"></div>
      <div class="prod__info">
        <img class="prod__logo" src="../{logo}" alt="Lonéra {line_en}" width="102" height="44">
        <div class="prod__line">{line_ar}</div>
        <div class="prod__fit">مناسب {fit}</div>
      </div>
      <div class="size"><span>Size</span><b>{size}</b></div>
    </div>
  </section>

  <section class="card act rv" id="act" style="--d:.15s" aria-live="polite">
    <span class="act__badge"><i><svg viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#3a0014" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span id="actBadge">تم تفعيل الضمان</span></span>
    <h2 id="actTitle">تم تفعيل ضمان 30 يوم على منتجك</h2>
    <div class="act__grid">
      <div class="ring" aria-hidden="true">
        <svg viewBox="0 0 100 100"><circle class="ring__bg" cx="50" cy="50" r="44" fill="none" stroke-width="9"/><circle class="ring__fg" id="ringFg" cx="50" cy="50" r="44" fill="none" stroke-width="9"/></svg>
        <div class="ring__txt"><b id="daysLeft">30</b><span>يوم متبقي</span></div>
      </div>
      <div class="dates">
        <div><span>تاريخ التفعيل</span><b id="dStart">—</b></div>
        <div><span>ضمان التصنيع ساري لحد</span><b id="dEnd">—</b></div>
      </div>
    </div>
    <div class="cert-id"><span>رقم الشهادة</span><b id="certId" dir="ltr">—</b></div>
    <button class="save" id="saveBtn" type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span id="saveTxt">احفظي شهادة الضمان على موبايلك</span>
    </button>
    <p class="act__note">احفظي الصورة دي على موبايلك، وابعتيها لنا لو احتجتي تكلمينا في أي وقت؛ هي إثبات الشراء والضمان بتوعك. تاريخ التفعيل اتسجّل من أول مرة اتعمل فيها سكان للكود من الموبايل ده.</p>
  </section>

  <section class="card rv" style="--d:.3s">
    <span class="tag tag--pink">30 يوم</span>
    <h2>ضمان ضد عيوب التصنيع</h2>
    <p>أي عيب في طريقة تصنيع القطعة بيظهر من أول أو تاني لبسة، وده اللي بيغطيه الضمان:</p>
    <ul class="cov">
      <li>{i_seam}<div><b>فك الخياطة أو الأوفر</b><small>خياطة بتفك أو أوفر بيفلت من الأطراف.</small></div></li>
      <li>{i_elastic}<div><b>عيوب تركيب الأستك</b><small>أستك متركّب غلط، أو مش متثبّت كويس، أو بيلف.</small></div></li>
      <li>{i_fabric}<div><b>عيوب القماش الناتجة عن التصنيع</b><small>عيب ظاهر في القماش من أول ما استلمتي القطعة، زي خرم أو شدّ أو بقعة.</small></div></li>
      <li>{i_finish}<div><b>عيوب التشطيب والتقفيل</b><small>تقفيل مش مظبوط، أو أطراف مش متشطّبة، أو خيوط سايبة.</small></div></li>
    </ul>
  </section>

  <section class="card rv" style="--d:.4s">
    <span class="tag tag--gold">6 شهور</span>
    <h2>ضمان ضد عيوب الخامة</h2>
    <p>لو القماش نفسه (القطن أو الليكرا) ماستحملش الاستخدام والغسيل العادي:</p>
    <ul class="cov">
      <li>{i_stretch}<div><b>الليكرا تفقد مرونتها</b><small>القطعة ترتخي أو تفقد شكلها بشكل غير طبيعي.</small></div></li>
      <li>{i_pill}<div><b>تنسيل أو وبر غير طبيعي</b><small>القماش يتكتّل أو يتنسّل بسرعة مش طبيعية.</small></div></li>
      <li>{i_fade}<div><b>بهتان أو نزول لون غير طبيعي</b><small>اللون يبهت أو ينزل مع إن الغسيل حسب الإرشادات.</small></div></li>
      <li>{i_shrink}<div><b>انكماش غير طبيعي</b><small>القطعة تكشّ بشكل واضح بعد غسيل على 30°.</small></div></li>
    </ul>
    <p class="until" id="matUntil">ساري لحد <span id="dMat">—</span></p>
  </section>

  <section class="card rv" style="--d:.5s">
    <h2>إيه الفرق بين عيوب التصنيع وعيوب الخامة؟</h2>
    <div class="diff__grid">
      <div class="diff__col">
        <h3>عيوب التصنيع</h3>
        <span class="when">ضمان 30 يوم</span>
        <p>مشكلة في <b>طريقة تصنيع</b> القطعة: الخياطة والأوفر وتركيب الأستك والتشطيب. بتظهر من <b>أول أو تاني لبسة</b>.</p>
      </div>
      <div class="diff__col">
        <h3>عيوب الخامة</h3>
        <span class="when">ضمان 6 شهور</span>
        <p>مشكلة في <b>القماش نفسه</b> (القطن والليكرا)، وبتبان مع <b>الاستخدام والغسيل</b> على مدار الوقت.</p>
      </div>
    </div>
    <p class="diff__ex">عشان كده ضمان عيوب التصنيع <b>30 يوم بس</b>: عيب التصنيع بيبان على طول، فبعد الـ30 يوم <b>مش بيتقبل أي طلب على إنه عيب تصنيع</b>. أما ضمان الخامة فبيفضل ساري <b>6 شهور</b>.</p>
  </section>

  <section class="card rv" style="--d:.6s">
    <h2>الضمان ساري مع الالتزام بإرشادات الغسيل</h2>
    <div class="syms">{care}</div>
    <p class="warn">الضمان مش بيشمل العيوب الناتجة عن عدم اتباع إرشادات الغسيل، زي استخدام المبيّض أو النشّافة أو الكي على حرارة عالية.</p>
    <a class="link" href="../#care">شوفي إرشادات الغسيل كاملة</a>
  </section>

  <section class="card claim rv" style="--d:.7s">
    <h2>لقيتي عيب في القطعة؟</h2>
    <p>ابعتيلنا صورة للعيب على واتساب، وإحنا نراجعه ونحلّه معاكي.</p>
    <a class="btn" id="claimBtn" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18.5 5.3 15A7.5 7.5 0 1 1 8.6 18z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9.5c.3 2 2 3.8 4.2 4.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>كلّمينا على واتساب</a>
    <div class="row2">
      <a class="btn btn--ghost" href="../?line={key}&amp;size={size_q}#sizes">تفاصيل المقاس</a>
      <a class="btn btn--ghost" href="../">شوفي لونيرا</a>
    </div>
  </section>

</main>

<footer class="vf">
  <div class="vf__social" id="vfSocial"></div>
  <span class="vf__made">صناعة مصرية <bdi dir="ltr">100%</bdi></span>
  <p><bdi dir="ltr">© <span id="year"></span> Lonéra</bdi> — Wrapped in love</p>
</footer>

<div class="modal" id="certModal" role="dialog" aria-modal="true" aria-labelledby="certTitle" hidden>
  <div class="modal__box">
    <button class="modal__x" id="certClose" type="button" aria-label="اقفلي">×</button>
    <h2 id="certTitle">شهادة الضمان بتاعتك</h2>
    <img id="certImg" alt="شهادة ضمان لونيرا">
    <p class="modal__hint" id="certHint">لو الصورة ماتحفظتش لوحدها: اضغطي على الصورة ضغطة طويلة واختاري «حفظ الصورة».</p>
    <a class="btn" id="certDl" download>تحميل الصورة</a>
  </div>
</div>

<script src="../config.js"></script>
<script src="../lunies.js"></script>
<script src="verify.js"></script>
</body>
</html>
"""

def main():
    lines = load_lines()
    os.makedirs(os.path.join(ROOT, "v"), exist_ok=True)
    made = []
    for key, l in lines.items():
        for size in l["sizes"]:
            s = slug(key, size)
            page = PAGE.format(
                key=key, size=size, slug=s, size_q=size, line_ar=html.escape(l["ar"]), line_en=html.escape(l["name"]),
                fit=html.escape(l["fit"][size]), logo=l["logo"], theme="#1f0610" if key == "secret" else "#dc0050",
                care=care_html(), **{f"i_{k}": icon(k) for k in ICON})
            open(os.path.join(ROOT, "v", s + ".html"), "w", encoding="utf-8").write(page)
            made.append((key, size, f"{DOMAIN}/v/{s}"))
    json.dump(made, open(os.path.join(ROOT, "v", "pages.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for m in made: print(*m)

if __name__ == "__main__":
    main()
