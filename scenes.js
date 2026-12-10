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
  return s.replace(/^\s*<svg [^>]*>/, `<svg x="${x}" y="${y}" width="${w}" height="${w * 232 / 200}" viewBox="0 -32 200 232" overflow="visible">`);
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

const EPISODES = { 1: EP01 };
