/* Lonéra store page engine (women, girls). The page gives the products; this file draws the gallery,
   the options, the price, the size guide, the sticky phone bar, and talks to the shared cart (cart.js). */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = n => `${Number(n).toLocaleString("en-US")} ج.م`;

  function mix(hex, amt) { // amt < 0 darker, > 0 lighter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round(r + (t - r) * p); g = Math.round(g + (t - g) * p); b = Math.round(b + (t - b) * p);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* A flat-lay mockup of the piece in its fabric colour, with the real print placed on it.
     o: {hex, light, view:"back"|"front", print, pw, ph, py} (print size and top in px; the piece is 400 wide) */
  let uid = 0;
  function panty(o) {
    const id = "pm" + (++uid), dark = mix(o.hex, -0.16), edge = o.light ? mix(o.hex, -0.28) : mix(o.hex, -0.3);
    const body = o.view === "front"
      ? "M50 58 C124 50 276 50 350 58 L360 112 C318 132 272 176 240 270 C226 279 174 279 160 270 C128 176 82 132 40 112 Z"
      : "M44 54 C120 46 280 46 356 54 L368 122 C332 146 284 196 254 284 C236 293 164 293 146 284 C116 196 68 146 32 122 Z";
    const band = o.view === "front"
      ? "M50 58 C124 50 276 50 350 58 L352 76 C276 68 124 68 48 76 Z"
      : "M44 54 C120 46 280 46 356 54 L358 73 C280 65 120 65 42 73 Z";
    const legs = o.view === "front"
      ? ["M360 112 C318 132 272 176 240 270", "M40 112 C82 132 128 176 160 270"]
      : ["M368 122 C332 146 284 196 254 284", "M32 122 C68 146 116 196 146 284"];
    const x = 200 - o.pw / 2;
    return `<svg class="mock" viewBox="0 0 400 320" role="img" aria-label="${esc(o.alt || "")}">
      <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
      <radialGradient id="${id}r" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <filter id="${id}s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#000" flood-opacity=".18"/></filter></defs>
      <g filter="url(#${id}s)"><path d="${body}" fill="${o.hex}" stroke="${edge}" stroke-width="${o.light ? 1.6 : 1}"/></g>
      <path d="${body}" fill="url(#${id}g)"/><path d="${body}" fill="url(#${id}r)"/>
      <path d="M200 ${o.view === "front" ? 76 : 73} V${o.view === "front" ? 268 : 282}" stroke="#000" stroke-opacity=".05" stroke-width="18"/>
      <path d="${band}" fill="${dark}"/>
      <path d="${band.split(" L")[0].replace("M", "M").replace(/C/, "C")}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.4"/>
      ${legs.map(d => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1" stroke-dasharray="3 3"/>`).join("")}
      ${o.print ? `<image href="${o.print}" x="${x}" y="${o.py}" width="${o.pw}" height="${o.ph}" preserveAspectRatio="xMidYMid meet"/>` : ""}
    </svg>`;
  }

  function loneraStore(c) {
    const BY = Object.fromEntries(c.options.map(o => [o.name, o]));
    const price = (typeof PRICES !== "undefined" && PRICES[c.col]) || {};
    const st = { n: c.defN, box: (c.defaults[c.defN] || []).slice(), size: null, q: 1, view: c.options[0].name, slide: 0, sel: null };
    const word = n => n === 1 ? c.unit[0] : c.unit[1];

    /* gallery */
    const main = $("galMain"), thumbs = $("thumbs");
    function slides() { return c.slides(BY[st.view], panty); }
    function drawGal(keep) {
      const S = slides(); if (!keep) st.slide = Math.min(st.slide, S.length - 1);
      const s = S[st.slide];
      main.innerHTML = `${s.html}<span class="gal__cap">${esc(s.cap)}</span>
        <button class="gal__nav gal__nav--p" type="button" aria-label="الصورة اللي قبلها">›</button><button class="gal__nav gal__nav--n" type="button" aria-label="الصورة اللي بعدها">‹</button>`;
      thumbs.innerHTML = S.map((x, i) => `<button type="button" aria-label="${esc(x.cap)}" aria-current="${i === st.slide}" data-i="${i}">${x.thumb || x.html}</button>`).join("");
    }
    const go = d => { const L = slides().length; st.slide = (st.slide + d + L) % L; drawGal(true); };
    thumbs.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.slide = +b.dataset.i; drawGal(true); });
    main.addEventListener("click", e => { if (e.target.closest(".gal__nav--p")) go(-1); if (e.target.closest(".gal__nav--n")) go(1); });
    let tx = null;
    main.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) go(dx > 0 ? 1 : -1); tx = null; });
    const preview = name => { st.view = name; drawGal(true); };

    /* packs */
    const seg = $("seg");
    seg.innerHTML = c.packs.map(p => { const pr = price[p.n], one = price[1];
      const save = pr && one && p.n > 1 && one * p.n > pr ? `وفّري ${money(one * p.n - pr)}` : "";
      return `<button type="button" data-n="${p.n}" aria-pressed="${p.n === st.n}"><b>${p.n}</b><small>${p.label}</small><em>${pr ? money(pr) : ""}${save ? " · " + save : ""}</em></button>`; }).join("");
    seg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); st.n = +b.dataset.n; st.box = (c.defaults[st.n] || []).slice(); st.sel = null; draw(); });

    /* options */
    const slotsEl = $("slots"), sw = $("sw");
    function draw() {
      const left = st.n - st.box.length;
      slotsEl.innerHTML = Array.from({ length: st.n }, (_, i) => { const nm = st.box[i];
        if (!nm) return `<div class="slot empty${i === st.box.length ? " next" : ""}" aria-hidden="true"></div>`;
        const o = BY[nm];
        return `<div class="slot full${st.sel === i ? " sel" : ""}" role="button" tabindex="0" data-i="${i}" aria-pressed="${st.sel === i}" aria-label="${esc(o.label)}، دوسي عشان تبدّليها" style="background:${o.hex};color:${o.light ? "#3a1a24" : "#fbefe6"}">${o.icon ? `<img src="${o.icon}" alt="">` : ""}<span>${esc(o.short || o.label)}</span><button type="button" class="x" data-rm="${i}" aria-label="شيلي ${esc(o.label)}">×</button></div>`; }).join("");
      $("left").textContent = st.sel !== null ? `اختاري ${c.noun} الجديد للقطعة اللي عليها العلامة` : left ? `فاضل ${left} ${word(left)}… اختاري من تحت، وينفع تكرري نفس ${c.noun}` : `كامل ✓ عايزة تبدّلي؟ دوسي على القطعة، وبعدين اختاري ${c.noun} الجديد`;
      sw.innerHTML = c.options.map(o => `<button type="button" data-v="${esc(o.name)}" aria-label="${left || st.sel !== null ? "اختاري" : "شوفي"} ${esc(o.label)}" title="${esc(o.label)}"><i style="background:${o.hex}">${o.swImg ? `<img src="${o.swImg}" alt="">` : ""}</i><span>${esc(o.short || o.label)}</span></button>`).join("");
      upd();
    }
    const pick = i => { st.sel = st.sel === i ? null : i; if (st.sel !== null) preview(st.box[i]); draw(); };
    slotsEl.addEventListener("click", e => { const x = e.target.closest("[data-rm]"); if (x) { st.box.splice(+x.dataset.rm, 1); st.sel = null; draw(); return; }
      const s = e.target.closest(".slot.full"); if (s) pick(+s.dataset.i); });
    slotsEl.addEventListener("keydown", e => { const s = e.target.closest(".slot.full"); if (s && !e.target.closest("[data-rm]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(+s.dataset.i); } });
    sw.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const v = b.dataset.v; preview(v);
      if (st.sel !== null) { st.box[st.sel] = v; st.sel = null; } else if (st.box.length < st.n) st.box.push(v); else return; draw(); });
    sw.addEventListener("mouseover", e => { const b = e.target.closest("button"); if (b && b.dataset.v !== st.view) preview(b.dataset.v); });
    $("clear").onclick = () => { st.box = []; st.sel = null; draw(); };

    /* sizes and size guide */
    const sizes = $("sizes"), fit = c.fit;
    sizes.innerHTML = Object.keys(fit).map(k => `<button type="button" aria-pressed="false" data-v="${k}"><b class="lat">${k}</b><small>${fit[k].replace(/^ل?(وزن تقريبي|لبنات|للبنات)\s*/, "")}</small></button>`).join("");
    sizes.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; sizes.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); st.size = b.dataset.v; upd(); });
    $("sizeRows").innerHTML = Object.keys(fit).map(k => `<tr><td class="lat">${k}</td><td>${fit[k]}</td></tr>`).join("");
    const dlg = $("sizeDlg");
    document.querySelectorAll("[data-size-guide]").forEach(b => b.onclick = () => dlg.showModal());
    dlg.querySelector("[data-close]").onclick = () => dlg.close();
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

    /* qty, price, summary */
    const q = $("q");
    $("plus").onclick = () => { st.q = Math.min(20, st.q + 1); upd(); };
    $("minus").onclick = () => { st.q = Math.max(1, st.q - 1); upd(); };
    const counted = box => { const m = {}; box.forEach(x => m[x] = (m[x] || 0) + 1); return Object.entries(m).map(([k, v]) => `${BY[k].label}${v > 1 ? " × " + v : ""}`).join("، "); };
    function upd() {
      q.textContent = st.q;
      const full = st.box.length === st.n, ready = full && !!st.size, pr = price[st.n];
      $("price").innerHTML = pr ? `<b>${money(pr * st.q)}</b><small>${st.q > 1 ? `${money(pr)} × ${st.q}` : c.kind(st.n)}</small>${price[1] && st.n > 1 && price[1] * st.n > pr ? `<span class="save">وفّري ${money((price[1] * st.n - pr) * st.q)}</span>` : ""}`
        : `<span class="ask">السعر بيتأكد معاكي على الواتساب مع الطلب</span>`;
      const msg = ready ? `${st.q} × ${c.kind(st.n)}، مقاس ${st.size}: ${counted(st.box)}` : !full ? `فاضل ${st.n - st.box.length} ${word(st.n - st.box.length)}` : "اختاري المقاس";
      $("summary").textContent = msg;
      $("add").disabled = !ready; $("wa").setAttribute("aria-disabled", !ready);
      $("mTitle").textContent = pr ? money(pr * st.q) : c.kind(st.n);
      $("mSub").textContent = ready ? `مقاس ${st.size} · ${st.q > 1 ? st.q + " × " : ""}${c.kind(st.n)}` : msg;
      $("mAdd").textContent = ready ? "أضيفي للعربة" : !full ? `كمّلي الاختيار` : "اختاري المقاس";
    }

    /* cart */
    const SHOP = makeCart({
      col: c.col, collection: c.collection,
      toItem: it => ({ sig: [it.n, it.size, it.box.slice().sort().join()].join("|"),
        title: c.kind(it.n), meta: `مقاس ${it.size}`, n: it.n,
        chips: it.box.map(nm => ({ hex: BY[nm].hex, label: BY[nm].label })),
        lines: [`${c.lineLabel}: ${counted(it.box)}`].concat(price[it.n] ? [`السعر: ${money(price[it.n])} للواحد`] : []),
        skus: Object.entries(it.box.reduce((m, nm) => (m[`${c.col}:${nm}:${it.size}`] = (m[`${c.col}:${nm}:${it.size}`] || 0) + 1, m), {})).map(([k, v]) => ({ sku: k, qty: v })) })
    });
    const item = () => ({ n: st.n, size: st.size, q: st.q, box: st.box.slice() });
    $("add").onclick = () => { SHOP.add(item()); st.q = 1; upd(); };
    $("wa").addEventListener("click", e => { e.preventDefault(); if ($("wa").getAttribute("aria-disabled") === "true") return; SHOP.checkout([item()]); });
    $("mAdd").onclick = () => {
      if (!$("add").disabled) { $("add").click(); return; }
      const target = st.box.length < st.n ? $("optColors") : $("optSizes");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    /* sticky phone bar shows once the main button scrolls away */
    const mbar = $("mbar");
    new IntersectionObserver(es => es.forEach(e => mbar.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0))).observe($("add"));

    /* reveal on scroll */
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("on"), io.unobserve(e.target))), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    draw(); drawGal();
  }
  window.loneraStore = loneraStore;
  window.loneraPanty = panty;
})();
