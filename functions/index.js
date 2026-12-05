// 🧩 جَمعة — الصفحة الرئيسية من الخادم: نحط نصوص وروابط وأرقام لوحة التحكم داخل الصفحة قبل ما توصل للزائر
// فمحركات البحث وأدوات الذكاء الاصطناعي ومعاينة الروابط تشوف آخر نسخة حتى بدون جافاسكربت، وما يتغير شي قدام عين الزائر.
// © 2026 WAEL. All rights reserved.
const DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/bank/_site.json";

async function siteCfg() {
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 1500);
    const r = await fetch(DB, {signal: ctl.signal, cf: {cacheTtl: 30, cacheEverything: true}});
    clearTimeout(t);
    return r.ok ? await r.json() : null;
  } catch (e) { return null; }
}
const str = v => typeof v === "string" && v.trim() ? v : null;
const fmt = (n, plus) => (plus ? "+" : "") + Math.round(n).toLocaleString("en-US");

export async function onRequestGet(ctx) {
  const res = await ctx.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const cfg = await siteCfg();
  if (!cfg) return res;
  const T = cfg.text || {}, L = cfg.links || {}, st = cfg.stats || {}, secs = cfg.secs || {};
  const V = {q: [+st.q || 14000, st.qPlus !== false, st.qL], g: [+st.g || 10, !!st.gPlus, st.gL], c: [+st.c || 250, st.cPlus !== false, st.cL]};
  const order = ["q", "g", "c"]; let si = 0;
  const out = new HTMLRewriter()
    .on("[data-k]", {element(el) { const v = str(T[(el.getAttribute("data-k") || "").replace(".", "_")]); if (v) el.setInnerContent(v); }})
    .on("[data-href]", {element(el) { const v = str(L[(el.getAttribute("data-href") || "").replace(".", "_")]); if (v && /^(https:\/\/|\/|#)/.test(v.trim())) el.setAttribute("href", v.trim()); }})
    .on("#stats", {element(el) { if (st.on === false) el.setAttribute("class", (el.getAttribute("class") || "") + " off"); }})
    .on("#stats [data-st]", {element(el) { const x = V[el.getAttribute("data-st")]; if (x) el.setInnerContent(fmt(x[0], x[1])); }})
    .on("#stats .st span", {element(el) { const k = order[si++], x = V[k]; if (x && str(x[2])) el.setInnerContent(x[2]); }})
    .on("#secs > [data-sec]", {element(el) { const s = secs[el.getAttribute("data-sec")]; if (s && s.on === false) el.setAttribute("hidden", ""); }})
    .transform(res);
  const h = new Headers(out.headers); h.set("x-jamaa-ssr", "1");
  return new Response(out.body, {status: out.status, headers: h});
}
