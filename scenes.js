/* Episode scenes for Bonnie's world.
   Every piece carries a scene from its episode: same friend, new pose and props each time.
   Needs lunies.js and bonnie.js loaded first (lunie, friend, eye, FRIENDS). */

const BOW_DEFS = `<symbol id="bow" viewBox="0 0 120 80">
  <path d="M60 40 C40 8 6 4 6 26 C6 48 38 46 60 40 Z" fill="currentColor"/>
  <path d="M60 40 C80 8 114 4 114 26 C114 48 82 46 60 40 Z" fill="currentColor"/>
  <rect x="50" y="30" width="20" height="20" rx="6" fill="currentColor"/>
  <path d="M54 52 C44 66 36 72 28 76 M66 52 C76 66 84 72 92 76" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/></symbol>`;

const INK = "#2a0a16";

/* pose(name, o) → the friend's svg with:
   o.eyes  "open" | "sleep" | "happy" | "sparkle"
   o.look  [dx, dy] pupils shift (open/sparkle only)
   o.mouth "smile" | "o" | "open" | "sleep" | "keep"
   o.arms  "down" | "hug" | "wave" | "up" | "none"
   o.behind / o.front  extra svg in the friend's own coordinates (viewBox 0 -32 200 232)
   o.at   [x, y, width] placement inside the scene */
