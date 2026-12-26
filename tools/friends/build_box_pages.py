"""Pages opened by the QR on the outer kids boxes: /v/kids-box-3 and /v/kids-box-6.
Authenticity stamp ("منتج أصلي 100%") + what the package holds.
Run from the repo root: python3 tools/friends/build_box_pages.py"""
FR = [("bonnie","bonnie","بوني","أبيض","#f7f5f2"),("pingo","pingo","بينجو","أسود","#1a1a1e"),
      ("fulla","fulla","فُلّة","روز بودر","#e6bfc0"),("tota","kooki","كوكي","بيرجاندي","#70162c"),
      ("baskota","baskota","بسكوتة","بيج","#e1cdb4"),("dido","dido","ديدو","مينت جرين","#bde2cf")]
SIZES = [("5-6Y","٥ لـ ٦ سنين"),("7-8Y","٧ لـ ٨ سنين"),("9-10Y","٩ لـ ١٠ سنين"),("11-12Y","١١ لـ ١٢ سنة")]
NUM = {3:"٣", 6:"٦"}

def page(n):
    pals = "".join(f'<a class="pk-pal" href="../f/{s}" style="--c:{c}"><span><img src="../assets/chars/{k}.svg" alt="" width="48" height="56" loading="lazy"></span><b>{ar}</b><small>{cn}</small></a>' for k,s,ar,cn,c in FR)
    sizes = "".join(f'<a class="pk-sz" href="kids-{z.lower()}"><b dir="ltr">{z}</b><small>{a}</small></a>' for z,a in SIZES)
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>منتج أصلي 100% — بوكس {NUM[n]} قطع من كولكشن الأطفال | Lonéra</title>
<meta name="description" content="بوكس لونيرا أصلي 100%: بوكس {NUM[n]} قطع من كولكشن الأطفال، في كل علبة قطعة وصاحب من عالم اللونيز.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#4a1e33">
<link rel="icon" href="../favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cairo:wght@400;700;800;900&display=swap">
<link rel="stylesheet" href="verify.css">
<style>
body.line-box{{--bg:#f4efe9;--soft:#ece5dc;--card:#fff;--ink:#2b1a22;--muted:#6e5a63;--accent:#4a1e33;--pink:#4a1e33;--line:rgba(74,30,51,.14)}}
.pk-facts{{display:grid;margin-top:12px}}
.pk-facts div{{display:grid;grid-template-columns:84px 1fr;gap:12px;padding:11px 0;border-top:1px solid var(--line)}}
.pk-facts div:first-child{{border-top:0}}
.pk-facts dt{{font-weight:800;font-size:.9rem}}
.pk-facts dd{{color:var(--muted);font-weight:600;font-size:.93rem}}
.pk-big{{display:flex;align-items:baseline;gap:8px;justify-content:center;margin:4px 0 2px}}
.pk-big b{{font-size:3rem;font-weight:900;color:var(--accent);line-height:1}}
.pk-big span{{font-weight:800;color:var(--accent)}}
.pk-pals{{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}}
.pk-pal{{display:grid;justify-items:center;gap:2px;text-align:center;line-height:1.3}}
.pk-pal span{{width:72px;height:72px;border-radius:50%;background:var(--c);display:grid;place-items:center;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}}
.pk-pal img{{width:76%;height:auto;margin-top:12%}}
.pk-pal b{{font-weight:800;margin-top:4px}}
.pk-pal small{{font-size:.75rem;color:var(--muted);font-weight:600}}
.pk-szs{{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}}
.pk-sz{{border:1.5px solid var(--line);border-radius:14px;padding:9px 4px;text-align:center;line-height:1.35}}
.pk-sz b{{display:block;font-weight:900;color:var(--accent)}}
.pk-sz small{{font-size:.7rem;color:var(--muted);font-weight:600}}
.pk-steps{{list-style:none;counter-reset:s;display:grid;gap:10px;margin-top:12px}}
.pk-steps li{{counter-increment:s;display:flex;gap:12px;align-items:flex-start;font-weight:600;color:var(--muted)}}
.pk-steps li::before{{content:counter(s,arabic-indic);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--accent);font-weight:900}}
.pk-steps b{{color:var(--ink)}}
.line-box .terms b,.line-box .act__from b{{color:var(--accent)}}
.line-box .terms>div{{background:var(--soft);border-color:var(--line)}}
.line-box .btn{{box-shadow:0 10px 22px rgba(74,30,51,.22)}}
.line-box .vf__made{{background:var(--soft);color:var(--accent)}}
</style>
</head>
<body class="line-box">
<header class="vh">
  <a class="vh__logo" href="../" aria-label="Lonéra — الموقع الرئيسي">Lonéra</a>
  <span class="vh__chip">شهادة البوكس</span>
</header>
<main class="vm">

  <section class="card hero">
    <div class="stamp" aria-hidden="true">
      <span class="stamp__wave"></span>
      <svg viewBox="0 0 150 150">
        <defs><path id="sp" d="M75 75 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0"/></defs>
        <g class="stamp__disc">
          <circle cx="75" cy="75" r="72" fill="#4a1e33"/>
          <circle cx="75" cy="75" r="65" fill="none" stroke="#ece5dc" stroke-width="1.6" stroke-dasharray="3 5"/>
          <g class="stamp__ring"><text direction="ltr" style="direction:ltr;unicode-bidi:plaintext" font-family="Cairo,sans-serif" font-weight="900" font-size="11" fill="#fff"><textPath href="#sp" textLength="360" lengthAdjust="spacing">ORIGINAL ✦ أصلي 100% ✦ LONÉRA ✦ صناعة مصرية ✦</textPath></text></g>
          <circle cx="75" cy="75" r="42" fill="#fff"/>
          <path class="stamp__check" d="M56 76 l13 13 l25 -27" fill="none" stroke="#0e9f6e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>
    <h1>منتج لونيرا أصلي <bdi dir="ltr">100%</bdi></h1>
    <p class="hero__sub">البوكس ده من إنتاج لونيرا، ومتقفل باستيكر لونيرا في مصر.</p>
    <div class="pk-big"><b>{NUM[n]}</b><span>قطع · كولكشن الأطفال</span></div>
  </section>

  <section class="card">
    <h2>بيانات البوكس</h2>
    <dl class="pk-facts">
      <div><dt>النوع</dt><dd>بوكس {NUM[n]} قطع من كولكشن لونيرا كيدز</dd></div>
      <div><dt>مين جوّه</dt><dd>{NUM[n]} صحاب من عالم اللونيز، وكل صاحب معاه بانتي بلونه</dd></div>
      <div><dt>المقاس</dt><dd>متعلّم عليه على كل صاحب</dd></div>
      <div><dt>الخامة</dt><dd>قطن سنجل ليكرا: ٩٥٪ قطن و٥٪ ليكرا</dd></div>
      <div><dt>الصنع</dt><dd>صناعة مصرية</dd></div>
    </dl>
  </section>

  <section class="card">
    <h2>مين ممكن يكون جوّه؟</h2>
    <p>كل لون ليه صاحب من عالم اللونيز. دوسي على أي واحد تتعرّفي عليه.</p>
    <nav class="pk-pals">{pals}</nav>
  </section>

  <section class="card">
    <h2>تعملي إيه بعد ما تفتحيه</h2>
    <ol class="pk-steps">
      <li><div><b>قطّعي الاستيكر وافتحي البوكس من فوق</b><br>وطلّعي صحابك واحد واحد.</div></li>
      <li><div><b>امسحي الكود اللي على ضهر كل صاحب</b><br>هيوريكي الشخصية وطريقة الغسيل.</div></li>
      <li><div><b>فعّلي شهادة الضمان</b><br>من هنا تحت باختيار المقاس.</div></li>
    </ol>
  </section>

  <section class="card">
    <h2>الضمان</h2>
    <div class="terms">
      <div><b>30 يوم</b><span>ضد عيوب التصنيع</span></div>
      <div><b>6 شهور</b><span>ضد عيوب الخامة</span></div>
    </div>
    <p class="act__from">المدة بتتحسب من <b>تاريخ الشراء</b>. اختاري مقاس القطع عشان تفعّلي الشهادة:</p>
    <div class="pk-szs">{sizes}</div>
  </section>

  <section class="card claim">
    <h2>عندك سؤال عن البوكس؟</h2>
    <p>ابعتيلنا على واتساب ورقم الطلب، وإحنا نرد عليكي.</p>
    <a class="btn" id="claimBtn" href="#" target="_blank" rel="noopener">كلّمينا على واتساب</a>
    <a class="btn btn--ghost" href="../kids">شوفي كولكشن الأطفال</a>
  </section>

</main>
<footer class="vf">
  <span class="vf__made">صناعة مصرية <bdi dir="ltr">100%</bdi></span>
  <p><bdi dir="ltr">© <span id="year"></span> Lonéra</bdi> — Wrapped in love</p>
</footer>
<script src="../config.js"></script>
<script>
document.getElementById("year").textContent = new Date().getFullYear();
(function () {{
  var c = (typeof CONFIG !== "undefined" && CONFIG) || {{}};
  var num = (c.whatsapp || "https://wa.me/201270580064").replace(/\\D/g, "");
  var msg = "أهلًا لونيرا 👋\\nعندي سؤال عن بوكس {NUM[n]} قطع من كولكشن الأطفال.";
  document.getElementById("claimBtn").href = "https://api.whatsapp.com/send?phone=" + num + "&text=" + encodeURIComponent(msg);
}})();
</script>
</body>
</html>
'''
for n in (3, 6):
    open(f"v/kids-box-{n}.html", "w").write(page(n))
print("built v/kids-box-3.html and v/kids-box-6.html")
