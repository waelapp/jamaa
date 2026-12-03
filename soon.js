/* جَمعة — وضع «قريباً» لأي صفحة في الموقع (يتفعّل من لوحة التحكم ← الموقع ← وضع قريباً)
   حطّه في <head> أي صفحة:  <script src="soon.js"></script>
   الصفحة كلها تتغبّش وما ينضغط فيها شي، وفوقها سماء نجوم وأشكال طايرة، والشعار كامل وتحته «قريباً». © JamaaPlay */
(function () {
  var R = document.documentElement, DB = "https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/bank/_site.json";
  var skip = false, cached = null;
  try { skip = localStorage.getItem("jamaa-soon-skip") === "1"; cached = JSON.parse(localStorage.getItem("jamaa-site") || "null"); } catch (e) { }
  // صفحة الاشتراك لما تنفتح من باركود التلفزيون (فيها رقم الجهاز) تشتغل حتى في وضع «قريباً» — عشان اللي يلعب يقدر يشترك
  if (/\/(store|review)(\.html)?$/.test(location.pathname) && /[?&]d=[\w-]{4,}/.test(location.search)) { skip = true; var pass = true; }
  // قبل ما تنرسم الصفحة: نطبّق آخر حالة معروفة عشان ما يبان شي لحظة
  if (cached && cached.soon && !skip) R.classList.add("jsoon");
  if (!cached) { R.classList.add("jsoon-wait"); setTimeout(function () { R.classList.remove("jsoon-wait"); }, 1800); }

  var css = "html.jsoon-wait body{visibility:hidden}" +
    "#jsSky,#jsDock,#jsPv{display:none}" +
    "html.jsoon body>*:not(#jsSky):not(#jsDock):not(script){filter:blur(11px) saturate(.7);opacity:.5;pointer-events:none!important;user-select:none!important;-webkit-user-select:none!important}" +
    "html.jsoon body{background:radial-gradient(1100px 700px at 50% 30%,#2e2170 0%,#150d33 55%,#0b0720 100%) fixed!important}" +
    "html.jsoon #jsSky{display:block;position:fixed;inset:0;z-index:2147483000;pointer-events:none}html.jsoon #jsSky canvas{width:100%;height:100%;display:block}" +
    "html.jsoon #jsDock{display:flex;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483001;flex-direction:column;align-items:center;pointer-events:none;user-select:none;-webkit-user-select:none;animation:jsIn .8s ease both}" +
    "#jsDock::before{content:'';position:absolute;inset:-25% -45%;background:radial-gradient(closest-side,rgba(18,12,46,.85),rgba(18,12,46,0));z-index:-1}" +
    "#jsDock .m{position:relative}#jsDock .m img{height:clamp(110px,26vh,250px);width:auto;max-width:60vw;display:block;filter:drop-shadow(0 18px 40px #0009)}" +
    "#jsDock .ant{position:absolute;left:66.7%;top:8%;width:4.5%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:#3ddc84;box-shadow:0 0 14px 5px #3ddc84aa;animation:jsAnt 2.2s ease-in-out infinite}" +
    "#jsDock .wd{height:clamp(54px,12vh,120px);width:auto;max-width:70vw;margin-top:2vh;filter:drop-shadow(0 10px 24px #0008)}#jsDock .jp{height:clamp(20px,4.2vh,42px);width:auto;margin-top:.6vh}" +
    "#jsDock .sw{font:400 min(15vh,20vw)/1.15 Lalezar,Tajawal,sans-serif;color:#ffc94d;text-shadow:0 6px 0 #7c2230,0 0 50px rgba(255,201,77,.45);animation:jsGlow 3.2s ease-in-out infinite;white-space:nowrap;margin-top:3vh}" +
    "#jsDock .ss{font:500 clamp(14px,2.1vh,20px)/1.6 Tajawal,sans-serif;color:#e6ddff;text-align:center;margin:1vh 16px 0;max-width:34ch}" +
    "html.jsoon-pv #jsPv{display:block;position:fixed;bottom:12px;left:12px;z-index:2147483002;background:#ffc94d;color:#2a1600;font:800 13px Tajawal,sans-serif;padding:6px 12px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.4)}" +
    "@keyframes jsIn{from{opacity:0;transform:translate(-50%,-46%)}}@keyframes jsAnt{0%,100%{box-shadow:0 0 6px 2px #3ddc8466}50%{box-shadow:0 0 22px 8px #3ddc84cc}}" +
    "@keyframes jsGlow{0%,100%{text-shadow:0 6px 0 #7c2230,0 0 30px rgba(255,201,77,.3)}50%{text-shadow:0 6px 0 #7c2230,0 0 70px rgba(255,201,77,.65)}}" +
    "@media (prefers-reduced-motion:reduce){#jsDock,#jsDock .sw,#jsDock .ant{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; (document.head || R).appendChild(st);
  if (!/Lalezar/.test(document.head ? document.head.innerHTML : "")) { var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@500;800&display=swap"; (document.head || R).appendChild(lk); }

  var built = false, raf = 0, sky = [], flo = [], cv, ctx;
  function build(T) {
    if (!document.body) return;
    if (!built) {
      built = true;
      var s = document.createElement("div"); s.id = "jsSky"; s.setAttribute("aria-hidden", "true"); s.innerHTML = "<canvas></canvas>";
      var d = document.createElement("div"); d.id = "jsDock"; d.setAttribute("role", "status"); d.setAttribute("aria-label", "قريباً");
      d.innerHTML = '<div class="m"><img src="mark.webp" alt=""><span class="ant"></span></div><img class="wd" src="word.webp" alt="جَمعة"><img class="jp" src="jamaaplay.webp" alt="JamaaPlay"><div class="sw" id="jsW">قريباً</div><p class="ss" id="jsS">نجهّز لكم سهرة ما تنتسى… ترقّبونا</p>';
      var p = document.createElement("div"); p.id = "jsPv"; p.textContent = "🚧 وضع «قريباً» مفعّل — أنت تشوف الموقع لأنك مدير";
      document.body.appendChild(s); document.body.appendChild(d); document.body.appendChild(p);
      cv = s.firstChild; ctx = cv.getContext("2d");
    }
    T = T || {};
    if ((T.soon_word || "").trim()) document.getElementById("jsW").textContent = T.soon_word;
    var ss = document.getElementById("jsS"); if ((T.soon_sub || "").trim()) ss.textContent = T.soon_sub; ss.hidden = T.soon_sub === "-";
  }
  function size() { if (!cv) return; cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
  var SC = ["#ffc94d", "#f6efe1", "#ff6b6b", "#2fa3a0", "#b9a6ff"];
  function loop() {
    var w = innerWidth, h = innerHeight; ctx.clearRect(0, 0, w, h);
    sky.forEach(function (s) { s.t += s.v; ctx.globalAlpha = .2 + .7 * Math.abs(Math.sin(s.t)); ctx.fillStyle = s.c; ctx.fillRect(s.x * w, s.y * h, s.r, s.r); });
    ctx.textAlign = "center";
    flo.forEach(function (f) { f.y -= f.v; f.a += f.va; if (f.y < -40) { f.y = h + 40; f.x = Math.random() * w; } ctx.save(); ctx.globalAlpha = f.o; ctx.translate(f.x + Math.sin(f.y / 60) * 14, f.y); ctx.rotate(f.a); ctx.fillStyle = f.c;
      if (f.k === 0) ctx.fillRect(-f.s / 2, -f.s / 2, f.s, f.s); else { ctx.font = "700 " + (f.s * 1.6) + "px Tajawal,sans-serif"; ctx.fillText(f.k === 1 ? "؟" : "✦", 0, f.s / 2); } ctx.restore(); });
    ctx.globalAlpha = 1; raf = requestAnimationFrame(loop);
  }
  function start() {
    if (raf) return; size(); addEventListener("resize", size);
    sky = []; for (var i = 0; i < Math.min(220, innerWidth * innerHeight / 7000); i++) sky.push({x: Math.random(), y: Math.random(), r: Math.random() < .15 ? 3 : Math.random() < .5 ? 2 : 1.4, t: Math.random() * 6, v: .008 + Math.random() * .03, c: SC[Math.random() < .7 ? 1 : Math.floor(Math.random() * 5)]});
    flo = []; for (var j = 0; j < (innerWidth < 700 ? 12 : 22); j++) flo.push({x: Math.random() * innerWidth, y: Math.random() * innerHeight, v: .25 + Math.random() * .6, a: Math.random() * 6, va: (Math.random() - .5) * .02, s: 7 + Math.random() * 9, o: .35 + Math.random() * .45, k: j % 3, c: SC[j % 5]});
    raf = requestAnimationFrame(loop);
  }
  function inert(on) { if (!document.body) return; [].forEach.call(document.body.children, function (el) { if (/^js(Sky|Dock|Pv)$/.test(el.id) || el.tagName === "SCRIPT") return; if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert"); }); }
  function apply(cfg) {
    cfg = cfg || {}; var on = !!cfg.soon;
    R.classList.toggle("jsoon", on && !skip); R.classList.toggle("jsoon-pv", on && skip && !pass);
    if (on) build(cfg.text);
    inert(on && !skip);
    if (on && !skip) start(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  function ready(f) { if (document.readyState !== "loading") f(); else document.addEventListener("DOMContentLoaded", f); }
  ready(function () { if (cached) apply(cached); });
  fetch(DB, {cache: "no-store"}).then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
    if (c) { try { localStorage.setItem("jamaa-site", JSON.stringify(c)); } catch (e) { } ready(function () { apply(c); }); }
  }).catch(function () { }).then(function () { R.classList.remove("jsoon-wait"); });
})();