function pose(name, o = {}) {
  const k = FRIENDS[name];
  let s = friend(name);
  // drop the floor shadow and the site-only open mouth
  s = s.replace(/<ellipse class="lu-shadow"[^>]*\/>/, "").replace(/<path class="lu-open"[^>]*\/>/, "");
  const eyesNow = eye(72, k.iris) + eye(128, k.iris);
  const lid = (d) => `<path d="${d}" fill="none" stroke="${name === "pingo" ? INK : INK}" stroke-width="5" stroke-linecap="round"/>`;
  if (o.eyes === "sleep") s = s.replace(eyesNow, lid("M58 120 q14 11 28 0") + lid("M114 120 q14 11 28 0"));
  if (o.eyes === "happy") s = s.replace(eyesNow, lid("M58 124 q14 -15 28 0") + lid("M114 124 q14 -15 28 0"));
  if (o.look) s = s.split('<g class="pupil">').join(`<g class="pupil" transform="translate(${o.look[0]} ${o.look[1]})">`);
  if (o.eyes === "sparkle") s = s.replace(eyesNow, eyesNow +
    [[60, 104], [140, 104]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.5)" d="M0 -12 C1 -3 3 -1 12 0 C3 1 1 3 0 12 C-1 3 -3 1 -12 0 C-3 -1 -1 -3 0 -12Z" fill="#fff"/>`).join(""));
  const mouthCol = name === "tota" ? "#ffd6e4" : name === "baskota" ? "#5a3214" : INK;
  const mouths = {
    o: `<ellipse cx="100" cy="152" rx="6" ry="7" fill="#a30040" stroke="${mouthCol}" stroke-width="2.4"/>`,
    open: `<path d="M89 146 q11 18 22 0z" fill="#a30040" stroke="${mouthCol}" stroke-width="2.4" stroke-linejoin="round"/>`,
    sleep: `<path d="M94 152 q6 -5 12 0" fill="none" stroke="${mouthCol}" stroke-width="3" stroke-linecap="round"/>`
  };
  if (mouths[o.mouth]) s = s.replace(/<path class="lu-mouth"[^>]*\/>/, mouths[o.mouth]);
  // arms
  if (o.arms && o.arms !== "down") s = s.replace(/<ellipse (class="arm-r" )?cx="(30|170)" cy="150"[^>]*\/>/g, "");
  const arm = (cx, cy, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="11" ry="15" transform="rotate(${rot} ${cx} ${cy})" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>`;
  let armsFront = "", armsBack = "";
  if (o.arms === "hug") armsFront = arm(76, 160, -62) + arm(124, 160, 62);
  if (o.arms === "wave") armsBack = arm(30, 150, 0) + arm(176, 104, 30);
  if (o.arms === "up") armsBack = arm(26, 104, -30) + arm(174, 104, 30);
  s = s.replace('<g class="lu-bod">', '<g class="lu-bod">' + (o.behind || "") + armsBack);
  const end = s.lastIndexOf("</g>");
  s = s.slice(0, end) + (o.inFront || "") + armsFront + (o.front || "") + s.slice(end);
  const [x, y, w] = o.at || [270, 240, 460];
  return `<g class="fr">` + s.replace(/^\s*<svg [^>]*>/, `<svg x="${x}" y="${y}" width="${w}" height="${w * 232 / 200}" viewBox="0 -32 200 232" overflow="visible">`) + `</g>`;
}

/* the lost little star: mood "cry" | "happy" | "sleep" */
function starFace(cx, cy, r, mood = "happy", rot = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .5 : r;
    pts.push((cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1));
  }
  const u = r / 40;
  const eyes = mood === "sleep"
    ? `<path d="M${cx - 13 * u} ${cy + 2 * u} q5 ${5 * u} ${10 * u} 0 M${cx + 3 * u} ${cy + 2 * u} q5 ${5 * u} ${10 * u} 0" stroke="${INK}" stroke-width="${2.6 * u}" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="${cx - 8 * u}" cy="${cy + 2 * u}" rx="${3.6 * u}" ry="${4.6 * u}" fill="${INK}"/><ellipse cx="${cx + 8 * u}" cy="${cy + 2 * u}" rx="${3.6 * u}" ry="${4.6 * u}" fill="${INK}"/>
       <circle cx="${cx - 9 * u}" cy="${cy}" r="${1.4 * u}" fill="#fff"/><circle cx="${cx + 7 * u}" cy="${cy}" r="${1.4 * u}" fill="#fff"/>`;
  const mouth = mood === "cry"
    ? `<path d="M${cx - 5 * u} ${cy + 14 * u} q${5 * u} ${-5 * u} ${10 * u} 0" stroke="${INK}" stroke-width="${2.4 * u}" fill="none" stroke-linecap="round"/>
       <path d="M${cx - 12 * u} ${cy + 8 * u} q${-3 * u} ${6 * u} 0 ${9 * u} q${3 * u} ${-3 * u} 0 ${-9 * u}z" fill="#7fd0ff"/>`
    : `<path d="M${cx - 5 * u} ${cy + 11 * u} q${5 * u} ${6 * u} ${10 * u} 0" stroke="${INK}" stroke-width="${2.4 * u}" fill="none" stroke-linecap="round"/>`;
  return `<g transform="rotate(${rot} ${cx} ${cy})">
    <polygon points="${pts.join(" ")}" fill="#ffd166" stroke="#ffd166" stroke-width="${10 * u}" stroke-linejoin="round"/>
    <polygon points="${pts.join(" ")}" fill="#ffd166" stroke="#e6a800" stroke-width="${3 * u}" stroke-linejoin="round"/>
    <ellipse cx="${cx - 14 * u}" cy="${cy + 9 * u}" rx="${4.5 * u}" ry="${2.6 * u}" fill="#ff8fb1" opacity=".7"/><ellipse cx="${cx + 14 * u}" cy="${cy + 9 * u}" rx="${4.5 * u}" ry="${2.6 * u}" fill="#ff8fb1" opacity=".7"/>
    ${eyes}${mouth}</g>`;
}

const twinkle = (x, y, r, c = "#fff", o = 1) =>
  `<path transform="translate(${x} ${y}) scale(${r / 12})" d="M0 -12 C1 -3 3 -1 12 0 C3 1 1 3 0 12 C-1 3 -3 1 -12 0 C-3 -1 -1 -3 0 -12Z" fill="${c}" opacity="${o}"/>`;
const cloud = (x, y, w, c = "#f4f0ff", line = "#c9bfee") => {
  const s = w / 300;
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M30 120 C0 120 0 72 36 70 C34 30 90 18 112 50 C126 10 196 10 204 58 C246 40 290 70 268 104 C290 112 284 140 258 140 L40 140 C20 140 14 122 30 120Z" fill="${c}" stroke="${line}" stroke-width="8" stroke-linejoin="round"/>`;
};
const zzz = (x, y, s = 1, c = "#fff") => `<g fill="${c}" font-family="Marhey" font-weight="700"><text x="${x}" y="${y}" font-size="${44 * s}">z</text><text x="${x + 34 * s}" y="${y - 36 * s}" font-size="${58 * s}">z</text><text x="${x + 78 * s}" y="${y - 84 * s}" font-size="${74 * s}">Z</text></g>`;

/* Each fabric colour gets its own palette, so the scene's elements sit well on that piece.
   moon / star / glow / cloud / line / soft / text */
const PAL = {
  bonnie:  { moon:"#ffd166", moonE:"#e8a93a", tw:["#a99cf2","#ffc24a","#ff9cbc"], cloud:"#ece8ff", cloudE:"#b6aaf0", soft:"#e4defc", ink:"#8b7be0", tree:["#7cc7a4","#5fb38f","#94d6b6"], trunk:"#b08060" },
  pingo:   { moon:"#ffe9a6", moonE:"#f2c75c", tw:["#ffffff","#ffd166","#a9b4ff"], cloud:"#eeeefe", cloudE:"#9aa0d8", soft:"#34365a", ink:"#d8dbff", edge:"#7d84c4" },
  fulla:   { moon:"#fff5cf", moonE:"#e6a800", tw:["#ffffff","#b04ad6","#ffd166"], cloud:"#fff4f6", cloudE:"#d68b9b", soft:"#f6d6dc", ink:"#9b3a88" },
  tota:    { moon:"#ffe7a0", moonE:"#f0c04a", tw:["#ffd166","#ffc2d4","#ffffff"], cloud:"#ffe3ec", cloudE:"#ff9cbc", soft:"#8e2340", ink:"#ffd166", edge:"#ff9cbc" },
  baskota: { moon:"#fff6d8", moonE:"#c29d6e", tw:["#8a4b1e","#ffffff","#d98a4a"], cloud:"#fffaf0", cloudE:"#c9a77e", soft:"#f2e4d0", ink:"#8a4b1e" },
  dido:    { moon:"#fff8d0", moonE:"#d9ae3c", tw:["#1f8a5c","#ffffff","#ffc24a"], cloud:"#f2fff8", cloudE:"#6fbf98", soft:"#d6f0e2", ink:"#1f8a5c", tree:["#2f8a63","#3fa176","#56b98b"], trunk:"#8a5a3a" }
};

/* Transparent stage: no frame and no title, just the scene's pieces around the friend.
   Friends whose body is the same colour as their fabric get a soft outline so they still read. */
function stage(name, inner) {
  const e = PAL[name].edge;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>${BOW_DEFS}
    <filter id="edge-${name}" x="-10%" y="-10%" width="120%" height="120%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/>
      <feFlood flood-color="${e || "#000"}"/><feComposite in2="d" operator="in" result="o"/>
      <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>${inner}</svg>`;
}
const edged = (name, svg) => PAL[name].edge ? `<g filter="url(#edge-${name})">${svg}</g>` : svg;

let MOON_N = 0;
function moon(x, y, r, P) {
  const id = "moon" + (MOON_N++);
  return `<mask id="${id}"><rect width="1000" height="1000" fill="#fff"/><circle cx="${x + r * .5}" cy="${y - r * .28}" r="${r * .86}" fill="#000"/></mask>
    <g mask="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${P.moon}" stroke="${P.moonE}" stroke-width="6"/></g>`;
}
const sparkles = (P, spots) => spots.map(([x, y, r], i) => twinkle(x, y, r, P.tw[i % P.tw.length])).join("");
const dots = (P, spots) => spots.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${P.tw[(i + 1) % P.tw.length]}"/>`).join("");
const puff = (x, y, w, P) => cloud(x, y, w, P.cloud, P.cloudE);
const ground = (P, cx = 500, w = 300) => `<ellipse cx="${cx}" cy="842" rx="${w}" ry="34" fill="${P.soft}"/>`;

/* ===== Episode 1 · بُم في الليل : a night in Cotton Valley ===== */
const EP01 = (() => {
  const P = PAL;
  return {
    bonnie: { phrase: "أنا بوني… يلا نجرّب!", svg: stage("bonnie",
      moon(760, 210, 88, P.bonnie) +
      sparkles(P.bonnie, [[180, 220, 30], [880, 400, 22], [130, 520, 18], [600, 110, 16], [300, 120, 12], [850, 640, 14]]) +
      dots(P.bonnie, [[240, 330, 7], [820, 520, 6], [700, 330, 5]]) +
      ground(P.bonnie) +
      pose("bonnie", { look: [0, 5], arms: "hug", at: [230, 230, 540], inFront: starFace(100, 174, 28, "cry", -8) })) },

    pingo: { phrase: "بينجو جه!", svg: stage("pingo",
      moon(230, 200, 72, P.pingo) +
      sparkles(P.pingo, [[800, 170, 26], [880, 380, 16], [120, 430, 18], [560, 90, 14], [700, 300, 10]]) +
      `<text x="700" y="250" font-family="Marhey" font-weight="700" font-size="120" fill="${P.pingo.ink}" transform="rotate(14 700 250)">؟</text>` +
      edged("pingo", pose("pingo", { look: [-4, -2], arms: "none", at: [265, 230, 470] })) +
      puff(140, 560, 720, P.pingo) + puff(700, 690, 220, P.pingo)) },

    fulla: { phrase: "فُلّة بتحلم", svg: stage("fulla",
      moon(220, 230, 66, P.fulla) + zzz(690, 360, 1.1, P.fulla.ink) +
      sparkles(P.fulla, [[860, 520, 22], [150, 560, 18], [400, 90, 14], [880, 180, 14]]) +
      puff(110, 690, 300, P.fulla) + puff(620, 700, 300, P.fulla) +
      pose("fulla", { eyes: "sleep", mouth: "sleep", at: [240, 250, 520], front: starFace(100, -8, 22, "sleep", 10) })) },

    dido: { phrase: "ديدو شاف حاجة", svg: stage("dido",
      moon(800, 190, 64, P.dido) +
      sparkles(P.dido, [[620, 120, 20], [900, 420, 16], [560, 260, 12], [120, 140, 14]]) +
      `<g><circle cx="290" cy="330" r="160" fill="${P.dido.tree[0]}"/><circle cx="200" cy="410" r="110" fill="${P.dido.tree[1]}"/><circle cx="380" cy="270" r="100" fill="${P.dido.tree[2]}"/>
         <circle cx="250" cy="300" r="10" fill="#ff8fb1"/><circle cx="340" cy="400" r="9" fill="#ffc24a"/><circle cx="180" cy="390" r="8" fill="#fff"/></g>` +
      ground(P.dido, 470, 330) +
      pose("dido", { eyes: "sparkle", look: [-4, 0], mouth: "o", arms: "none", at: [300, 290, 480] }) +
      `<path d="M300 470 C296 600 290 700 282 838 H378 C366 700 360 600 356 470Z" fill="${P.dido.trunk}" stroke="#5e3a22" stroke-width="8" stroke-linejoin="round"/>
       <path d="M318 560 q12 20 0 40 M340 680 q-10 18 0 34" stroke="#5e3a22" stroke-width="5" fill="none" stroke-linecap="round"/>
       <ellipse cx="372" cy="600" rx="24" ry="17" fill="${FRIENDS.dido.b}" stroke="${FRIENDS.dido.s}" stroke-width="6"/>`) },

    tota: { phrase: "توتة صحيت كمان!", svg: stage("tota",
      `<circle cx="680" cy="280" r="130" fill="${P.tota.ink}" opacity=".14"/><circle cx="680" cy="280" r="86" fill="${P.tota.ink}" opacity=".18"/>` +
      starFace(680, 280, 66, "happy", 8) +
      `<path d="M170 640 C120 430 420 250 570 350" fill="none" stroke="${P.tota.ink}" stroke-width="8" stroke-dasharray="4 24" stroke-linecap="round"/>` +
      sparkles(P.tota, [[570, 350, 16], [180, 560, 12], [880, 520, 18], [860, 150, 14], [480, 140, 12], [140, 240, 16]]) +
      edged("tota", pose("tota", { eyes: "happy", mouth: "open", arms: "up", at: [170, 330, 440],
        behind: `<g opacity=".9"><path d="M70 80 C20 10 -40 30 -20 80 C-8 112 40 110 70 96Z" fill="#fff1f5" stroke="#ff9cbc" stroke-width="4"/>
          <path d="M130 80 C180 10 240 30 220 80 C208 112 160 110 130 96Z" fill="#fff1f5" stroke="#ff9cbc" stroke-width="4"/></g>` }))) },

    baskota: { phrase: "بسكوتة لسه نايم", svg: stage("baskota",
      moon(780, 220, 70, P.baskota) + zzz(640, 420, 1.1, P.baskota.ink) +
      sparkles(P.baskota, [[160, 200, 24], [900, 480, 16], [420, 110, 14], [120, 520, 14]]) +
      ground(P.baskota) +
      pose("baskota", { eyes: "sleep", mouth: "sleep", arms: "hug", at: [225, 245, 530],
        inFront: `<g transform="rotate(-6 100 168)"><rect x="40" y="140" width="120" height="62" rx="26" fill="#cfe6ff" stroke="#8fb8e6" stroke-width="4"/>
          <path d="M52 152 h96 M52 190 h96" stroke="#8fb8e6" stroke-width="3" stroke-dasharray="6 6"/>
          <g transform="translate(100 170)"><path d="M0 9 C-7 4 -11 0 -10 -4 C-9 -8 -3 -9 0 -4 C3 -9 9 -8 10 -4 C11 0 7 4 0 9Z" fill="#ff8fb1"/></g></g>`,
        front: `<path d="M40 64 C54 18 128 4 158 52 C140 52 70 60 40 64Z" fill="#8fb8e6" stroke="#5f8fc4" stroke-width="4" stroke-linejoin="round"/><circle cx="164" cy="50" r="11" fill="#fff"/>` })) }
  };
})();

/* ================= Automatic scenes for episodes 2–100 =================
   Each scene is built from the episode text: the season gives the setting,
   the friend's line gives the pose and the things they hold.
   Colours follow the fabric of the piece (TONE below). Needs EP_DATA (episodes.js). */

const FR = ["bonnie", "pingo", "fulla", "tota", "baskota", "dido"];
const TONE = {   // a, b: main accents · c: warm light · soft: ground · line: outlines · leaf · snow · ink: zzz/notes
  bonnie:  { a:"#ff8fb4", b:"#9d8cf0", c:"#ffd166", soft:"#efe9ff", line:"#8b7be0", leaf:"#7cc7a4", snow:"#8fc3ea", ink:"#8b7be0", dark:false },
  pingo:   { a:"#ffd166", b:"#8fa8ff", c:"#ffffff", soft:"#2e3152", line:"#c9d0ff", leaf:"#6fd3a6", snow:"#ffffff", ink:"#d8dbff", dark:true },
  fulla:   { a:"#ffffff", b:"#b04ad6", c:"#ffd166", soft:"#f6d6dc", line:"#a8476f", leaf:"#7fbf94", snow:"#ffffff", ink:"#9b3a88", dark:false },
  tota:    { a:"#ffd166", b:"#ffb3c8", c:"#fff4e6", soft:"#8e2340", line:"#ffc7d6", leaf:"#9ad6a8", snow:"#ffffff", ink:"#ffd166", dark:true },
  baskota: { a:"#e0894a", b:"#8a4b1e", c:"#fffaf0", soft:"#f2e4d0", line:"#8a4b1e", leaf:"#8fb35e", snow:"#ffffff", ink:"#8a4b1e", dark:false },
  dido:    { a:"#ffffff", b:"#1f8a5c", c:"#ffc24a", soft:"#d6f0e2", line:"#1f8a5c", leaf:"#2f8a63", snow:"#ffffff", ink:"#1f8a5c", dark:false }
};

function rng(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const G = (cls, svg) => `<g class="${cls}">${svg}</g>`;   // animation hooks for the episode page
const heartPath = "M0 9 C-7 4 -11 0 -10 -4 C-9 -8 -3 -9 0 -4 C3 -9 9 -8 10 -4 C11 0 7 4 0 9Z";

/* ---------- setting elements (scene coordinates, s = scale) ---------- */
const EL = {
  moon: (x, y, s, C) => moon(x, y, 70 * s, { moon: "#fff3b0", moonE: C.dark ? "#f2cf5c" : "#e6b23c" }),
  sun: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length: 10}, (_, i) => `<path d="M0 -92 L10 -70 L-10 -70Z" fill="#ffc24a" transform="rotate(${i * 36})"/>`).join("")}<circle r="58" fill="#ffd166" stroke="#f0a92e" stroke-width="6"/></g>`,
  twinkles: (x, y, s, C, r) => [0, 1, 2].map(i => twinkle(x + (r() - .5) * 160, y + (r() - .5) * 120, (10 + r() * 16) * s, [C.c, C.a, C.b][i])).join(""),
  cloud: (x, y, s, C) => cloud(x - 150 * s, y - 70 * s, 300 * s, C.dark ? "#f2f0ff" : "#ffffff", C.line),
  cotton: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fffdf8" stroke="${C.line}" stroke-width="5">${[[-34, 8, 26], [0, -8, 32], [34, 6, 26], [0, 20, 22]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join("")}</g>`,
  tree: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 40 C-14 90 -16 130 -18 170 H18 C16 130 14 90 12 40Z" fill="#9a6a44" stroke="#5e3a22" stroke-width="6"/>
     <circle cx="0" cy="-10" r="80" fill="${C.leaf}"/><circle cx="-56" cy="30" r="54" fill="${C.leaf}" opacity=".85"/><circle cx="56" cy="26" r="52" fill="${C.leaf}" opacity=".9"/><circle cx="-20" cy="-30" r="8" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}"/><circle cx="30" cy="10" r="7" fill="${C.c}"/></g>`,
  pine: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="90" width="20" height="40" fill="#8a5a3a"/><path d="M0 -90 L60 0 H30 L76 60 H40 L90 110 H-90 L-40 60 H-76 L-30 0 H-60Z" fill="${C.leaf}" stroke="${C.dark ? "#d6f5e3" : "#1d6b4a"}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -90 L24 -54 C10 -48 -10 -48 -24 -54Z" fill="${C.snow}"/></g>`,
  mushroom: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 C-24 30 -20 54 -16 60 H16 C20 54 24 30 22 0Z" fill="#fff4e6" stroke="${C.line}" stroke-width="5"/><path d="M-70 4 C-70 -60 70 -60 70 4Z" fill="${C.a === "#ffffff" ? "#ff6f8f" : C.a}" stroke="${C.line}" stroke-width="5"/><circle cx="-30" cy="-22" r="10" fill="#fff"/><circle cx="18" cy="-34" r="8" fill="#fff"/><circle cx="40" cy="-12" r="7" fill="#fff"/></g>`,
  fireflies: (x, y, s, C, r) => [0, 1, 2, 3].map(() => { const a = x + (r() - .5) * 200, b = y + (r() - .5) * 140; return `<circle cx="${a}" cy="${b}" r="${18 * s}" fill="#fff6a0" opacity=".35"/><circle cx="${a}" cy="${b}" r="${7 * s}" fill="#fff6a0"/>`; }).join(""),
  leafs: (x, y, s, C, r) => [0, 1, 2].map(i => `<path transform="translate(${x + (r() - .5) * 180} ${y + (r() - .5) * 120}) rotate(${r() * 360}) scale(${s})" d="M0 -26 C18 -14 18 14 0 26 C-18 14 -18 -14 0 -26Z M0 -22 V22" fill="${i % 2 ? C.leaf : C.c}" stroke="${C.line}" stroke-width="3"/>`).join(""),
  wave: (x, y, s, C) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-160 20 C-120 -30 -80 -30 -60 0 C-70 -24 -40 -40 -20 -20 C0 10 40 10 60 -10 C80 -30 120 -20 160 20 Z" fill="${C.dark ? "#6fb8ff" : "#9fd4f2"}" stroke="${C.dark ? "#d6ecff" : "#3f8fc4"}" stroke-width="6" stroke-linejoin="round"/>`,
  boat: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 20 H80 L56 62 H-56Z" fill="${C.b}" stroke="${C.line}" stroke-width="6" stroke-linejoin="round"/><path d="M0 18 V-90" stroke="#8a5a3a" stroke-width="7"/><path d="M6 -84 L66 6 H6Z" fill="${C.c}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><path d="M6 -40 H38" stroke="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke-width="8"/></g>`,
  palm: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 120 C6 60 10 10 0 -40" stroke="#a8743f" stroke-width="18" fill="none" stroke-linecap="round"/>${[-150, -100, -60, -20, 30].map(a => `<path d="M0 -40 C30 -70 70 -60 96 -30 C60 -46 30 -40 0 -40Z" fill="${C.leaf}" stroke="${C.dark ? "#d6f5e3" : "#1d6b4a"}" stroke-width="4" transform="rotate(${a + 90})"/>`).join("")}</g>`,
  rainbow: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round">${["#ff8fa3", "#ffc24a", "#8fdcb0", "#8fb8ff"].map((c, i) => `<path d="M${-110 + i * 18} 0 A${110 - i * 18} ${110 - i * 18} 0 0 1 ${110 - i * 18} 0" stroke="${c}" stroke-width="18"/>`).join("")}</g>`,
  drops: (x, y, s, C, r) => [0, 1, 2, 3].map(() => `<path transform="translate(${x + (r() - .5) * 200} ${y + (r() - .5) * 120}) scale(${s})" d="M0 -18 C10 -4 14 6 0 14 C-14 6 -10 -4 0 -18Z" fill="${C.dark ? "#9fd0ff" : "#6fb3e6"}"/>`).join(""),
  cloudhouse: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})">${cloud(-130, 10, 260, C.dark ? "#f2f0ff" : "#ffffff", C.line)}<rect x="-40" y="-40" width="80" height="64" rx="8" fill="${C.c}" stroke="${C.line}" stroke-width="5"/><path d="M-54 -36 L0 -84 L54 -36Z" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><rect x="-12" y="-20" width="24" height="24" rx="5" fill="#9fd4f2" stroke="${C.line}" stroke-width="4"/></g>`,
  cupcake: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 0 L-34 60 H34 L44 0Z" fill="${C.b}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><path d="M-18 4 L-14 56 M0 4 V56 M18 4 L14 56" stroke="#fff" stroke-width="4" opacity=".5"/><path d="M-52 4 C-60 -30 -20 -40 -10 -50 C0 -70 30 -60 30 -40 C56 -40 60 -6 52 4Z" fill="${C.a === "#ffffff" ? "#ffd6e4" : "#ffd6e4"}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><circle cx="6" cy="-62" r="12" fill="#e0204f"/></g>`,
  candy: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-20)"><path d="M-40 0 L-70 -22 V22Z M40 0 L70 -22 V22Z" fill="${C.b}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><ellipse rx="42" ry="30" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke="${C.line}" stroke-width="5"/><path d="M-20 -26 L0 26 M6 -28 L24 22" stroke="#fff" stroke-width="6" opacity=".7"/></g>`,
  lollipop: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40 V150" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/><circle r="52" fill="${C.c}" stroke="${C.line}" stroke-width="5"/><path d="M0 0 C0 -20 26 -20 26 0 C26 30 -34 30 -34 0 C-34 -42 40 -42 40 0" fill="none" stroke="${C.a === "#ffffff" ? "#ff6f9f" : C.a}" stroke-width="10" stroke-linecap="round"/></g>`,
  bunting: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-320 0 Q0 80 320 0" fill="none" stroke="${C.line}" stroke-width="5"/>${[-260, -170, -80, 10, 100, 190, 270].map((a, i) => { const b = 0 + 80 * (1 - Math.pow(a / 320, 2)) * .5; return `<path d="M${a - 26} ${b} L${a + 26} ${b + 4} L${a} ${b + 56}Z" fill="${[C.a === "#ffffff" ? "#ff8fb1" : C.a, C.b, C.c][i % 3]}" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>`; }).join("")}</g>`,
  confetti: (x, y, s, C, r) => Array.from({length: 9}, (_, i) => `<rect x="${x + (r() - .5) * 260}" y="${y + (r() - .5) * 200}" width="${14 * s}" height="${24 * s}" rx="4" fill="${[C.a === "#ffffff" ? "#ff8fb1" : C.a, C.b, C.c, C.leaf][i % 4]}" transform="rotate(${r() * 180} ${x} ${y})"/>`).join(""),
  bubbles: (x, y, s, C, r) => [0, 1, 2, 3].map(() => { const a = x + (r() - .5) * 180, b = y + (r() - .5) * 220, rr = (12 + r() * 24) * s; return `<circle cx="${a}" cy="${b}" r="${rr}" fill="#ffffff" fill-opacity=".25" stroke="${C.dark ? "#d6ecff" : "#5fa8d6"}" stroke-width="4"/><circle cx="${a - rr * .35}" cy="${b - rr * .35}" r="${rr * .22}" fill="#fff"/>`; }).join(""),
  seaweed: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-width="14">${[-30, 0, 30].map((a, i) => `<path d="M${a} 120 C${a - 30} 60 ${a + 30} 30 ${a} -20 C${a - 20} -50 ${a + 10} -70 ${a} ${-90 + i * 20}" stroke="${i % 2 ? C.leaf : (C.dark ? "#8fe0b4" : "#3fa176")}"/>`).join("")}</g>`,
  coral: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${C.a === "#ffffff" ? "#ff7f9a" : (C.a === "#ffd166" ? "#ff8fa3" : C.a)}" stroke-width="16" stroke-linecap="round"><path d="M0 110 V20 M0 60 L-40 10 V-30 M0 40 L40 -10 V-50 M-40 10 L-70 -20 M40 -10 L70 -30"/></g>`,
  fish: (x, y, s, C, r, flip) => `<g transform="translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})"><path d="M40 0 L72 -24 V24Z" fill="${C.b}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><ellipse rx="50" ry="32" fill="${C.a === "#ffffff" ? "#ffb36b" : C.a}" stroke="${C.line}" stroke-width="5"/><circle cx="-22" cy="-6" r="7" fill="${INK}"/><circle cx="-24" cy="-8" r="2.4" fill="#fff"/><path d="M-6 -28 C4 -10 4 10 -6 28" fill="none" stroke="${C.line}" stroke-width="4"/></g>`,
  shell: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40 L-52 -10 C-40 -50 40 -50 52 -10Z" fill="${C.c}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><path d="M0 40 L-26 -36 M0 40 V-44 M0 40 L26 -36" stroke="${C.line}" stroke-width="4"/></g>`,
  flower: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 30 V120" stroke="${C.leaf}" stroke-width="8"/><path d="M0 90 C30 70 50 80 50 80 C30 100 10 96 0 90Z" fill="${C.leaf}"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-30" rx="22" ry="32" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke="${C.line}" stroke-width="4" transform="rotate(${a})"/>`).join("")}<circle r="20" fill="${C.c}" stroke="${C.line}" stroke-width="4"/></g>`,
  butterfly: (x, y, s, C, r) => `<g transform="translate(${x} ${y}) rotate(${(r() - .5) * 40}) scale(${s})"><path d="M0 0 C-10 -40 -60 -50 -56 -10 C-54 10 -20 12 0 0Z M0 0 C10 -40 60 -50 56 -10 C54 10 20 12 0 0Z" fill="${C.b}" stroke="${C.line}" stroke-width="4"/><path d="M0 0 C-10 24 -44 34 -40 14 C-38 4 -16 2 0 0Z M0 0 C10 24 44 34 40 14 C38 4 16 2 0 0Z" fill="${C.a === "#ffffff" ? "#ffb3cd" : C.a}" stroke="${C.line}" stroke-width="4"/><rect x="-4" y="-20" width="8" height="40" rx="4" fill="${INK}"/></g>`,
  planet: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="56" fill="${C.b}" stroke="${C.line}" stroke-width="5"/><path d="M-30 -30 C-10 -20 10 -36 30 -24" stroke="#fff" stroke-width="6" opacity=".4" fill="none"/><ellipse rx="96" ry="22" fill="none" stroke="${C.c}" stroke-width="10" transform="rotate(-18)"/></g>`,
  comet: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-150 60 L-140 40 L-160 30 Z" fill="${C.c}" opacity=".5"/>${twinkle(0, 0, 34, "#ffd166")}</g>`,
  snowflakes: (x, y, s, C, r) => [0, 1, 2].map(() => `<g transform="translate(${x + (r() - .5) * 220} ${y + (r() - .5) * 160}) scale(${s * (0.7 + r() * .6)})" stroke="${C.snow}" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -24 V24 M-8 -16 L0 -24 L8 -16 M-8 16 L0 24 L8 16" transform="rotate(${a})"/>`).join("")}</g>`).join(""),
  snowman: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="40" r="56" fill="#fff" stroke="${C.dark ? "#cfe6ff" : "#8fc3ea"}" stroke-width="5"/><circle cy="-36" r="40" fill="#fff" stroke="${C.dark ? "#cfe6ff" : "#8fc3ea"}" stroke-width="5"/><circle cx="-14" cy="-42" r="5" fill="${INK}"/><circle cx="14" cy="-42" r="5" fill="${INK}"/><path d="M0 -32 L30 -26 L0 -22Z" fill="#ff8a3d"/><path d="M-40 -4 H40" stroke="${C.a === "#ffffff" ? "#e0204f" : C.a}" stroke-width="12" stroke-linecap="round"/></g>`,
  balloons: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-40, 0, C.a === "#ffffff" ? "#ff8fb1" : C.a], [30, -30, C.b], [60, 30, C.c]].map(([a, b, c]) => `<path d="M${a} ${b + 48} C${a - 10} ${b + 90} ${a + 10} ${b + 120} 0 160" fill="none" stroke="${C.line}" stroke-width="3"/><ellipse cx="${a}" cy="${b}" rx="34" ry="44" fill="${c}" stroke="${C.line}" stroke-width="4"/><ellipse cx="${a - 12}" cy="${b - 16}" rx="7" ry="11" fill="#fff" opacity=".6"/>`).join("")}</g>`,
  gift: (x, y, s, C) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-30" width="100" height="80" rx="8" fill="${C.b}" stroke="${C.line}" stroke-width="5"/><rect x="-58" y="-48" width="116" height="26" rx="8" fill="${C.b}" stroke="${C.line}" stroke-width="5"/><rect x="-10" y="-48" width="20" height="98" fill="${C.c}"/><path d="M0 -48 C-30 -90 -50 -60 0 -48 C50 -60 30 -90 0 -48Z" fill="${C.c}" stroke="${C.line}" stroke-width="4"/></g>`,
  hearts: (x, y, s, C, r) => [0, 1, 2].map(i => `<path transform="translate(${x + (r() - .5) * 180} ${y + (r() - .5) * 120}) scale(${(2 + r() * 2) * s})" d="${heartPath}" fill="${[C.a === "#ffffff" ? "#ff8fb1" : C.a, C.b, C.c][i]}"/>`).join(""),
  ground: (x, y, s, C) => `<ellipse cx="${x}" cy="${y}" rx="${320 * s}" ry="34" fill="${C.soft}"/>`
};

