"""Pages opened by the QR codes on the girls packaging:
  /v/girls-<flower>  (single box: her flower, its story, a story card to share)
  /v/girls-box-3, /v/girls-box-6  (outer boxes: the six flowers)
Run from the repo root: python3 tools/friends/build_girls_pages.py"""
FL=[("narcissus","نرجس","أسود","#1b1b1f","#d9bb72","#7a5c14","ديسمبر · يناير","عيني على هدفي",
     "بنت النرجس عينها دايمًا على هدفها. صبورة، وبتعرف تستنى، ولما تحط حاجة في دماغها بتوصلها. وفي نفس الوقت متفائلة وبتحب تجرّب كل جديد.",
     "النرجس بيطلع في عز الشتا، وكأنه أول وردة بتقول إن الأيام الحلوة جاية."),
    ("violet","بنفسج","عنابي","#6e1028","#f6c9d4","#6e1028","فبراير · مارس","حالمة ومختلفة",
     "بنت البنفسج خيالها واسع وإحساسها عالي. بتفهم اللي قدامها من غير ما يتكلم، ومختلفة بطريقة حلوة، ومش بتقلّد حد.",
     "البنفسج ورد صغير وريحته هادية، بيطلع في آخر الشتا وأول الربيع."),
    ("rose","وردة بلدي","روز","#e3b7b9","#6f2346","#6f2346","أبريل · مايو","جريئة ووفية",
     "بنت الوردة البلدي جريئة وبتقول رأيها، ووفية لصحابها لآخر يوم. بتحب الحاجات الحلوة، وبتاخد بالها من أصغر تفصيلة.",
     "الورد البلدي المصري موسمه في الربيع، وريحته من أشهر الريحات في العالم."),
    ("jasmine","ياسمين","أبيض","#f9f8f4","#4f6b3a","#4f6b3a","يونيو · يوليو","حنينة وقريبة من القلب",
     "بنت الياسمين حنينة، وكل اللي حواليها بيرتاحوا لها. فضولها بيخليها تحب تعرف كل حاجة، وبيتها وصحابها أهم حاجة عندها.",
     "الياسمين ورد الصيف المصري، وريحته بتفضل في المكان حتى بعد ما يمشي."),
    ("lotus","لوتس","منت","#b9dfca","#145c40","#145c40","أغسطس · سبتمبر","واثقة وبلمع بهدوء",
     "بنت اللوتس واثقة في نفسها، ونورها باين من غير ما تحاول. بتفكر كويس قبل ما تتصرف، ولما تبدأ حاجة بتعملها صح.",
     "اللوتس وردة النيل ورمز مصر من آلاف السنين، بتطلع من المية نضيفة ومفتّحة."),
    ("cotton","زهرة القطن","بيج","#dfcab0","#5a371b","#5a371b","أكتوبر · نوفمبر","ناعمة وقوية",
     "بنت زهرة القطن ناعمة من بره وقوية من جوه. بتحب التوازن والهدوء، ولما تحب حد بتحبه بجد.",
     "القطن المصري من أجود أنواع القطن في العالم، وموسم جنيه في الخريف. والقطعة اللي معاكي معمولة منه.")]
