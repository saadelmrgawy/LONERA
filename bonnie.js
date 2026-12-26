/* Bonnie's world: one friend per colour of the Kids collection.
   Same body, eyes and blush as the Lunies (lunies.js must be loaded first for eye()). */
const FRIENDS = {
  bonnie:  { ar: "بوني",   color: "أبيض",      hex: "#fafaf8", b: "#fff7fa", s: "#ffbfd4", iris: "#ff5c93" },
  pingo:   { ar: "بينجو",  color: "أسود",      hex: "#1a1a1e", b: "#2c2c36", s: "#15151b", iris: "#5aa9ff" },
  fulla:   { ar: "فُلّة",   color: "روز باودر", hex: "#e8c0c0", b: "#f8d4d6", s: "#e0a0a8", iris: "#b04ad6" },
  tota:    { ar: "كوكي",   color: "بيرجاندي",  hex: "#70162c", b: "#a8324a", s: "#5a0c20", iris: "#3a1408" },
  baskota: { ar: "بسكوتة", color: "بيج",       hex: "#e2ceb6", b: "#ead3b2", s: "#c29d6e", iris: "#8a4b1e" },
  dido:    { ar: "ديدو",   color: "مينت جرين", hex: "#bce2ce", b: "#c4ead6", s: "#6fbf98", iris: "#1f8a5c" }
};
function friend(name){
  if (name === "bonnie") return lunie("kids");
  const k = FRIENDS[name]; let back = "", front = "", face = "", mouth = "";
  const body = `M100 48 C152 48 178 92 178 134 C178 172 146 186 100 186 C54 186 22 172 22 134 C22 92 48 48 100 48Z`;
  let mouthPath = `<path class="lu-mouth" d="M90 148 q5 6 10 0 q5 6 10 0" fill="none" stroke="#2a0a16" stroke-width="3" stroke-linecap="round"/>`;
  if (name === "pingo") {          // black penguin: white face mask, orange beak and feet
    front = `<path d="M100 70 C72 70 46 92 46 124 C46 160 70 178 100 178 C130 178 154 160 154 124 C154 92 128 70 100 70Z" fill="#fffaf5"/>`;
    mouthPath = `<path d="M88 140 L100 154 L112 140 Z" fill="#ffa726" stroke="#e07b00" stroke-width="2.4" stroke-linejoin="round"/>`;
    back = `<ellipse cx="78" cy="188" rx="14" ry="6" fill="#ffa726"/><ellipse cx="122" cy="188" rx="14" ry="6" fill="#ffa726"/>`;
    face = `<path d="M88 40 q8 -16 18 -4" fill="none" stroke="${k.b}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (name === "fulla") {          // rose powder unicorn: golden horn, pastel mane
    face = `<path d="M58 70 L56 40 L84 56Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M142 70 L144 40 L116 56Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M90 52 L100 4 L110 52Z" fill="#ffd166" stroke="#e6a800" stroke-width="3" stroke-linejoin="round"/>
      <path d="M93 40 L107 34 M95 28 L105 24 M97 16 L103 14" stroke="#e6a800" stroke-width="2.4" stroke-linecap="round"/>`;
    front = `<path d="M66 60 C60 44 76 36 86 46 C86 34 102 32 104 46 C92 50 80 58 74 72 C70 70 66 66 66 60Z" fill="#c9a7ff" stroke="#8f6fd6" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M74 72 C70 60 80 52 92 54 C86 62 82 70 82 80Z" fill="#a8dcf0" stroke="#5fb3d6" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  if (name === "tota") {           // Kooki, burgundy red panda: white ear rims, eyebrow spots and muzzle, ringed tail
    back = `<path d="M166 168 C196 160 206 132 196 116 C190 108 180 112 178 122 C182 138 176 152 164 158Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M190 128 C186 130 182 130 179 128 M193 142 C188 144 183 144 178 142 M186 156 C182 156 178 156 174 154" stroke="#f3d9c4" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    face = `<path d="M44 76 C34 50 48 36 70 50 Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M48 70 C44 56 52 50 62 56Z" fill="#fff5ec"/>
      <path d="M156 76 C166 50 152 36 130 50 Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/><path d="M152 70 C156 56 148 50 138 56Z" fill="#fff5ec"/>`;
    front = `<ellipse cx="70" cy="90" rx="13" ry="8" fill="#fff5ec"/><ellipse cx="130" cy="90" rx="13" ry="8" fill="#fff5ec"/>
      <path d="M68 150 C72 132 88 126 100 126 C112 126 128 132 132 150 C128 166 114 172 100 172 C86 172 72 166 68 150Z" fill="#fff5ec"/>
      <ellipse cx="100" cy="140" rx="7" ry="5" fill="#2a0a16"/>`;
    mouthPath = `<path class="lu-mouth" d="M92 152 q4 6 8 0 q4 6 8 0" fill="none" stroke="#2a0a16" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (name === "baskota") {        // beige bear cub: round ears, light muzzle
    face = `<circle cx="50" cy="62" r="20" fill="${k.b}" stroke="${k.s}" stroke-width="3"/><circle cx="50" cy="62" r="10" fill="#f6dfc4"/>
      <circle cx="150" cy="62" r="20" fill="${k.b}" stroke="${k.s}" stroke-width="3"/><circle cx="150" cy="62" r="10" fill="#f6dfc4"/>`;
    front = `<ellipse cx="100" cy="150" rx="26" ry="18" fill="#f8e6cf"/><ellipse cx="100" cy="141" rx="8" ry="5.4" fill="#5a3214"/>`;
    mouthPath = `<path class="lu-mouth" d="M92 152 q4 6 8 0 q4 6 8 0" fill="none" stroke="#5a3214" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (name === "dido") {           // mint dino: soft spikes and a little tail
    face = `<path d="M70 58 l10 -22 l12 20 M92 52 l10 -24 l12 22 M114 56 l12 -20 l10 22" fill="#8fd4b1" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/>`;
    back = `<path d="M170 160 C190 164 200 178 196 188 C186 184 176 178 168 176Z" fill="${k.b}" stroke="${k.s}" stroke-width="3" stroke-linejoin="round"/>`;
    front = `<path d="M70 168 C84 176 116 176 130 168" fill="none" stroke="#a8dcc2" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
  }
  const eyeY = name === "pingo" ? 0 : 0;
  return `<svg class="lu fr fr--${name}" viewBox="0 -32 200 232" aria-hidden="true">
    <ellipse class="lu-shadow" cx="100" cy="192" rx="62" ry="8" fill="#2a0a16" opacity=".14"/>
    <g class="lu-bod">${back}${face}
      <ellipse cx="30" cy="150" rx="11" ry="15" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>
      <ellipse class="arm-r" cx="170" cy="150" rx="11" ry="15" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>
      <path d="${body}" fill="${k.b}" stroke="${k.s}" stroke-width="3"/>${front}
      <ellipse cx="66" cy="82" rx="20" ry="10" fill="#fff" opacity="${name === "pingo" ? .22 : name === "tota" ? .32 : .6}" transform="rotate(-28 66 82)"/>
      <ellipse cx="54" cy="144" rx="13" ry="7" fill="#ff6f9f" opacity=".45"/><ellipse cx="146" cy="144" rx="13" ry="7" fill="#ff6f9f" opacity=".45"/>
      <g class="lu-eyes" transform="translate(0 ${eyeY})">${eye(72, k.iris)}${eye(128, k.iris)}</g>
      ${mouthPath}
    </g></svg>`;
}
