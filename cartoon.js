/* The Lunies world · the cartoon player.
   Turns one episode (EP_DATA) into a short film: a moving season set with parallax and weather,
   rigged friends who walk, hop, blink and talk, a narrator, music and sound effects.
   Needs lunies.js, bonnie.js, episodes.js, scenes.js loaded first.

   Voices, in this order:
   1. recorded files, if /voices/manifest.json lists the episode (see VOICES below)
   2. the phone's Arabic voice (speechSynthesis), narrator plus a pitch per friend
   3. cartoon babble made in the browser, so there is always sound */

const CARTOON = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const H = 900, GROUND = 785;
  const ar = x => String(x).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

  /* ---------------- season sets ---------------- */
  const SETS = {
    1:  { sky: ["#1c1a4f", "#5b58b8"], far: "#34327c", mid: "#45439a", ground: ["#6f6cc4", "#5a57b0"], C: { a: "#ffd166", b: "#9d8cf0", c: "#ffffff", soft: "#45439a", line: "#c9c4ff", leaf: "#7cc7a4", snow: "#fff", ink: "#fff", dark: true }, sky1: "moon", mids: ["cotton", "cloud", "cotton", "tree"], fx: "stars", music: { root: 60, scale: [0, 2, 4, 7, 9], bpm: 84, inst: "box", perc: false } },
    2:  { sky: ["#5fc0e6", "#d9f4ff"], far: "#4fb3a0", mid: "#2f9fd6", ground: ["#f4d9a0", "#e9c27c"], C: { a: "#ff8fb1", b: "#3f8fc4", c: "#ffd166", soft: "#e9c27c", line: "#2f6f9f", leaf: "#3fa176", snow: "#fff", ink: "#2f6f9f", dark: false }, sky1: "sun", mids: ["palm", "boat", "wave", "palm", "rainbow"], fx: "sparkle", music: { root: 62, scale: [0, 2, 4, 7, 9], bpm: 104, inst: "marimba", perc: true } },
    3:  { sky: ["#8fc0ee", "#eef7ff"], far: "#d6e8fb", mid: "#bcd7f5", ground: ["#ffffff", "#dfeaf8"], C: { a: "#ff8fb1", b: "#9d8cf0", c: "#ffd166", soft: "#dfeaf8", line: "#6f8fc4", leaf: "#7cc7a4", snow: "#fff", ink: "#6f8fc4", dark: false }, sky1: "sun", mids: ["cloudhouse", "cloud", "rainbow", "cloudhouse"], fx: "rain", music: { root: 65, scale: [0, 2, 4, 7, 9], bpm: 92, inst: "bell", perc: false } },
    4:  { sky: ["#10261f", "#3f8a6c"], far: "#1f4f40", mid: "#2a6150", ground: ["#2f6a55", "#245544"], C: { a: "#ff8fa3", b: "#9d8cf0", c: "#fff6a0", soft: "#245544", line: "#9fe0c0", leaf: "#56b98b", snow: "#fff", ink: "#fff6a0", dark: true }, sky1: "moon", mids: ["tree", "mushroom", "tree", "mushroom", "tree"], fx: "fireflies", music: { root: 57, scale: [0, 2, 3, 7, 9], bpm: 80, inst: "box", perc: false } },
    5:  { sky: ["#ffb3cd", "#fff0f6"], far: "#ff9cbc", mid: "#ffc0d6", ground: ["#f6d6a8", "#e9bd86"], C: { a: "#ff5c93", b: "#9d8cf0", c: "#ffd166", soft: "#e9bd86", line: "#b0124f", leaf: "#56b98b", snow: "#fff", ink: "#b0124f", dark: false }, sky1: "sun", mids: ["cupcake", "lollipop", "candy", "cupcake", "lollipop"], fx: "confetti", music: { root: 64, scale: [0, 2, 4, 5, 7, 9, 11], bpm: 116, inst: "pluck", perc: true } },
    6:  { sky: ["#0b3f5c", "#2fa0bf"], far: "#0f5470", mid: "#156a85", ground: ["#e8d4a0", "#d4bb80"], C: { a: "#ff9e80", b: "#8fa8ff", c: "#ffd166", soft: "#d4bb80", line: "#d6ecff", leaf: "#56b98b", snow: "#fff", ink: "#d6ecff", dark: true }, sky1: null, mids: ["seaweed", "coral", "shell", "seaweed", "coral"], fx: "bubbles", music: { root: 58, scale: [0, 2, 4, 7, 9], bpm: 76, inst: "bell", perc: false } },
    7:  { sky: ["#a8dcff", "#f0fbff"], far: "#9fd98a", mid: "#7fc96a", ground: ["#6fbf5a", "#58a847"], C: { a: "#ff8fb1", b: "#b98cf0", c: "#ffd166", soft: "#58a847", line: "#2f7a46", leaf: "#3fa176", snow: "#fff", ink: "#2f7a46", dark: false }, sky1: "sun", mids: ["flower", "flower", "tree", "flower", "butterfly"], fx: "petals", music: { root: 67, scale: [0, 2, 4, 7, 9], bpm: 96, inst: "marimba", perc: true } },
    8:  { sky: ["#0c0726", "#5a40b8"], far: "#2a1f6a", mid: "#3a2b8a", ground: ["#ece8ff", "#c9bfee"], C: { a: "#ffd166", b: "#8fa8ff", c: "#ffffff", soft: "#c9bfee", line: "#c9c4ff", leaf: "#7cc7a4", snow: "#fff", ink: "#fff", dark: true }, sky1: "planet", mids: ["cloud", "comet", "cloud", "planet"], fx: "stars", music: { root: 62, scale: [0, 2, 4, 7, 9, 11], bpm: 80, inst: "bell", perc: false } },
    9:  { sky: ["#a9cdee", "#eef6ff"], far: "#dbe9f6", mid: "#c8dcef", ground: ["#f6f9ff", "#dbe6f4"], C: { a: "#e0204f", b: "#6f8fc4", c: "#ffd166", soft: "#dbe6f4", line: "#5f7fae", leaf: "#2f8a63", snow: "#8fc3ea", ink: "#5f7fae", dark: false }, sky1: null, mids: ["pine", "snowman", "pine", "pine"], fx: "snow", music: { root: 63, scale: [0, 2, 4, 7, 9], bpm: 88, inst: "bell", perc: false } },
    10: { sky: ["#ff8fb1", "#ffe3ee"], far: "#ff6f9f", mid: "#ffb3cd", ground: ["#f6d6a8", "#e9bd86"], C: { a: "#ffd166", b: "#9d8cf0", c: "#5fc0e6", soft: "#e9bd86", line: "#9b1450", leaf: "#56b98b", snow: "#fff", ink: "#9b1450", dark: false }, sky1: "sun", mids: ["balloons", "gift", "cupcake", "balloons", "gift"], fx: "confetti", music: { root: 65, scale: [0, 2, 4, 5, 7, 9, 11], bpm: 120, inst: "pluck", perc: true } }
  };

  /* ---------------- rigging a friend ---------------- */
  // pose() gives the drawing; here hooks are added so eyes blink, the mouth talks and the body squashes.
  function rig(name, o = {}) {
    const k = FRIENDS[name];
    let s = pose(name, Object.assign({}, o, { at: [0, 0, 200] }));
    const eyesNow = eye(72, k.iris) + eye(128, k.iris);
    if (s.includes(eyesNow)) s = s.replace(eyesNow, `<g class="h-eyes">${eyesNow}</g>`);
    // the closed mouth, if any, gets a hook so it hides while the open one shows
    s = s.replace(/<path class="lu-mouth"/, '<path class="lu-mouth h-mc"');
    const open = `<g class="h-mo" opacity="0"><ellipse cx="100" cy="${name === "pingo" ? 156 : 151}" rx="10" ry="9" fill="#8a0030" stroke="${INK}" stroke-width="2.5"/><ellipse cx="100" cy="${name === "pingo" ? 160 : 155}" rx="5" ry="3.5" fill="#ff8fb1"/></g>`;
    const end = s.lastIndexOf("</g></svg>");
    s = s.slice(0, end) + open + s.slice(end);
    return s.replace('<g class="fr">', "").replace(/<\/g>$/, "");
  }

  /* ---------------- sound ---------------- */
  const AU = { ctx: null, master: null, music: null, sfx: null, voice: null, on: true, voices: [], arVoice: null, recorded: null };
  function audioInit() {
    if (AU.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    AU.ctx = new C();
    AU.master = AU.ctx.createGain(); AU.master.gain.value = .9; AU.master.connect(AU.ctx.destination);
    const comp = AU.ctx.createDynamicsCompressor(); comp.connect(AU.master);
    AU.music = AU.ctx.createGain(); AU.music.gain.value = .16; AU.music.connect(comp);
    AU.sfx = AU.ctx.createGain(); AU.sfx.gain.value = .32; AU.sfx.connect(comp);
    AU.voice = AU.ctx.createGain(); AU.voice.gain.value = .3; AU.voice.connect(comp);
    AU.noise = AU.ctx.createBuffer(1, AU.ctx.sampleRate, AU.ctx.sampleRate);
    const d = AU.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function tone(dest, f, t, dur, type = "sine", g = .5, attack = .005, release = null) {
    const c = AU.ctx, o = c.createOscillator(), v = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + attack);
    v.gain.exponentialRampToValueAtTime(.0008, t + (release || dur));
    o.connect(v); v.connect(dest); o.start(t); o.stop(t + (release || dur) + .05);
    return o;
  }
  function noiseHit(dest, t, dur, freq, g, type = "highpass") {
    const c = AU.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain();
    s.buffer = AU.noise; f.type = type; f.frequency.value = freq;
    v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f); f.connect(v); v.connect(dest); s.start(t); s.stop(t + dur + .02);
  }
  const SFX = {
    pop() { if (!AU.ctx) return; const t = AU.ctx.currentTime, o = tone(AU.sfx, 520, t, .12, "sine", .6); o.frequency.exponentialRampToValueAtTime(1100, t + .08); },
    boing() { if (!AU.ctx) return; const t = AU.ctx.currentTime, o = tone(AU.sfx, 180, t, .35, "triangle", .5); o.frequency.exponentialRampToValueAtTime(520, t + .12); o.frequency.exponentialRampToValueAtTime(260, t + .32); },
    sparkle() { if (!AU.ctx) return; const t = AU.ctx.currentTime; [0, 4, 7, 12, 16].forEach((s, i) => tone(AU.sfx, mtof(84 + s), t + i * .06, .3, "sine", .22)); },
    whoosh() { if (!AU.ctx) return; const t = AU.ctx.currentTime, c = AU.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain();
      s.buffer = AU.noise; f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + .45);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.35, t + .2); v.gain.exponentialRampToValueAtTime(.001, t + .6);
      s.connect(f); f.connect(v); v.connect(AU.sfx); s.start(t); s.stop(t + .65); },
    step() { if (!AU.ctx) return; noiseHit(AU.sfx, AU.ctx.currentTime, .06, 900, .18, "lowpass"); },
    boom() { if (!AU.ctx) return; const t = AU.ctx.currentTime, o = tone(AU.sfx, 120, t, .7, "sine", .9); o.frequency.exponentialRampToValueAtTime(40, t + .5); noiseHit(AU.sfx, t, .5, 400, .5, "lowpass"); },
    sad() { if (!AU.ctx) return; const t = AU.ctx.currentTime, o = tone(AU.sfx, 440, t, .6, "triangle", .3); o.frequency.exponentialRampToValueAtTime(260, t + .55); },
    tada() { if (!AU.ctx) return; const t = AU.ctx.currentTime; [[0, 0], [.12, 4], [.24, 7], [.42, 12]].forEach(([d, s]) => { tone(AU.sfx, mtof(72 + s), t + d, .5, "triangle", .35); tone(AU.sfx, mtof(60 + s), t + d, .5, "sine", .2); }); }
  };

  /* music: a small looping tune made from the episode number and the season's scale */
  const MUSIC = { timer: null, next: 0, step: 0, notes: null, cfg: null, duck: 1 };
  function musicStart(n, season) {
    if (!AU.ctx) return;
    const cfg = SETS[season].music, r = rng(n * 7919);
    const sc = cfg.scale, prog = [0, 5, 3, 4];   // I vi IV V as scale steps
    const notes = [];
    for (let bar = 0; bar < 8; bar++) for (let st = 0; st < 8; st++) {
      const chord = prog[bar % 4];
      const play = st === 0 || r() < (st % 2 ? .35 : .65);
      const deg = chord + Math.floor(r() * 5) - (st === 0 ? Math.floor(r() * 2) * 2 : 0);
      notes.push(play ? deg : null);
    }
    MUSIC.notes = notes; MUSIC.cfg = cfg; MUSIC.step = 0; MUSIC.next = AU.ctx.currentTime + .1; MUSIC.prog = prog;
    clearInterval(MUSIC.timer);
    MUSIC.timer = setInterval(() => {
      if (!AU.ctx || AU.ctx.state !== "running") return;
      const spb = 60 / cfg.bpm / 2;   // eighth notes
      while (MUSIC.next < AU.ctx.currentTime + .15) {
        const i = MUSIC.step % notes.length, bar = Math.floor(i / 8), t = MUSIC.next, chord = prog[bar % 4];
        const pitch = deg => cfg.root + 12 * Math.floor(deg / sc.length) + sc[((deg % sc.length) + sc.length) % sc.length];
        const g = .5 * MUSIC.duck;
        if (notes[i] !== null) {
          const f = mtof(pitch(notes[i]) + 12);
          if (cfg.inst === "box") { tone(AU.music, f, t, .6, "sine", g * .8); tone(AU.music, f * 2, t, .25, "sine", g * .2); }
          else if (cfg.inst === "marimba") { tone(AU.music, f, t, .3, "triangle", g * .9); tone(AU.music, f * 4, t, .06, "sine", g * .15); }
          else if (cfg.inst === "bell") { tone(AU.music, f, t, .9, "sine", g * .6); tone(AU.music, f * 2.76, t, .4, "sine", g * .12); }
          else { tone(AU.music, f, t, .22, "square", g * .25); tone(AU.music, f, t, .3, "triangle", g * .5); }
        }
        if (i % 8 === 0) { const b = mtof(pitch(chord) - 12); tone(AU.music, b, t, spb * 7, "triangle", g * .55, .02); [0, 2, 4].forEach(x => tone(AU.music, mtof(pitch(chord + x)), t, spb * 8, "sine", g * .09, .3)); }
        if (i % 8 === 4) tone(AU.music, mtof(pitch(chord + 4) - 12), t, spb * 3, "triangle", g * .35, .02);
        if (cfg.perc) { noiseHit(AU.music, t, .04, 7000, g * (i % 2 ? .12 : .22)); if (i % 4 === 0) { const k = tone(AU.music, 110, t, .18, "sine", g * .7); k.frequency.exponentialRampToValueAtTime(50, t + .15); } }
        MUSIC.next += spb; MUSIC.step++;
      }
    }, 30);
  }
  function musicStop() { clearInterval(MUSIC.timer); MUSIC.timer = null; }

  /* voices */
  const VOICE = {
    narrator: { pitch: 1, rate: .95, babble: { f: 300, wave: "triangle" } },
    bonnie: { pitch: 1.45, rate: 1, babble: { f: 520, wave: "sine" } },
    pingo: { pitch: 1.15, rate: 1.05, babble: { f: 400, wave: "square" } },
    fulla: { pitch: 1.6, rate: .95, babble: { f: 600, wave: "sine" } },
    tota: { pitch: 1.8, rate: 1.12, babble: { f: 720, wave: "triangle" } },
    baskota: { pitch: .7, rate: .9, babble: { f: 210, wave: "triangle" } },
    dido: { pitch: 1.05, rate: 1, babble: { f: 330, wave: "sawtooth" } }
  };
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const all = speechSynthesis.getVoices();
    AU.arVoice = all.find(v => /^ar[-_]EG/i.test(v.lang)) || all.find(v => /^ar/i.test(v.lang)) || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function babble(who, text, onSyl, tok) {
    return new Promise(res => {
      if (!AU.ctx || !AU.on) return res();
      const v = VOICE[who].babble, n = Math.max(3, Math.round(text.replace(/\s/g, "").length / 2.3));
      const c = AU.ctx, start = c.currentTime + .05, len = .115;
      const r = rng(text.length * 31 + n);
      for (let i = 0; i < n; i++) {
        const t = start + i * len * (1 + (r() < .12 ? 1.4 : 0) * 0);
        const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
        o.type = v.wave; const p = v.f * Math.pow(2, (Math.sin(i * .9) * 3 + (r() - .5) * 4) / 12);
        o.frequency.setValueAtTime(p, t); o.frequency.linearRampToValueAtTime(p * (r() < .5 ? 1.12 : .9), t + len * .8);
        f.type = "bandpass"; f.frequency.value = [800, 1200, 1700, 2300][Math.floor(r() * 4)]; f.Q.value = 2.5;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.9, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + len * .85);
        o.connect(f); f.connect(g); g.connect(AU.voice); o.start(t); o.stop(t + len);
        const low = c.createOscillator(), lg = c.createGain(); low.frequency.value = p; low.type = "sine";
        lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(.35, t + .01); lg.gain.exponentialRampToValueAtTime(.001, t + len * .8);
        low.connect(lg); lg.connect(AU.voice); low.start(t); low.stop(t + len);
      }
      const total = n * len * 1000 + 150; let k = 0;
      const iv = setInterval(() => { if (tok.dead) { clearInterval(iv); return res(); } onSyl && onSyl(k++ % 2 === 0); }, len * 1000);
      setTimeout(() => { clearInterval(iv); onSyl && onSyl(false); res(); }, total);
    });
  }
  function tts(who, text, onTalk, tok) {
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ""));
      u.voice = AU.arVoice; u.lang = AU.arVoice.lang; u.pitch = VOICE[who].pitch; u.rate = VOICE[who].rate; u.volume = 1;
      let done = false, iv = null;
      const finish = () => { if (done) return; done = true; clearInterval(iv); onTalk && onTalk(false); res(); };
      u.onstart = () => { iv = setInterval(() => { if (tok.dead) return finish(); onTalk && onTalk(Math.random() < .62); }, 110); };
      u.onend = finish; u.onerror = finish;
      setTimeout(finish, 2500 + text.length * 140);   // never hang on a voice that does not answer
      speechSynthesis.speak(u);
    });
  }
  function playFile(url, onTalk, tok) {
    return new Promise(res => {
      const a = new Audio(url); let iv = null;
      const finish = () => { clearInterval(iv); onTalk && onTalk(false); res(); };
      a.onplay = () => { iv = setInterval(() => { if (tok.dead) { a.pause(); return finish(); } onTalk && onTalk(Math.random() < .62); }, 110); };
      a.onended = finish; a.onerror = finish; a.play().catch(finish);
    });
  }
  async function speak(who, text, onTalk, tok, lineId) {
    if (!AU.on) { await wait(900 + text.length * 55, tok); return; }
    if (AU.recorded && lineId && AU.recorded.has(lineId)) return playFile(`/voices/${lineId}.mp3`, onTalk, tok);
    MUSIC.duck = .45;
    try {
      if (AU.arVoice) await tts(who, text, onTalk, tok);
      else await babble(who, text, onTalk, tok);
    } finally { MUSIC.duck = 1; }
  }

  /* ---------------- clock, waits, tweens ---------------- */
  let paused = false, clock = 0, last = performance.now();
  const waits = new Set();
  function wait(ms, tok) {
    return new Promise(res => { const w = { until: clock + ms, res, tok }; waits.add(w); });
  }
  function tickWaits() { for (const w of waits) if (clock >= w.until || (w.tok && w.tok.dead)) { waits.delete(w); w.res(); } }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  /* ---------------- the stage ---------------- */
  let ST = null;
  function buildStage(root, n) {
    const d = EP_DATA.eps[n - 1], S = SETS[d.s], C = S.C, r = rng(n * 4231);
    root.innerHTML = `<svg class="world" xmlns="${NS}" preserveAspectRatio="xMidYMid slice"><defs>${BOW_DEFS}
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S.sky[0]}"/><stop offset="1" stop-color="${S.sky[1]}"/></linearGradient>
        <filter id="edge-pingo" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#7d84c4"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="edge-tota" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#ff9cbc"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect class="sky" x="-5000" y="-200" width="20000" height="1300" fill="url(#skyG)"/>
      <g class="L L-cel"></g><g class="L L-far"></g><g class="L L-mid"></g><g class="L L-gnd"></g><g class="L L-act"></g><g class="L L-front"></g></svg>
      <canvas class="fx"></canvas>`;
    const svg = root.querySelector(".world"), L = k => svg.querySelector(".L-" + k);
    const WIDTH = 7000;
    // sky thing (moon, sun, planet) and twinkles, almost still
    let cel = "";
    if (S.sky1 === "moon") cel += moon(0, 0, 60, { moon: "#fff3b0", moonE: "#f2cf5c" }).replace(/<g mask/, '<g class="c-glow" mask');
    if (S.sky1 === "sun") cel += EL.sun(0, 0, .9, C);
    if (S.sky1 === "planet") cel += EL.planet(0, 0, 1, C);
    L("cel").innerHTML = `<g class="cel-pos">${cel}</g>` + (C.dark ? Array.from({ length: 60 }, (_, i) => twinkle((i * 337) % WIDTH - 1000, 40 + (i * 97) % 420, 4 + (i % 4) * 3, i % 3 ? "#fff" : "#ffd166", .4 + (i % 3) * .2)).join("") : "");
    // far hills: one long soft line
    let far = `M-2000 ${GROUND - 120}`;
    for (let x = -2000; x <= WIDTH; x += 300) far += ` Q${x + 150} ${GROUND - 220 - r() * 140} ${x + 300} ${GROUND - 120 - r() * 40}`;
    L("far").innerHTML = `<path d="${far} V1100 H-2000Z" fill="${S.far}"/>` +
      (d.s === 2 ? `<path d="M-2000 ${GROUND - 70} H${WIDTH} V1100 H-2000Z" fill="${S.mid}"/>` : "");
    // middle: season things spaced along the road
    let mid = "";
    for (let x = -600, i = 0; x < WIDTH; x += 260 + r() * 260, i++) {
      const k = S.mids[i % S.mids.length], y = ["cloud", "comet", "planet", "rainbow", "balloons", "butterfly", "cloudhouse"].includes(k) ? 200 + r() * 260 : GROUND - 60;
      if (k === "wave") mid += EL.wave(x, GROUND - 40, 1.4, C);
      else mid += `<g class="el ${["cloud", "balloons", "butterfly", "comet", "cloudhouse"].includes(k) ? "fl" : ""}">${EL[k](x, y, (SCALE[k] || .85) * (1.35 + r() * .35), C, r)}</g>`;
    }
    L("mid").innerHTML = mid;
    // ground band with a little road
    L("gnd").innerHTML = `<rect x="-3000" y="${GROUND - 20}" width="${WIDTH + 6000}" height="400" fill="${S.ground[0]}"/>
      <path d="M-3000 ${GROUND - 20} ${Array.from({ length: 60 }, (_, i) => `Q${-3000 + i * 200 + 100} ${GROUND - 34} ${-3000 + i * 200 + 200} ${GROUND - 20}`).join(" ")}" fill="none" stroke="${S.ground[1]}" stroke-width="10"/>
      ${Array.from({ length: 80 }, (_, i) => `<ellipse cx="${-2000 + i * 113}" cy="${GROUND + 40 + (i % 3) * 22}" rx="${18 + (i % 4) * 6}" ry="5" fill="${S.ground[1]}" opacity=".6"/>`).join("")}`;
    // foreground: a few bigger things passing in front, blurred feel
    let front = "";
    for (let x = 300, i = 0; x < WIDTH; x += 900 + r() * 700, i++) front += `<g opacity=".95">${EL[S.mids[(i + 2) % S.mids.length]] && !["cloud", "comet", "planet", "rainbow", "balloons", "butterfly", "cloudhouse", "wave"].includes(S.mids[(i + 2) % S.mids.length]) ? EL[S.mids[(i + 2) % S.mids.length]](x, H + 60, 1.25, C, r) : ""}</g>`;
    L("front").innerHTML = front;
    ST = { root, svg, L, cam: 0, camTo: 0, camFrom: 0, camT0: 0, camDur: 1, W: 1600, actors: {}, season: d.s, S, fx: makeFx(root.querySelector(".fx"), S.fx), shake: 0 };
    resize(); addEventListener("resize", resize);
    return ST;
  }
  function resize() {
    if (!ST) return;
    const w = ST.root.clientWidth || innerWidth, h = ST.root.clientHeight || innerHeight;
    ST.W = Math.round(H * w / h);
    ST.svg.setAttribute("viewBox", `0 0 ${ST.W} ${H}`);
    ST.scale = h / H;
    ST.charW = Math.max(120, Math.min(250, ST.W * .26));
    const cv = ST.fx.cv; cv.width = w * Math.min(2, devicePixelRatio || 1); cv.height = h * Math.min(2, devicePixelRatio || 1);
    ST.fx.dpr = Math.min(2, devicePixelRatio || 1);
  }
  const PAR = { cel: .04, far: .25, mid: .55, gnd: 1, act: 1, front: 1.35 };

  /* ---------------- weather ---------------- */
  function makeFx(cv, kind) {
    const ctx = cv.getContext("2d"), P = [];
    const cols = { confetti: ["#ff5c93", "#ffd166", "#5fc0e6", "#8fdcb0", "#b98cf0"], petals: ["#ffb3cd", "#ff8fb1", "#fff"] };
    const add = () => {
      const p = { x: Math.random(), y: kind === "bubbles" ? 1.1 : -.1, vx: (Math.random() - .5) * .02, vy: .04 + Math.random() * .06, s: 3 + Math.random() * 6, a: Math.random() * 6.28, c: (cols[kind] || ["#fff"])[Math.floor(Math.random() * ((cols[kind] || [1]).length))], life: 0 };
      if (kind === "stars" || kind === "fireflies" || kind === "sparkle") { p.y = Math.random() * .7; p.vy = 0; p.vx = (Math.random() - .5) * .01; }
      if (kind === "bubbles") p.vy = -(.05 + Math.random() * .05);
      if (kind === "rain") { p.vy = .9; p.s = 10 + Math.random() * 10; }
      P.push(p);
    };
    const max = { snow: 90, confetti: 70, petals: 40, bubbles: 40, rain: 70, stars: 40, fireflies: 30, sparkle: 26 }[kind] || 30;
    return { cv, dpr: 1, burst() { for (let i = 0; i < 80; i++) { const p = { x: .5 + (Math.random() - .5) * .2, y: .45, vx: (Math.random() - .5) * .6, vy: -(.2 + Math.random() * .5), s: 5 + Math.random() * 6, a: Math.random() * 6, c: ["#ff5c93", "#ffd166", "#5fc0e6", "#8fdcb0", "#b98cf0"][i % 5], life: 0, g: true }; P.push(p); } },
      step(dt) {
        const w = cv.width, h = cv.height; ctx.clearRect(0, 0, w, h);
        while (P.filter(p => !p.g).length < max) add();
        for (let i = P.length - 1; i >= 0; i--) {
          const p = P[i]; p.life += dt;
          if (p.g) { p.vy += .9 * dt; }
          p.x += (p.vx + (kind === "snow" || kind === "petals" ? Math.sin(p.life * 1.5 + p.a) * .015 : 0)) * dt; p.y += p.vy * dt; p.a += dt * 2;
          const X = p.x * w, Y = p.y * h, s = p.s * this.dpr;
          ctx.globalAlpha = 1;
          if (p.g || kind === "confetti" || kind === "petals") { ctx.save(); ctx.translate(X, Y); ctx.rotate(p.a); ctx.fillStyle = p.c; if (kind === "petals" && !p.g) { ctx.beginPath(); ctx.ellipse(0, 0, s, s * .55, 0, 0, 6.28); ctx.fill(); } else ctx.fillRect(-s / 2, -s, s, s * 2); ctx.restore(); }
          else if (kind === "snow") { ctx.fillStyle = "#fff"; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(X, Y, s * .6, 0, 6.28); ctx.fill(); }
          else if (kind === "bubbles") { ctx.strokeStyle = "rgba(220,240,255,.8)"; ctx.lineWidth = 2 * this.dpr; ctx.beginPath(); ctx.arc(X, Y, s * 1.3, 0, 6.28); ctx.stroke(); }
          else if (kind === "rain") { ctx.strokeStyle = "rgba(120,170,230,.6)"; ctx.lineWidth = 2 * this.dpr; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - 2, Y + s); ctx.stroke(); }
          else if (kind === "fireflies") { const a = .4 + .6 * Math.abs(Math.sin(p.life * 2 + p.a)); ctx.fillStyle = `rgba(255,246,160,${a * .35})`; ctx.beginPath(); ctx.arc(X, Y, s * 2.4, 0, 6.28); ctx.fill(); ctx.fillStyle = `rgba(255,246,160,${a})`; ctx.beginPath(); ctx.arc(X, Y, s * .7, 0, 6.28); ctx.fill(); }
          else { const a = .3 + .7 * Math.abs(Math.sin(p.life * 2.2 + p.a)); ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.arc(X, Y, s * .5, 0, 6.28); ctx.fill(); }
          if (p.y > 1.2 || p.y < -.3 || p.x < -.2 || p.x > 1.2 || ((kind === "stars" || kind === "fireflies" || kind === "sparkle") && p.life > 6 && !p.g)) P.splice(i, 1);
        }
      } };
  }

  /* ---------------- actors ---------------- */
  function actor(name, o) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "actor");
    g.innerHTML = `<g class="a-pos"><g class="a-flip"><g class="a-body">${(name === "pingo" || name === "tota") ? `<g filter="url(#edge-${name})">${rig(name, o)}</g>` : rig(name, o)}</g></g></g>`;
    ST.L("act").appendChild(g);
    const a = { name, g, pos: g.querySelector(".a-pos"), flip: g.querySelector(".a-flip"), body: g.querySelector(".a-body"),
      eyes: g.querySelector(".h-eyes"), mo: g.querySelector(".h-mo"), mc: g.querySelector(".h-mc"),
      x: 0, y: 0, face: 1, hop: 0, jumpT: -1, talk: false, mouth: false, blinkAt: clock + 1500 + Math.random() * 2500, blink: 0,
      move: null, phase: Math.random() * 6, shake: 0, sad: 0, sleep: o && o.eyes === "sleep", k: 1 };
    ST.actors[name] = a;
    return a;
  }
  function drawActor(a, dt) {
    const s = ST.charW * a.k / 200;
    if (a.move) {
      const k = Math.min(1, (clock - a.move.t0) / a.move.dur), e = ease(k);
      a.x = a.move.x0 + (a.move.x1 - a.move.x0) * e;
      a.hop = Math.abs(Math.sin(k * Math.PI * a.move.hops)) * 34;
      if (Math.floor(k * a.move.hops * 2) !== a.move.lastStep) { a.move.lastStep = Math.floor(k * a.move.hops * 2); if (a.move.lastStep % 2) SFX.step(); }
      if (k >= 1) { a.move.res(); a.move = null; a.hop = 0; }
    }
    let jy = 0, sq = 1;
    if (a.jumpT >= 0) {
      const k = (clock - a.jumpT) / 650;
      if (k >= 1) a.jumpT = -1; else { jy = Math.sin(k * Math.PI) * 150; sq = k < .12 ? 1 - k * 1.6 : k > .9 ? 1 - (1 - k) * 2 : 1.08; }
    }
    const t = clock / 1000;
    const bob = Math.sin(t * 3 + a.phase) * 4 + (a.talk ? Math.abs(Math.sin(t * 14)) * 6 : 0);
    const sy = sq * (1 + Math.sin(t * 3 + a.phase) * .018) * (1 - a.sad * .06);
    const sx = (2 - sy) * 1;
    const shx = a.shake ? (Math.random() - .5) * 10 : 0;
    const X = a.x + shx, Y = GROUND - 222 * s - a.hop - jy - bob;
    a.pos.setAttribute("transform", `translate(${X - 100 * s} ${Y}) scale(${s})`);
    a.flip.setAttribute("transform", a.face < 0 ? "translate(200 0) scale(-1 1)" : "");
    a.body.setAttribute("transform", `translate(100 222) scale(${sx} ${sy}) rotate(${a.sad * -4 + (a.move ? Math.sin(t * 16) * 3 : 0)}) translate(-100 -222)`);
    // blink
    if (a.eyes && !a.sleep) {
      if (clock > a.blinkAt) { a.blink = 1; a.blinkAt = clock + 2200 + Math.random() * 3000; }
      const bs = a.blink > 0 ? .12 : 1; if (a.blink > 0) a.blink -= dt / 130;
      a.eyes.setAttribute("transform", `translate(0 118) scale(1 ${bs}) translate(0 -118)`);
    }
    if (a.mo) { a.mo.setAttribute("opacity", a.mouth ? 1 : 0); if (a.mc) a.mc.setAttribute("opacity", a.mouth ? 0 : 1); }
  }
  const walk = (a, x1, dur, tok) => new Promise(res => { a.face = x1 < a.x ? -1 : 1; a.move = { x0: a.x, x1, t0: clock, dur, hops: Math.max(2, Math.round(Math.abs(x1 - a.x) / 90)), res, lastStep: 0 }; });
  const jump = a => { a.jumpT = clock; SFX.boing(); };

  /* ---------------- overlays: subtitles and speech bubbles ---------------- */
  let UI = null;
  function sub(text, who) {
    UI.sub.innerHTML = text ? `<span class="who">${who === "narrator" ? "الراوي" : FRIENDS[who].ar}</span><span class="tx"></span>` : "";
    UI.sub.classList.toggle("on", !!text);
    return UI.sub.querySelector(".tx");
  }
  function typeInto(el, text, ms, tok) {
    if (!el) return;
    const steps = text.length; let i = 0;
    const iv = setInterval(() => { if (tok.dead) return clearInterval(iv); if (paused) return; i++; el.textContent = text.slice(0, i); if (i >= steps) clearInterval(iv); }, Math.max(18, ms / steps));
  }
  function bubble(a, text) {
    UI.bub.textContent = text; UI.bub.classList.add("on"); UI.bub.dataset.who = a ? a.name : "";
    UI.bubFor = a;
  }
  function bubbleOff() { UI.bub.classList.remove("on"); UI.bubFor = null; }
  function placeBubble() {
    const a = UI.bubFor; if (!a) return;
    const s = ST.charW * a.k / 200, sx = (a.x - ST.cam) * ST.scale, sy = (GROUND - 240 * s - a.hop) * ST.scale;
    const w = UI.bub.offsetWidth, vw = ST.root.clientWidth;
    UI.bub.style.left = Math.max(8, Math.min(vw - w - 8, sx - w / 2)) + "px";
    UI.bub.style.top = Math.max(60, sy - UI.bub.offsetHeight - 8) + "px";
    UI.bub.style.setProperty("--tail", (sx - Math.max(8, Math.min(vw - w - 8, sx - w / 2))) + "px");
  }

  /* someone says something: subtitle + voice + mouth */
  async function line(who, text, tok, lineId) {
    const a = who === "narrator" ? null : ST.actors[who];
    let el;
    if (a) { sub(""); bubble(a, ""); el = UI.bub; for (const k in ST.actors) if (ST.actors[k] !== a) ST.actors[k].face = ST.actors[k].x < a.x ? 1 : -1; }
    else el = sub(text, who);
    typeInto(el, text, Math.min(2600, 40 * text.length), tok);
    await speak(who, text, open => { if (a) { a.mouth = open; a.talk = true; } }, tok, lineId);
    if (a) { a.talk = false; a.mouth = false; }
    await wait(350, tok);
    if (a) bubbleOff();
  }

  /* ---------------- camera ---------------- */
  function camTo(x, dur, tok) {
    ST.camFrom = ST.cam; ST.camTo = x; ST.camT0 = clock; ST.camDur = dur;
    if (dur > 300) SFX.whoosh();
    return wait(dur, tok);
  }

  /* ---------------- the script ---------------- */
  const NAMES = { "بوني": "bonnie", "بينجو": "pingo", "فُلّة": "fulla", "فلة": "fulla", "كوكي": "tota", "توتة": "tota", "بسكوتة": "baskota", "ديدو": "dido" };
  const mentioned = t => { const out = []; for (const [w, k] of Object.entries(NAMES)) { const i = t.indexOf(w); if (i >= 0 && !out.some(o => o[1] === k)) out.push([i, k]); } return out.sort((a, b) => a[0] - b[0]).map(o => o[1]); };
  const REACT = ["واو!", "حلو أوي!", "هيييه!", "يا سلام!", "إحنا معاك!", "يلا بينا!", "ههههه!", "مش معقول!", "برافو عليك!", "أنا كمان!"];
  const ANSWER = ["يلا نكمّل!", "تعالوا ورايا!", "مع بعض أحلى!", "شكرًا يا صحابي!", "هنعرف إزاي؟", "ده أحلى يوم!"];
  const HELLO = { bonnie: "أنا بوني!", pingo: "وأنا بينجو!", fulla: "أنا فُلّة!", tota: "وأنا كوكي!", baskota: "أنا بسكوتة!", dido: "وأنا ديدو!" };

  function buildShots(n) {
    const d = EP_DATA.eps[n - 1];
    const sentences = (d.c.match(/[^.!؟…]+[.!؟…»]*\s*/g) || [d.c]).map(s => s.trim()).filter(Boolean);
    const shots = [{ k: "open" }];
    let lastHero = "bonnie";
    sentences.forEach((t, i) => {
      const who = mentioned(t); const hero = who[0] || lastHero; lastHero = hero;
      const parts = []; let rest = t;
      const re = /«([^»]+)»/g; let m, pos = 0;
      while ((m = re.exec(t))) { if (m.index > pos) parts.push(["narrator", t.slice(pos, m.index).trim()]); parts.push([hero, m[1].trim()]); pos = m.index + m[0].length; }
      if (pos < t.length) parts.push(["narrator", t.slice(pos).trim()]);
      shots.push({ k: "story", i, t, cast: [...new Set([hero, ...who.slice(1), FR[(i * 2 + 1) % 6]])].slice(0, 3), parts: parts.filter(p => p[1].replace(/[.،,!؟…\s]/g, "")) });
    });
    FR.forEach((f, i) => shots.push({ k: "friend", f, buddy: FR[(i + 3) % 6] }));
    shots.push({ k: "finale" });
    return shots;
  }

  const ABORT = { abort: true };
  async function runShot(sh, idx, n, tok) {
    const Wt = async ms => { await wait(ms, tok); if (tok.dead) throw ABORT; };
    const Ln = async (...x) => { await line(...x); if (tok.dead) throw ABORT; };
    const Wk = (a, x, d) => Promise.race([walk(a, x, d, tok), wait(d + 300, tok)]).then(() => { if (tok.dead) throw ABORT; });
    const d = EP_DATA.eps[n - 1];
    // clean stage
    ST.L("act").innerHTML = ""; ST.actors = {}; bubbleOff(); sub("");
    UI.title.classList.remove("on"); UI.end.classList.remove("on");
    const W = ST.W, base = 400 + idx * 620, cx = base + W / 2;
    const sp = Math.min(W * .3, 330);
    if (sh.k === "open") {
      ST.cam = base - 900; await Wt(50);
      const kk = Math.min(1, (W - 50) / (6 * ST.charW * .92));
      FR.forEach((f, i) => { const a = actor(f, {}); a.x = cx + W; a.k = kk; });
      camTo(base, 2600, tok); await Wt(1200);
      UI.title.innerHTML = `<img src="/assets/logo-kids-hd-white.png" alt="Lonéra Kids"><p class="ttl-s">الموسم ${ar(d.s)}: ${EP_DATA.seasons[d.s - 1]}</p><h1>${d.t.split(" ").map((w, j) => `<span style="animation-delay:${.3 + j * .18}s">${w}</span>`).join(" ")}</h1><p class="ttl-n">حلقة ${ar(n)}</p>`;
      UI.title.classList.add("on"); SFX.sparkle();
      await Wt(1800);
      const order = FR, gap = Math.min(ST.charW * kk * 1.02, (W - 40) / 6);
      for (let i = 0; i < 6; i++) { const a = ST.actors[order[i]]; Wk(a, cx + (i - 2.5) * gap, 900).catch(() => {}); SFX.pop(); await Wt(260); }
      await Wt(900);
      for (const f of order) { ST.actors[f].face = 1; }
      await Ln("narrator", `عالم اللونيز… حلقة ${ar(n)}: ${d.t}`, tok, `e${n}/l00`);
      UI.title.classList.remove("on");
      for (const f of order) { jump(ST.actors[f]); await Ln(f, HELLO[f], tok, null); }
      for (let i = 0; i < 6; i++) { jump(ST.actors[order[i]]); await Wt(140); }
      await Wt(1400);
      UI.title.classList.remove("on");
      return;
    }
    if (sh.k === "story") {
      ST.cam = base - 420; camTo(base, 2200, tok);
      const cast = sh.cast;
      cast.forEach((f, i) => { const a = actor(f, {}); a.x = (i % 2 ? cx + W * .7 : cx - W * .7); });
      const spots = cast.length === 1 ? [0] : cast.length === 2 ? [-.5, .5] : [-1, 0, 1];
      await Promise.all(cast.map((f, i) => Wk(ST.actors[f], cx + spots[i] * sp * .8, 1900)));
      const t = sh.t;
      if (/بُم|بم!|خبطة|صوت/.test(t)) { ST.shake = 600; SFX.boom(); }
      if (/لقت|لقى|شاف|شافت|نجمة|نور|بيلمع/.test(t)) SFX.sparkle();
      for (const [who, text] of sh.parts) {
        if (/!/.test(text) && who === "narrator") { const a = ST.actors[cast[0]]; if (a) jump(a); }
        if (/بتعيّط|بتعيط|زعلان|زعلانة|حزين|خايف|خايفة/.test(text)) { for (const f of cast) ST.actors[f].sad = 1; SFX.sad(); }
        if (/فرحان|ضحك|بيضحك|هيييه|رقص|بيرقص/.test(text)) { for (const f of cast) jump(ST.actors[f]); }
        if (/جري|بتجري|بيجري|طلعت تجري/.test(text)) { const a = ST.actors[cast[0]]; Wk(a, a.x + (a.x < cx ? sp * 1.2 : -sp * 1.2), 900).then(() => Wk(a, cx + spots[0] * sp * .8, 900)).catch(() => {}); }
        if (/خاف|خايف|اترعب/.test(text)) { for (const f of cast) ST.actors[f].shake = 1; setTimeout(() => cast.forEach(f => ST.actors[f] && (ST.actors[f].shake = 0)), 700); }
        await Ln(who, text, tok, null);
      }
      for (const f of cast) ST.actors[f].sad = 0;
      if (cast.length > 1) {
        const r2 = rng(n * 17 + sh.i);
        jump(ST.actors[cast[1]]); await Ln(cast[1], REACT[Math.floor(r2() * REACT.length)], tok, null);
        await Ln(cast[0], ANSWER[Math.floor(r2() * ANSWER.length)], tok, null);
        if (cast[2]) { jump(ST.actors[cast[2]]); await Ln(cast[2], REACT[Math.floor(r2() * REACT.length)], tok, null); }
      }
      await Wt(500);
      return;
    }
    if (sh.k === "friend") {
      const f = sh.f, [desc, phrase] = d.f[f], o = readLine(desc);
      const ro = { eyes: o.eyes === "sleep" ? "sleep" : undefined, arms: o.arms === "hug" ? "hug" : "down", look: o.look, inFront: "", front: "" };
      if (o.hold) ro.inFront += `<g transform="translate(${o.arms === "hug" ? "100 172" : "180 150"}) scale(.9)">${HOLD[o.hold]}</g>`;
      if (o.wear && WEAR[o.wear] && o.wear !== "blanket" && o.wear !== "bubble") ro.front += WEAR[o.wear](TONE[f]);
      if (o.cast) ro.front += o.cast === "star" ? CAST.star("happy") : CAST[o.cast]();
      ST.cam = base + 300; camTo(base, 1600, tok);
      const a = actor(f, ro); a.x = cx - W * .65;
      const b = actor(sh.buddy, {}); b.x = cx + W * .7;
      UI.title.innerHTML = `<p class="ttl-chip"><i style="background:${FRIENDS[f].hex}"></i>${FRIENDS[f].ar}</p>`; UI.title.classList.add("on", "chip");
      await Wk(a, cx - (W < 700 ? sp * .25 : sp * .35), 1400);
      UI.title.classList.remove("on", "chip");
      if (o.zzz) { a.sleep = true; }
      await Ln("narrator", `${FRIENDS[f].ar} ${desc}`, tok, `e${n}/${f}-a`);
      if (o.fly || /فرحان|بيضحك|بتضحك|مبسوط/.test(desc)) jump(a);
      await Ln(f, phrase, tok, `e${n}/${f}-b`);
      Wk(b, cx + (W < 700 ? sp * .55 : sp * .75), 1000).catch(() => {}); await Wt(1100);
      jump(b);
      await Ln(sh.buddy, REACT[(n + FR.indexOf(f)) % REACT.length], tok, `e${n}/${f}-c`);
      jump(a); await Wt(500);
      await Ln(f, ANSWER[(n * 3 + FR.indexOf(f)) % ANSWER.length], tok, `e${n}/${f}-d`);
      Wk(a, cx + W, 1600).catch(() => {}); Wk(b, cx + W * 1.1, 1700).catch(() => {}); await Wt(1500);
      return;
    }
    if (sh.k === "finale") {
      ST.cam = base - 200; camTo(base, 1200, tok);
      const kk = Math.min(1, (W - 50) / (6 * ST.charW * .92)), gap = Math.min(ST.charW * kk * 1.02, (W - 40) / 6);
      FR.forEach((f, i) => { const a = actor(f, {}); a.x = cx + (i - 2.5) * gap; a.face = 1; a.k = kk; });
      await Wt(900);
      SFX.tada(); ST.fx.burst();
      for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) { jump(ST.actors[FR[(k % 2 ? 5 - i : i)]]); await Wt(170); }
      const nx = EP_DATA.eps[n];
      await Ln("narrator", nx ? `وكده خلصت حلقة النهارده! الحلقة الجاية: ${nx.t}… استنّونا!` : "وكده خلصت الحكاية… بس الحكاية لسه بادئة!", tok, `e${n}/end`);
      ST.fx.burst(); SFX.tada();
      for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) { jump(ST.actors[FR[(k % 2 ? 5 - i : i)]]); await Wt(150); }
      await Ln("bonnie", "مع السلامة يا صحابنا!", tok, `e${n}/bye`);
      await Ln("narrator", "متنساش تلم اللونيز… ستيكر مع كل أوردر!", tok, `e${n}/loyal`);
      UI.end.classList.add("on");
      return;
    }
  }

  /* ---------------- main loop ---------------- */
  function frame(now) {
    const dt = Math.min(60, now - last); last = now;
    if (!paused && ST) {
      clock += dt; tickWaits();
      const k = Math.min(1, (clock - ST.camT0) / ST.camDur);
      ST.cam = ST.camFrom + (ST.camTo - ST.camFrom) * ease(k);
      const shk = ST.shake > 0 ? (ST.shake -= dt, (Math.random() - .5) * 18) : 0;
      for (const k2 in PAR) ST.L(k2).setAttribute("transform", `translate(${-ST.cam * PAR[k2] + shk} ${k2 === "cel" ? 0 : shk * .4})`);
      const cel = ST.svg.querySelector(".cel-pos"); if (cel) cel.setAttribute("transform", `translate(${ST.cam * PAR.cel + ST.W * (ST.W < 800 ? .84 : .8)} ${ST.W < 800 ? 92 : 140}) scale(${ST.W < 800 ? .7 : 1})`);
      for (const n in ST.actors) drawActor(ST.actors[n], dt);
      placeBubble();
      ST.fx.step(dt / 1000);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- public ---------------- */
  async function play(root, ui, n, onShot) {
    UI = ui;
    buildStage(root, n);
    const shots = buildShots(n);
    let idx = 0, tok = { dead: false };
    const P = {
      shots,
      async go(i) {
        tok.dead = true; if ("speechSynthesis" in window) speechSynthesis.cancel();
        tok = { dead: false }; idx = i; onShot && onShot(i, shots.length);
        const my = tok;
        try { await runShot(shots[i], i, n, my); } catch (e) { if (e !== ABORT) console.error(e); return; }
        if (!my.dead && i + 1 < shots.length) P.go(i + 1);
      },
      pause(p) {
        paused = p;
        if (AU.ctx) p ? AU.ctx.suspend() : AU.ctx.resume();
        if ("speechSynthesis" in window) p ? speechSynthesis.pause() : speechSynthesis.resume();
      },
      sound(on) { AU.on = on; if (AU.master) AU.master.gain.value = on ? .9 : 0; if (!on && "speechSynthesis" in window) speechSynthesis.cancel(); },
      get idx() { return idx; }
    };
    return P;
  }
  async function start(n) {
    audioInit(); if (AU.ctx && AU.ctx.state !== "running") await AU.ctx.resume();
    pickVoice();
    try { const r = await fetch("/voices/manifest.json"); if (r.ok) { const m = await r.json(); AU.recorded = new Set(m.lines || []); } } catch (e) {}
    musicStart(n, EP_DATA.eps[n - 1].s);
  }
  requestAnimationFrame(frame);
  return { play, start, rig, SETS, AU, hasArabicVoice: () => !!AU.arVoice, stopMusic: musicStop };
})();
