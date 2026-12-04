/* جَمعة · «صُنع بحُب» أسفل الصفحات — © 2026 WAEL. All rights reserved. */
(function () {
  "use strict";
  if (document.getElementById("jLove")) return;
  // صغير وأنيق: ينحط جنب «© JamaaPlay» في الفوتر (سطر واحد) — وفي الصفحات اللي ما لها فوتر يطلع بسطر صغير بالنص
  var css = ".jlove{display:inline-flex;align-items:center;gap:6px;font:700 16px/1 'Aref Ruqaa',Lalezar,serif;color:#ffc94d;direction:rtl;white-space:nowrap}" +
    ".jlove b{font:inherit;color:#fff4dc}.jlove svg{width:16px;height:16px;flex:none;filter:drop-shadow(0 2px 5px #e8476a66);animation:jlb 1.8s ease-in-out infinite;transform-origin:50% 60%}" +
    ".jl-row{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap}.jl-row .jl-dot{opacity:.45}" +
    ".jlove.solo{display:flex;justify-content:center;padding:6px 12px 16px;font-size:17px}.jlove.solo svg{width:17px;height:17px}" +
    "@keyframes jlb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.1)}56%{transform:scale(1)}}" +
    "@media (prefers-reduced-motion:reduce){.jlove svg{animation:none}}@media print{.jlove{color:#7c2230}.jlove b{color:#2a1a12}}";
  if (!document.querySelector('link[href*="Aref"]')) { var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap"; document.head.appendChild(lk); }
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var heart = '<svg viewBox="0 0 32 30" aria-hidden="true"><defs><linearGradient id="jlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a95"/><stop offset="1" stop-color="#b8203f"/></linearGradient></defs>' +
    '<path d="M16 28.5S2 20.3 2 10.6C2 5.9 5.6 2.5 9.9 2.5c2.7 0 4.9 1.4 6.1 3.5 1.2-2.1 3.4-3.5 6.1-3.5 4.3 0 7.9 3.4 7.9 8.1 0 9.7-14 17.9-14 17.9z" fill="url(#jlg)" stroke="#ffc94d" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M8.5 8.2c.9-1.3 2.3-1.9 3.6-1.7" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function put() {
    if (document.getElementById("jLove")) return;
    var d = document.createElement("span"); d.className = "jlove"; d.id = "jLove"; d.setAttribute("role", "note");
    d.innerHTML = "<span>صُنع <b>بحُب</b></span>" + heart;
    var f = document.querySelector("footer"), cp = null;
    if (f) { var all = f.querySelectorAll("span,div,p"); for (var i = 0; i < all.length; i++) { if (!all[i].children.length && /^\s*©/.test(all[i].textContent)) { cp = all[i]; break; } } }
    if (cp) { var row = document.createElement("span"); row.className = "jl-row"; cp.parentNode.insertBefore(row, cp); row.appendChild(cp); var dot = document.createElement("span"); dot.className = "jl-dot"; dot.textContent = "·"; row.appendChild(dot); row.appendChild(d); }
    else { d.className = "jlove solo"; (f || document.body).appendChild(d); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", put); else put();
})();
