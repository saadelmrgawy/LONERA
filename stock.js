/* Lonéra stock: reads what is left and holds pieces when an order goes out (Supabase, see supabase/schema.sql).
   When CONFIG.supabaseUrl is empty or the database can't be reached, the site keeps selling without stock checks. */
const LoneraDB = (() => {
  const C = typeof CONFIG !== "undefined" ? CONFIG : {};
  const on = !!(C.supabaseUrl && C.supabaseKey);
  const headers = () => {
    const h = { apikey: C.supabaseKey, "Content-Type": "application/json" };
    if (!String(C.supabaseKey).startsWith("sb_")) h.Authorization = "Bearer " + C.supabaseKey;
    return h;
  };
  async function rpc(fn, args, ms = 8000) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(C.supabaseUrl.replace(/\/$/, "") + "/rest/v1/rpc/" + fn, { method: "POST", headers: headers(), body: JSON.stringify(args || {}), signal: ctl.signal });
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error((j && (j.message || j.hint)) || ("HTTP " + r.status));
      return j;
    } finally { clearTimeout(t); }
  }
  // Map sku -> pieces left, or null when stock isn't tracked
  async function stock(collection) {
    if (!on) return null;
    try { const rows = await rpc("stock_available", { p_collection: collection }); return new Map(rows.map(r => [r.sku, r.available])); }
    catch (e) { console.warn("stock unavailable", e); return null; }
  }
  return { on, rpc, stock };
})();
