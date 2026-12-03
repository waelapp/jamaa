/* جَمعة · أسفل الصفحة: التوثيق (وثيقة العمل الحر + منصة أعمال) وطرق الدفع — كلها من لوحة التحكم
   © 2026 WAEL. All rights reserved. */
(function () {
  "use strict";
  var DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/";
  var css = ".jft{border-bottom:1px solid #ffffff14;margin:0 auto 22px;padding-bottom:22px;max-width:1680px;display:flex;flex-wrap:wrap;gap:22px 34px;align-items:center;justify-content:space-between}" +
    ".jft[hidden]{display:none}.jft-g{display:flex;flex-wrap:wrap;gap:12px;align-items:center}" +
    ".jft-t{font:700 19px/1.2 'Aref Ruqaa',serif;color:#ffc94d;margin-inline-end:4px;transform:rotate(-2deg)}" +
    ".jft-v{display:flex;align-items:center;gap:12px;text-decoration:none;color:#f6f1ff;background:#ffffff0a;border:2px solid #ffffff1c;border-radius:18px;padding:9px 16px 9px 12px;transition:border-color .2s,transform .2s}" +
    "a.jft-v:hover{border-color:#ffc94d;transform:translateY(-2px)}" +
    ".jft-v i{flex:none;height:52px;min-width:52px;padding:6px 10px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(160deg,#2b1f5c,#140d33);box-shadow:inset 0 0 0 2px #ffffff22}" +
    ".jft-v i .lg{display:block;height:36px;width:auto}.jft-v.biz i .lg{height:40px}" +
    ".jft-v b{display:block;font:800 15px/1.3 Tajawal,sans-serif}.jft-v small{display:block;color:#b9b0de;font-size:13px}.jft-v small bdi{font-weight:800;color:#f6f1ff;letter-spacing:.5px}" +
    ".jft-v .ok{color:#3ddc84;font-size:12px;font-weight:800;direction:rtl}" +
    ".jft-pays{display:flex;flex-wrap:wrap;gap:12px 10px;align-items:center;filter:drop-shadow(0 6px 10px #0007)}" +
    ".jft-p{position:relative;display:inline-flex;align-items:center;gap:7px;height:42px;padding:0 18px;background:#f6efe1;color:#2a1a12;font:900 15px Tajawal,system-ui,sans-serif;white-space:nowrap;border-radius:5px;" +
    "-webkit-mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat}" +
    ".jft-p::after{content:'';position:absolute;inset:5px 11px;border:1.5px dashed #2a1a1230;border-radius:3px;pointer-events:none}" +
    ".jft-p:nth-child(odd){transform:rotate(-2deg)}.jft-p:nth-child(even){transform:rotate(1.6deg) translateY(2px)}.jft-p:nth-child(3n){background:#fbe9c6}" +
    ".jft-p.mada b{color:#84b740;font-size:17px}.jft-p.mada span{color:#259bd6;font:800 13px system-ui,sans-serif}.jft-p.visa{color:#1a1f71;font-style:italic;font-size:17px;letter-spacing:1px}" +
    ".jft-p.mc i{display:inline-block;width:18px;height:18px;border-radius:50%;background:#eb001b}.jft-p.mc i+i{margin-inline-start:-10px;background:#f79e1b;mix-blend-mode:multiply}.jft-p.mc span{color:#231f20;font-size:13px;letter-spacing:.3px}" +
    ".jft-p .pl{display:block;height:24px;width:auto;max-width:110px;object-fit:contain}.jft-p.lo .pl{height:28px}" +
    ".jft-p.applepay{color:#000}.jft-p.stcpay{color:#4f008c}.jft-p.bank{color:#7c2230}.jft-p.tabby{color:#292929}.jft-p.tabby b{background:#3bffc1;padding:1px 6px;border-radius:5px}.jft-p.tamara b{background:linear-gradient(90deg,#d47c84,#f0a07a);-webkit-background-clip:text;background-clip:text;color:transparent}" +
    "@media(max-width:700px){.jft{justify-content:center}.jft-g{justify-content:center}.jft-pays{justify-content:center}}";
  // الشعارات الرسمية: منصة العمل الحر (وزارة الموارد البشرية) والمركز السعودي للأعمال
  var LOGO_FL = "<svg class=\"lg\" role=\"img\" aria-label=\"منصة العمل الحر\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 118.17 53.33\"><defs><style>.fl1{fill:none;}.fl2{fill:url(#flg);}.fl3{fill:url(#flg-2);}.fl4{fill:#fff;}.fl5{clip-path:url(#flclip);}.fl6{fill:url(#flg-3);}</style><linearGradient id=\"flg\" x1=\"73.39\" y1=\"8.92\" x2=\"77.08\" y2=\"8.92\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#49a8bb\"/><stop offset=\"0.05\" stop-color=\"#49a8bb\"/><stop offset=\"1\" stop-color=\"#466ab0\"/></linearGradient><linearGradient id=\"flg-2\" x1=\"8.01\" y1=\"11.75\" x2=\"71.41\" y2=\"11.75\" xlink:href=\"#flg\"/><clipPath id=\"flclip\"><path class=\"fl1\" d=\"M69.36,17.21l11,6.17c5.69-2.6,19.36-1.89,31.34,10.42.36.43,1.32,1.59,1.81,2.27.95,1.43,1.87,3,2.77,4.58-1.07-.88-2.74-2.18-4.94-3.68-1-.67-2.06-1.36-3.23-2.08q-.87-.53-1.81-1.06l-1-.55c-11-6-27.95-11.44-44.06-1.32l0,0a44.22,44.22,0,0,0-6.92,5c-.63.57-2.32,2-3,2.52-9.45,6.86-13,8.28-15,9-.63.19-1.27.36-1.9.5-11.7,2.36-20.4-1.93-23.26-5.7L.61,43.53C3.51,48.32,14.78,54.4,30.18,50.9h0s2.56-.51,5-1.21h0l.1,0,.56-.16.7-.22c.58-.19,1.11-.38,1.57-.58h0c2.91-1.12,7.44-3.34,14.22-8.81.37-.27.9-.69.9-.69.48-.4,1-.84,1.46-1.26l.5-.42h0l.43-.37c17.76-16.09,38-5.63,47,.6A67.5,67.5,0,0,1,108.07,42h2.32l7.19-.17a58.57,58.57,0,0,0-5.08-7.35C101.17,19.85,87.67,15.27,78.33,15.27a18.27,18.27,0,0,0-9,1.95\"/></clipPath><linearGradient id=\"flg-3\" x1=\"-414.84\" y1=\"2185.6\" x2=\"-413.84\" y2=\"2185.6\" gradientTransform=\"matrix(116.97, 0, 0, -116.97, 48525.78, 255690.21)\" xlink:href=\"#flg\"/></defs><rect class=\"fl2\" x=\"73.39\" y=\"0.94\" width=\"3.68\" height=\"15.96\"/><path class=\"fl3\" d=\"M67.71,10.67c0,1.26-.36,2.76-2.08,2.76H52.27a19.26,19.26,0,0,1-.11-2.16c0-.34,0-1.39,1.55-1.39H60.4V6.56h-7A4.2,4.2,0,0,0,48.93,11c0,.76,0,1.59.12,2.4H38.69c.05-.61.09-1.22.09-1.83,0-3.13-2.2-5.26-5.49-5.31a5.08,5.08,0,0,0-5.38,5.24A17.19,17.19,0,0,0,28,13.65H18.83V.94H15.19V16.61c0,1.58-.59,2.38-1.75,2.38A11.08,11.08,0,0,1,10,18.35L8.82,18,8,21.36l1,.35a12.7,12.7,0,0,0,4.44.85c3.21,0,5.23-2.14,5.37-5.59H35.2l31.4.09h-.7v0c3.41-.12,5.52-2.53,5.52-6.38V.94h-3.7Zm-36.56,3a11.72,11.72,0,0,1-.1-1.81v-.16a2,2,0,0,1,2.19-2.07c1.08,0,2.38.37,2.38,2.16a16,16,0,0,1-.1,1.88Z\"/><rect class=\"fl4\" x=\"73.39\" y=\"18.91\" width=\"3.68\" height=\"16.08\"/><path class=\"fl4\" d=\"M67.71,28.66c0,1.26-.36,2.76-2.08,2.76H50.19c.06-.69.09-1.39.09-2a4.2,4.2,0,0,0-4.49-4.47H39.5v3.32h6c1.55,0,1.55,1,1.55,1.39a18.22,18.22,0,0,1-.11,2.1H18.6V27.39H15.23v8.23c0,1.15-.33,2.51-1.89,2.51a11.19,11.19,0,0,1-3.46-.64l-1.06-.34-.74,3.13.88.31a12.6,12.6,0,0,0,4.39.84c3.25,0,5.26-2.23,5.26-5.83V35H65.83c3.45-.09,5.58-2.52,5.58-6.39V18.91h-3.7Z\"/><path class=\"fl4\" d=\"M112.5,34.44c-16-20.6-36.31-21.24-43.14-17.22l11,6.17c5.69-2.6,19.36-1.89,31.34,10.42.36.43,1.32,1.59,1.81,2.27.95,1.44,1.87,3,2.77,4.58-1.07-.88-2.74-2.18-4.94-3.68-1-.67-2.06-1.36-3.23-2.08q-.87-.53-1.81-1.06l-1-.55c-11-6-27.95-11.44-44.06-1.32l0,0a44.16,44.16,0,0,0-6.92,5c-.63.57-2.32,2-3,2.52-9.44,6.87-13,8.28-15,9-.63.19-1.27.36-1.9.5C22.75,51.33,14.06,47,11.2,43.28L.61,43.53C3.52,48.32,14.78,54.4,30.18,50.9h0s2.56-.51,5-1.21l.1,0,.56-.17c.23-.07.45-.13.7-.22.58-.19,1.11-.39,1.57-.58h0c2.92-1.12,7.44-3.34,14.22-8.81l.9-.69c.48-.4,1-.84,1.46-1.26l.5-.42h0l.43-.37c17.76-16.09,38-5.63,47,.6A67.8,67.8,0,0,1,108.07,42h2.32l7.19-.17a58.6,58.6,0,0,0-5.08-7.35\"/><rect class=\"fl4\" x=\"73.39\" y=\"18.91\" width=\"3.68\" height=\"16.08\"/><rect class=\"fl4\" x=\"73.39\" y=\"0.94\" width=\"3.68\" height=\"15.96\"/><path class=\"fl4\" d=\"M67.71,10.67c0,1.26-.36,2.76-2.08,2.76H52.27a19.26,19.26,0,0,1-.11-2.16c0-.34,0-1.39,1.55-1.39H60.4V6.56h-7A4.2,4.2,0,0,0,48.93,11c0,.76,0,1.59.12,2.4H38.69c.05-.61.09-1.22.09-1.83,0-3.13-2.2-5.26-5.49-5.31a5.08,5.08,0,0,0-5.38,5.24A17.19,17.19,0,0,0,28,13.65H18.83V.94H15.19V16.61c0,1.58-.59,2.38-1.75,2.38A11.08,11.08,0,0,1,10,18.35L8.82,18,8,21.36l1,.35a12.7,12.7,0,0,0,4.44.85c3.21,0,5.23-2.14,5.37-5.59H35.2l31.4.09h-.7v0c3.41-.12,5.52-2.53,5.52-6.38V.94h-3.7Zm-36.56,3a11.72,11.72,0,0,1-.1-1.81v-.16a2,2,0,0,1,2.19-2.07c1.08,0,2.38.37,2.38,2.16a16,16,0,0,1-.1,1.88Z\"/><path class=\"fl4\" d=\"M67.71,28.66c0,1.26-.36,2.76-2.08,2.76H50.19c.06-.69.09-1.39.09-2a4.2,4.2,0,0,0-4.49-4.47H39.5v3.32h6c1.55,0,1.55,1,1.55,1.39a18.22,18.22,0,0,1-.11,2.1H18.6V27.39H15.23v8.23c0,1.15-.33,2.51-1.89,2.51a11.19,11.19,0,0,1-3.46-.64l-1.06-.34-.74,3.13.88.31a12.6,12.6,0,0,0,4.39.84c3.25,0,5.26-2.23,5.26-5.83V35H65.83c3.45-.09,5.58-2.52,5.58-6.39V18.91h-3.7Z\"/><g class=\"fl5\"><rect class=\"fl6\" x=\"0.61\" y=\"15.27\" width=\"116.97\" height=\"39.14\"/></g></svg>\n";
  var LOGO_SBC = "<svg class=\"lg\" role=\"img\" aria-label=\"المركز السعودي للأعمال\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"832 0 172 196\" fill=\"#fff\"><polygon points=\"913.2 181.1 894.61 195.18 931.8 195.18 913.2 181.1\"/><path d=\"M953.85,107.49c-10.54-40.63-40.65-56.25-40.65-56.25,0,0-30.13,15.62-40.67,56.25-.77,2.96,3.09,4.77,4.89,2.19,7.71-11.22,20.99-27.49,35.78-34.58,14.92,7.1,28.05,23.35,35.91,34.58h-.02c1.67,2.58,5.52.77,4.76-2.19Z\"/><path d=\"M882.44,42.72s-23.93,15.35-38.61,36.77c-1.8,2.58,1.54,5.67,3.99,3.61l-.02-.02c14.29-12,39.12-30.84,59.47-35.99,0,0-13.01-30.33-57.91-17.04,0,0-18.01,7.23-25.73,18.33-1.69,2.19.64,5.17,3.2,4.01,10.43-4.51,32.19-12.26,55.61-9.68Z\"/><path d=\"M1002.86,48.64c-7.19-10.58-24.04-17.81-25.73-18.57h-.37c-44.79-13.29-57.8,17.04-57.8,17.04,20.22,5.04,44.81,23.74,59.09,35.61l-.02-.02c2.45,2.06,5.79-1.03,3.99-3.61-15.19-21.16-40.28-36.38-40.28-36.38,23.82-2.57,47.11,5.43,57.91,9.94,2.43,1.03,4.76-1.82,3.2-4.01Z\"/><path d=\"M874.56,4.92c10.3,6.97,29.73,21.03,38.61,34.19,9.01-13.16,28.44-27.23,38.74-34.19,2.32-1.55,1.03-5.17-1.8-4.91-16.53,1.79-36.73,16.86-36.93,17.01-.2-.15-20.28-15.22-36.93-17.01-2.72-.26-4.12,3.35-1.69,4.91Z\"/><path d=\"M867.29,184.49c-1.4,1.22-2.12,2.92-2.12,4.62,0,1.57.62,3.18,1.87,4.38,2.23,2.13,5.69,2.25,8.09.32,10.26-8.31,21.08-16.07,32.43-23.11-4.1-2.41-8.27-4.75-12.48-6.96-9.79,6.22-19.07,13.16-27.8,20.74Z\"/><path d=\"M987.67,129.68c-26.5,3.66-51.58,11.81-74.46,23.64-22.88-11.82-47.96-19.97-74.47-23.66-2-.28-3.82,1.25-3.91,3.26-.08,1.67,1.05,3.15,2.68,3.52l.02.02c42.43,9.81,80.96,30.82,113.77,57.35,2.4,1.95,5.86,1.82,8.09-.32,2.58-2.49,2.47-6.65-.24-9.01-10.37-9.01-21.55-17.13-33.41-24.21,19.82-10.47,40.96-18.68,63.16-23.82,1.59-.36,2.7-1.78,2.7-3.39v-.13h0c-.09-2.02-1.91-3.56-3.91-3.26Z\"/><path d=\"M911.12,90.77c-7,18.52,1.91,52.13,1.91,52.13,0,0,9.23-33.63,2.23-52.13-.64-1.91-3.39-1.91-4.14,0Z\"/></svg>\n";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function get(p) { return fetch(DB + p + ".json", {cache: "no-store"}).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function link(u) { u = String(u || "").trim(); return /^https:\/\//.test(u) ? u : ""; }
  function card(logo, title, biz, no, url) {
    var inner = "<i>" + logo + "</i><span><b>" + esc(title) + "</b>" + (no ? "<small>رقم: <bdi dir=\"ltr\">" + esc(no) + "</bdi></small>" : "") + (url ? '<span class="ok">✓ اضغط للتحقق</span>' : "") + "</span>";
    var cl = "jft-v" + (biz ? " biz" : "");
    return url ? '<a class="' + cl + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + inner + "</a>" : '<span class="' + cl + '">' + inner + "</span>";
  }
  // طرق الدفع اللي تظهر أسفل الموقع — تختارها من لوحة التحكم (الموقع ← أسفل الصفحة)
  // كل طريقة: نص + شعار، أو شعار بس، أو نص بس — والنص والشعار من لوحة التحكم (bank/_site/payCfg)
  var PAYS = {
    mada: '<b>مدى</b><span>mada</span>', visa: "VISA", mc: "<span>mastercard</span>", applepay: "Apple Pay",
    stcpay: "stc pay", bank: "تحويل بنكي", tabby: "<b>tabby</b>", tamara: "<b>tamara</b>"
  };
  var PAY_ART = {mc: "<i></i><i></i>"};   // شعار مرسوم جاهز (لو ما رفعت شعار)
  var PAY_DEF = {mada: 1, visa: 1, mc: 1, applepay: 1, stcpay: 1};
  function payChips(show, cfg) {
    show = show && typeof show === "object" ? show : PAY_DEF; cfg = cfg || {};
    var out = Object.keys(PAYS).filter(function (k) { return show[k]; }).map(function (k) {
      var c = cfg[k] || {}, mode = c.mode || "both", img = /^data:image\/|^https:\/\//.test(c.img || "") ? c.img : "";
      var logo = img ? '<img class="pl" src="' + esc(img) + '" alt="">' : (PAY_ART[k] || "");
      var txt = (c.t || "").trim() ? "<span>" + esc(c.t.trim()) + "</span>" : PAYS[k];
      var inner = mode === "logo" ? (logo || txt) : mode === "text" ? txt : logo + txt;
      return '<span class="jft-p ' + k + (mode === "logo" && logo ? " lo" : "") + '" title="' + esc((c.t || "").trim() || k) + '">' + inner + "</span>";
    });
    return out.length ? '<span class="jft-pays">' + out.join("") + "</span>" : "";
  }
  function run() {
    var foot = document.querySelector("footer"); if (!foot) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("div"); box.className = "jft"; box.hidden = true; foot.insertBefore(box, foot.firstChild);
    get("bank/_site").then(function (x) { return [x]; }).then(function (r) {
      var s = r[0] || {}, T = s.text || {}, L = s.links || {}, ver = [];
      if ((T.trust_fl || "").trim() || link(L.links_fl)) ver.push(card(LOGO_FL, "وثيقة العمل الحر", 0, (T.trust_fl || "").trim(), link(L.links_fl)));
      if ((T.trust_biz || "").trim() || link(L.links_biz)) ver.push(card(LOGO_SBC, "موثّق في منصة الأعمال", 1, (T.trust_biz || "").trim(), link(L.links_biz)));
      var pays = s.payFoot === false ? "" : payChips(s.payShow, s.payCfg), html = "";
      if (ver.length) html += '<div class="jft-g"><span class="jft-t">موثّقين ✓</span>' + ver.join("") + "</div>";
      if (pays) html += '<div class="jft-g"><span class="jft-t">طرق الدفع</span>' + pays + "</div>";
      if (html) { box.innerHTML = html; box.hidden = false; }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
