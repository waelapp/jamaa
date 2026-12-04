/* جَمعة · شريط الموافقة على الكوكيز — يتفعّل ويتطفّى من لوحة التحكم (bank/_site/cookies)
   الاختيار يتحفظ في المتصفح، والزائر يقدر يغيّره من صفحة الشروط (JConsent.open())
   أي أداة إحصاء نضيفها مستقبلاً تشتغل بس لو JConsent.ok("stats") = true
   © 2026 WAEL. All rights reserved. */
(function () {
  "use strict";
  var DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/", KEY = "jamaa-consent";
  var DEF = "نستخدم ملفات تعريف الارتباط (الكوكيز) والتخزين في متصفحك عشان يشتغل الموقع صح ويتذكّر تفضيلاتك، ولتحسين تجربتك. تقدر تختار الضرورية فقط.";
  var cfg = null, el = null;
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save(v) { var x = {v: v, t: Date.now(), ver: (cfg && +cfg.v) || 1}; try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (e) { }
    try { window.dispatchEvent(new CustomEvent("jamaa-consent", {detail: v})); } catch (e) { } }
  var css = ".jck{position:fixed;inset:auto 16px 16px 16px;z-index:9999;max-width:760px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;" +
    "background:linear-gradient(160deg,#2b1f5cf2,#140d33f2);color:#f6f1ff;border:2px solid #ffc94d55;border-radius:20px;padding:16px 18px;box-shadow:0 14px 40px #0009;" +
    "font:500 15px/1.7 Tajawal,sans-serif;direction:rtl;transform:translateY(24px);opacity:0;transition:transform .35s,opacity .35s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}" +
    ".jck.on{transform:none;opacity:1}.jck p{margin:0;flex:1 1 300px}.jck p b{color:#ffc94d;font:700 19px/1 'Aref Ruqaa',serif;margin-inline-end:6px}" +
    ".jck a{color:#ffc94d}.jck .jb{display:flex;gap:10px;flex-wrap:wrap}.jck button{font:800 15px Tajawal,sans-serif;border-radius:12px;padding:10px 18px;cursor:pointer;border:2px solid #ffc94d}" +
    ".jck .y{background:#ffc94d;color:#1a1240}.jck .n{background:transparent;color:#ffc94d}.jck button:focus-visible{outline:3px solid #fff;outline-offset:2px}" +
    "@media(max-width:560px){.jck{inset:auto 10px 10px 10px;padding:14px}.jck .jb{width:100%}.jck button{flex:1}}";
  function show() {
    if (el) { el.classList.add("on"); return; }
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    el = document.createElement("div"); el.className = "jck"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "الموافقة على الكوكيز");
    var t = String((cfg && cfg.text) || DEF).replace(/[<>&]/g, function (c) { return {"<": "&lt;", ">": "&gt;", "&": "&amp;"}[c]; });
    el.innerHTML = '<p><b>🍪 الكوكيز</b>' + t + ' <a href="/legal#cookies">التفاصيل</a></p><div class="jb"><button class="y" type="button">موافق</button><button class="n" type="button">الضرورية فقط</button></div>';
    el.querySelector(".y").onclick = function () { save("all"); hide(); };
    el.querySelector(".n").onclick = function () { save("essential"); hide(); };
    document.body.appendChild(el); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("on"); }); });
  }
  function hide() { if (el) { el.classList.remove("on"); var x = el; el = null; setTimeout(function () { x.remove(); }, 400); } }
  window.JConsent = {
    get: function () { var r = read(); return r ? r.v : null; },
    ok: function (kind) { var r = read(); return kind === "essential" || !!(r && r.v === "all"); },
    open: function () { show(); }
  };
  function run() {
    fetch(DB + "bank/_site/cookies.json", {cache: "no-store"}).then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
      cfg = c || {}; if (!cfg.on) return;
      var r = read(); if (!r || (+r.ver || 1) < (+cfg.v || 1)) setTimeout(show, 900);
    }).catch(function () { });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