GIRL={"narcissus":"بنت النرجس","violet":"بنت البنفسج","rose":"بنت الوردة البلدي","jasmine":"بنت الياسمين","lotus":"بنت اللوتس","cotton":"بنت زهرة القطن"}
SIZES=[("2XS","2xs"),("XS","xs"),("S","s"),("M","m")]
HEAD='''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Lonéra</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{bg}">
<link rel="icon" href="../favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Aref+Ruqaa:wght@700&family=Cairo:wght@400;700;800;900&display=swap">
<link rel="stylesheet" href="verify.css">
<style>
body.line-girls{{--accent:{acc};--pink:{acc};--soft:color-mix(in srgb,{acc} 10%,#fff);--line:color-mix(in srgb,{acc} 18%,transparent);--bg:#fdf8f5}}
.rq{{font-family:'Aref Ruqaa',serif;font-weight:700}}
.fh{{text-align:center;background:{bg};color:{ink};border:0;padding:26px 18px 24px}}
.fh img.em{{width:132px;height:auto;display:block;margin:0 auto 6px}}
.fh .k{{font-weight:700;opacity:.85}}
.fh h1{{font-family:'Aref Ruqaa',serif;font-size:3.1rem;line-height:1.15;color:{ink};margin:2px 0}}
.fh .m{{font-weight:700;opacity:.85}}
.fh .ph{{font-family:'Aref Ruqaa',serif;font-size:1.65rem;margin-top:12px}}
.fh .ok{{display:inline-flex;gap:6px;align-items:center;margin-top:14px;font-size:.85rem;font-weight:800;border:1.5px solid color-mix(in srgb,{ink} 50%,transparent);border-radius:30px;padding:3px 14px}}
.story{{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center}}
.story img{{width:120px;border-radius:14px;box-shadow:0 8px 20px rgba(0,0,0,.15)}}
.fls{{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}}
.fls a{{display:grid;justify-items:center;text-align:center;line-height:1.3;padding:10px 4px;border-radius:16px;border:1.5px solid var(--line)}}
.fls a.on{{background:var(--soft);border-color:var(--accent)}}
.fls span{{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--c)}}
.fls img{{width:70%;height:auto}}
.fls b{{font-family:'Aref Ruqaa',serif;font-size:1.15rem;margin-top:4px}}
.fls small{{font-size:.72rem;color:var(--muted);font-weight:600}}
.pk-szs{{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}}
.pk-sz{{border:1.5px solid var(--line);border-radius:14px;padding:9px 4px;text-align:center}}
.pk-sz b{{display:block;font-weight:900;color:var(--accent)}}
.pk-steps{{list-style:none;counter-reset:s;display:grid;gap:10px;margin-top:12px}}
.pk-steps li{{counter-increment:s;display:flex;gap:12px;align-items:flex-start;font-weight:600;color:var(--muted)}}
.pk-steps li::before{{content:counter(s,arabic-indic);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--accent);font-weight:900}}
.pk-steps b{{color:var(--ink)}}
.btns{{display:grid;gap:10px;margin-top:12px}}
.line-girls .terms b{{color:var(--accent)}}
.line-girls .terms>div{{background:var(--soft);border-color:var(--line)}}
.line-girls .act__from b{{color:var(--accent)}}
.line-girls .vf__made{{background:var(--soft);color:var(--accent)}}
</style>
</head>
<body class="line-girls">
<header class="vh">
  <a class="vh__logo" href="../" aria-label="Lonéra — الموقع الرئيسي">Lonéra</a>
  <span class="vh__chip">كوليكشن البناتي</span>
</header>
<main class="vm">
'''
def flowers(cur=None):
    return "".join(f'<a class="{"on" if k==cur else ""}" href="girls-{k}" style="--c:{bg}"><span><img src="../assets/girls/flower-{k}.png" alt="" width="45" height="45" loading="lazy"></span><b>{ar}</b><small>{mo}</small></a>' for k,ar,cn,bg,ink,acc,mo,*_ in FL)
