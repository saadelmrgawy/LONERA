/* ===== إعدادات البراند (عدّلي الروابط من هنا) =====
   أي لينك تسيبيه فاضي "" الزرار بتاعه بيختفي لوحده من الموقع */
const CONFIG = {
  whatsapp:  "https://wa.me/20XXXXXXXXXX",   // ← رقمك بصيغة دولية بدون + (مثال: 201012345678)
  instagram: "https://instagram.com/",       // ← لينك الانستجرام
  facebook:  "https://facebook.com/",        // ← لينك الفيسبوك
  tiktok:    "https://tiktok.com/@",         // ← لينك التيك توك
  snapchat:  "",                             // ← لينك السناب شات (اختياري)
  telegram:  "",                             // ← لينك التليجرام (اختياري)
  email:     ""                              // ← الإيميل (اختياري) مثال: hello@lonera.com
};

/* ===== الكولكشنز والمقاسات =====
   fit = المقاس ده يناسب مين (عدّلي الأرقام لو جدول مقاساتكم مختلف) */
const LINES = {
  women:  { name:"Women's Collection", ar:"كولكشن الحريمي", desc:"قصّات بتليق على طلّة الست وبتديها راحة طول اليوم، بمقاسات لحد 3XL.", sizes:["L","XL","2XL","3XL"], logo:"assets/logo-women.png", c1:"#ffd6e4", c2:"#ff9fc0",
            fit:{ L:"لوزن تقريبي من 65 لـ 75 كيلو", XL:"لوزن تقريبي من 75 لـ 85 كيلو", "2XL":"لوزن تقريبي من 85 لـ 95 كيلو", "3XL":"لوزن تقريبي من 95 لـ 110 كيلو" } },
  kids:   { name:"Kids Collection", ar:"كولكشن الأطفال", desc:"رسومات أميرات وكولكشنز مختلفة، بقطن ناعم على جلد الصغيرين.", sizes:["5-6Y","7-8Y","9-10Y","11-12Y"], logo:"assets/logo-kids.png", c1:"#fff4f8", c2:"#ffc7d9",
            fit:{ "5-6Y":"للأطفال من 5 لـ 6 سنين", "7-8Y":"للأطفال من 7 لـ 8 سنين", "9-10Y":"للأطفال من 9 لـ 10 سنين", "11-12Y":"للأطفال من 11 لـ 12 سنة" } },
  girls:  { name:"Girls Collection", ar:"كولكشن البنات", desc:"تصميمات تناسب كل الأذواق، من البسيط الهادي للملوّن المبهج.", sizes:["2XS","XS","S","M"], logo:"assets/logo-girls.png", c1:"#ffe9f0", c2:"#ffb3cd",
            fit:{ "2XS":"للبنات من 8 لـ 10 سنين (أول مقاس)", XS:"للبنات من 10 لـ 12 سنة", S:"للبنات من 12 لـ 14 سنة", M:"للبنات من 14 لـ 16 سنة" } },
  secret: { name:"Secret Collection", ar:"السيكريت بوكس", desc:"للمتجوزين والمقبلين على الجواز: جمل حميمية جريئة بتصميم عصري، وسرّية تامة.", sizes:["S","M","L","XL"], logo:"assets/logo-secret.png", c1:"#7d0028", c2:"#3a0014",
            fit:{ S:"لوزن تقريبي من 50 لـ 58 كيلو", M:"لوزن تقريبي من 58 لـ 66 كيلو", L:"لوزن تقريبي من 66 لـ 75 كيلو", XL:"لوزن تقريبي من 75 لـ 85 كيلو" } }
};

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches;