/* what each season looks like: [element, zone] pairs; zones are picked so nothing covers the friend */
const SEASON_SET = {
  1: { sky: ["moon", "twinkles", "cloud"], low: ["cotton", "cotton"], extra: ["twinkles"] },
  2: { sky: ["sun", "rainbow", "cloud"], low: ["wave", "palm", "boat"], extra: ["twinkles"] },
  3: { sky: ["cloud", "cloudhouse", "rainbow", "sun"], low: ["cloud", "drops"], extra: ["twinkles"] },
  4: { sky: ["moon", "fireflies", "twinkles"], low: ["tree", "mushroom", "mushroom"], extra: ["leafs"] },
  5: { sky: ["bunting", "balloons", "confetti"], low: ["cupcake", "candy", "lollipop"], extra: ["confetti"] },
  6: { sky: ["bubbles", "fish", "fish"], low: ["seaweed", "coral", "shell"], extra: ["bubbles"] },
  7: { sky: ["butterfly", "butterfly", "sun"], low: ["flower", "flower", "leafs"], extra: ["butterfly"] },
  8: { sky: ["planet", "comet", "moon"], low: ["cloud", "twinkles"], extra: ["twinkles"] },
  9: { sky: ["snowflakes", "cloud", "snowflakes"], low: ["pine", "snowman", "pine"], extra: ["snowflakes"] },
  10: { sky: ["bunting", "balloons", "confetti"], low: ["gift", "cupcake", "balloons"], extra: ["hearts"] }
};
const ZONES = { sky: [[195, 205], [805, 200], [500, 115]], low: [[170, 700], [835, 705]], side: [[140, 470], [870, 470]] };
const SCALE = { rainbow: .85, cloudhouse: .62, cloud: .55, tree: .78, pine: .72, palm: .72, snowman: .72, balloons: .75, boat: .8, wave: .9, sun: .62, moon: .95, planet: .78, comet: .85, cotton: 1.05, mushroom: .85, cupcake: .95, candy: .9, lollipop: .8, coral: .85, seaweed: .85, shell: .95, flower: .85, gift: .85, fish: .9, butterfly: 1, twinkles: 1.1, fireflies: 1.1, leafs: 1.1, drops: 1.2, snowflakes: 1.2, hearts: 1.2, bubbles: 1.1, confetti: 1.2 };