CARE='''  <section class="card">
    <h2>طريقة الغسيل</h2>
    <ul class="pk-steps">
      <li><div><b>غسيل على ٣٠° دورة هادية</b><br>مع ألوان قريبة منها.</div></li>
      <li><div><b>اقلبيها على الوش التاني</b><br>عشان الوردة والجملة يفضلوا زي ما هما.</div></li>
      <li><div><b>من غير مبيّض ولا نشّافة</b><br>وانشريها في الضل.</div></li>
      <li><div><b>ماتكويش على الطباعة</b></div></li>
    </ul>
  </section>
  <section class="card">
    <h2>الضمان</h2>
    <div class="terms">
      <div><b>30 يوم</b><span>ضد عيوب التصنيع</span></div>
      <div><b>6 شهور</b><span>ضد عيوب الخامة</span></div>
    </div>
    <p class="act__from">المدة بتتحسب من <b>تاريخ الشراء</b>. اختاري مقاسك عشان تفعّلي الشهادة:</p>
    <div class="pk-szs">''' + "".join(f'<a class="pk-sz" href="girls-{c}"><b dir="ltr">{z}</b></a>' for z,c in SIZES) + '''</div>
  </section>
'''
def tail(msg):
    return f'''  <section class="card claim">
    <h2>عندك سؤال؟</h2>
    <p>ابعتيلنا على واتساب، وهنرد عليكي في أسرع وقت.</p>
    <a class="btn" id="claimBtn" href="#" target="_blank" rel="noopener">كلّمينا على واتساب</a>
  </section>
</main>
<footer class="vf">
  <span class="vf__made">صنع في أم الدنيا بقطن مصري</span>
  <p><bdi dir="ltr">© <span id="year"></span> Lonéra</bdi> — Wrapped in love</p>
</footer>
<script src="../config.js"></script>
<script>
document.getElementById("year").textContent = new Date().getFullYear();
(function () {{
  var c = (typeof CONFIG !== "undefined" && CONFIG) || {{}};
  var num = (c.whatsapp || "https://wa.me/201270580064").replace(/\\D/g, "");
  document.getElementById("claimBtn").href = "https://api.whatsapp.com/send?phone=" + num + "&text=" + encodeURIComponent("{msg}");
}})();
var sh=document.getElementById("shareBtn");
if(sh) sh.addEventListener("click", async function(e){{
  try {{
    var r=await fetch(sh.dataset.img); var b=await r.blob(); var f=new File([b], sh.dataset.name, {{type:b.type}});
    if(navigator.canShare && navigator.canShare({{files:[f]}})) {{ e.preventDefault(); await navigator.share({{files:[f], text:"وردتي {{}}".replace("{{}}", sh.dataset.flower)}}); }}
  }} catch(err) {{}}
}});
</script>
</body>
</html>
'''
def flower_page(f):
    k,ar,cn,bg,ink,acc,mo,ph,desc,fact=f
    h=HEAD.format(title=f"وردتك {ar} — كوليكشن البناتي",desc=f"وردة {ar}: {mo}. {ph}.",bg=bg,ink=ink,acc=acc)
    h+=f'''  <section class="card fh">
    <img class="em" src="../assets/girls/emblem-{k}.png" alt="" width="132" height="148">
    <div class="k">وردتك</div>
    <h1>{ar}</h1>
    <div class="m">لبنات {mo.replace(" · "," و")}</div>
    <div class="ph">{ph}</div>
    <div class="ok">✓ منتج لونيرا أصلي</div>
  </section>
  <section class="card">
    <h2>{GIRL[k]}</h2>
    <p>{desc}</p>
  </section>
  <section class="card">
    <h2>حكاية الوردة</h2>
    <p>{fact}</p>
  </section>
  <section class="card">
    <h2>شاركي وردتك</h2>
    <div class="story"><img src="../assets/girls/story-{k}.jpg" alt="كارت وردة {ar}" width="120" height="213" loading="lazy">
    <div><p style="color:var(--muted)">نزّلي الكارت وحطيه استوري، واسألي صحابك: وانتي وردتك إيه؟</p>
    <div class="btns"><a class="btn" id="shareBtn" href="../assets/girls/story-{k}.jpg" download="Lonera-{k}.jpg" data-img="../assets/girls/story-{k}.jpg" data-name="Lonera-{k}.jpg" data-flower="{ar}">نزّلي الكارت</a></div></div></div>
  </section>
  <section class="card">
    <h2>ورود السنة كلها</h2>
    <p>لكل شهر وردة، ولكل وردة حكاية. اعرفي ورد صحابك:</p>
    <div class="fls">{flowers(k)}</div>
  </section>
'''+CARE+tail(f"أهلًا لونيرا 👋\\nعندي سؤال عن قطعة {ar} من كوليكشن البناتي.")
    return h
def box_page(n):
    NUM={3:"٣",6:"٦"}[n]
    h=HEAD.format(title=f"بوكس {NUM} ورود — كوليكشن البناتي",desc=f"بوكس {NUM} قطع من كوليكشن البناتي من لونيرا.",bg="#f7ece6",ink="#7d2e4f",acc="#7d2e4f")
    h+=f'''  <section class="card fh">
    <img class="em" src="../assets/girls/emblem-rose.png" alt="" width="132" height="148">
    <div class="k">بوكس</div>
    <h1>{NUM} ورود على ذوقك</h1>
    <div class="ph">لكل شهر وردة، ولكل وردة حكاية</div>
    <div class="ok">✓ منتج لونيرا أصلي</div>
  </section>
  <section class="card">
    <h2>إيه اللي جوّه</h2>
    <ul class="pk-steps">
      <li><div><b>{NUM} علب صغيرة</b><br>في كل علبة قطعة بلون الوردة اللي اخترتيها، وشايفاها من الشباك.</div></li>
      <li><div><b>على ضهر كل علبة كود</b><br>بيفتح صفحة الوردة: حكايتها، وبنتها، وكارت تشاركيه.</div></li>
      <li><div><b>المقاس</b><br>متعلّم عليه تحت العلبة.</div></li>
    </ul>
  </section>
  <section class="card">
    <h2>الست ورود</h2>
    <p>دوسي على أي وردة واعرفي حكايتها:</p>
    <div class="fls">{flowers()}</div>
  </section>
'''+CARE+tail(f"أهلًا لونيرا 👋\\nعندي سؤال عن بوكس {NUM} قطع من كوليكشن البناتي.")
    return h
for f in FL: open(f"v/girls-{f[0]}.html","w").write(flower_page(f))
for n in (3,6): open(f"v/girls-box-{n}.html","w").write(box_page(n))
print("built", [f"girls-{f[0]}" for f in FL], "girls-box-3/6")
