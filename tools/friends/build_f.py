"""Build one page per kids box: /f/<slug>. The QR on each box opens its page.
Run from the repo root: python3 tools/friends/build_f.py"""
import html, os

FR = [
  # key, slug, Arabic name, Latin, animal, colour name, box colour, ink on box, intro
  ("bonnie", "bonnie", "بوني", "Bonnie", "أرنبة", "أبيض", "#f7f5f2", "#c2255c",
   "أرنبة شجاعة، أول واحدة تقول «يلا نجرّب!» وبتساعد أي حد محتاج."),
  ("pingo", "pingo", "بينجو", "Pingo", "بطريق", "أسود", "#1a1a1e", "#ffffff",
   "بطريق فضولي بيسأل عن كل حاجة، ودايمًا بيوصل في اللحظة اللي تضحّك الكل."),
  ("fulla", "fulla", "فُلّة", "Fulla", "يونيكورن", "روز بودر", "#e6bfc0", "#7d2e4f",
   "يونيكورن حالمة بتحب الجمال والخيال، وبتشوف السحر في كل حاجة."),
  ("tota", "kooki", "كوكي", "Kooki", "باندا حمرا", "بيرجاندي", "#70162c", "#fbe9dc",
   "باندا حمرا شقية وخفيفة، بتتسلّق أي حاجة وديلها المقلّم بيرقص لما تفرح."),
  ("baskota", "baskota", "بسكوتة", "Baskota", "دبدوب", "بيج", "#e1cdb4", "#5e3b1c",
   "دبدوب هادي وحنين، بيحب النوم والحضن، والكل بيرتاح جنبه."),
  ("dido", "dido", "ديدو", "Dido", "ديناصور", "مينت جرين", "#bde2cf", "#145c40",
   "ديناصور صغير خجول، بس شاطر جدًا وبيلاحظ اللي محدش واخد باله منه."),
]
SIZES = [("5-6Y", "٥ لـ ٦ سنين"), ("7-8Y", "٧ لـ ٨ سنين"), ("9-10Y", "٩ لـ ١٠ سنين"), ("11-12Y", "١١ لـ ١٢ سنة")]
DARK = {"pingo", "tota"}

ICON = {  # 24px line icons, drawn with currentColor
 "wash": '<path d="M3 7q2.25-2.5 4.5 0t4.5 0 4.5 0 4.5 0"/><path d="M3.5 7 5.5 18h13l2-11"/><text x="12" y="15.6" font-size="5.6" font-weight="800" text-anchor="middle" fill="currentColor" stroke="none">30</text>',
 "inside": '<path d="M8 4h8l3 4-2.5 1.5V20h-9V9.5L5 8z"/><path d="M10 13l2 2 2-2M12 10v5"/>',
 "bleach": '<path d="M12 4 21 19H3z"/><path d="M5 5l14 14M19 5 5 19"/>',
 "dryer": '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="5"/><path d="M5 5l14 14M19 5 5 19"/>',
 "shade": '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 7v10M4 9l5-5M4 13l9-9"/>',
 "iron": '<path d="M3 17h18l-1.6-7.2C19 8 18 7 16.4 7H9C5.5 7.5 3.8 11 3 17z"/><circle cx="12" cy="13" r="1" fill="currentColor"/>',
 "noprint": '<path d="M3 17h18l-1.6-7.2C19 8 18 7 16.4 7H9C5.5 7.5 3.8 11 3 17z"/><path d="M4 4l16 16"/>',
}
CARE = [("wash", "غسيل على ٣٠° دورة هادية", "مع ألوان قريبة منها، خصوصًا أول غسلتين."),
        ("inside", "اقلبيها على الوش التاني", "قبل الغسيل، عشان الرسمة تفضل زي ما هي."),
        ("bleach", "من غير مبيّض", "المبيّض بيبهّت اللون ويضعّف القطن."),
        ("dryer", "من غير نشّافة", "الحرارة العالية بتكشّ القماش وتتعب الأستك."),
        ("shade", "انشريها في الضل", "الشمس المباشرة بتبهّت اللون مع الوقت."),
        ("noprint", "ماتكويش على الرسمة", "ولو احتاجت كي، يبقى على حرارة هادية ومن الوش التاني.")]

def svg_icon(k):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" font-family="Cairo,sans-serif">{ICON[k]}</g></svg>'