/* ---------- friends' supporting cast and things they hold (friend coordinates) ---------- */
const CAST = {
  star: (mood) => starFace(186, 40, 26, mood, 10),
  zillo: () => `<g transform="translate(206 120)"><path d="M0 -44 C30 -44 40 -16 40 10 C40 36 26 46 0 46 C-26 46 -40 36 -40 10 C-40 -16 -30 -44 0 -44Z" fill="#6a5f9e" opacity=".92"/><ellipse cx="-12" cy="0" rx="7" ry="9" fill="#fff"/><ellipse cx="12" cy="0" rx="7" ry="9" fill="#fff"/><circle cx="-12" cy="2" r="3.4" fill="${INK}"/><circle cx="12" cy="2" r="3.4" fill="${INK}"/><path d="M-6 18 q6 5 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  moga: () => `<g transform="translate(206 140)"><path d="M28 0 L50 -18 V18Z" fill="#5fb3e6" stroke="#2f7fb8" stroke-width="3"/><ellipse rx="36" ry="24" fill="#8fd0f7" stroke="#2f7fb8" stroke-width="3"/><circle cx="-14" cy="-4" r="6" fill="${INK}"/><circle cx="-16" cy="-6" r="2" fill="#fff"/><path d="M-20 10 q6 5 12 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
  shatta: () => `<g transform="translate(206 160)"><path d="M26 12 C50 20 50 -10 64 -4" stroke="#b8a6a0" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse rx="30" ry="22" fill="#d8ccc8" stroke="#8f7f7a" stroke-width="3"/><circle cx="-18" cy="-20" r="12" fill="#d8ccc8" stroke="#8f7f7a" stroke-width="3"/><circle cx="14" cy="-20" r="12" fill="#d8ccc8" stroke="#8f7f7a" stroke-width="3"/><circle cx="-8" cy="-2" r="4" fill="${INK}"/><circle cx="8" cy="-2" r="4" fill="${INK}"/><circle cx="0" cy="8" r="4" fill="#ff8fb1"/></g>`,
  morgan: () => `<g transform="translate(206 140)">${[-24, -10, 6, 20].map(a => `<path d="M${a} 14 C${a - 6} 34 ${a + 10} 40 ${a + 4} 52" stroke="#ff8a6b" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cy="-4" rx="34" ry="30" fill="#ff9e80" stroke="#d9603e" stroke-width="3"/><circle cx="-11" cy="-4" r="5" fill="${INK}"/><circle cx="11" cy="-4" r="5" fill="${INK}"/><path d="M-6 8 q6 5 12 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
  owl: () => `<g transform="translate(206 120)"><path d="M-30 -30 L-22 -48 L-10 -34 M30 -30 L22 -48 L10 -34" fill="#9a7a5a" stroke="#6a4a2e" stroke-width="3"/><ellipse rx="34" ry="40" fill="#b08a64" stroke="#6a4a2e" stroke-width="3"/><circle cx="-13" cy="-12" r="12" fill="#fff"/><circle cx="13" cy="-12" r="12" fill="#fff"/><circle cx="-13" cy="-12" r="5" fill="${INK}"/><circle cx="13" cy="-12" r="5" fill="${INK}"/><path d="M-5 2 L0 10 L5 2Z" fill="#ffb347"/></g>`,
  queen: () => `<g transform="translate(200 60) scale(1.1)"><path d="M0 0 C-10 -40 -60 -50 -56 -10 C-54 10 -20 12 0 0Z M0 0 C10 -40 60 -50 56 -10 C54 10 20 12 0 0Z" fill="#c9a7ff" stroke="#8f6fd6" stroke-width="3"/><path d="M0 0 C-10 24 -44 34 -40 14 C-38 4 -16 2 0 0Z M0 0 C10 24 44 34 40 14 C38 4 16 2 0 0Z" fill="#ffb3cd" stroke="#e07aa2" stroke-width="3"/><rect x="-4" y="-18" width="8" height="34" rx="4" fill="#5a2a6e"/><path d="M-10 -22 L-6 -36 L0 -26 L6 -36 L10 -22Z" fill="#ffd166" stroke="#e6a800" stroke-width="2"/></g>`
};
const HOLD = {   // centred at 0,0 roughly 60 wide; placed in the hug or at the waving hand
  flower: `<path d="M0 10 V44" stroke="#3b9a5c" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-12" rx="9" ry="13" fill="#ff8fb1" stroke="#e0507a" stroke-width="2" transform="rotate(${a})"/>`).join("")}<circle r="8" fill="#ffd166"/>`,
  heart: `<path transform="scale(3.2)" d="${heartPath}" fill="#ff5c93" stroke="#c2185b" stroke-width=".9"/><path transform="translate(-10 -12) scale(.9)" d="M0 -8 C1 -2 2 -1 8 0 C2 1 1 2 0 8 C-1 2 -2 1 -8 0 C-2 -1 -1 -2 0 -8Z" fill="#fff"/>`,
  piece: `<path d="M-26 -10 C-26 -30 -2 -32 0 -14 L-6 0 L6 10 L0 30 C-20 18 -26 8 -26 -10Z" fill="#ffd166" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/>`,
  compass: `<circle r="26" fill="#ffd166" stroke="#c48a00" stroke-width="4"/><circle r="18" fill="#fffaf0"/><path d="M0 -14 L5 0 L0 14 L-5 0Z" fill="#e0204f"/><circle r="3" fill="${INK}"/>`,
  map: `<path d="M-34 -24 L-12 -30 L12 -22 L34 -28 V26 L12 32 L-12 24 L-34 30Z" fill="#fff4d6" stroke="#c49a5a" stroke-width="3" stroke-linejoin="round"/><path d="M-24 14 C-10 0 0 18 14 2" stroke="#e0204f" stroke-width="3" stroke-dasharray="4 5" fill="none"/><path d="M14 -4 l8 8 M22 -4 l-8 8" stroke="#e0204f" stroke-width="3"/>`,
  flashlight: `<path d="M8 -6 L80 -40 L80 40 L8 6Z" fill="#fff6a0" opacity=".45"/><rect x="-30" y="-9" width="40" height="18" rx="5" fill="#6f6cc4" stroke="#3f3d8a" stroke-width="3"/><rect x="6" y="-13" width="10" height="26" rx="3" fill="#ffd166" stroke="#c48a00" stroke-width="3"/>`,
  bag: `<path d="M-14 -24 C-14 -40 14 -40 14 -24" stroke="#8a4b1e" stroke-width="5" fill="none"/><rect x="-28" y="-24" width="56" height="50" rx="12" fill="#ffb36b" stroke="#c46a1e" stroke-width="3"/><rect x="-18" y="0" width="36" height="16" rx="5" fill="#ffd166" stroke="#c46a1e" stroke-width="3"/>`,
  book: `<path d="M0 -22 C-12 -30 -30 -30 -40 -24 V26 C-30 20 -12 20 0 28 C12 20 30 20 40 26 V-24 C30 -30 12 -30 0 -22Z" fill="#fff" stroke="#6f6cc4" stroke-width="3"/><path d="M0 -22 V28" stroke="#6f6cc4" stroke-width="3"/><path d="M-30 -10 H-10 M-30 0 H-10 M10 -10 H30 M10 0 H30" stroke="#c9bfee" stroke-width="3"/>`,
  paper: `<rect x="-26" y="-32" width="52" height="64" rx="6" fill="#fff" stroke="#8b7be0" stroke-width="3"/><path d="M-16 -16 H16 M-16 -4 H16 M-16 8 H8" stroke="#c9bfee" stroke-width="3"/><path d="M14 18 L40 -14" stroke="#ffc24a" stroke-width="7" stroke-linecap="round"/>`,
  cake: `<rect x="-34" y="-6" width="68" height="38" rx="8" fill="#ffd6e4" stroke="#e0507a" stroke-width="3"/><path d="M-34 4 C-24 14 -14 -2 -4 8 C6 18 16 0 34 6" stroke="#fff" stroke-width="6" fill="none"/><path d="M0 -6 V-22" stroke="#9d8cf0" stroke-width="5"/><path d="M0 -36 C6 -28 4 -24 0 -22 C-4 -24 -6 -28 0 -36Z" fill="#ffc24a"/>`,
  cookie: `<circle r="26" fill="#e9b87a" stroke="#a8743f" stroke-width="3"/><circle cx="-8" cy="-6" r="4" fill="#6a3a1a"/><circle cx="8" cy="4" r="4" fill="#6a3a1a"/><circle cx="-4" cy="12" r="3" fill="#6a3a1a"/>`,
  honey: `<rect x="-24" y="-20" width="48" height="50" rx="10" fill="#ffc24a" stroke="#c48a00" stroke-width="3"/><rect x="-26" y="-30" width="52" height="14" rx="5" fill="#e0894a" stroke="#a8562a" stroke-width="3"/><path d="M-24 -4 C-14 6 -4 -6 6 4 C14 10 20 2 24 4" stroke="#fff3b0" stroke-width="4" fill="none"/>`,
  marsh: `<path d="M-40 30 L20 -20" stroke="#a8743f" stroke-width="5" stroke-linecap="round"/><rect x="14" y="-40" width="26" height="22" rx="8" fill="#fffaf0" stroke="#e0b08a" stroke-width="3" transform="rotate(-40 27 -29)"/>`,
  balloon: `<path d="M0 30 C-8 60 8 80 0 100" stroke="#8b7be0" stroke-width="3" fill="none"/><ellipse cy="-10" rx="30" ry="40" fill="#ff8fb1" stroke="#e0507a" stroke-width="3"/><ellipse cx="-10" cy="-24" rx="6" ry="10" fill="#fff" opacity=".6"/>`,
  umbrella: `<path d="M0 -4 V40 C0 50 12 50 12 40" stroke="#6a4a2e" stroke-width="5" fill="none"/><path d="M-50 -4 C-50 -50 50 -50 50 -4 C40 -14 30 -14 25 -4 C15 -14 5 -14 0 -4 C-5 -14 -15 -14 -25 -4 C-30 -14 -40 -14 -50 -4Z" fill="#9d8cf0" stroke="#6f6cc4" stroke-width="3"/>`,
  palette: `<path d="M0 -30 C30 -30 40 -10 34 6 C30 16 18 10 12 18 C6 28 -10 32 -24 22 C-40 10 -34 -30 0 -30Z" fill="#fff4e6" stroke="#a8743f" stroke-width="3"/><circle cx="-14" cy="-12" r="6" fill="#ff5c93"/><circle cx="4" cy="-18" r="6" fill="#ffc24a"/><circle cx="20" cy="-8" r="6" fill="#5fb3e6"/><circle cx="-18" cy="8" r="6" fill="#56b98b"/>`,
  key: `<circle cx="-16" r="14" fill="none" stroke="#e6a800" stroke-width="7"/><path d="M-2 0 H34 M24 0 V12 M32 0 V10" stroke="#e6a800" stroke-width="7" stroke-linecap="round"/>`,
  snowball: `<circle r="24" fill="#fff" stroke="#8fc3ea" stroke-width="4"/><path d="M-10 -8 q6 -6 12 0" stroke="#cfe6ff" stroke-width="3" fill="none"/>`,
  lantern: `<path d="M-6 -40 C-6 -52 6 -52 6 -40" stroke="#6a4a2e" stroke-width="3" fill="none"/><circle r="38" fill="#fff6a0" opacity=".3"/><rect x="-18" y="-34" width="36" height="52" rx="10" fill="#ffd166" stroke="#c48a00" stroke-width="3"/><rect x="-22" y="-38" width="44" height="8" rx="3" fill="#8a5a3a"/>`,
  telescope: `<rect x="-40" y="-10" width="70" height="20" rx="6" fill="#9d8cf0" stroke="#6f6cc4" stroke-width="3" transform="rotate(-30)"/><rect x="20" y="-34" width="16" height="26" rx="4" fill="#ffd166" stroke="#c48a00" stroke-width="3" transform="rotate(-30)"/>`,
  shellp: `<path d="M0 26 L-32 -6 C-24 -32 24 -32 32 -6Z" fill="#ffe3ec" stroke="#e07a9a" stroke-width="3"/><path d="M0 26 L-16 -22 M0 26 V-28 M0 26 L16 -22" stroke="#e07a9a" stroke-width="3"/>`,
  photo: `<rect x="-34" y="-28" width="68" height="56" rx="6" fill="#fff" stroke="#8b7be0" stroke-width="4"/><path d="M-26 18 L-8 -2 L4 10 L14 0 L26 18Z" fill="#8fdcb0"/><circle cx="14" cy="-12" r="6" fill="#ffc24a"/>`,
  sandwich: `<path d="M-34 0 C-34 -24 34 -24 34 0Z" fill="#e9b87a" stroke="#a8743f" stroke-width="3"/><rect x="-36" y="0" width="72" height="8" fill="#7cc7a4"/><rect x="-34" y="8" width="68" height="14" rx="6" fill="#e9b87a" stroke="#a8743f" stroke-width="3"/>`,
  fishp: `<path d="M24 0 L42 -14 V14Z" fill="#ffb36b" stroke="#c46a1e" stroke-width="3"/><ellipse rx="30" ry="18" fill="#ffd166" stroke="#c46a1e" stroke-width="3"/><circle cx="-12" cy="-4" r="4" fill="${INK}"/>`,
  ladder: `<path d="M-20 -60 V60 M20 -60 V60 M-20 -36 H20 M-20 -6 H20 M-20 24 H20 M-20 52 H20" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>`
};
const WEAR = {
  hat: (C) => `<path d="M46 60 C52 14 148 14 154 60Z" fill="${C.b}" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"/><rect x="40" y="54" width="120" height="16" rx="8" fill="${C.c}" stroke="${C.line}" stroke-width="3"/><circle cx="100" cy="14" r="12" fill="${C.c}" stroke="${C.line}" stroke-width="3"/>`,
  glasses: () => `<g fill="none" stroke="${INK}" stroke-width="5"><circle cx="72" cy="118" r="24"/><circle cx="128" cy="118" r="24"/><path d="M96 116 q4 -4 8 0"/></g>`,
  scarf: (C) => `<path d="M40 166 C70 180 130 180 160 166 L162 184 C130 196 70 196 38 184Z" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke="${C.line}" stroke-width="3"/><path d="M130 182 L136 214 L152 210 L146 180" fill="${C.a === "#ffffff" ? "#ff8fb1" : C.a}" stroke="${C.line}" stroke-width="3"/>`,
  crown: () => `<path d="M68 52 L74 24 L87 40 L100 18 L113 40 L126 24 L132 52Z" fill="#ffd166" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="32" r="4" fill="#e0204f"/>`,
  blanket: (C) => `<path d="M12 196 C14 186 30 168 56 166 C80 176 120 176 144 166 C170 168 186 186 188 196 C150 214 50 214 12 196Z" fill="${C.b}" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"/><path d="M40 178 L36 204 M100 176 V210 M160 178 L164 204" stroke="#fff" stroke-width="3" opacity=".45"/>`,
  cape: (C) => `<path d="M30 90 C40 40 160 40 170 90 L196 196 C140 214 60 214 4 196Z" fill="${C.b}" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"/>`,
  bubble: () => `<circle cx="100" cy="110" r="110" fill="#ffffff" fill-opacity=".12" stroke="#9fd4f2" stroke-width="5"/><path d="M40 60 C50 40 70 28 90 24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`
};

