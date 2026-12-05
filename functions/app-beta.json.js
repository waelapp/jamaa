// 🧪 رقم آخر نسخة من «جمعة تجريبي» — نقرأه من المستودع (ملف app-beta.json اللي يكتبه بناء النسخة التجريبية). © 2026 WAEL
export async function onRequest() {
  try {
    const r = await fetch("https://raw.githubusercontent.com/waelapp/jamaa/main/app-beta.json?t=" + Date.now(), {cf: {cacheTtl: 60}});
    if (r.ok) { const j = await r.json(); return new Response(JSON.stringify(j), {headers: {"content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*"}}); }
  } catch (e) { }
  return new Response('{"v":0}', {status: 503, headers: {"content-type": "application/json; charset=utf-8", "cache-control": "no-store"}});
}
