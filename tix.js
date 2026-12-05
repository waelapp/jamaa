/* جَمعة · بطاقات الباقات «تذكرة السهرة» — ملف واحد للصفحة الرئيسية والمتجر عشان يكون التصميم موحّد
   الستايل (classic/compact/check/vip) من لوحة التحكم: bank/_store/cfg/cardStyle — والمعاينة بـ ?cards=
   © 2026 WAEL. All rights reserved. */
(function () {
  "use strict";
  const CSS = `.tk .stamp{position:absolute;top:14px;left:14px;z-index:2;display:inline-flex;align-items:center;gap:6px;max-width:62%;background:var(--st-bg,#7c2230);color:var(--st-fg,#ffc94d);font:700 17px/1.25 "Aref Ruqaa",serif;padding:5px 12px 8px;border-radius:10px;border:2px dashed var(--st-fg,#ffc94d);box-shadow:0 0 0 3px var(--st-bg,#7c2230),0 6px 14px rgba(0,0,0,.35);transform:rotate(-6deg);animation:stWob 3s ease-in-out infinite;text-align:center}
.tk .stamp i{font-style:normal;font-size:18px;line-height:1}.tk .stamp.t-amber{--st-bg:#ffc94d;--st-fg:#3b1d00}.tk .stamp.t-green{--st-bg:#14532d;--st-fg:#86efac}.tk .stamp.t-purple{--st-bg:#4c1d95;--st-fg:#f0abfc}.tk .stamp.t-blue{--st-bg:#0c4a6e;--st-fg:#7dd3fc}
@keyframes stWob{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(-2deg) scale(1.04)}}
@media (prefers-reduced-motion:reduce){.tk .stamp{animation:none}}
.tix{align-items:stretch}
.tk{position:relative;display:flex;flex-direction:column;background:linear-gradient(160deg,#2b1f5c,#1a1240);border-radius:22px;padding:22px 22px 18px;border:2px solid #ffffff1c;overflow:hidden;transition:transform .2s ease,box-shadow .2s ease}
.tk:hover{transform:translateY(-3px)}
.tk .cut{position:relative;border-top:3px dashed #ffffff30;margin:16px -22px 12px}
.tk .cut::before,.tk .cut::after{content:"";position:absolute;top:-16px;width:28px;height:28px;border-radius:50%;background:var(--bg)}
.tk .cut::before{right:-15px}.tk .cut::after{left:-15px}
.tk h3{font-size:21px;margin:0}.tk p{margin:4px 0 0;color:var(--dim);font-size:15px}
.tk .pr{font:900 46px/1 Tajawal,sans-serif;white-space:nowrap}.tk .pr small{font-size:16px;color:var(--dim);font-weight:700}
.tk s{position:relative;display:inline-block;vertical-align:middle;margin-inline-start:14px;padding:5px 11px 6px;font:900 22px/1 Tajawal,sans-serif;color:#5a4636;-webkit-text-fill-color:#5a4636;background:var(--paper);border-radius:8px;text-decoration:none;transform:rotate(-5deg);box-shadow:0 4px 10px #0007,inset 0 0 0 1.5px #2a1a1222}
.tk s::after{content:"";position:absolute;left:4px;right:4px;top:50%;height:3px;margin-top:-1.5px;border-radius:3px;background:#d62839;transform:rotate(-13deg);box-shadow:0 1px 0 #fff8}
.s-compact .tk s{font-size:18px;padding:4px 9px 5px}
.tk.best{border-color:var(--amber);box-shadow:0 0 0 4px #ffc94d22}
.tk .kick{display:none}
.tk .stamp.long{position:relative;top:auto;left:auto;align-self:flex-end;max-width:92%;margin:-4px -4px 12px 0}
.tk .ft{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px;font-size:15px;font-weight:700}
.tk .ft li{display:flex;align-items:center;gap:8px;line-height:1.35}
.tk .ft li::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--amber);box-shadow:0 0 0 3px #ffc94d26}
.tk .ft svg{display:none}
.tk .ft li.inst{color:var(--amber);font-weight:800}.tk .ft li.inst::before{display:none}
.s-compact .tk .ft li.inst{background:#ffc94d1f;border-color:#ffc94d66}
.s-check .tk .ft li.inst span{font-size:0}.s-check .tk .ft li.inst span::after{content:"تفعيل فوري";font-size:15px}
.s-vip .tk .ft li.inst::before{display:none}
.tk .foot{margin-top:auto}
.tk .bot{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.tk .side{flex:none;max-width:48%;text-align:center;font:800 13px/1.35 Tajawal,sans-serif;color:var(--amber);background:#ffc94d12;border:1.5px dashed #ffc94d66;border-radius:12px;padding:6px 10px;transform:rotate(-2deg)}
/* 2) مدمجة */
.s-compact{gap:16px}
.s-compact .tk{padding:16px 18px 14px;border-radius:18px}
.s-compact .tk h3{font-size:19px}.s-compact .tk p{font-size:14px;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
.s-compact .tk .ft{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.s-compact .tk .ft li{font-size:13px;background:#ffffff0d;border:1px solid #ffffff1a;border-radius:999px;padding:3px 10px}
.s-compact .tk .ft li::before{width:5px;height:5px;box-shadow:none}
.s-compact .tk .cut{margin:12px -18px 10px}
.s-compact .tk .pr{font-size:34px}
.s-compact .tk .side{transform:none;font-size:12px;padding:4px 9px}
.s-compact .tk.best{background:linear-gradient(160deg,#352672,#1d1448);box-shadow:inset 0 4px 0 var(--amber),0 0 0 4px #ffc94d1c}
/* 3) قائمة مزايا بأيقونات */
.s-check .tk .ft{gap:9px;margin-top:14px}
.s-check .tk .ft li::before{display:none}
.s-check .tk .ft svg{display:block;flex:none;width:28px;height:28px;padding:6px;border-radius:9px;background:#ffc94d1c;color:var(--amber);box-shadow:inset 0 0 0 1px #ffc94d40}
.s-check .tk .side{background:var(--amber);color:#2a1600;border:0;border-radius:10px;padding:7px 12px;box-shadow:0 4px 0 #c48a12}
/* 4) VIP */
.s-vip .tk{background:radial-gradient(130% 90% at 50% -10%,#45308f 0%,#211755 45%,#140d36 100%);border:1.5px solid #ffc94d55;box-shadow:inset 0 0 0 1px #ffffff10,0 14px 30px #0006}
.s-vip .tk .kick{display:block;align-self:flex-start;font:700 15px/1 "Aref Ruqaa",serif;color:var(--amber);letter-spacing:.5px;margin-bottom:8px;opacity:.9}
.s-vip .tk .ft li::before{content:"✦";width:auto;height:auto;background:none;box-shadow:none;color:var(--amber);font-size:13px}
.s-vip .tk .cut{border-top-color:#ffc94d55}
.s-vip .tk .pr{background:linear-gradient(180deg,#fff4c4,#ffc94d 55%,#c48a12);-webkit-background-clip:text;background-clip:text;color:transparent}
.s-vip .tk .pr small{-webkit-text-fill-color:#d9cfa0}
.s-vip .tk .side{transform:none;background:transparent;border:1.5px solid #ffc94d99;border-radius:999px}
.s-vip .tk.best{border:2px solid var(--amber);box-shadow:0 0 0 4px #ffc94d24,0 20px 44px #0008,0 0 70px #8b5cf655;transform:translateY(-8px)}
.s-vip .tk.best:hover{transform:translateY(-11px)}
.s-vip .tk.best::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 35%,#ffffff14 48%,transparent 60%);background-size:250% 100%;animation:vipShine 4.5s ease-in-out infinite}
@keyframes vipShine{0%,60%{background-position:120% 0}100%{background-position:-60% 0}}
@media (prefers-reduced-motion:reduce){.s-vip .tk.best::after{animation:none}.tk,.tk:hover{transition:none;transform:none}}
.stamp{position:absolute;top:14px;left:14px;z-index:2;display:inline-flex;align-items:center;gap:6px;max-width:62%;background:var(--st-bg,#7c2230);color:var(--st-fg,#ffc94d);font:700 17px/1.25 "Aref Ruqaa",serif;padding:5px 12px 8px;border-radius:10px;border:2px dashed var(--st-fg,#ffc94d);box-shadow:0 0 0 3px var(--st-bg,#7c2230),0 6px 14px rgba(0,0,0,.35);transform:rotate(-6deg);animation:stWob 3s ease-in-out infinite;text-align:center}
.stamp i{font-style:normal;font-size:18px;line-height:1}.stamp.t-amber{--st-bg:#ffc94d;--st-fg:#3b1d00}.stamp.t-green{--st-bg:#14532d;--st-fg:#86efac}.stamp.t-purple{--st-bg:#4c1d95;--st-fg:#f0abfc}.stamp.t-blue{--st-bg:#0c4a6e;--st-fg:#7dd3fc}
@keyframes stWob{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(-2deg) scale(1.04)}}
@media (prefers-reduced-motion:reduce){.stamp{animation:none}}
.tk h3{font:800 21px/1.35 Tajawal,sans-serif;color:#fff}
button.tk{font:inherit;color:inherit;text-align:right;width:100%;cursor:pointer;-webkit-appearance:none;appearance:none}
.tk .ck{position:absolute;top:16px;left:16px;z-index:3;width:28px;height:28px;border-radius:50%;border:2px solid #ffffff40;display:grid;place-items:center;font:900 15px Tajawal,sans-serif;color:#2a1600;background:#120c2e99}
.tk.sel .stamp:not(.long){left:52px}
.tk.sel .stamp.long{margin-left:36px;max-width:calc(92% - 40px)}
.tk.on{border-color:var(--amber)!important;box-shadow:0 0 0 4px #ffc94d40,0 16px 40px #0008!important}
.tk.on .ck{background:var(--amber);border-color:var(--amber)}
.tix.has-feat{align-items:center}
.tk .buy{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:10px 14px;border-radius:14px;background:#ffffff14;border:2px solid #ffc94d66;color:var(--amber);font:800 16px/1 Tajawal,sans-serif;transition:background .2s,color .2s,transform .2s}
.tk .buy b{font-weight:900;transition:transform .2s}
.tk:hover .buy,.tk:focus-visible .buy{background:var(--amber);color:#2a1600}.tk:hover .buy b{transform:translateX(-4px)}
.tk.feat .buy{background:linear-gradient(90deg,#ffd76e,#ffb020);color:#2a1600;border-color:transparent;box-shadow:0 8px 20px #ffb02040}
.tk.feat{z-index:2;transform:scale(1.07);padding-top:50px;border:3px solid transparent;background:linear-gradient(165deg,#3d2a86,#22165c) padding-box,linear-gradient(135deg,#ffc94d,#ff5fa2,#7b61ff,#ffc94d) border-box;background-size:100% 100%,300% 300%;animation:tkFeatB 6s linear infinite;box-shadow:0 0 0 7px #ffc94d1c,0 26px 60px #000b,0 0 70px #ffc94d40}
.tk.feat:hover{transform:scale(1.07) translateY(-5px)}
.tk.feat .crown{position:absolute;top:0;left:50%;transform:translateX(-50%);z-index:3;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;background:linear-gradient(90deg,#ffd76e,#ffb020);color:#3b1d00;font:900 14px/1 Tajawal,sans-serif;padding:8px 20px 9px;border-radius:0 0 16px 16px;box-shadow:0 6px 18px #0007}
.tk.feat .crown i{font-style:normal;font-size:16px;animation:tkCrown 2.4s ease-in-out infinite}
.tk.feat .stamp:not(.long){top:52px}.tk.feat .pr{color:var(--amber)}
.tk.feat::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 35%,#ffffff1a 48%,transparent 60%);background-size:250% 100%;animation:vipShine 4.5s ease-in-out infinite}
.tix.has-feat .tk:not(.feat){opacity:.9}.tix.has-feat .tk:not(.feat):hover{opacity:1}
@keyframes tkFeatB{to{background-position:0 0,300% 0}}
@keyframes tkCrown{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg) scale(1.15)}}
@keyframes vipShine{0%{background-position:150% 0}60%,100%{background-position:-50% 0}}
@media (max-width:900px){.tk.feat{order:-1;transform:none}.tk.feat:hover{transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){.tk.feat,.tk.feat::before,.tk.feat .crown i{animation:none}}
`;
  function inj() { if (document.getElementById("jtix-css")) return; const st = document.createElement("style"); st.id = "jtix-css"; st.textContent = CSS; document.head.appendChild(st); }
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const STY = ["classic", "compact", "check", "vip"];
  function style(cfg) { const qs = new URLSearchParams(location.search).get("cards"); return STY.includes(qs) ? qs : STY.includes((cfg || {}).cardStyle) ? cfg.cardStyle : "classic"; }
  let CUR = "ر.س";
    const stamp = x => x.badge ? `<span class="stamp t-${["red", "amber", "green", "purple", "blue"].includes(x.btone) ? x.btone : "red"}">${x.bemoji ? `<i>${esc(x.bemoji)}</i>` : ""}<span>${esc(x.badge)}</span></span>` : "";
    const fmt = n => (Math.round(+n * 100) / 100).toLocaleString("en-US");
    const games = v => v === 1 ? "لعبة واحدة" : v === 2 ? "لعبتين" : v <= 10 ? v + " ألعاب" : v + " لعبة";
    const span = v => v === 1 ? "24 ساعة" : v === 2 ? "48 ساعة" : v === 3 ? "72 ساعة" : v + (v <= 10 ? " أيام" : " يوم");
    const feats = x => { const own = (Array.isArray(x.feats) ? x.feats : []).map(f => String(f || "").trim()).filter(Boolean).slice(0, 3); if (own.length) return own; const v = +x.value || 0;
      return x.kind === "days" ? ["لعب مفتوح " + span(v), x.start === "first" ? "تبدأ مع أول لعبة" : "تبدأ من لحظة التفعيل", "كل الألعاب والفئات"] : [games(v) + " كاملة", "الرصيد ما ينتهي بمدة", "كل الألعاب والفئات"]; };
    const fl = x => feats(x).filter(f => !/تفعيل فوري/.test(f));   // ⚡ «تفعيل فوري» سطر ثابت في كل البطاقات
    const side = x => { if ((x.tag || "").trim()) return x.tag.trim(); const v = +x.value || 0, p = +x.price || 0;
      return x.kind === "days" ? (v >= 28 ? v + " يوم لعب" : "بدون تجديد تلقائي") : v > 1 && p > 0 ? "أرخص لعبة " + fmt(p / v) + " " + CUR : "رصيد محفوظ"; };
    const IC = {clock: '<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8.5"/>', inf: '<path d="M7.5 15.5c-2 0-3.5-1.6-3.5-3.5s1.5-3.5 3.5-3.5c3.5 0 5.5 7 9 7 2 0 3.5-1.6 3.5-3.5s-1.5-3.5-3.5-3.5c-3.5 0-5.5 7-9 7z"/>',
      bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>', tv: '<rect x="3.5" y="6" width="17" height="11.5" rx="2.5"/><path d="M9 3.5l3 2.5 3-2.5M8.5 20.5h7"/>', play: '<path d="M8 6.5v11l9-5.5z"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
    const icon = t => { const k = /ينتهي|محفوظ|رصيد|دائم/.test(t) ? "inf" : /ساعة|يوم|أيام|مدة|تبدأ|أسبوع|شهر/.test(t) ? "clock" : /تلفزيون|تفعيل|شاشة/.test(t) ? "tv" : /لعب|ألعاب|لعبة|فئات/.test(t) ? "play" : "ok";
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`; };
    const long = x => String(x.badge || "").length > 14;   // الختم الطويل ياخذ سطر لحاله فوق الاسم عشان ما يغطيه
  // o: {cur, sel: بطاقة قابلة للاختيار (المتجر), on: مختارة, href: رابط (الصفحة الرئيسية)}
  function card(x, o) {
    o = o || {}; CUR = o.cur || "ر.س"; const cur = CUR, tag = o.sel ? "button" : "a";
    const base = o.href || "/store.html", attr = o.sel ? ` type="button" data-plan="${esc(x.id)}"` : ` href="${esc(base + (base.includes("?") ? "&" : "?") + "plan=" + encodeURIComponent(x.id))}" style="color:inherit;text-decoration:none" aria-label="${esc("اشترِ " + x.name)}"`;   // 🛒 البطاقة كلها رابط لصفحة الدفع بهذي الباقة
    return `<${tag} class="tk${x.badge ? " best" : ""}${x._feat ? " feat" : ""}${o.sel ? " sel" : ""}${o.on ? " on" : ""}"${attr}>${o.sel ? `<span class="ck">${o.on ? "✓" : ""}</span>` : ""}${x._feat ? `<span class="crown"><i>👑</i>${esc(x._featLabel)}</span>` : (long(x) ? stamp(x).replace('class="stamp ', 'class="stamp long ') : stamp(x))}<span class="kick">✦ تذكرة سهرة ✦</span><h3 style="${x.badge && !long(x) ? "padding-left:min(46%,190px)" : ""}">${esc(x.name)}</h3>${x.desc ? `<p>${esc(x.desc)}</p>` : ""}
      <ul class="ft"><li class="inst">${icon("⚡").replace(IC.ok, IC.bolt)}<span>⚡ تفعيل فوري</span></li>${fl(x).map(f => `<li>${icon(f)}<span>${esc(f)}</span></li>`).join("")}</ul>
      <div class="foot"><div class="cut"></div><div class="bot"><div class="pr">${(+x.price).toLocaleString("en-US")} <small>${esc(cur)}</small>${+x.old > +x.price ? `<s>${(+x.old).toLocaleString("en-US")}</s>` : ""}</div><span class="side">${esc(side(x))}</span></div></div>${o.sel ? "" : `<span class="buy">اشترِ التذكرة <b aria-hidden="true">←</b></span>`}</${tag}>`;
  }
  // ⭐ الباقة المميزة (من لوحة التحكم: bank/_store/cfg/featured) — تنحط بالنص وتكبر وتتميّز
  function arrange(list, cfg, max) {
    cfg = cfg || {}; list = (list || []).slice(); const fid = cfg.featured, f = fid && list.find(x => x.id === fid);
    if (!f) return max ? list.slice(0, max) : list;
    const rest = list.filter(x => x !== f), L = max ? rest.slice(0, max - 1) : rest, mid = Math.floor((L.length + 1) / 2) - (L.length % 2 ? 0 : 0);
    L.splice(Math.min(L.length, Math.floor(L.length / 2) + (L.length % 2)), 0, Object.assign({}, f, {_feat: true, _featLabel: (() => { const l = (cfg.featLabel || "").trim() || "الأكثر اختياراً", pc = +f.old > +f.price && +f.price > 0 ? Math.round((1 - f.price / f.old) * 100) : 0; return pc >= 5 && !/%|٪|وفّر|وفر/.test(l) ? l + " — وفّر " + pc + "%" : l; })()}));
    return L;
  }
  function render(box, plans, o) { inj(); o = o || {}; plans = arrange(plans, o.cfg); box.classList.add("tix"); box.classList.toggle("has-feat", plans.some(x => x._feat)); STY.forEach(k => box.classList.remove("s-" + k)); box.classList.add("s-" + style(o.cfg)); box.innerHTML = plans.map(x => card(x, o)).join(""); }
  inj();
  window.JTix = {render, card, style, inj, arrange};
})();
