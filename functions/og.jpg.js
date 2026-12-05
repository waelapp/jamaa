// 🖼️ صورة المشاركة (واتساب/إكس/تيليجرام) 1200×630 — بناء Cloudflare ما ينسخ ملفات jpg، فنقدّمها من المستودع. © 2026 WAEL
export async function onRequest() {
  try {
    const r = await fetch("https://raw.githubusercontent.com/waelapp/jamaa/main/og.jpg", {cf: {cacheTtl: 86400, cacheEverything: true}});
    if (r.ok) return new Response(r.body, {headers: {"content-type": "image/jpeg", "cache-control": "public, max-age=86400", "access-control-allow-origin": "*"}});
  } catch (e) { }
  return Response.redirect("https://jamaaplay.com/icon-192.png", 302);
}
