// 🧩 جَمعة — صفحة الشروط من الخادم: جدول الباقات والأسعار يتكتب داخل الصفحة قبل ما توصل
// (لمحركات البحث وأدوات الذكاء الاصطناعي) — نفس اللي يرسمه الجافاسكربت بالضبط. © 2026 WAEL. All rights reserved.
const DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/";
async function get(p) {
  try { const c = new AbortController(), t = setTimeout(() => c.abort(), 1500); const r = await fetch(DB + p + ".json", {signal: c.signal, cf: {cacheTtl: 30, cacheEverything: true}}); clearTimeout(t); return r.ok ? await r.json() : null; } catch (e) { return null; }
}
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const games = v => { v = +v || 0; return v === 1 ? "لعبة واحدة" : v === 2 ? "لعبتين" : v <= 10 ? "<b>" + v + "</b> ألعاب" : "<b>" + v + "</b> لعبة"; };
function what(x) {
  const v = +x.value || 0;
  if (x.kind === "days") { const d = v === 1 ? "24 ساعة" : v === 3 ? "72 ساعة" : v === 30 ? "30 يوم" : v + " " + (v <= 10 ? "أيام" : "يوم");
    return "لعب مفتوح لمدة <b>" + d + "</b><br><span class=\"tag\">" + (x.start === "first" ? "⏳ تبدأ مع أول لعبة بعد الشراء" : "تبدأ من لحظة التفعيل") + "</span>"; }
  return games(v) + "<br><span class=\"tag\">♾️ لا تنتهي بمدة</span>";
}
export async function onRequestGet(ctx) {
  const res = await ctx.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const [st, pl, rv] = await Promise.all([get("bank/_store"), get("bank/_plan"), get("bank/_rv")]);
  if (!st) return res;
  const cur = (st.cfg && st.cfg.cur) || "ر.س", rows = [], p = pl || {}, r = rv || {};
  if (p.mode === "limited" && +p.plays > 0) rows.push("<tr><td><b>🎁 التجربة المجانية</b></td><td>" + games(p.plays) + " مجاناً لكل جهاز" + (r.on && +r.bonus > 0 ? "<br><span class=\"tag\">+ " + games(r.bonus).replace(/<\/?b>/g, "") + " هدية عند كتابة رأيك</span>" : "") + "</td><td><span class=\"pr\">مجاناً</span></td></tr>");
  Object.values(st.plans || {}).filter(x => x && x.on !== false && x.name).sort((a, b) => (a.order || 0) - (b.order || 0)).forEach(x => {
    rows.push("<tr><td><b>" + esc(x.name) + "</b>" + (x.desc ? "<br><small style=\"color:#b9b0de\">" + esc(x.desc) + "</small>" : "") + "</td><td>" + what(x) + "</td><td><span class=\"pr\">" + esc(x.price) + " " + esc(cur) + "</span>" + (+x.old > +x.price ? "<span class=\"old\">" + esc(x.old) + "</span>" : "") + "</td></tr>");
  });
  if (!rows.length) return res;
  const out = new HTMLRewriter().on("#plans", {element(el) { el.setInnerContent(rows.join(""), {html: true}); }}).transform(res);
  const h = new Headers(out.headers); h.set("x-jamaa-ssr", "1");
  return new Response(out.body, {status: out.status, headers: h});
}
