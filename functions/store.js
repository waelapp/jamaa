// 🧩 جَمعة — المتجر من الخادم: العنوان والباقات والأسعار تتكتب داخل الصفحة قبل ما توصل
// عشان محركات البحث وأدوات الذكاء الاصطناعي تشوفها بدون جافاسكربت. الجافاسكربت بعدها يرسم المتجر بتصميمه الكامل مكانها.
// © 2026 WAEL. All rights reserved.
const DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/bank/_store.json";
async function store() {
  try { const c = new AbortController(), t = setTimeout(() => c.abort(), 1500); const r = await fetch(DB, {signal: c.signal, cf: {cacheTtl: 30, cacheEverything: true}}); clearTimeout(t); return r.ok ? await r.json() : null; } catch (e) { return null; }
}
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const games = v => v === 1 ? "لعبة واحدة" : v === 2 ? "لعبتين" : v <= 10 ? v + " ألعاب" : v + " لعبة";
const span = v => v === 1 ? "24 ساعة" : v === 2 ? "48 ساعة" : v === 3 ? "72 ساعة" : v + (v <= 10 ? " أيام" : " يوم");
const feats = x => { const own = (Array.isArray(x.feats) ? x.feats : []).map(f => String(f || "").trim()).filter(Boolean).slice(0, 3); if (own.length) return own; const v = +x.value || 0;
  return x.kind === "days" ? ["لعب مفتوح " + span(v), x.start === "first" ? "تبدأ مع أول لعبة" : "تبدأ من لحظة التفعيل", "كل الألعاب والفئات"] : [games(v) + " كاملة", "الرصيد ما ينتهي بمدة", "كل الألعاب والفئات"]; };

export async function onRequestGet(ctx) {
  const res = await ctx.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const st = await store();
  if (!st) return res;
  const c = st.cfg || {};
  if (c.on === false) return res;
  const cur = c.cur || "ر.س";
  const plans = Object.values(st.plans || {}).filter(x => x && x.on !== false && x.name).sort((a, b) => (a.order || 0) - (b.order || 0));
  const card = x => `<li style="background:#ffffff0d;border:1.5px solid #ffffff22;border-radius:18px;padding:16px 18px;list-style:none">
    <h3 style="margin:0 0 4px;font-size:20px">${esc(x.name)}${x.badge ? ` <small style="color:#ffc94d">· ${esc(x.badge)}</small>` : ""}</h3>${x.desc ? `<p style="margin:0 0 6px;color:#b9b0de">${esc(x.desc)}</p>` : ""}
    <p style="margin:0 0 6px;font-size:14px;color:#d9d3f5">⚡ تفعيل فوري · ${feats(x).map(esc).join(" · ")}</p>
    <b style="font-size:24px;color:#ffc94d">${(+x.price).toLocaleString("en-US")} ${esc(cur)}</b>${+x.old > +x.price ? ` <s style="color:#b9b0de">${(+x.old).toLocaleString("en-US")}</s>` : ""}</li>`;
  const html = `<div class="ssr" style="padding:40px 0;text-align:center">
    <h1 style="margin:0 0 8px">${esc(c.title || "خلّ جَمعتكم أحلى")}</h1>
    <p style="margin:0 auto 26px;max-width:640px;color:#d9d3f5">${esc(c.sub || "ألعاب جماعية تجمع العايلة والشلة حول التلفزيون — والجوال هو يد التحكم. اختر باقتك وابدأ السهرة خلال دقيقة.")}</p>
    <h2 style="margin:0 0 6px">${esc(c.plansTitle || "الباقات")}</h2><p style="margin:0 0 16px;color:#b9b0de">${esc(c.plansNote || "ادفع مرة وحدة — بدون تجديد تلقائي")}</p>
    ${plans.length ? `<ul style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));padding:0;margin:0;text-align:right">${plans.map(card).join("")}</ul>` : `<p>لا توجد باقات حالياً</p>`}</div>`;
  const out = new HTMLRewriter().on("#app", {element(el) { el.setInnerContent(html, {html: true}); }}).transform(res);
  const h = new Headers(out.headers); h.set("x-jamaa-ssr", "1");
  return new Response(out.body, {status: out.status, headers: h});
}