{
/* =========================================================
   Creatures — the Lunies (one per line) and Lulu the bow
   ========================================================= */
const SKIN = {
  women:  { b:"#ffc9dc", s:"#f08fb2", iris:"#dc0050" },
  kids:   { b:"#fff7fa", s:"#ffbfd4", iris:"#ff5c93" },
  girls:  { b:"#ffdce8", s:"#ff9fc0", iris:"#dc0050" },
  secret: { b:"#b3123f", s:"#6d0024", iris:"#ffd166" }
};
const eye = (x, iris) => `<ellipse cx="${x}" cy="118" rx="15" ry="19" fill="#2a0a16"/>
  <g class="pupil"><ellipse cx="${x}" cy="125" rx="10" ry="11" fill="${iris}"/>
  <circle cx="${x-5}" cy="110" r="6.5" fill="#fff"/><circle cx="${x+6}" cy="129" r="3" fill="#fff"/></g>`;

function lunie(kind){
  const k = SKIN[kind];
  let ears = "", top = "", extra = "", lashes = "";
  if (kind === "kids") ears = `
    <g class="ear-l"><g transform="rotate(-14 72 60)"><ellipse cx="72" cy="16" rx="16" ry="44" fill="${k.b}" stroke="${k.s}" stroke-width="3"/><ellipse cx="72" cy="22" rx="8" ry="30" fill="#ffb3cb"/></g></g>
    <g class="ear-r" style="transform-origin:128px 60px"><g transform="rotate(14 128 60)"><ellipse cx="128" cy="16" rx="16" ry="44" fill="${k.b}" stroke="${k.s}" stroke-width="3"/><ellipse cx="128" cy="22" rx="8" ry="30" fill="#ffb3cb"/></g></g>`;
  if (kind === "girls") ears = `
    <g class="ear-l"><path d="M44 86 L54 30 L94 58Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M56 72 L60 44 L82 60Z" fill="#ff9fc0"/></g>
    <g class="ear-r" style="transform-origin:130px 70px"><path d="M156 86 L146 30 L106 58Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M144 72 L140 44 L118 60Z" fill="#ff9fc0"/></g>`;
  if (kind === "secret") ears = `
    <g class="ear-l"><path d="M40 92 L46 14 L98 56Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M54 74 L54 34 L82 58Z" fill="#ffd6e4" opacity=".85"/></g>
    <g class="ear-r" style="transform-origin:130px 70px"><path d="M160 92 L154 14 L102 56Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M146 74 L146 34 L118 58Z" fill="#ffd6e4" opacity=".85"/></g>`;
  if (kind === "women"){
    top = `<path d="M68 56 L74 30 L87 46 L100 22 L113 46 L126 30 L132 56Z" fill="#ffd166" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="36" r="5" fill="#dc0050"/><circle cx="74" cy="30" r="3.5" fill="#fff"/><circle cx="126" cy="30" r="3.5" fill="#fff"/>`;
    lashes = `<path d="M58 104 l-9 -7 M57 112 l-10 -2 M142 104 l9 -7 M143 112 l10 -2" stroke="#2a0a16" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  if (kind === "girls") top = `<svg x="120" y="52" width="50" height="34" viewBox="0 0 120 80" color="#dc0050"><use href="#bow"/></svg>`;
  if (kind === "kids") top = `<svg x="78" y="160" width="44" height="30" viewBox="0 0 120 80" color="#ff5c93"><use href="#bow"/></svg>`;
  if (kind === "secret") extra = `
    <g fill="none" stroke="#1a0008" stroke-width="8"><ellipse cx="72" cy="118" rx="22" ry="25"/><ellipse cx="128" cy="118" rx="22" ry="25"/><path d="M93 110 q7 -7 14 0"/></g>
    <g fill="none" stroke="#ffd166" stroke-width="2"><ellipse cx="72" cy="118" rx="26" ry="29"/><ellipse cx="128" cy="118" rx="26" ry="29"/></g>
    <path d="M152 96 q24 -28 34 -48 q2 30 -26 56z" fill="#ffd166"/><path d="M156 98 q18 -22 26 -40" stroke="#e6a800" stroke-width="2" fill="none"/>`;
  return `<svg class="lu lu--${kind}" viewBox="0 -32 200 232" aria-hidden="true">
    <ellipse class="lu-shadow" cx="100" cy="188" rx="62" ry="8" fill="#2a0a16" opacity=".14"/>
    <g class="lu-bod">${ears}
      <ellipse cx="30" cy="150" rx="11" ry="15" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>
      <ellipse class="arm-r" cx="170" cy="150" rx="11" ry="15" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>
      <path d="M100 48 C152 48 178 92 178 134 C178 172 146 186 100 186 C54 186 22 172 22 134 C22 92 48 48 100 48Z" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>
      <ellipse cx="66" cy="82" rx="20" ry="10" fill="#fff" opacity="${kind==="secret"?.25:.6}" transform="rotate(-28 66 82)"/>
      ${top}
      <ellipse cx="54" cy="144" rx="13" ry="7" fill="#ff6f9f" opacity=".5"/><ellipse cx="146" cy="144" rx="13" ry="7" fill="#ff6f9f" opacity=".5"/>
      <g class="lu-eyes">${eye(72, k.iris)}${eye(128, k.iris)}</g>${lashes}${extra}
      <path class="lu-mouth" d="M90 148 q5 6 10 0 q5 6 10 0" fill="none" stroke="${kind==="secret"?"#ffd6e4":"#2a0a16"}" stroke-width="3" stroke-linecap="round"/>
      <path class="lu-open" d="M90 146 q10 16 20 0z" fill="#a30040" stroke="#2a0a16" stroke-width="2.4" stroke-linejoin="round"/>
    </g></svg>`;
}

function lulu(){
  return `<svg class="lu lulu" viewBox="0 0 160 120" aria-hidden="true"><g class="lulu-in">
    <g class="tail"><path d="M70 72 C60 92 50 104 40 112 M90 72 C100 92 110 104 120 112" stroke="#c4004a" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M40 112 l-6 -4 M120 112 l6 -4" stroke="#c4004a" stroke-width="11" stroke-linecap="round"/></g>
    <g class="wing wing--l"><path d="M80 55 C58 14 10 8 10 40 C10 72 52 70 80 55Z" fill="#dc0050"/><path d="M74 50 C58 30 30 26 24 42" stroke="#ff8fb3" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g class="wing wing--r"><path d="M80 55 C102 14 150 8 150 40 C150 72 108 70 80 55Z" fill="#dc0050"/><path d="M86 50 C102 30 130 26 136 42" stroke="#ff8fb3" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <rect x="55" y="33" width="50" height="46" rx="19" fill="#ff2a6d" stroke="#a30040" stroke-width="3"/>
    <ellipse cx="68" cy="44" rx="8" ry="4" fill="#fff" opacity=".45" transform="rotate(-20 68 44)"/>
    <g class="lu-eyes">
      <ellipse cx="70" cy="56" rx="6.5" ry="8.5" fill="#2a0a16"/><g class="pupil" data-r="1.6"><circle cx="68" cy="52.5" r="2.6" fill="#fff"/><circle cx="72" cy="60" r="1.2" fill="#fff"/></g>
      <ellipse cx="90" cy="56" rx="6.5" ry="8.5" fill="#2a0a16"/><g class="pupil" data-r="1.6"><circle cx="88" cy="52.5" r="2.6" fill="#fff"/><circle cx="92" cy="60" r="1.2" fill="#fff"/></g>
    </g>
    <ellipse cx="62" cy="67" rx="5" ry="3" fill="#ffb3cd"/><ellipse cx="98" cy="67" rx="5" ry="3" fill="#ffb3cd"/>
    <path class="lu-mouth" d="M76 67 q4 5 8 0" fill="none" stroke="#2a0a16" stroke-width="2.4" stroke-linecap="round"/>
    <path class="lu-open" d="M75 66 q5 9 10 0z" fill="#a30040" stroke="#2a0a16" stroke-width="2"/>
  </g></svg>`;
}

$$("[data-lunie]").forEach((el, i) => { el.innerHTML = lunie(el.dataset.lunie); el.firstChild.style.setProperty("--ph", (-i * .7) + "s"); });
$$("[data-lulu]").forEach(el => el.innerHTML = lulu());
$$(".stage__lu").forEach((b, i) => b.style.setProperty("--k", i));

/* wordmark → bouncy letters */
const wm = $("#wordmark");
wm.innerHTML = [...wm.textContent].map((c, i) => `<span class="ch" style="--i:${i}" aria-hidden="true">${c}</span>`).join("");
$$(".ch", wm).forEach(c => {
  const go = () => { c.classList.remove("boing"); void c.offsetWidth; c.classList.add("boing"); };
  c.addEventListener("mouseenter", go); c.addEventListener("click", go);
});

/* =========================================================
   Reactions: hop, happy, heart bursts
   ========================================================= */
function hop(svg){
  if (!svg) return;
  svg.classList.remove("jump", "happy"); void svg.getBoundingClientRect();
  svg.classList.add("jump", "happy");
  clearTimeout(svg._t); svg._t = setTimeout(() => svg.classList.remove("jump", "happy"), 900);
}
function burstAt(el, n=10){
  const r = el.getBoundingClientRect();
  burst(r.left + r.width/2, r.top + r.height*.35, n);
}

/* =========================================================
   Collections
   ========================================================= */
const cards = $("#cards");
Object.entries(LINES).forEach(([key, l]) => {
  const a = document.createElement("button");
  a.type = "button";
  a.className = `card reveal card--${key}`;
  a.dataset.line = key;
  a.innerHTML = `<div class="card__home" style="--c1:${l.c1};--c2:${l.c2}">
      <div class="lu-wrap">${lunie(key)}
        <svg class="lu-hearts" style="top:10%;left:6%" viewBox="0 0 24 24"><use href="#heart"/></svg>
        <svg class="lu-hearts" style="top:4%;right:4%" viewBox="0 0 24 24"><use href="#heart"/></svg>
      </div></div>
    <img src="${l.logo}" alt="Lonéra ${l.name}" loading="lazy">
    <h3>${l.ar}</h3><p>${l.desc}</p><span class="range">${l.sizes[0]} → ${l.sizes[l.sizes.length-1]}</span>`;
  a.addEventListener("mouseenter", () => hop($(".lu", a)));
  a.addEventListener("click", () => { hop($(".lu", a)); burstAt($(".lu", a), 8); selectLine(key); setTimeout(() => $(key === "secret" ? "#secret" : "#sizes").scrollIntoView({behavior:"smooth"}), 350); });
  cards.appendChild(a);
});

/* hero stage */
$$(".stage__lu").forEach(b => {
  b.addEventListener("mouseenter", () => hop($(".lu", b)));
  b.addEventListener("click", () => {
    hop($(".lu", b)); burstAt(b, 12);
    selectLine(b.dataset.line);
    setTimeout(() => $(b.dataset.line === "secret" ? "#secret" : "#sizes").scrollIntoView({behavior:"smooth"}), 450);
  });
});

/* =========================================================
   Size finder — the Lunie grows with the size
   ========================================================= */
const tabs = $("#tabs"), chips = $("#chips"), fitLu = $("#fitLu");
let currentLine = null, currentSize = null;

Object.entries(LINES).forEach(([key, l]) => {
  const b = document.createElement("button");
  b.className = "tab"; b.textContent = l.ar; b.dataset.line = key;
  b.setAttribute("role", "tab");
  b.addEventListener("click", () => selectLine(key));
  tabs.appendChild(b);
});

function selectLine(key, size){
  const changed = key !== currentLine;
  currentLine = key;
  $$(".tab").forEach(t => { const on = t.dataset.line === key; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
  chips.innerHTML = "";
  LINES[key].sizes.forEach((s, i) => {
    const c = document.createElement("button");
    c.className = "chip"; c.textContent = s; c.style.animationDelay = (i*80)+"ms";
    c.addEventListener("click", () => selectSize(s));
    chips.appendChild(c);
  });
  if (changed){
    fitLu.innerHTML = lunie(key);
    fitLu.classList.remove("poof"); void fitLu.offsetWidth; fitLu.classList.add("poof");
    watchLu($(".lu", fitLu));
  }
  selectSize(size && LINES[key].sizes.includes(size) ? size : LINES[key].sizes[0]);
}

function selectSize(s){
  currentSize = s;
  $$(".chip").forEach(c => c.classList.toggle("active", c.textContent === s));
  const l = LINES[currentLine], idx = l.sizes.indexOf(s);
  $("#sizeBig").textContent = s;
  $("#sizeLine").textContent = `${l.ar} — مقاس ${s}`;
  $("#sizeNote").textContent = `مناسب ${l.fit[s]}.`;
  renderFit();
  const scale = .62 + idx * .14;
  fitLu.style.setProperty("--s", scale);
  const stageH = $(".fit__stage").clientHeight;
  $("#rulerMark").style.bottom = Math.min(stageH - 70, 230 * scale - 22) + "px";
  const bub = $("#bubble"); bub.textContent = s; bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
  const card = $("#sizeCard"); card.classList.remove("bump"); void card.offsetWidth; card.classList.add("bump");
  hop($(".lu", fitLu));
}
fitLu.addEventListener("click", () => { hop($(".lu", fitLu)); burstAt(fitLu, 8); });

/* =========================================================
   Pointer, eye tracking, blinking
   ========================================================= */
const ptr = { x: innerWidth/2, y: innerHeight/3, moved: true };
addEventListener("pointermove", e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved = true; trailPush(e.clientX, e.clientY); }, {passive:true});
if (!FINE) setInterval(() => { ptr.x = Math.random()*innerWidth; ptr.y = Math.random()*innerHeight; ptr.moved = true; }, 2200);

const live = new Set();
const luIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
function watchLu(svg){ if (svg) luIO.observe(svg); }
$$(".lu").forEach(watchLu);

let scrolledSinceEyes = true;
addEventListener("scroll", () => { scrolledSinceEyes = true; }, {passive:true});
function updateEyes(){
  if (!ptr.moved && !scrolledSinceEyes) return;
  ptr.moved = scrolledSinceEyes = false;
  live.forEach(svg => {
    const r = svg.getBoundingClientRect();
    const dx = ptr.x - (r.left + r.width/2), dy = ptr.y - (r.top + r.height*.55);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
    $$(".pupil", svg).forEach(p => {
      const m = +(p.dataset.r || 5);
      p.setAttribute("transform", `translate(${(dx/d*k*m).toFixed(2)} ${(dy/d*k*m).toFixed(2)})`);
    });
  });
}
if (!RM) (function blinker(){
  live.forEach(svg => { if (Math.random() < .35){ svg.classList.add("blink"); setTimeout(() => svg.classList.remove("blink"), 150); } });
  setTimeout(blinker, 1400 + Math.random()*1600);
})();

/* =========================================================
   FX canvas: cursor ribbon trail + heart bursts
   ========================================================= */
const fx = $("#fx"), ctx = fx.getContext("2d");
const HEART = new Path2D("M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z");
const COLORS = ["#dc0050","#ff5c93","#ffb3cd","#ffd166","#a50036"];
let DPR = 1, trail = [], parts = [];
function sizeFx(){ DPR = Math.min(2, devicePixelRatio || 1); fx.width = innerWidth*DPR; fx.height = innerHeight*DPR; }
sizeFx(); addEventListener("resize", sizeFx);
function trailPush(x, y){ if (FINE && !RM) trail.push({x, y, t: performance.now()}); }
function burst(x, y, n=10){
  if (RM) return;
  for (let i = 0; i < n; i++){
    const a = Math.random()*Math.PI*2, v = 2 + Math.random()*4.5;
    parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 3, s: .6 + Math.random()*.9, r: Math.random()*6, vr: (Math.random()-.5)*.2, c: COLORS[i % COLORS.length], life: 1});
  }
}
addEventListener("click", e => { if (!e.target.closest("a,button")) burst(e.clientX, e.clientY, 6); });
function drawFx(now){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  trail = trail.filter(p => now - p.t < 380);
  if (trail.length > 2){
    for (let i = 1; i < trail.length; i++){
      const a = trail[i-1], b = trail[i], f = 1 - (now - b.t)/380;
      ctx.strokeStyle = `rgba(220,0,80,${f*.55})`; ctx.lineWidth = 1 + f*7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }
  parts = parts.filter(p => p.life > 0);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .16; p.vx *= .98; p.r += p.vr; p.life -= .014;
    ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(p.s, p.s); ctx.translate(-12, -12);
    ctx.fillStyle = p.c; ctx.fill(HEART); ctx.restore();
  });
}

/* =========================================================
   Hero petals — heart-shaped sakura in the wind
   ========================================================= */
const pc = $("#petals"), pctx = pc.getContext("2d"), hero = $("#hero");
let heroOn = true, petals = [];
new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe(hero);
function sizePetals(){
  pc.width = hero.clientWidth*DPR; pc.height = hero.clientHeight*DPR;
  const n = innerWidth < 700 ? 18 : 36;
  petals = Array.from({length:n}, () => newPetal(true));
}
function newPetal(any){
  return { x: Math.random()*hero.clientWidth, y: any ? Math.random()*hero.clientHeight : -20, s: .35 + Math.random()*.6, sp: .3 + Math.random()*.8, ph: Math.random()*6.28, r: Math.random()*6, c: COLORS[Math.floor(Math.random()*3)], a: .25 + Math.random()*.4 };
}
function drawPetals(t){
  pctx.setTransform(DPR,0,0,DPR,0,0);
  pctx.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
  const hr = hero.getBoundingClientRect();
  petals.forEach((p, i) => {
    p.y += p.sp; p.x += Math.sin(t/1400 + p.ph) * .6 + .25; p.r += .01;
    const dx = p.x - (ptr.x - hr.left), dy = p.y - (ptr.y - hr.top), d = Math.hypot(dx, dy);
    if (FINE && d < 90){ p.x += dx/d*2.2; p.y += dy/d*2.2; }
    if (p.y > hero.clientHeight + 20 || p.x > hero.clientWidth + 20) petals[i] = newPetal(false);
    pctx.save(); pctx.globalAlpha = p.a; pctx.translate(p.x, p.y); pctx.rotate(Math.sin(p.r)*.8); pctx.scale(p.s, p.s*(.6 + .4*Math.abs(Math.cos(p.r)))); pctx.translate(-12,-12);
    pctx.fillStyle = p.c; pctx.fill(HEART); pctx.restore();
  });
}

/* =========================================================
   The ribbon that wraps the page + Lulu riding its tip
   ========================================================= */
const main = $("main"), rib = $("#ribbon"), rMain = $("#ribbonMain"), rShine = $("#ribbonShine"), rGuide = $("#ribbonGuide"), rider = $("#rider");
let S = { xs: [], ys: [], step: 6, total: 0, W: 0 }, curLen = 0, riderX = 0, riderY = 0, tied = false;

function buildRibbon(){
  const W = main.clientWidth, H = main.scrollHeight;
  rib.setAttribute("viewBox", `0 0 ${W} ${H}`);
  rib.style.height = H + "px";
  const m = W < 760 ? 10 : Math.max(26, (W - 1150) / 4 + 18);
  const Lx = m, Rx = W - m;
  const heroH = hero.offsetHeight;
  let side = Rx;
  const sx = W < 760 ? W*.72 : Math.min(W*.8, W/2 + 330);
  let d = `M ${sx} ${heroH*.24} C ${Rx} ${heroH*.2} ${Rx} ${heroH*.3} ${Rx} ${heroH*.5}`;
  $$("main > section").slice(1).forEach(sec => {
    const top = sec.offsetTop, other = side === Rx ? Lx : Rx;
    d += ` L ${side} ${top - 70} C ${side} ${top + 10} ${other} ${top - 30} ${other} ${top + 60}`;
    side = other;
  });
  const last = $("#contact");
  const endY = last.offsetTop + last.offsetHeight - 70;
  d += ` L ${side} ${endY - 120} C ${side} ${endY - 20} ${W/2} ${endY - 90} ${W/2} ${endY}`;
  [rMain, rShine, rGuide].forEach(p => p.setAttribute("d", d));
  const total = rMain.getTotalLength();
  const step = 6, xs = [], ys = [];
  let maxY = -1e9;
  for (let l = 0; l <= total; l += step){
    const p = rMain.getPointAtLength(l);
    xs.push(p.x); maxY = Math.max(maxY, p.y); ys.push(maxY);
  }
  S = { xs, ys, step, total, W };
  rMain.style.strokeDasharray = rShine.style.strokeDasharray = `${total} ${total}`;
  if (RM){ curLen = total; }
}
function lenForY(y){
  const ys = S.ys; let lo = 0, hi = ys.length - 1;
  if (y <= ys[0]) return 0;
  while (lo < hi){ const mid = (lo + hi) >> 1; if (ys[mid] < y) lo = mid + 1; else hi = mid; }
  return lo * S.step;
}
function updateRibbon(){
  if (!S.total) return;
  const target = Math.min(S.total, lenForY(scrollY + innerHeight * .62 - main.offsetTop));
  curLen += (target - curLen) * (RM ? 1 : .09);
  const off = S.total - curLen;
  rMain.style.strokeDashoffset = rShine.style.strokeDashoffset = off;
  const i = Math.min(S.xs.length - 1, Math.round(curLen / S.step));
  const w = rider.offsetWidth, h = rider.offsetHeight;
  const tx = Math.max(w/2 + 2, Math.min(S.W - w/2 - 2, S.xs[i])), ty = S.ys[i];
  const vx = tx - riderX; riderX = tx; riderY = ty;
  const tilt = Math.max(-22, Math.min(22, vx * 2.2));
  rider.style.transform = `translate(${tx - w/2}px, ${ty - h*.6}px) rotate(${tilt}deg)`;
  rider.classList.toggle("fast", Math.abs(target - curLen) > 40);
  const done = curLen > S.total - 30;
  if (done !== tied){ tied = done; $("#endBow").classList.toggle("tied", done); if (done){ const r = $("#endBow").getBoundingClientRect(); burst(r.left + r.width/2, r.top, 18); } }
}
let rbT;
new ResizeObserver(() => { clearTimeout(rbT); rbT = setTimeout(buildRibbon, 120); }).observe(main);
addEventListener("load", buildRibbon);
document.fonts && document.fonts.ready.then(buildRibbon);

/* Lulu easter egg */
let luluTaps = 0;
rider.addEventListener("click", () => {
  hop($(".lu", rider)); burstAt(rider, 10);
  if (++luluTaps === 5){
    luluTaps = 0;
    for (let i = 0; i < 6; i++) setTimeout(() => burst(Math.random()*innerWidth, innerHeight*.3, 14), i*160);
    toast("لقيتي سرّ لولو! إنتِ متغلّفة بحب");
  }
});
$$(".contact__bow").forEach(b => b.addEventListener("click", () => { hop($(".lu", b)); burstAt(b, 12); }));
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2800); }

/* =========================================================
   Main loop
   ========================================================= */
function loop(t){
  updateEyes();
  updateRibbon();
  if (!RM){ drawFx(t); if (heroOn) drawPetals(t); }
  requestAnimationFrame(loop);
}

/* =========================================================
   Preloader → open the gift
   ========================================================= */
const t0 = performance.now();
let opened = false;
function openGift(){
  if (opened) return; opened = true;
  document.body.classList.add("opened");
  document.body.classList.remove("is-loading");
  setTimeout(() => document.body.classList.add("gone"), 1200);
  if (!RM){
    const cx = innerWidth/2, cy = innerHeight/2;
    burst(cx, cy, 30);
    setTimeout(() => { burst(cx - 160, cy - 60, 12); burst(cx + 160, cy - 60, 12); }, 120);
  }
  revealInit();
  sizePetals();
  if (q.get("line")) setTimeout(() => $("#sizes").scrollIntoView({behavior:"smooth"}), 900);
}
function tryOpen(){ setTimeout(openGift, Math.max(0, (RM ? 0 : 2400) - performance.now())); }
if (!RM) setTimeout(() => { if (!opened) burst(innerWidth/2, innerHeight/2, 16); }, Math.max(0, 450 - performance.now()));
addEventListener("load", tryOpen);
setTimeout(openGift, 4500);
$("#pre").addEventListener("click", openGift);

/* QR deep-link: ?line=women&size=XL */
const q = new URLSearchParams(location.search);
selectLine(LINES[q.get("line")] ? q.get("line") : "women", q.get("size"));

/* =========================================================
   Reveal, nav, peekers
   ========================================================= */
function revealInit(){
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {threshold:.15});
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
}
new IntersectionObserver(es => $("#peek").classList.toggle("up", es[0].isIntersecting), {threshold:.4}).observe($("#peek"));
$$("#peek span").forEach(s => s.addEventListener("mouseenter", () => hop($(".lu", s))));

addEventListener("scroll", () => {
  $("#nav").classList.toggle("scrolled", scrollY > 30);
  const h = document.documentElement;
  $("#progress").style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + "%";
}, {passive:true});

if (RM) $$("svg.scene").forEach(s => s.pauseAnimations && s.pauseAnimations());


/* =========================================================
   Size table: who fits which size
   ========================================================= */
function renderFit(){
  const l = LINES[currentLine];
  $("#fitTitle").textContent = `${l.ar}: مين يلبس أي مقاس؟`;
  $("#fitRows").innerHTML = l.sizes.map(z => `<button type="button" class="fit-row${z === currentSize ? " on" : ""}" data-size="${z}"><b>${z}</b><span>${l.fit[z]}</span></button>`).join("");
  $$(".fit-row").forEach(r => r.addEventListener("click", () => selectSize(r.dataset.size)));
}

/* =========================================================
   International laundry care symbols
   ========================================================= */
const X = `<path d="M10 10 L46 46 M46 10 L10 46" stroke="var(--sym-x)" stroke-width="3.4" stroke-linecap="round"/>`;
const SYMBOLS = [
  { t:"غسيل على 30° دورة هادية", d:"مية فاترة والغسالة على البرنامج الهادي (الخط اللي تحت الرمز معناه دورة هادية).",
    svg:`<path d="M6 16 q5.5 -6 11 0 t11 0 t11 0 t11 0" /><path d="M7 16 L12 42 H44 L49 16"/><path d="M10 50 H46"/><text x="28" y="36">30</text>` },
  { t:"ممنوع المبيّض", d:"الكلور والمبيّضات بتضعف القطن وبتبوّظ الليكرا والألوان.",
    svg:`<path d="M28 8 L50 46 H6Z"/>${X}` },
  { t:"ممنوع النشّافة", d:"حرارة النشّافة بتبوّظ الليكرا وبتخلّي القطعة تكِشّ.",
    svg:`<rect x="8" y="8" width="40" height="40" rx="3"/><circle cx="28" cy="28" r="13"/>${X}` },
  { t:"نشر على حبل في الضل", d:"انشريها مفرودة بعيد عن الشمس المباشرة عشان اللون يفضل زي ما هو.",
    svg:`<rect x="8" y="8" width="40" height="40" rx="3"/><path d="M28 14 V42"/><path d="M8 20 L20 8 M8 28 L28 8"/>` },
  { t:"مكوة على حرارة هادية", d:"النقطة الواحدة معناها حرارة أقصاها 110°، وبعيد عن الطباعة والأستك.",
    svg:`<path d="M8 42 H48 L44 24 H22 Q10 26 8 42Z"/><path d="M24 24 V17 H44"/><circle cx="30" cy="34" r="2.4" fill="var(--sym)" stroke="none"/>` },
  { t:"ممنوع التنظيف الجاف", d:"مذيبات الدراي كلين مش مناسبة للقطن مع الليكرا.",
    svg:`<circle cx="28" cy="28" r="19"/>${X}` }
];
const sym = (x, cls="") => `<svg class="sym ${cls}" viewBox="0 0 56 56" aria-hidden="true"><g fill="none" stroke="var(--sym)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${x.svg}</g></svg>`;
$("#symbols").innerHTML = SYMBOLS.map((x, i) => `<article class="symbol reveal" style="--i:${i}">${sym(x)}<div><h3>${x.t}</h3><p>${x.d}</p></div></article>`).join("");
$("#tagSyms").innerHTML = SYMBOLS.map(x => sym(x, "sym--mini")).join("");

/* =========================================================
   Social links (hidden automatically when left empty)
   ========================================================= */
const ICONS = {
  whatsapp:`<path d="M4 18.5 5.3 15A7.5 7.5 0 1 1 8.6 18z"/><path d="M9 9.5c.3 2 2 3.8 4.2 4.4"/>`,
  instagram:`<path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4z"/><circle cx="12" cy="13" r="3.4"/>`,
  facebook:`<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M11 19c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5"/>`,
  tiktok:`<path d="M10 17.5a2.5 2.5 0 1 1-2.5-2.5H10V5l8-1.5v10"/><circle cx="15.5" cy="13.5" r="2.5"/>`,
  snapchat:`<path d="M12 3l2.4 5.6 6 .5-4.6 3.9 1.4 5.9L12 15.8 6.8 18.9l1.4-5.9L3.6 9.1l6-.5z"/>`,
  telegram:`<path d="M3 11.5 21 4l-3 16-6-4.5-3 3v-5l9-8-11 6.5z"/>`,
  email:`<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>`
};
const NAMES = { whatsapp:"واتساب", instagram:"انستجرام", facebook:"فيسبوك", tiktok:"تيك توك", snapchat:"سناب شات", telegram:"تليجرام", email:"إيميل" };
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const links = Object.entries(CONFIG).filter(([, v]) => v && v.trim()).map(([k, v]) => ({ k, href: k === "email" && !v.startsWith("mailto:") ? "mailto:" + v : v }));
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</g></svg>`;
$("#social").innerHTML = links.map(({k, href}) => `<a class="soc soc--${k}" href="${esc(href)}" target="_blank" rel="noopener">${k === "whatsapp" || k === "email" ? icon(k) : ""}<span>${NAMES[k]}</span></a>`).join("");
$("#footSocial").innerHTML = links.map(({k, href}) => `<a href="${esc(href)}" target="_blank" rel="noopener">${NAMES[k]}</a>`).join("");
const wa = CONFIG.whatsapp && CONFIG.whatsapp.trim();
if (wa){
  $("#fab").href = wa;
  $("#secretOrder").href = wa + (wa.includes("?") ? "&" : "?") + "text=" + encodeURIComponent("أهلاً، عاوزة أطلب السيكريت بوكس");
} else { $("#fab").remove(); $("#secretOrder").remove(); }

/* Secret box: it stays locked */
const sbox = $("#sbox"), shh = ["ششش… ده سرّ","مش هقول!","السرّ بينك وبينه بس","اطلبيه وافتحيه بنفسك"];
let shhI = 0;
sbox.addEventListener("click", () => {
  sbox.classList.remove("nope"); void sbox.offsetWidth; sbox.classList.add("nope");
  $(".bubble--shh").textContent = shh[++shhI % shh.length];
  hop($(".secret__fox .lu")); burstAt(sbox, 8);
});

$("#year").textContent = new Date().getFullYear();

buildRibbon();
requestAnimationFrame(loop);
}
