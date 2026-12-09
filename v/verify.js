/* Lonéra warranty page: activation date, countdown, WhatsApp claim, mascot, hearts.
   Product data (line + size) is baked into each page's <body data-*>; links come from ../config.js */
{
const $ = (s, r=document) => r.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const body = document.body, key = body.dataset.line, size = body.dataset.size, slug = body.dataset.slug;
const line = (typeof LINES !== "undefined" && LINES[key]) || null;
const DAY = 864e5, MANUF_DAYS = 30, MATERIAL_MONTHS = 6;

/* ---- activation date: saved on this phone the first time the code is scanned ---- */
let start = null;
try {
  const saved = localStorage.getItem("lonera_w_" + slug);
  if (saved && !isNaN(+saved)) start = new Date(+saved);
  else { start = new Date(); localStorage.setItem("lonera_w_" + slug, String(start.getTime())); }
} catch(e){ start = new Date(); }
const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
const manufEnd = new Date(startDay.getTime() + MANUF_DAYS * DAY);
const matEnd = new Date(startDay); matEnd.setMonth(matEnd.getMonth() + MATERIAL_MONTHS);
const today = new Date(); const today0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
const left = Math.max(0, Math.round((manufEnd - today0) / DAY));
const fmt = d => new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day:"numeric", month:"long", year:"numeric" }).format(d);

$("#dStart").textContent = fmt(startDay);
$("#dEnd").textContent = fmt(manufEnd);
$("#dMat").textContent = fmt(matEnd);
$("#daysLeft").textContent = left;
const ring = $("#ringFg"), C = 2 * Math.PI * 44;
ring.style.strokeDasharray = C;
ring.style.strokeDashoffset = C;
requestAnimationFrame(() => requestAnimationFrame(() => { ring.style.strokeDashoffset = C * (1 - left / MANUF_DAYS); }));
if (left === 0){
  $("#act").classList.add("expired");
  $("#actTitle").textContent = "انتهت مدة ضمان عيوب التصنيع";
  $("#actBadge").textContent = "ضمان التصنيع انتهى";
}
if (today0 > matEnd) $("#matUntil").textContent = "انتهت مدة ضمان عيوب الخامة";

/* ---- WhatsApp claim + socials (from ../config.js) ---- */
const cfg = (typeof CONFIG !== "undefined") ? CONFIG : {};
const wa = (cfg.whatsapp || "").trim();
const claim = $("#claimBtn");
if (wa){
  const lineName = line ? line.ar : key;
  const msg = `أهلاً لونيرا، عندي استفسار عن ضمان قطعة من ${lineName} مقاس ${size}.\nتاريخ التفعيل: ${fmt(startDay)}\n(هبعتلكم صورة للعيب)`;
  claim.href = wa + (wa.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(msg);
} else claim.remove();
const NAMES = { whatsapp:"واتساب", instagram:"انستجرام", facebook:"فيسبوك", tiktok:"تيك توك", snapchat:"سناب شات", telegram:"تليجرام", email:"إيميل" };
const soc = $("#vfSocial");
Object.entries(cfg).forEach(([k, v]) => {
  if (!v || !v.trim() || !NAMES[k]) return;
  const a = document.createElement("a");
  a.href = k === "email" && !v.startsWith("mailto:") ? "mailto:" + v : v;
  a.target = "_blank"; a.rel = "noopener"; a.textContent = NAMES[k];
  soc.appendChild(a);
});

/* ---- mascot ---- */
if (typeof lunie === "function"){
  const slot = $("#prodLu"); slot.innerHTML = lunie(key);
  const svg = slot.firstElementChild;
  if (!RM) (function blink(){ svg.classList.add("blink"); setTimeout(() => svg.classList.remove("blink"), 150); setTimeout(blink, 2200 + Math.random()*2200); })();
}
$("#year").textContent = new Date().getFullYear();

/* ---- a small burst of hearts when the seal lands ---- */
if (!RM){
  const cv = $("#fx"), ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  const HEART = new Path2D("M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z");
  const COLORS = key === "secret" ? ["#ffd166","#ff8fb3","#fff1c4","#ff5c93"] : ["#dc0050","#ff5c93","#ffb3cd","#ffd166"];
  let parts = [], last = 0;
  const size = () => { cv.width = innerWidth*dpr; cv.height = innerHeight*dpr; };
  size(); addEventListener("resize", size);
  setTimeout(() => {
    const r = $(".stamp").getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
    for (let i = 0; i < 26; i++){
      const a = Math.random()*Math.PI*2, v = 2.5 + Math.random()*4.5;
      parts.push({x:cx, y:cy, vx:Math.cos(a)*v, vy:Math.sin(a)*v - 2.5, s:.5 + Math.random()*.8, r:Math.random()*6, vr:(Math.random()-.5)*.2, c:COLORS[i % COLORS.length], life:1});
    }
    requestAnimationFrame(tick);
  }, 820);
  function tick(t){
    const dt = last ? Math.min(3, (t - last)/16.667) : 1; last = t;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(p => p.life > 0);
    for (const p of parts){
      p.x += p.vx*dt; p.y += p.vy*dt; p.vy += .18*dt; p.r += p.vr*dt; p.life -= .02*dt;
      const c = Math.cos(p.r)*p.s*dpr, s = Math.sin(p.r)*p.s*dpr;
      ctx.setTransform(c, s, -s, c, p.x*dpr, p.y*dpr); ctx.translate(-12, -12);
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.fill(HEART);
    }
    if (parts.length) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
  }
}
}