const has = (t, words) => words.some(w => t.includes(w));
function readLine(text) {
  const t = text;
  const o = { eyes: "open", mouth: "smile", arms: "down", tilt: 0, lift: 0 };
  if (has(t, ["نايم", "نايمة", "بينام", "بتنام", "نعسان", "تصبح على خير"])) { o.eyes = "sleep"; o.mouth = "sleep"; o.zzz = true; }
  else if (has(t, ["بانبهار", "مندهش", "عينيه واسعة", "عينيها واسعة", "بيلمع", "بتلمع", "منبهر", "مبهور"])) { o.eyes = "sparkle"; o.mouth = "o"; }
  else if (has(t, ["خايف", "خايفة", "بحذر", "مرعوب", "قلقان"])) { o.look = [-4, 2]; o.mouth = "o"; }
  else if (has(t, ["بيضحك", "بتضحك", "فرحان", "فرحانة", "مبسوط", "بفخر", "بفرحة", "الفرحة", "مبتسم", "بيغني", "بتغني", "بيهلل", "بتهلل"])) { o.eyes = "happy"; o.mouth = "open"; }
  else if (has(t, ["بيعيط", "بتعيط", "زعلان", "زعلانة", "حزين", "حزينة"])) { o.look = [0, 5]; o.mouth = "sleep"; o.tear = true; }
  if (has(t, ["فوق", "للسما", "لفوق", "للنجوم", "للقمر"])) o.look = [0, -5];
  if (has(t, ["طاير", "طايرة", "بيطير", "بتطير", "بيتنطط", "بتتنطط", "بينط"])) { o.arms = "up"; o.lift = 70; o.fly = true; }
  if (has(t, ["بيلوّح", "بيلوح", "بتلوّح", "بتلوح", "بيسلّم", "بيسلم", "بتسلّم", "بتسلم", "بيشاور", "بتشاور", "بيودّع", "بتودّع"])) o.arms = "wave";
  if (has(t, ["بيرقص", "بترقص", "بيجري", "بتجري", "بيتزحلق", "بتتزحلق", "بيلعب", "بتلعب", "بتلف", "بيلف"])) { o.arms = "up"; o.tilt = 8; if (o.eyes === "open") { o.eyes = "happy"; o.mouth = "open"; } }
  if (has(t, ["بياكل", "بتاكل", "بيدوق", "بتدوق", "بيلحس", "بتلحس", "بيشوي"])) o.mouth = "open";
  if (has(t, ["بيعوم", "بتعوم", "بيغطس", "بتغطس"])) { o.arms = "up"; o.swim = true; }
  // things in hand
  const H = [["الحتة", "piece"], ["حتة", "piece"], ["البوصلة", "compass"], ["الخريطة", "map"], ["الكشاف", "flashlight"], ["كشاف", "flashlight"], ["فانوس", "lantern"],
    ["شنط", "bag"], ["الكتاب", "book"], ["كتاب", "book"], ["ورقة", "paper"], ["الورقة", "paper"], ["النوتة", "paper"], ["بتكتب", "paper"], ["بيكتب", "paper"], ["رسالة", "paper"],
    ["وردة", "flower"], ["الوردة", "flower"], ["ورد", "flower"], ["كيك", "cake"], ["الكيكة", "cake"], ["كيكة", "cake"], ["بسكوت", "cookie"], ["سندوتش", "sandwich"],
    ["عسل", "honey"], ["برطمان", "honey"], ["مارشميلو", "marsh"], ["بالون", "balloon"], ["شمسية", "umbrella"], ["مظلة", "umbrella"], ["بترسم", "palette"], ["بيرسم", "palette"], ["فرشاة", "palette"], ["ألوان", "palette"],
    ["مفتاح", "key"], ["كورة", "snowball"], ["كور التلج", "snowball"], ["كورة تلج", "snowball"], ["تليسكوب", "telescope"], ["منظار", "telescope"], ["صدفة", "shellp"], ["الصدفة", "shellp"],
    ["الصورة", "photo"], ["صورة", "photo"], ["سمكة", "fishp"], ["سلّم", "ladder"], ["القلب", "heart"], ["قلب", "heart"]];
  for (const [w, k] of H) if (t.includes(w)) { o.hold = k; break; }
  if (o.hold && o.arms === "down" && has(t, ["ماسك", "ماسكة", "شايل", "شايلة", "حاضن", "حاضنة", "بيحضن", "بتحضن", "بتمسك", "بيمسك", "بيدّي", "بتدّي", "بيدي", "بتدي", "بيقسم", "بياكل", "بتاكل", "بيشوي", "بيحط", "بتحط"])) o.arms = "hug";
  else if (o.hold && o.arms === "down") o.arms = "wave";
  // who else is in the scene
  if (has(t, ["ظلّو", "ظلو"])) o.cast = "zillo";
  else if (has(t, ["شطّة", "شطة", "الفار"])) o.cast = "shatta";
  else if (has(t, ["مُرجان", "مرجان", "الأخطبوط"])) o.cast = "morgan";
  else if (has(t, ["البومة", "بومة"])) o.cast = "owl";
  else if (has(t, ["الملكة"])) o.cast = "queen";
  else if (t.includes("موجة") && !t.includes("الموجة")) o.cast = "moga";
  else if (has(t, ["النجمة", "نجمة"]) && !o.hold) o.cast = "star";
  // things worn
  if (has(t, ["طاقية"])) o.wear = "hat";
  else if (has(t, ["نضارة", "نضّارة"])) o.wear = "glasses";
  else if (has(t, ["كوفية", "سكارف", "شال"])) o.wear = "scarf";
  else if (has(t, ["تاج", "الملك"])) o.wear = "crown";
  else if (has(t, ["بطانية", "البطانية", "ملاية", "الملاية"])) o.wear = "blanket";
  else if (has(t, ["فقاعة", "فقاعه"])) o.wear = "bubble";
  // extra setting words
  o.more = [];
  if (has(t, ["القمر", "قمر"])) o.more.push("moon");
  if (has(t, ["سحاب", "سحابة"])) o.more.push("cloud");
  if (has(t, ["قوس قزح"])) o.more.push("rainbow");
  if (has(t, ["فراش"])) o.more.push("butterfly");
  if (has(t, ["مطر"])) o.more.push("drops");
  if (has(t, ["يراع", "نار"])) o.more.push("fireflies");
  if (has(t, ["تلج", "ندفة"])) o.more.push("snowflakes");
  if (has(t, ["مركب", "شراع"])) o.more.push("boat");
  if (has(t, ["الموجة", "موج", "البحر"])) o.more.push("wave");
  if (has(t, ["هدية", "الهدية"])) o.more.push("gift");
  if (has(t, ["بوسة", "بيحب", "بتحب", "حضن"])) o.more.push("hearts");
  if (has(t, ["النجوم", "نجوم"])) o.more.push("twinkles");
  return o;
}

