/* Lonéra creatures: the Lunies (one per collection) and Lulu the bow.
   Each Lunie holds its collection's symbol: girls = butterfly, women = Lunie Sima the director (beret, megaphone, clapperboard), secret = heart lock.
   Shared by the main site and the warranty pages. */
const SKIN = {
  women:  { b:"#ffedc4", s:"#e2ad5c", iris:"#d11a3c" },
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
    /* Lunie Sima, the director: beret with sunglasses, yellow scarf, megaphone and clapperboard */
    top = `<g class="lu-beret" transform="rotate(-8 100 50)">
        <circle cx="100" cy="27" r="5" fill="#2b2124"/>
        <ellipse cx="100" cy="50" rx="60" ry="19" fill="#3a2b30" stroke="#1f1518" stroke-width="3"/>
        <ellipse cx="82" cy="42" rx="20" ry="5" fill="#fff" opacity=".18"/>
        <g transform="translate(0 2)"><rect x="70" y="40" width="24" height="14" rx="6" fill="#141012" stroke="#5b4a50" stroke-width="2"/>
        <rect x="106" y="40" width="24" height="14" rx="6" fill="#141012" stroke="#5b4a50" stroke-width="2"/>
        <path d="M94 46 q6 -4 12 0" stroke="#5b4a50" stroke-width="2.5" fill="none"/>
        <path d="M75 44 l5 6 M111 44 l5 6" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/></g></g>`;
    lashes = `<path d="M58 104 l-9 -7 M57 112 l-10 -2 M142 104 l9 -7 M143 112 l10 -2" stroke="#2a0a16" stroke-width="3.4" stroke-linecap="round"/>`;
    extra = `<path class="lu-scarf" d="M34 164 C62 184 138 184 166 164 L170 176 C140 198 60 198 30 176Z" fill="#f6b928" stroke="#c98a00" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M142 180 l8 14 l11 -5 l-7 -14z" fill="#f6b928" stroke="#c98a00" stroke-width="2.4" stroke-linejoin="round"/>
      <g class="lu-mega" transform="translate(158 140) rotate(-32) scale(.78)">
        <rect x="-4" y="-5" width="12" height="10" rx="3" fill="#2b2124"/>
        <path d="M8 -6 L36 -18 L36 18 L8 6Z" fill="#f6c84a" stroke="#c98a00" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="36" cy="0" rx="4" ry="18" fill="#ffe08a" stroke="#c98a00" stroke-width="2.4"/>
        <path d="M46 -12 q7 12 0 24 M53 -18 q11 18 0 36" stroke="#f6b928" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g class="lu-clap" transform="translate(4 150) rotate(-10)">
        <rect x="0" y="8" width="36" height="24" rx="3" fill="#2b2124" stroke="#141012" stroke-width="2"/>
        <path d="M2 14 H34 M2 21 H34" stroke="#fff" stroke-width="1.6" opacity=".7"/>
        <g transform="rotate(-16 0 8)"><rect x="0" y="0" width="36" height="8" rx="2" fill="#2b2124" stroke="#141012" stroke-width="2"/>
        <path d="M6 0 l-4 8 M14 0 l-4 8 M22 0 l-4 8 M30 0 l-4 8" stroke="#fff" stroke-width="3"/></g></g>`;
  }
  if (kind === "girls") top = `<g class="lu-fly" transform="translate(100 42) rotate(-8) scale(.85)">
      <path d="M0 0 C-10 -22 -34 -24 -32 -6 C-31 6 -14 8 0 0Z" fill="#c9a7ff" stroke="#8f6fd6" stroke-width="2.4"/>
      <path d="M0 0 C-8 14 -28 20 -26 8 C-25 0 -12 -2 0 0Z" fill="#ffb3cd" stroke="#e07aa2" stroke-width="2.4"/>
      <path d="M0 0 C10 -22 34 -24 32 -6 C31 6 14 8 0 0Z" fill="#c9a7ff" stroke="#8f6fd6" stroke-width="2.4"/>
      <path d="M0 0 C8 14 28 20 26 8 C25 0 12 -2 0 0Z" fill="#ffb3cd" stroke="#e07aa2" stroke-width="2.4"/>
      <circle cx="-18" cy="-10" r="3" fill="#fff" opacity=".8"/><circle cx="18" cy="-10" r="3" fill="#fff" opacity=".8"/>
      <rect x="-3" y="-12" width="6" height="22" rx="3" fill="#5a2a6e"/>
      <path d="M-1 -12 q-4 -9 -9 -11 M1 -12 q4 -9 9 -11" stroke="#5a2a6e" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  if (kind === "kids") top = `<svg x="78" y="160" width="44" height="30" viewBox="0 0 120 80" color="#ff5c93"><use href="#bow"/></svg>`;
  if (kind === "secret") extra = `
    <g fill="none" stroke="#1a0008" stroke-width="8"><ellipse cx="72" cy="118" rx="22" ry="25"/><ellipse cx="128" cy="118" rx="22" ry="25"/><path d="M93 110 q7 -7 14 0"/></g>
    <g fill="none" stroke="#ffd166" stroke-width="2"><ellipse cx="72" cy="118" rx="26" ry="29"/><ellipse cx="128" cy="118" rx="26" ry="29"/></g>
    <path d="M152 96 q24 -28 34 -48 q2 30 -26 56z" fill="#ffd166"/><path d="M156 98 q18 -22 26 -40" stroke="#e6a800" stroke-width="2" fill="none"/>
    <g class="lu-lock" transform="translate(22 132)"><path d="M-9 0 V-9 C-9 -21 9 -21 9 -9 V0" fill="none" stroke="#e6a800" stroke-width="4.5"/>
      <path d="M0 26 C-16 16 -22 8 -20 0 C-18 -6 -10 -6 -7 -3 H7 C10 -6 18 -6 20 0 C22 8 16 16 0 26Z" fill="#ffd166" stroke="#c48a00" stroke-width="2.4"/>
      <circle cx="0" cy="6" r="3.4" fill="#6d0024"/><path d="M-1.6 8 L-2.6 15 H2.6 L1.6 8Z" fill="#6d0024"/></g>`;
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
