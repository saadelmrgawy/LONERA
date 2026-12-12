/* Episode and label codes are random; the site only keeps a hash of each one, so a code can't be guessed or read from the files. */
async function loneraLookup(kind, code) {
  code = String(code || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (code.length < 6 || code.length > 12 || !(window.crypto && crypto.subtle)) return null;
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(kind + ":" + code));
  const hex = Array.from(new Uint8Array(h), b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
  try { const r = await fetch("/c/" + hex + ".json", { cache: "force-cache" }); return r.ok ? await r.json() : null; } catch (e) { return null; }
}
