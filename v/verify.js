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

const CODE = { women:"W", kids:"K", girls:"G", secret:"S" }[key] || "X";
const certId = `LN-${CODE}${size.replace(/[^0-9A-Z]/gi, "").toUpperCase()}-${Math.floor(start.getTime()/1000).toString(36).toUpperCase()}`;
$("#certId").textContent = certId;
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
  const msg = `أهلاً لونيرا، عندي استفسار عن ضمان قطعة من ${lineName} مقاس ${size}.\nرقم الشهادة: ${certId}\nتاريخ التفعيل: ${fmt(startDay)}\n(هبعتلكم صورة شهادة الضمان وصورة للعيب)`;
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

/* ---- warranty certificate image (saved to the phone as proof of purchase) ---- */
const SECRET = key === "secret";
const P = SECRET
  ? { bg1:"#3a0014", bg2:"#14030a", card:"#2a0916", ink:"#ffe6ef", muted:"#d9a8bb", accent:"#ff8fb3", line:"rgba(255,143,179,.3)", heart:"rgba(255,143,179,.12)" }
  : { bg1:"#ff2a6d", bg2:"#a50036", card:"#ffffff", ink:"#2a0a16", muted:"#7a4a5c", accent:"#dc0050", line:"rgba(220,0,80,.22)", heart:"rgba(255,255,255,.16)" };
