/* Print pieces for each episode: the big episode card (front + back) and the episode's 6 stickers.
   Loaded by build_all.py next to lunies.js, bonnie.js, episodes.js and scenes.js. */

const SEASON_BG = {
  1: ["#5b58b8", "#26245e"], 2: ["#5fc0e6", "#1f5f8f"], 3: ["#8fc0ee", "#3d6fb0"], 4: ["#3f8a6c", "#173a31"], 5: ["#ff8fb1", "#b0124f"],
  6: ["#2fa0bf", "#0b3f5c"], 7: ["#8fcf6a", "#2f7a46"], 8: ["#5a40b8", "#140c36"], 9: ["#a9cdee", "#3c6a9a"], 10: ["#ff5c93", "#5a1a7a"]
};
const TINT = { bonnie: "#ffe3ee", pingo: "#dfe9ff", fulla: "#fde3ea", tota: "#ffe9c9", baskota: "#fff0d9", dido: "#d9f4e6" };
const LOGO = { pink: "LOGO_PINK", white: "LOGO_WHITE" };   // data URLs swapped in by the builder

/* the episode's six friends side by side, each in its pose from this episode */
function cast6(n, y, w, gap) {
  const e = EP_DATA.eps[n - 1];
  const total = 6 * w + 5 * gap, x0 = (2100 - total) / 2;
  return FR.map((f, i) => {
    const o = readLine(e.f[f][0]);
    const p = pose(f, { eyes: o.eyes === "sleep" ? "happy" : o.eyes, look: o.look, mouth: o.mouth === "sleep" ? "smile" : o.mouth, arms: o.arms === "hug" ? "wave" : o.arms, at: [x0 + (5 - i) * (w + gap), y - (i % 2) * 24, w] });
    return edged(f, p);
  }).join("");
}

function seasonBits(n, C) {
  const d = EP_DATA.eps[n - 1], set = SEASON_SET[d.s], r = rng(n * 977);
  const spots = [[180, 240], [1920, 240], [300, 700], [1800, 700], [1050, 160]];
  const kinds = [set.sky[0], set.sky[1] || set.sky[0], set.low[0], set.low[1] || set.low[0], set.extra[0]];
  return spots.map(([x, y], i) => kinds[i] === "bunting" ? EL.bunting(1050, 90, 2.4, C, r) : EL[kinds[i]](x, y, 1.5, C, r)).join("");
}

