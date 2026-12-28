/* Lonéra cart: ONE cart for the whole site (kids, secret, and the collections to come), kept on the phone,
   sent as one WhatsApp message. Each page calls makeCart({col, collection, toItem}) where toItem turns the
   page's box into a plain view: {sig, title, meta, chips:[{hex,label}], lines:[...], n}.
   Colours come from CSS variables the page can set: --cart-ink, --cart-bg, --cart-card, --cart-line,
   --cart-accent, --cart-accent-ink, --cart-head, --cart-head-ink, --cart-muted. */
function loneraWaLink(msg) {
  const raw = (typeof CONFIG !== "undefined" && CONFIG.whatsapp) || "";
  const num = (raw.match(/\d{8,}/) || [""])[0];
  return "https://api.whatsapp.com/send?" + (num ? "phone=" + num + "&" : "") + "text=" + encodeURIComponent(msg);
}
function makeCart(o) {
  const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7 0 1.1z"/></svg>';
  const css = `
.lc-btn{position:fixed;top:12px;inset-inline-end:12px;z-index:30;display:flex;align-items:center;gap:6px;background:var(--cart-card,#fff);color:var(--cart-ink,#2a1640);border:1px solid var(--cart-line,transparent);border-radius:999px;padding:5px 12px 5px 8px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.22)}
.lc-btn svg{width:17px;height:17px}
.lc-btn b{min-width:18px;height:18px;border-radius:999px;background:var(--cart-accent,#dc0050);color:var(--cart-accent-ink,#fff);font-size:11px;display:grid;place-items:center;padding:0 5px}
@media (max-width:760px){.lc-btn{padding:4px 10px 4px 6px;font-size:12px;gap:6px}.lc-btn svg{width:15px;height:15px}.lc-btn b{min-width:16px;height:16px;font-size:10px}}
.lc-btn.bump{animation:lc-bump .5s cubic-bezier(.34,1.56,.64,1)}
@keyframes lc-bump{40%{transform:scale(1.2)}}
.lc-drawer{position:fixed;inset:0;z-index:40;display:none;font:inherit}
.lc-drawer.on{display:block}
.lc-bg{position:absolute;inset:0;background:rgba(10,5,30,.5)}
.lc-panel{position:absolute;top:0;bottom:0;right:0;width:min(440px,100%);background:var(--cart-bg,#fdf6fb);color:var(--cart-ink,#2a1640);display:flex;flex-direction:column;box-shadow:0 0 40px rgba(0,0,0,.35);animation:lc-in .3s ease-out}
@keyframes lc-in{from{transform:translateX(100%)}}
.lc-head{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;background:var(--cart-head,#2b2a6b);color:var(--cart-head-ink,#fff)}
.lc-head h2{font-size:22px;font-weight:800;margin:0}
.lc-head button{border:0;background:rgba(255,255,255,.18);color:inherit;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}
.lc-list{flex:1;overflow:auto;padding:14px;display:grid;gap:10px;align-content:start}
.lc-item{background:var(--cart-card,#fff);border:2px solid var(--cart-line,#e6dcf0);border-radius:20px;padding:12px 14px}
.lc-item h4{font-size:16px;font-weight:800;line-height:1.3;margin:0}
.lc-item .meta{color:var(--cart-muted,#6e5d86);font-size:14px;margin:2px 0 0}
.lc-item .dots{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}
.lc-item .dots span{display:inline-flex;align-items:center;gap:4px;background:var(--cart-bg,#fdf6fb);border-radius:999px;padding:1px 10px 1px 6px;font-size:13px}
.lc-item .dots i{width:12px;height:12px;border-radius:50%;border:1px solid rgba(128,128,128,.35)}
.lc-row{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
.lc-q{display:flex;align-items:center;gap:10px}
.lc-q button{width:32px;height:32px;border-radius:50%;border:2px solid var(--cart-line,#e6dcf0);background:var(--cart-card,#fff);color:inherit;font-size:18px;font-weight:800;line-height:1;cursor:pointer}
.lc-q output{font-size:18px;font-weight:800;min-width:2ch;text-align:center}
.lc-rm{border:0;background:none;color:#e0577a;font:inherit;font-weight:700;font-size:14px;text-decoration:underline;cursor:pointer}
.lc-empty{text-align:center;color:var(--cart-muted,#6e5d86);padding:40px 10px}
.lc-foot{padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:var(--cart-card,#fff);border-top:2px solid var(--cart-line,#e6dcf0);display:grid;gap:10px}
.lc-tot{display:flex;justify-content:space-between;font-weight:800}
.lc-wa{display:flex;align-items:center;justify-content:center;gap:8px;background:#25d366;color:#08331a;font-weight:800;border-radius:999px;padding:12px 20px;text-decoration:none;font-size:16px}
.lc-wa[aria-disabled=true]{opacity:.45;pointer-events:none}
.lc-wa svg{width:20px;height:20px}
.lc-toast{position:fixed;left:50%;bottom:170px;translate:-50% 20px;z-index:50;background:var(--cart-head,#2a1640);color:var(--cart-head-ink,#fff);font-weight:700;border-radius:999px;padding:10px 20px;opacity:0;transition:all .3s;pointer-events:none}
.lc-toast.on{opacity:1;translate:-50% 0}
.lc-col{display:block;font-size:11px;font-weight:700;color:var(--cart-muted,#6e5d86)}
.lc-dots{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.lc-dots span{display:inline-flex;align-items:center;gap:4px;font-size:12px;background:var(--cart-bg,#fdf6fb);border-radius:999px;padding:1px 8px 1px 4px}
.lc-dots i{width:12px;height:12px;border-radius:50%;border:1px solid rgba(0,0,0,.2)}
.lc-ty{padding:26px 20px 22px;text-align:center;gap:10px;display:flex!important;flex-direction:column;align-items:center}
.lc-ty__icon{font-size:40px;line-height:1}
.lc-ty h2{font-size:20px;margin:0}
.lc-ty p{margin:0;font-size:14px;line-height:1.7;color:var(--cart-muted,#6e5d86)}
.lc-ref b{font-size:16px;color:var(--cart-ink,#2a1640);letter-spacing:.5px}
.lc-ty .lc-again{width:100%;margin-top:6px}
.lc-done{border:0;background:none;font:inherit;font-weight:800;color:var(--cart-ink,#2a1640);padding:6px 20px;cursor:pointer;text-decoration:underline}
[data-col][hidden]{display:none!important}
.lc-co{position:fixed;inset:0;z-index:60;display:none;font:inherit}
.lc-co.on{display:block}
.lc-sheet{position:absolute;inset:auto 0 0 0;margin:auto;max-width:480px;max-height:94svh;display:flex;flex-direction:column;background:var(--cart-bg,#fdf6fb);color:var(--cart-ink,#2a1640);border-radius:22px 22px 0 0;overflow:hidden;box-shadow:0 -10px 40px rgba(0,0,0,.35);animation:lc-up .3s ease-out}
@media (min-width:761px){.lc-sheet{inset:0;height:fit-content;border-radius:22px}}
@keyframes lc-up{from{transform:translateY(40px);opacity:0}}
.lc-head h2{font-size:18px}
.lc-fields{overflow:auto;padding:12px 16px;display:grid;gap:9px}
.lc-sum{margin:0;font-size:13px;font-weight:700;color:var(--cart-muted,#6e5d86)}
.lc-fields label{display:grid;gap:3px;font-size:13px;font-weight:700}
.lc-fields small{font-weight:400;opacity:.7}
.lc-fields input,.lc-fields select,.lc-fields textarea{font:inherit;font-size:15px;font-weight:400;color:var(--cart-ink,#2a1640);background:var(--cart-card,#fff);border:1.5px solid var(--cart-line,#e6dcf0);border-radius:12px;padding:8px 11px;width:100%;box-sizing:border-box;resize:none}
.lc-fields input:focus,.lc-fields select:focus,.lc-fields textarea:focus{outline:2px solid var(--cart-accent,#dc0050);outline-offset:0;border-color:transparent}
.lc-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lc-pay{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
.lc-pay legend{font-size:13px;font-weight:700;margin-bottom:4px;padding:0}
.lc-pay label{display:block}
.lc-pay input{position:absolute;opacity:0;width:1px;height:1px}
.lc-pay span{display:block;padding:6px 12px;border-radius:999px;border:1.5px solid var(--cart-line,#e6dcf0);background:var(--cart-card,#fff);font-weight:700;font-size:13px;cursor:pointer}
.lc-pay input:checked+span{background:var(--cart-accent,#dc0050);color:var(--cart-accent-ink,#fff);border-color:transparent}
.lc-pay input:focus-visible+span{outline:2px solid var(--cart-accent,#dc0050);outline-offset:2px}
.lc-err{margin:0;color:#e0577a;font-weight:700;font-size:13px;min-height:1em}
.lc-sheet .lc-wa{border:0;width:100%;font:inherit;font-weight:800;font-size:16px;cursor:pointer}`;
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
  document.body.insertAdjacentHTML("beforeend", `
<button type="button" class="lc-btn" aria-label="العربة">${BAG}العربة <b>٠</b></button>
<div class="lc-drawer" role="dialog" aria-modal="true" aria-label="العربة">
  <div class="lc-bg"></div>
  <div class="lc-panel">
    <div class="lc-head"><h2>العربة</h2><button type="button" aria-label="اقفل">×</button></div>
    <div class="lc-list"></div>
    <div class="lc-foot"><div class="lc-tot"><span>الإجمالي</span><span class="lc-total"></span></div>
      <a class="lc-wa" href="#" target="_blank" rel="noopener" aria-disabled="true">${WA}اطلبي كله على الواتساب</a></div>
  </div>
</div><div class="lc-toast" role="status"></div>`);
  const q = s => document.querySelector(s);
  const btn = q(".lc-btn"), drawer = q(".lc-drawer"), list = q(".lc-list"), wa = q(".lc-wa"), toastEl = q(".lc-toast");
  const STORE = "lonera-cart", NOTES = "lonera-cart-notes";
  const FR_AR = { bonnie: "بوني", pingo: "بينجو", fulla: "فُلّة", tota: "كوكي", baskota: "بسكوتة", dido: "ديدو" };
  const skuName = sku => { const p = String(sku).split(":");
    if (p[0] === "kids") return `حلقة ${ar(p[1])} ${FR_AR[p[2]] || p[2]} مقاس ${p[3]}`;
    if (p[0] === "secret") return `سيكريت ${p[1]} مقاس ${p[2]}`;
    if (p[0] === "women") return `حريمي ${p[1]} مقاس ${p[2]}`;
    if (p[0] === "girls") return `بناتي مود ${p[1]} مقاس ${p[2]}`;
    return sku; };
  let items = [];
  try { items = JSON.parse(localStorage.getItem(STORE) || "[]").filter(x => x && x.sig && x.col); } catch (e) {}
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(items)); } catch (e) {} };
  const view = raw => ({ ...o.toItem(raw), col: o.col, colName: o.collection, q: raw.q || 1 });
  const notes = () => { try { return JSON.parse(localStorage.getItem(NOTES) || "{}"); } catch (e) { return {}; } };
  const setNote = (k, t) => { const n = notes(); if (t) n[k] = t; else delete n[k]; try { localStorage.setItem(NOTES, JSON.stringify(n)); } catch (e) {} };
  const boxesWord = k => k === 1 ? "بوكس" : k === 2 ? "بوكسين" : `${ar(k)} ${k > 10 ? "بوكس" : "بوكسات"}`;
  const total = list => { const b = list.reduce((a, it) => a + it.q, 0), pc = list.reduce((a, it) => a + it.q * it.n, 0); return `${boxesWord(b)}، ${ar(pc)} ${pc > 10 ? "قطعة" : "قطع"}`; };
  const itemHtml = it => `<small class="lc-col">${it.colName}</small><h4>${it.title}</h4><p class="meta">${it.meta.replace(/([0-9A-Z][0-9A-Z-]*)$/, '<bdi dir="ltr">$1</bdi>')}</p>
    <div class="lc-dots">${it.chips.map(c => `<span><i style="background:${c.hex}"></i>${c.label}</span>`).join("")}</div>`;
  const itemText = (it, i) => `${i ? ar(i) + ") " : "• "}${it.title}، ${it.meta}${it.q > 1 ? `، عدد ${ar(it.q)}` : ""}\n${it.lines.map(l => "   ◦ " + l).join("\n")}`;
  const waLink = msg => loneraWaLink(msg);
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove("on"), 1800); }
  function render() {
    const n = items.reduce((a, it) => a + it.q, 0);
    btn.querySelector("b").textContent = ar(n);
    q(".lc-total").textContent = total(items);
    list.innerHTML = items.length ? items.map((it, i) => `<div class="lc-item">${itemHtml(it)}
        <div class="lc-row"><div class="lc-q"><button type="button" data-a="m" data-i="${i}" aria-label="أقل">−</button><output>${ar(it.q)}</output><button type="button" data-a="p" data-i="${i}" aria-label="أكتر">+</button></div>
        <button type="button" class="lc-rm" data-a="r" data-i="${i}">شيل</button></div></div>`).join("")
      : `<p class="lc-empty">العربة فاضية. اختاري من الكولكشنز واضغطي «أضيفي للعربة».</p>`;
    wa.href = "#";
    wa.setAttribute("aria-disabled", !items.length);
  }
  list.addEventListener("click", e => { const b = e.target.closest("button[data-a]"); if (!b) return;
    const i = +b.dataset.i, it = items[i];
    if (b.dataset.a === "p") it.q = Math.min(20, it.q + 1);
    if (b.dataset.a === "m") it.q = Math.max(1, it.q - 1);
    if (b.dataset.a === "r") items.splice(i, 1);
    save(); render(); });
  const open = on => { drawer.classList.toggle("on", on); if (on) q(".lc-head button").focus(); };
  btn.onclick = () => open(true);
  q(".lc-head button").onclick = () => open(false);
  q(".lc-bg").onclick = () => open(false);
  addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
  wa.addEventListener("click", e => { e.preventDefault(); if (!items.length) return;
    checkout(items.slice(), () => { items = []; save(); render(); open(false); }); });

  /* checkout: the customer fills her details once (kept on the phone), then one detailed WhatsApp message goes out */
  const GOVS = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","الوادي الجديد","شمال سيناء","جنوب سيناء"];
  const PAY = ["كاش عند الاستلام","إنستاباي","فودافون كاش"];
  const T = { title: "بيانات التوصيل", namePh: "الاسم بالكامل", notesPh: "أي حاجة عايزة تقوليها لنا" };
  // the friend's code only matters for the Secret box
  const fieldsExtra = [{ id: "code", label: "كود صاحبتك", ph: "لو صاحبتك بعتتلك كود", col: "secret" }];
  document.body.insertAdjacentHTML("beforeend", `
<div class="lc-co" role="dialog" aria-modal="true" aria-label="بيانات الطلب">
  <div class="lc-bg"></div>
  <form class="lc-sheet" novalidate>
    <div class="lc-head"><h2>${T.title || "بيانات التوصيل"}</h2><button type="button" class="lc-x" aria-label="اقفل">×</button></div>
    <div class="lc-fields">
      <p class="lc-sum"></p>
      <label>الاسم<input name="name" autocomplete="name" required placeholder="${T.namePh || "الاسم بالكامل"}"></label>
      <div class="lc-two">
        <label>رقم الموبايل<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="01xxxxxxxxx" dir="ltr"></label>
        <label><span>رقم تاني <small>(اختياري)</small></span><input name="phone2" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" dir="ltr"></label>
      </div>
      <div class="lc-two">
        <label>المحافظة<select name="gov" required><option value="">اختاري…</option>${GOVS.map(g => `<option>${g}</option>`).join("")}</select></label>
        <label>المنطقة / المدينة<input name="area" required placeholder="مثلًا: مدينة نصر"></label>
      </div>
      <label>العنوان بالتفصيل<textarea name="addr" rows="2" required placeholder="الشارع، رقم العمارة، الدور، الشقة"></textarea></label>
      <label><span>علامة مميزة <small>(اختياري)</small></span><input name="mark" placeholder="جنب إيه؟"></label>
      ${fieldsExtra.map(f => `<label data-col="${f.col}"><span>${f.label} <small>(اختياري)</small></span><input name="x_${f.id}" placeholder="${f.ph || ""}"></label>`).join("")}
      <fieldset class="lc-pay"><legend>طريقة الدفع</legend>${PAY.map((p, i) => `<label><input type="radio" name="pay" value="${p}" ${i ? "" : "checked"}><span>${p}</span></label>`).join("")}</fieldset>
      <label><span>ملاحظات <small>(اختياري)</small></span><textarea name="notes" rows="2" placeholder="${T.notesPh || "أي حاجة عايز تقولها لنا"}"></textarea></label>
      <p class="lc-err" role="alert"></p>
    </div>
    <div class="lc-foot"><button type="submit" class="lc-wa">${WA}ابعتي الطلب على الواتساب</button></div>
  </form>
</div>
<div class="lc-co lc-thanks" role="dialog" aria-modal="true" aria-label="الطلب اتبعت">
  <div class="lc-bg"></div>
  <div class="lc-sheet lc-ty">
    <div class="lc-ty__icon" aria-hidden="true">✨</div>
    <h2>طلبك جاهز على الواتساب</h2>
    <p>دوسي «إرسال» في الواتساب عشان يوصلنا، وهنرد عليكي نأكد الطلب والتوصيل في أقرب وقت.</p>
    <p class="lc-ref">رقم الطلب <b dir="ltr"></b></p>
    <a class="lc-wa lc-again" href="#" target="_blank" rel="noopener">${WA}الواتساب ما اتفتحش؟ افتحيه تاني</a>
    <button type="button" class="lc-done">تمام</button>
  </div>
</div>`);
  const co = q(".lc-co"), form = co.querySelector("form"), err = co.querySelector(".lc-err"), ty = q(".lc-thanks");
  const closeTy = () => ty.classList.remove("on");
  ty.querySelector(".lc-done").onclick = closeTy; ty.querySelector(".lc-bg").onclick = closeTy;
  const KEY = "lonera-customer";
  let pending = null;
  const en = v => String(v || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\d+]/g, "");
  function checkout(list, done) {
    list = list.map(it => it.sig && it.col ? it : view(it));
    pending = { list, done };
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
    ["name","phone","phone2","gov","area","addr","mark"].forEach(k => { if (saved[k]) form.elements[k].value = saved[k]; });
    if (saved.pay) [...form.elements.pay].forEach(r => r.checked = r.value === saved.pay);
    co.querySelector(".lc-sum").textContent = "طلبك: " + total(list);
    co.querySelectorAll("[data-col]").forEach(l => l.hidden = !list.some(it => it.col === l.dataset.col));
    err.textContent = ""; co.classList.add("on"); drawer.classList.remove("on");
    setTimeout(() => (form.elements.name.value ? form.elements.phone : form.elements.name).focus(), 50);
  }
  const closeCo = () => co.classList.remove("on");
  co.querySelector(".lc-x").onclick = closeCo; co.querySelector(".lc-bg").onclick = closeCo;
  addEventListener("keydown", e => { if (e.key === "Escape") { closeCo(); closeTy(); } });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.dataset.busy) return;
    const v = k => (form.elements[k].value || "").trim();
    const d = { name: v("name"), phone: en(v("phone")), phone2: en(v("phone2")), gov: v("gov"), area: v("area"), addr: v("addr"), mark: v("mark"), notes: v("notes"),
      pay: (form.elements.pay.value || PAY[0]) };
    const bad = [];
    if (d.name.length < 2) bad.push("الاسم");
    if (!/^(\+?20)?0?1[0125]\d{8}$/.test(d.phone)) bad.push("رقم موبايل صحيح");
    if (!d.gov) bad.push("المحافظة");
    if (!d.area) bad.push("المنطقة");
    if (d.addr.length < 5) bad.push("العنوان");
    if (bad.length) { err.textContent = "ناقص: " + bad.join("، "); return; }
    try { localStorage.setItem(KEY, JSON.stringify({ ...d, notes: "" })); } catch (e2) {}
    const L = pending.list;
    const ex = fieldsExtra.filter(f => L.some(it => it.col === f.col)).map(f => ({ label: f.label, val: v("x_" + f.id) })).filter(x => x.val);
    const ref = "LN-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const lines = [];
    lines.push("✨ *طلب جديد من موقع لونيرا* ✨");
    lines.push("رقم الطلب: " + ref);
    lines.push("");
    lines.push("✅ *الطلب*");
    const cols = [...new Set(L.map(it => it.colName))]; let k = 0;
    cols.forEach(c => { lines.push("⭐ " + c); L.filter(it => it.colName === c).forEach(it => lines.push(itemText(it, L.length > 1 ? ++k : 0))); });
    lines.push("➕ الإجمالي: " + total(L));
    const nt = notes(); Object.keys(nt).forEach(key => { if (L.some(it => key.startsWith(it.col + ":"))) lines.push(nt[key]); });
    ex.forEach(x => lines.push("⭐ " + x.label + ": " + x.val));
    lines.push("");
    lines.push("✍️ *بيانات العميل*");
    lines.push("• الاسم: " + d.name);
    lines.push("☎️ الموبايل: " + d.phone + (d.phone2 ? " / " + d.phone2 : ""));
    lines.push("• المحافظة: " + d.gov + "، " + d.area);
    lines.push("• العنوان: " + d.addr);
    if (d.mark) lines.push("• علامة مميزة: " + d.mark);
    lines.push("✔️ الدفع: " + d.pay);
    if (d.notes) lines.push("✏️ ملاحظات: " + d.notes);
    lines.push("");
    lines.push("❤️ شكرًا");
    const link = waLink(lines.join("\n"));
    // hold the pieces in the stock database first (when it's set up), then open WhatsApp
    if (typeof LoneraDB !== "undefined" && LoneraDB.on) {
      const win = window.open("", "_blank");   // opened now, while the tap still counts, so phones don't block it
      const sku = new Map(); L.forEach(it => (it.skus || []).forEach(x => sku.set(x.sku, (sku.get(x.sku) || 0) + x.qty * it.q)));
      const btn = form.querySelector("[type=submit]"); form.dataset.busy = "1"; btn.disabled = true; err.textContent = "لحظة، بنحجز القطع…";
      let res = null;
      try { res = await LoneraDB.rpc("place_order", { p_ref: ref, p_customer: d, p_summary: lines.join("\n"), p_total: total(L), p_lines: [...sku].map(([k, q]) => ({ sku: k, qty: q })) }); }
      catch (e3) { res = { ok: true, offline: true }; }   // database down: the order still goes out on WhatsApp
      delete form.dataset.busy; btn.disabled = false; err.textContent = "";
      if (!res.ok) {
        if (win) win.close();
        const names = (res.short || []).map(x => skuName(x.sku) + (x.available ? ` (فاضل ${ar(x.available)})` : " (خلصت)"));
        err.textContent = "للأسف في قطع خلصت دلوقتي: " + names.join("، ") + ". غيّريها وجربي تاني.";
        if (o.onShort) o.onShort(res.short || []);
        return;
      }
      if (win) win.location.href = link; else location.href = link;
    } else window.open(link, "_blank", "noopener");
    if (o.onPlaced) o.onPlaced(ref);
    ty.querySelector(".lc-ref b").textContent = ref; ty.querySelector(".lc-again").href = link;
    ty.classList.add("on");
    closeCo(); const cb = pending.done; pending = null; if (cb) cb();
  });
  render();
  return {
    add(raw) {
      const it = view(raw);
      const same = items.find(x => x.col === it.col && x.sig === it.sig);
      if (same) same.q = Math.min(20, same.q + it.q); else items.push(it);
      save(); render();
      btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
      toast("اتضافت للعربة");
    },
    render, open, waLink, toast, checkout, setNote, get items() { return items; }
  };
}