const BOW = [new Path2D("M60 40 C40 8 6 4 6 26 C6 48 38 46 60 40 Z"), new Path2D("M60 40 C80 8 114 4 114 26 C114 48 82 46 60 40 Z")];
const HEART_P = new Path2D("M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z");
const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
async function fontsReady(){
  if (!document.fonts) return;
  const want = ["900 50px Cairo", "700 30px Cairo", "96px 'Abril Fatface'", "50px Yellowtail"].map(f => document.fonts.load(f).catch(() => {}));
  await Promise.race([Promise.all(want), new Promise(r => setTimeout(r, 2500))]);
}
async function makeCert(useLogo = true){
  await fontsReady();
  const W = 1080, H = 1440, c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, P.bg1); g.addColorStop(1, P.bg2);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = P.heart;
  for (let yy = 30; yy < H; yy += 90) for (let xx = (yy/90 % 2) * 45 + 20; xx < W; xx += 90){ x.save(); x.translate(xx, yy); x.scale(1.4, 1.4); x.fill(HEART_P); x.restore(); }
  const satin = (horiz) => { const gr = horiz ? x.createLinearGradient(0, 640, 0, 720) : x.createLinearGradient(500, 0, 580, 0);
    ["#ffb3cd","#ffffff","#ffe0ea","#ffffff","#ff9fc0"].forEach((cl, i) => gr.addColorStop(i/4, cl)); x.fillStyle = gr;
    horiz ? x.fillRect(0, 640, W, 80) : x.fillRect(500, 0, 80, H); };
  satin(false); satin(true);
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X+r, Y); x.arcTo(X+w, Y, X+w, Y+h, r); x.arcTo(X+w, Y+h, X, Y+h, r); x.arcTo(X, Y+h, X, Y, r); x.arcTo(X, Y, X+w, Y, r); x.closePath(); };
  x.save(); x.shadowColor = "rgba(40,0,15,.35)"; x.shadowBlur = 50; x.shadowOffsetY = 20;
  rr(80, 150, W-160, H-260, 48); x.fillStyle = P.card; x.fill(); x.restore();
  x.setLineDash([10, 10]); x.lineWidth = 4; x.strokeStyle = P.line; rr(104, 174, W-208, H-308, 34); x.stroke(); x.setLineDash([]);
  // bow on top of the card
  x.save(); x.translate(W/2 - 105, 70); x.scale(1.75, 1.75); x.fillStyle = SECRET ? "#ffd166" : "#dc0050"; BOW.forEach(b => x.fill(b));
  x.beginPath(); x.roundRect ? x.roundRect(50, 30, 20, 20, 6) : x.rect(50, 30, 20, 20); x.fill();
  x.lineWidth = 7; x.lineCap = "round"; x.strokeStyle = x.fillStyle; x.beginPath(); x.moveTo(54, 52); x.bezierCurveTo(44, 66, 36, 72, 28, 76); x.moveTo(66, 52); x.bezierCurveTo(76, 66, 84, 72, 92, 76); x.stroke(); x.restore();
  const text = (t, X, Y, font, color, align = "center", dir = "rtl") => { x.font = font; x.fillStyle = color; x.textAlign = align; x.direction = dir; x.fillText(t, X, Y); };
  const PCT = "\u2066100%\u2069";
  text("Lonéra", W/2, 285, "92px 'Abril Fatface', Georgia, serif", P.accent, "center", "ltr");
  text("شهادة ضمان وأصالة", W/2, 350, "900 44px Cairo, sans-serif", P.ink);
  // seal with check
  const SY = 432;
  x.fillStyle = "#dc0050"; x.beginPath(); x.arc(W/2, SY, 56, 0, Math.PI*2); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(W/2, SY, 38, 0, Math.PI*2); x.fill();
  x.strokeStyle = "#0e9f6e"; x.lineWidth = 9; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(W/2-18, SY+2); x.lineTo(W/2-5, SY+15); x.lineTo(W/2+20, SY-13); x.stroke();
  text("منتج لونيرا أصلي " + PCT, W/2, 548, "900 52px Cairo, sans-serif", P.accent);
  const logo = (useLogo && line) ? await loadImg("../" + line.logo) : null;
  let y = 580;
  if (logo){
    const lh = 118, lw = lh * logo.width / logo.height;
    x.save(); if (SECRET) x.filter = "brightness(0) invert(1)"; x.drawImage(logo, W/2 - lw/2, y, lw, lh); x.restore(); y += lh + 62;
  } else y += 60;
  const rows = [
    ["الكولكشن", line ? line.ar : key],
    ["المقاس", size],
    ["تاريخ التفعيل", fmt(startDay)],
    ["ضمان عيوب التصنيع (30 يوم)", "لحد " + fmt(manufEnd)],
    ["ضمان عيوب الخامة (6 شهور)", "لحد " + fmt(matEnd)],
    ["رقم الشهادة", certId],
  ];
  rows.forEach(([k, v], i) => {
    const yy = y + i * 66;
    text(k, W - 150, yy, "700 30px Cairo, sans-serif", P.muted, "right");
    const isId = k === "رقم الشهادة";
    text(v, 150, yy, (isId ? "900 34px" : "800 32px") + " Cairo, sans-serif", isId ? P.accent : P.ink, "left", isId || /^[A-Z0-9-]+$/i.test(v) ? "ltr" : "rtl");
    if (i < rows.length - 1){ x.strokeStyle = P.line; x.lineWidth = 2; x.setLineDash([6, 8]); x.beginPath(); x.moveTo(150, yy + 26); x.lineTo(W - 150, yy + 26); x.stroke(); x.setLineDash([]); }
  });
  y += (rows.length - 1) * 66 + 70;
  text("الضمان ساري مع الالتزام بإرشادات الغسيل", W/2, y, "700 27px Cairo, sans-serif", P.muted);
  // made in egypt pill
  x.font = "900 27px Cairo, sans-serif"; const pill = "صناعة مصرية " + PCT, pw = x.measureText(pill).width + 50;
  rr(W/2 - pw/2, y + 22, pw, 48, 24); x.fillStyle = "#ffd166"; x.fill();
  text(pill, W/2, y + 56, "900 27px Cairo, sans-serif", "#3a0014");
  text("lonera-egypt.vercel.app/v/" + slug, W/2, y + 112, "600 22px Cairo, sans-serif", P.muted, "center", "ltr");
  x.save(); x.shadowColor = "rgba(90,0,32,.75)"; x.shadowBlur = 10;
  text("Wrapped in love", W/2, H - 40, "52px Yellowtail, cursive", "#ffffff", "center", "ltr");
  x.restore();
  return new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error("toBlob")), "image/png"); } catch(err){ rej(err); } });
}
const saveBtn = $("#saveBtn"), modal = $("#certModal"), certImg = $("#certImg"), certDl = $("#certDl");
let certFile = null, certUrl = null;
const canShareFiles = f => { try { return !!(navigator.canShare && navigator.canShare({ files: [f] })); } catch(e){ return false; } };
saveBtn.addEventListener("click", async () => {
  saveBtn.disabled = true; $("#saveTxt").textContent = "بنجهّز الشهادة…";
  try {
    let blob; try { blob = await makeCert(true); } catch(err){ blob = await makeCert(false); }
    const name = `Lonera-Warranty-${certId}.png`;
    certFile = new File([blob], name, { type: "image/png" });
    if (certUrl) URL.revokeObjectURL(certUrl);
    certUrl = URL.createObjectURL(blob);
    certImg.src = certUrl; certDl.href = certUrl; certDl.download = name;
    certDl.textContent = canShareFiles(certFile) ? "احفظي الصورة على الموبايل" : "تحميل الصورة";
    modal.hidden = false; $("#certClose").focus();
    saveBtn.disabled = false; $("#saveTxt").textContent = "احفظي شهادة الضمان على موبايلك";
  } catch(err){
    saveBtn.disabled = false; $("#saveTxt").textContent = "حصلت مشكلة، جرّبي تاني";
    setTimeout(() => { $("#saveTxt").textContent = "احفظي شهادة الضمان على موبايلك"; }, 2500);
  }
});
certDl.addEventListener("click", async e => {
  if (certFile && canShareFiles(certFile)){
    e.preventDefault();
    try { await navigator.share({ files: [certFile], title: "شهادة ضمان لونيرا" }); } catch(err){ if (err && err.name !== "AbortError") window.open(certUrl, "_blank"); }
  }
});
const closeModal = () => { modal.hidden = true; saveBtn.focus(); };
$("#certClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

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