function cardFront(n) {
  const d = EP_DATA.eps[n - 1], [c1, c2] = SEASON_BG[d.s], C = TONE.pingo;
  const ar = x => String(x).replace(/\d/g, k => "٠١٢٣٤٥٦٧٨٩"[k]);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2100 1480" width="2100" height="1480">
  <defs>${BOW_DEFS}<radialGradient id="cbg" cx="50%" cy="20%" r="90%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
    <filter id="edge-pingo" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="${PAL.pingo.edge}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="edge-tota" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="${PAL.tota.edge}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect width="2100" height="1480" fill="url(#cbg)"/>
  <g opacity=".9">${seasonBits(n, C)}</g>
  <filter id="lsh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity=".28"/></filter>
  <image href="${LOGO.white}" x="740" y="60" width="620" height="256" preserveAspectRatio="xMidYMid meet" filter="url(#lsh)"/>
  <text x="1050" y="430" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="64" fill="#ffd166">الموسم ${ar(d.s)}: ${EP_DATA.seasons[d.s - 1]}</text>
  <text x="1050" y="600" text-anchor="middle" font-family="Lalezar" font-size="${d.t.length > 16 ? 150 : 190}" fill="#fff">${d.t}</text>
  <text x="1050" y="745" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="70" fill="#fff" opacity=".85">حلقة ${ar(n)}</text>
  <ellipse cx="1050" cy="1395" rx="1000" ry="90" fill="#fff" opacity=".14"/>
  ${cast6(n, 930, 322, 18)}
</svg>`;
}

function wrapText(t, max) {
  const words = t.split(/\s+/), lines = []; let cur = "";
  for (const w of words) { if ((cur + " " + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += " " + w; }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}

/* back = the one card in the box: the story, the six sticker spots of «لِمّ اللونيز», and the QR to the animated episode.
   The QR square is left white here (x 90, y 990, size 400); the builder stamps the code into it. */
const QR_BOX = { x: 90, y: 990, s: 400 };
function cardBack(n, k) {
  const d = EP_DATA.eps[n - 1], [c1, c2] = SEASON_BG[d.s];
  const lines = wrapText(d.c, 27);
  const fs = lines.length > 8 ? 50 : lines.length > 6 ? 56 : 62, lh = fs * 1.6;
  const ar = x => String(x).replace(/\d/g, k => "٠١٢٣٤٥٦٧٨٩"[k]);
  const y0 = 330 + Math.max(0, (900 - lines.length * lh) / 2);
  const cx = [840, 540, 240], cy = [382, 726];
  const spots = FR.map((f, i) => {
    const x = cx[i % 3], y = cy[Math.floor(i / 3)], ring = FRIENDS[f].hex === "#fafaf8" ? "#ffbfd4" : FRIENDS[f].hex;
    const ghost = pose(f, { at: [x - 92, y - 112, 184] }).replace("<svg ", '<svg opacity=".17" style="filter:grayscale(1)" ');
    return `<circle cx="${x}" cy="${y}" r="140" fill="${TINT[f]}"/><circle cx="${x}" cy="${y}" r="140" fill="none" stroke="${ring}" stroke-width="7" stroke-dasharray="2 20" stroke-linecap="round"/>${ghost}
      <text x="${x}" y="${y + 180}" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="38" fill="#2a1640">${FRIENDS[f].ar}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2100 1480" width="2100" height="1480">
  <defs>${BOW_DEFS}<linearGradient id="bb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs>
  <rect width="2100" height="1480" fill="url(#bb)"/>
  <rect x="1060" y="70" width="970" height="1340" rx="60" fill="#fffaf5"/>
  <text x="1960" y="215" text-anchor="start" direction="rtl" font-family="Lalezar" font-size="92" fill="${c2}">حلقة ${ar(n)}: ${d.t}</text>
  <path d="M1130 270 H1960" stroke="${c1}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
  ${lines.map((l, i) => `<text x="1960" y="${y0 + i * lh}" text-anchor="start" direction="rtl" font-family="Marhey" font-weight="500" font-size="${fs}" fill="#2a1640">${l}</text>`).join("")}
  <rect x="70" y="70" width="940" height="870" rx="60" fill="#fffaf5"/>
  <text x="540" y="158" text-anchor="middle" font-family="Lalezar" font-size="80" fill="${c2}">لِمّ اللونيز</text>
  <text x="540" y="212" text-anchor="middle" font-family="Marhey" font-weight="500" font-size="34" fill="#6e5d86">ستيكر مع كل أوردر… كمّل الستة وخد باكدج ٣ قطع هدية</text>
  ${spots}
  <rect x="${QR_BOX.x}" y="${QR_BOX.y}" width="${QR_BOX.s}" height="${QR_BOX.s}" rx="44" fill="#fff"/>
  <text x="760" y="1090" text-anchor="middle" font-family="Lalezar" font-size="70" fill="#fff">${k ? `افتح ${"٠١٢٣٤٥٦٧٨٩".split("").reduce((t, d, i) => t.split(String(i)).join(d), String(k))} حلقات متحركة` : "شوف الحلقة متحركة"}</text>
  <text x="760" y="1160" text-anchor="middle" font-family="Marhey" font-weight="500" font-size="40" fill="#fff" opacity=".9">صوّر الكود بالموبايل</text>
  <image href="${LOGO.white}" x="560" y="1215" width="400" height="165" preserveAspectRatio="xMidYMid meet"/>
</svg>`;
}

/* the episode's sticker for one friend: the friend as they appear in this episode */
function stickerEp(n, f) {
  const fr = FRIENDS[f], o = readLine(EP_DATA.eps[n - 1].f[f][0]);
  const ring = fr.hex === "#fafaf8" ? "#ffbfd4" : fr.hex;
  const face = pose(f, { eyes: o.eyes === "sleep" ? "sleep" : o.eyes === "open" ? "happy" : o.eyes, look: o.look, mouth: o.mouth === "smile" ? "open" : o.mouth, arms: o.arms === "hug" ? "wave" : o.arms, at: [70, 46, 160] });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300"><defs>${BOW_DEFS}<clipPath id="sc"><circle cx="150" cy="150" r="138"/></clipPath></defs>
    <circle cx="150" cy="150" r="148" fill="#fff"/><circle cx="150" cy="150" r="138" fill="${TINT[f]}" stroke="${ring}" stroke-width="8"/>
    <g clip-path="url(#sc)">${twinkle(58, 70, 10, "#ffd166")}${twinkle(246, 92, 8, "#ff8fb1")}${face}<path d="M0 236 H300 V300 H0Z" fill="${ring}"/></g>
    <text x="150" y="268" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="34" fill="${["pingo", "tota"].includes(f) ? "#fff" : "#2a1640"}">${fr.ar}</text></svg>`;
}

function backStrip(n, f) {
  const ph = EPISODES[n][f].phrase, dark = ["pingo", "tota"].includes(f);
  const c = dark ? "#fff4e6" : "#2a1640", a = dark ? "#ffd166" : "#ff5c93";
  const fs = ph.length > 22 ? 92 : 112;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1375 217" width="1375" height="217">
    ${twinkle(90, 108, 30, a)}${twinkle(1285, 108, 30, a)}
    <text x="687" y="${108 + fs * .32}" text-anchor="middle" direction="rtl" font-family="Marhey" font-weight="700" font-size="${fs}" fill="${c}">${ph}</text></svg>`;
}