function autoScene(n, name) {
  const d = EP_DATA.eps[n - 1], [line, phrase] = d.f[name];
  const C = TONE[name], r = rng(n * 131 + FR.indexOf(name) * 17 + 7), set = SEASON_SET[d.s];
  const o = readLine(line);
  // setting: one or two sky things, one or two ground things, plus what the line mentions
  const sky = [...ZONES.sky].sort(() => r() - .5), low = [...ZONES.low].sort(() => r() - .5);
  const items = [];
  const skyKinds = [...new Set([...o.more.filter(k => ["moon", "cloud", "rainbow", "drops", "twinkles", "butterfly", "fireflies", "snowflakes", "hearts"].includes(k)), pick(r, set.sky), pick(r, set.sky)])].slice(0, 2);
  const lowKinds = [...new Set([...o.more.filter(k => ["boat", "wave", "gift"].includes(k)), pick(r, set.low), pick(r, set.low)])].slice(0, 2);
  skyKinds.forEach((k, i) => items.push([k, ...sky[i]]));
  lowKinds.forEach((k, i) => items.push([k, ...low[i]]));
  items.push([pick(r, set.extra), ...pick(r, ZONES.side)]);
  const anim = k => ["twinkles", "fireflies", "hearts", "confetti"].includes(k) ? "el tw" : ["cloud", "cloudhouse", "balloons", "bubbles", "butterfly", "fish", "snowflakes", "drops", "leafs", "comet"].includes(k) ? "el fl" : "el";
  const behind = [], front = [];
  for (const [k, x, y] of items) {
    let sc = 1.7 * (SCALE[k] || .85) * (0.88 + r() * .24);
    let svg;
    if (k === "bunting") svg = EL.bunting(500, 70, 1.25, C, r);
    else if (k === "fish") svg = EL.fish(x, y, sc * .7, C, r, x > 500);
    else svg = EL[k](x, y, sc, C, r);
    (["wave"].includes(k) ? front : behind).push(G(anim(k), svg));
  }
  if (!items.some(([k]) => ["bunting"].includes(k)) && !o.fly) behind.unshift(EL.ground(500, 842, .95, C));
  // the friend
  const w = 500, x0 = 250 + Math.round((r() - .5) * 60), y0 = 240 - o.lift;
  const holdAt = o.arms === "hug" ? [100, 172] : [190, 108];
  let inFront = "", fr = "", bh = "";
  if (o.hold) inFront += `<g transform="translate(${holdAt[0]} ${holdAt[1]}) scale(${o.arms === "hug" ? 1 : .9})">${HOLD[o.hold]}</g>`;
  if (o.wear === "blanket") { inFront = WEAR.blanket(C) + inFront; bh = WEAR.cape(C) + bh; }
  if (o.wear && o.wear !== "blanket" && o.wear !== "bubble") fr += WEAR[o.wear](C);
  if (o.wear === "bubble") fr += WEAR.bubble();
  if (o.tear) fr += `<path d="M58 132 C54 142 56 150 62 150 C68 150 68 142 58 132Z" fill="#7fd0ff"/>`;
  if (o.fly && name === "tota") bh += `<g opacity=".9"><path d="M70 80 C20 10 -40 30 -20 80 C-8 112 40 110 70 96Z" fill="#fff1f5" stroke="#ff9cbc" stroke-width="4"/><path d="M130 80 C180 10 240 30 220 80 C208 112 160 110 130 96Z" fill="#fff1f5" stroke="#ff9cbc" stroke-width="4"/></g>`;
  if (o.fly && name !== "tota") bh += `<path d="M30 196 C10 210 40 226 70 214 C90 230 130 230 140 214 C170 226 196 206 172 194Z" fill="${C.dark ? "#f2f0ff" : "#ffffff"}" stroke="${C.line}" stroke-width="4"/>`;
  if (o.cast) fr += o.cast === "star" ? CAST.star(has(line, ["بتعيّط", "بتعيط", "زعلانة"]) ? "cry" : has(line, ["نايمة"]) ? "sleep" : "happy") : CAST[o.cast]();
  let friendSvg = pose(name, { eyes: o.eyes, look: o.look, mouth: o.mouth, arms: o.arms, at: [x0, y0, w], behind: bh, inFront, front: fr });
  if (o.tilt) friendSvg = `<g transform="rotate(${(r() < .5 ? -1 : 1) * o.tilt} 500 560)">${friendSvg}</g>`;
  friendSvg = G("ch", edged(name, friendSvg));
  const extras = (o.zzz ? G("el tw", zzz(x0 + w - 60, y0 + 140, 1, C.ink)) : "") + (o.swim ? G("el fl", EL.bubbles(x0 + w - 40, y0 + 80, .8, C, r)) : "");
  return { phrase, line, svg: stage(name, behind.join("") + friendSvg + extras + front.join("")) };
}

const _EP = {};
function episode(n) {
  n = +n;
  if (!(n >= 1 && n <= 100)) return undefined;
  if (_EP[n]) return _EP[n];
  if (n === 1) return (_EP[1] = EP01);
  const e = {};
  for (const f of FR) e[f] = autoScene(n, f);
  return (_EP[n] = e);
}
const EPISODES = new Proxy({}, { get: (t, k) => episode(k), has: (t, k) => !!episode(k) });