def page(f):
    key, slug, ar, la, animal, cname, bg, ink, intro = f
    dark = key in DARK
    friends = "".join(
        f'<a class="pal{" pal--on" if o[0]==key else ""}" href="{o[1]}" style="--c:{o[6]};--i:{o[7]}" aria-label="{o[2]}"{" aria-current=\"page\"" if o[0]==key else ""}>'
        f'<span class="pal__dot"><img src="../assets/chars/{o[0]}.svg" alt="" width="56" height="65" loading="lazy"></span><span>{o[2]}</span></a>'
        for o in FR)
    sizes = "".join(f'<li><b dir="ltr">{z}</b><span>{a}</span></li>' for z, a in SIZES)
    care = "".join(f'<li>{svg_icon(k)}<div><b>{t}</b><small>{s}</small></div></li>' for k, t, s in CARE)
    warr = "".join(f'<a class="szbtn" href="../v/kids-{z.lower()}"><b dir="ltr">{z}</b><small>{a}</small></a>' for z, a in SIZES)
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{ar} من عالم اللونيز | Lonéra Kids</title>
<meta name="description" content="{html.escape(intro)} بانتي أطفال من لونيرا بلون {cname}: الخامة والمقاسات وطريقة الغسيل والضمان.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{bg}">
<meta property="og:title" content="{ar} من عالم اللونيز">
<meta property="og:image" content="https://lonera-egypt.vercel.app/og-kids.jpg">
<link rel="icon" href="../favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap">
<link rel="stylesheet" href="friend.css">
</head>
<body class="{"is-dark" if dark else "is-light"}" style="--bg:{bg};--ink:{ink};--accent:{bg if dark else ink}">

<header class="top">
  <a href="../kids" aria-label="كولكشن الأطفال من لونيرا"><span class="top__logo" role="img" aria-label="Lonéra Kids"></span></a>
  <span class="top__chip">عالم اللونيز</span>
</header>

<section class="hero">
  <div class="hero__art"><img src="../assets/chars/{key}.svg" alt="{ar}، {animal} من عالم اللونيز" width="200" height="232"></div>
  <p class="hero__kicker" dir="ltr">{la}</p>
  <h1>أنا {ar}</h1>
  <p class="hero__intro">{intro}</p>
  <p class="hero__colour"><i></i>لون قطعتي: {cname}</p>
</section>

<main class="wrap">

  <section class="card" id="product">
    <h2>قطعتك</h2>
    <p class="lead">بانتي أطفال من كولكشن لونيرا كيدز، في العلبة قطعة واحدة بلون {cname} عليها رسمة {ar}.</p>
    <dl class="spec">
      <div><dt>الخامة</dt><dd>قطن سنجل ليكرا: ٩٥٪ قطن و٥٪ ليكرا</dd></div>
      <div><dt>الطباعة</dt><dd>رسمة صغيرة فوق على الجنب، وجملة على الضهر تحت الأستك، بطباعة DTF ناعمة</dd></div>
      <div><dt>التيكيت</dt><dd>مطبوع من جوّه على الضهر، مفيش تيكيت قماش يهرش</dd></div>
      <div><dt>الصنع</dt><dd>صناعة مصرية</dd></div>
    </dl>
    <h3>المقاسات</h3>
    <ul class="sizes">{sizes}</ul>
    <p class="note">المقاس بتاعك متعلّم عليه على جنب العلبة. لو طفلك بين مقاسين، خدي الأكبر.</p>
  </section>

  <section class="card" id="care">
    <h2>طريقة الغسيل</h2>
    <p class="lead">عشان القطعة تعيش واللون والرسمة يفضلوا زي أول يوم:</p>
    <ul class="care">{care}</ul>
  </section>

  <section class="card" id="warranty">
    <h2>الضمان</h2>
    <div class="terms">
      <div><b>٣٠ يوم</b><span>ضد عيوب التصنيع: الخياطة والأستك والتشطيب</span></div>
      <div><b>٦ شهور</b><span>ضد عيوب الخامة: المرونة واللون والانكماش</span></div>
    </div>
    <p class="note">المدة بتتحسب من تاريخ الشراء، والضمان ساري مع الالتزام بطريقة الغسيل.</p>
    <h3>فعّلي شهادة الضمان</h3>
    <p class="note">اختاري مقاس القطعة اللي اشتريتيها:</p>
    <div class="szgrid">{warr}</div>
    <a class="btn" id="wa" href="#" target="_blank" rel="noopener">لقيتي مشكلة؟ كلّمينا على واتساب</a>
  </section>

  <section class="card card--plain" id="friends">
    <h2>صحاب {ar}</h2>
    <p class="lead">كل لون في الكولكشن ليه صاحب من عالم اللونيز.</p>
    <nav class="pals">{friends}</nav>
    <a class="btn btn--ghost" href="../kids">كمّلي البوكس بتاعك</a>
  </section>

</main>

<footer class="foot"><span>صناعة مصرية</span><span dir="ltr">© <span id="y"></span> Lonéra</span></footer>

<script src="../config.js"></script>
<script>
document.getElementById("y").textContent = new Date().getFullYear();
(function () {{
  var c = (typeof CONFIG !== "undefined" && CONFIG) || {{}};
  var wa = (c.whatsapp || "https://wa.me/201270580064").replace(/\\/$/, "");
  var num = wa.replace(/\\D/g, "");
  var msg = "أهلًا لونيرا 👋\\nعندي استفسار عن قطعة {ar} (لون {cname}) من كولكشن الأطفال.";
  document.getElementById("wa").href = "https://api.whatsapp.com/send?phone=" + num + "&text=" + encodeURIComponent(msg);
}})();
</script>
</body>
</html>
'''

os.makedirs("f", exist_ok=True)
for f in FR:
    open(f"f/{f[1]}.html", "w").write(page(f))
print("built", len(FR), "pages in f/")
