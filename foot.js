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
    ".jft-v i{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#1b1030;box-shadow:0 0 0 3px #ffc94d,0 0 0 6px #7c2230;font-style:normal;font-size:22px}" +
    ".jft-v.biz i{box-shadow:0 0 0 3px #2fa3a0,0 0 0 6px #1b1030}" +
    ".jft-v b{display:block;font:800 15px/1.3 Tajawal,sans-serif}.jft-v small{display:block;color:#b9b0de;font-size:13px}.jft-v small bdi{font-weight:800;color:#f6f1ff;letter-spacing:.5px}" +
    ".jft-v .ok{color:#3ddc84;font-size:12px;font-weight:800;direction:rtl}" +
    ".jft-p{display:inline-flex;align-items:center;height:34px;padding:0 12px;border-radius:9px;background:#f6efe1;color:#2a1a12;font:900 14px Tajawal,system-ui,sans-serif;box-shadow:0 3px 0 #0005;white-space:nowrap}" +
    ".jft-p.mada{color:#1a7f37}.jft-p.visa{color:#1a1f71;font-style:italic;letter-spacing:.5px}.jft-p.mc{color:#d4380d}.jft-p.ap{background:#000;color:#fff}.jft-p.stc{color:#4f008c}.jft-p.bank{color:#7c2230}" +
    "@media(max-width:700px){.jft{justify-content:center}.jft-g{justify-content:center}}";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function get(p) { return fetch(DB + p + ".json", {cache: "no-store"}).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function link(u) { u = String(u || "").trim(); return /^https:\/\//.test(u) ? u : ""; }
  function card(icon, title, biz, no, url) {
    var inner = "<i>" + icon + "</i><span><b>" + esc(title) + "</b>" + (no ? "<small>رقم: <bdi dir=\"ltr\">" + esc(no) + "</bdi></small>" : "") + (url ? '<span class="ok">✓ اضغط للتحقق</span>' : "") + "</span>";
    var cl = "jft-v" + (biz ? " biz" : "");
    return url ? '<a class="' + cl + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + inner + "</a>" : '<span class="' + cl + '">' + inner + "</span>";
  }
  function payChips(pays) {
    var seen = {}, out = [];
    function add(k, label) { if (seen[k]) return; seen[k] = 1; out.push('<span class="jft-p ' + k + '">' + esc(label) + "</span>"); }
    Object.keys(pays || {}).map(function (id) { return pays[id]; }).filter(function (x) { return x && x.on !== false; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).forEach(function (x) {
        if (x.type === "moyasar") { add("mada", "مدى"); add("visa", "VISA"); add("mc", "Mastercard"); if (x.applepay) add("ap", "Apple Pay"); if (x.stcpay) add("stc", "STC Pay"); }
        else if (x.type === "bank") add("bank", "🏦 تحويل بنكي");
        else if (x.type === "link" || x.type === "wallet") add("x" + out.length, (x.icon ? x.icon + " " : "") + (x.name || "دفع إلكتروني"));
      });
    return out.join("");
  }
  function run() {
    var foot = document.querySelector("footer"); if (!foot) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("div"); box.className = "jft"; box.hidden = true; foot.insertBefore(box, foot.firstChild);
    Promise.all([get("bank/_site"), get("bank/_store/pays")]).then(function (r) {
      var s = r[0] || {}, T = s.text || {}, L = s.links || {}, ver = [];
      if ((T.trust_fl || "").trim() || link(L.links_fl)) ver.push(card("📄", "وثيقة العمل الحر", 0, (T.trust_fl || "").trim(), link(L.links_fl)));
      if ((T.trust_biz || "").trim() || link(L.links_biz)) ver.push(card("🏢", "موثّق في منصة أعمال", 1, (T.trust_biz || "").trim(), link(L.links_biz)));
      var pays = s.payFoot === false ? "" : payChips(r[1]), html = "";
      if (ver.length) html += '<div class="jft-g"><span class="jft-t">موثّقين ✓</span>' + ver.join("") + "</div>";
      if (pays) html += '<div class="jft-g"><span class="jft-t">طرق الدفع</span>' + pays + "</div>";
      if (html) { box.innerHTML = html; box.hidden = false; }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
