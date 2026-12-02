/* جَمعة · بنرات المجلس — © 2026 WAEL. All rights reserved.
   مولّد بنرات SVG بثيم الموقع: ضوء التلفزيون، رف خشب، سدو، لوحة اسم، وفقاعة بخط اليد.
   يستخدمه التلفزيون (tv.html) ولوحة التحكم (admin.html) */
(function () {
"use strict";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let N = 0;
// -------- الأدوات المرسومة (مركزها 0,0 وقاعدتها عند y=100)
const shemagh = id => `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#f6efe1"/><path d="M0 0H12M0 6H12M0 0V12M6 0V12" stroke="#d62839" stroke-width="2.2"/></pattern>`;
const OBJ = {
  qa: a => `<ellipse cy="96" rx="92" ry="16" fill="#00000055"/><ellipse cy="84" rx="80" ry="18" fill="#2b1f5c"/><ellipse cy="78" rx="80" ry="18" fill="${a}" opacity=".9"/><ellipse cy="76" rx="62" ry="12" fill="#ffffff44"/>
    <text y="58" text-anchor="middle" font-family="Lalezar" font-size="210" fill="#f6efe1" stroke="#1a1240" stroke-width="10" paint-order="stroke">؟</text>`,
  board: a => { let s = `<rect x="-120" y="-70" width="240" height="160" rx="14" fill="#05030d"/>`; const c = ["#e8476a","#3f7bf5","#f0a21a","#1fb488"];
    for (let i = 0; i < 4; i++) { const x = -110 + i * 56; s += `<rect x="${x}" y="-60" width="50" height="20" rx="5" fill="${c[i]}"/>`;
      [200,400,600].forEach((v, r) => { const y = -34 + r * 40; s += `<rect x="${x}" y="${y}" width="50" height="34" rx="6" fill="#2b1f5c" stroke="#ffc94d66"/><text x="${x+25}" y="${y+23}" text-anchor="middle" font-family="Tajawal" font-weight="800" font-size="15" fill="#ffc94d">${v}</text>`; }); }
    return s + `<path d="M-30 90h60l8 10h-76z" fill="#05030d"/>`; },
  salfa: (a, id) => `<g transform="translate(-78 0)"><path d="M-48 100 Q-46 40 0 34 Q46 40 48 100Z" fill="#f2f2ee"/><path d="M-36 20 Q0 -36 36 20 L42 76 Q0 52 -42 76Z" fill="url(#${id}s)"/><ellipse cy="-6" rx="25" ry="7" fill="none" stroke="#111" stroke-width="6"/></g>
    <g transform="translate(78 0)"><path d="M-48 100 Q-46 40 0 34 Q46 40 48 100Z" fill="#f2f2ee"/><path d="M-36 20 Q0 -36 36 20 L42 76 Q0 52 -42 76Z" fill="url(#${id}s)"/><ellipse cy="-6" rx="25" ry="7" fill="none" stroke="#111" stroke-width="6"/></g>
    <g><path d="M-44 100 Q-42 46 0 40 Q42 46 44 100Z" fill="#1b1b22"/><path d="M-30 30 Q-32 -24 0 -26 Q32 -24 30 30 Q31 64 38 82 L-38 82 Q-31 64 -30 30Z" fill="#0f0f14"/></g>
    <g transform="translate(0 -82)"><circle r="30" fill="${a}"/><text y="18" text-anchor="middle" font-family="Lalezar" font-size="52" fill="#fff">؟</text></g>`,
  mafia: a => `<ellipse cy="96" rx="110" ry="14" fill="#00000066"/>
    <path d="M-60 40 Q-62 -40 -20 -46 Q0 -30 20 -46 Q62 -40 60 40Z" fill="#1d1a26"/><path d="M-60 18 Q0 34 60 18 L60 40 Q0 54 -60 40Z" fill="${a}"/>
    <ellipse cy="46" rx="118" ry="26" fill="#2a2633"/><ellipse cy="42" rx="104" ry="18" fill="#1d1a26"/>
    <g transform="translate(40 86) rotate(-8)"><rect x="-70" y="-6" width="90" height="12" rx="6" fill="#d9dde6"/><path d="M20 -6 h14 a6 6 0 0 1 0 12 h-14z" fill="#d9dde6"/><rect x="34" y="-7" width="40" height="14" rx="5" fill="#5a3a22"/></g>`,
  charades: a => `<g transform="translate(-50 0) rotate(-10)"><path d="M-62 -56 Q0 -76 62 -56 Q70 30 0 70 Q-70 30 -62 -56Z" fill="#ffc94d"/><path d="M-36 -20 q12 -14 24 0 M12 -20 q12 -14 24 0" stroke="#2a1600" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30 18 Q0 52 30 18" fill="#2a1600"/></g>
    <g transform="translate(58 10) rotate(10)"><path d="M-56 -50 Q0 -68 56 -50 Q63 28 0 62 Q-63 28 -56 -50Z" fill="${a}"/><path d="M-32 -12 q10 10 22 0 M10 -12 q10 10 22 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-26 36 Q0 10 26 36" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <path d="M-120 96 Q-60 70 0 92 Q60 70 120 96" stroke="#f6efe1" stroke-width="5" fill="none" opacity=".6"/>`,
  fib: a => `<circle r="74" fill="#f2c48d"/><path d="M-74 -10 Q0 -96 74 -10 Q60 -60 0 -66 Q-60 -60 -74 -10Z" fill="#3b2418"/>
    <circle cx="-24" cy="-8" r="8" fill="#2a1600"/><circle cx="28" cy="-8" r="8" fill="#2a1600"/><path d="M-34 -26 l20 6 M38 -26 l-20 6" stroke="#2a1600" stroke-width="6" stroke-linecap="round"/>
    <path d="M-6 6 L-150 -2 Q-156 10 -150 18 L-6 22Z" fill="#e8ab72"/><path d="M-22 44 Q8 60 36 38" stroke="#2a1600" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-70 100 Q-60 70 0 70 Q60 70 70 100Z" fill="${a}"/>`,
  draw: a => `<path d="M-70 100 L-40 -60 M70 100 L40 -60 M0 100 L0 -40" stroke="#6b4126" stroke-width="10" stroke-linecap="round"/>
    <rect x="-92" y="-84" width="184" height="128" rx="6" fill="#f6efe1" transform="rotate(-3)"/>
    <path d="M-60 10 q20 -60 50 -20 t46 -10 q20 10 24 40" stroke="${a}" stroke-width="8" fill="none" stroke-linecap="round" transform="rotate(-3)"/><circle cx="40" cy="-46" r="14" fill="#ffc94d"/>
    <g transform="translate(96 40) rotate(30)"><rect x="-6" y="-70" width="12" height="80" rx="5" fill="#d62839"/><path d="M-7 10 h14 l-7 26z" fill="#2a1600"/></g>`,
  letters: a => { const L = ["ح","ر","ف"], X = [-84, 0, 84], Y = [20, -24, 20], C = ["#d62839", a, "#3f7bf5"];
    return L.map((l, i) => `<g transform="translate(${X[i]} ${Y[i]})"><path d="M0 -50 L44 -25 L44 25 L0 50 L-44 25 L-44 -25Z" fill="${C[i]}" stroke="#f6efe1" stroke-width="5"/><text y="20" text-anchor="middle" font-family="Lalezar" font-size="58" fill="#fff">${l}</text></g>`).join("") + `<ellipse cy="96" rx="120" ry="10" fill="#00000055"/>`; },
  pics: a => [[-70, 6, -10], [70, 10, 9], [0, -10, -2]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-62" y="-64" width="124" height="140" rx="4" fill="#f6efe1"/><rect x="-52" y="-54" width="104" height="96" fill="${["#3f7bf5", "#1fb488", a][i]}"/><path d="M-52 42 L-14 -2 L12 24 L28 8 L52 42Z" fill="#00000055"/><circle cx="26" cy="-26" r="12" fill="#ffc94d"/></g>`).join(""),
  odd: a => [-120, -60, 0, 60, 120].map((x, i) => { const odd = i === 3, c = odd ? a : "#7b6fc0";
    return `<g transform="translate(${x} ${odd ? -6 : 0})"><path d="M-24 100 Q-22 50 0 46 Q22 50 24 100Z" fill="${c}"/><circle cy="24" r="20" fill="${c}"/>${odd ? `<text y="-14" text-anchor="middle" font-family="Lalezar" font-size="46" fill="#ffc94d">!</text>` : ""}</g>`; }).join(""),
  icon: (a, id, e) => (ICONS[e] || ICONS.ball)(a)
};
const SH = `<ellipse cy="98" rx="96" ry="12" fill="#00000066"/>`;
const ICONS = {
  ball: a => SH + `<circle cy="10" r="84" fill="#f6efe1"/><path d="M0 -26 l30 22 -12 36 h-36 l-12 -36z" fill="#1a1240"/><path d="M0 -74 l18 -4 M0 -26 V-74 M30 -4 l46 -16 M18 32 l28 40 M-18 32 l-28 40 M-30 -4 l-46 -16" stroke="#1a1240" stroke-width="6"/><path d="M-62 -40 l-14 30 M62 -40 l14 30 M-40 74 h80" stroke="#1a1240" stroke-width="10" stroke-linecap="round"/><circle cy="10" r="84" fill="none" stroke="${a}" stroke-width="6"/>`,
  film: a => SH + `<rect x="-90" y="-10" width="180" height="104" rx="10" fill="#1a1240"/><g fill="#f6efe1">${[-70, -30, 10, 50].map(x => `<rect x="${x}" y="8" width="24" height="12" rx="3"/><rect x="${x}" y="70" width="24" height="12" rx="3"/>`).join("")}</g><rect x="-60" y="30" width="120" height="30" rx="6" fill="${a}"/>
    <g transform="rotate(-16 -90 -14)"><rect x="-90" y="-46" width="180" height="32" rx="6" fill="#f6efe1"/><path d="M-60 -46 l-22 32 M-20 -46 l-22 32 M20 -46 l-22 32 M60 -46 l-22 32 M100 -46 l-22 32" stroke="#1a1240" stroke-width="14"/></g><circle cx="-90" cy="-12" r="8" fill="#ffc94d"/>`,
  kabsa: a => `<ellipse cy="84" rx="118" ry="26" fill="#c9a24a"/><ellipse cy="78" rx="104" ry="20" fill="#e0bb5e"/><path d="M-86 76 Q-80 -6 0 -14 Q80 -6 86 76Z" fill="#f0b44a"/><g fill="#fff3c4" opacity=".8">${Array.from({length: 26}, (_, i) => `<ellipse cx="${-70 + (i * 37) % 140}" cy="${10 + (i * 23) % 60}" rx="5" ry="2.4" transform="rotate(${i * 29} ${-70 + (i * 37) % 140} ${10 + (i * 23) % 60})"/>`).join("")}</g>
    <path d="M-14 -20 q-20 -40 16 -46 q40 -4 34 30 q-4 22 -50 16z" fill="#9a4a1c"/><rect x="18" y="-62" width="12" height="34" rx="6" fill="#f6efe1" transform="rotate(30 24 -45)"/><circle cx="-50" cy="40" r="7" fill="#1fb488"/><circle cx="56" cy="30" r="6" fill="#d62839"/><circle cx="40" cy="56" r="5" fill="${a}"/>`,
  mosque: a => SH + `<rect x="-80" y="20" width="160" height="80" fill="#f6efe1"/><path d="M-58 22 Q-58 -60 0 -74 Q58 -60 58 22Z" fill="${a}"/><path d="M0 -74 v-22" stroke="#ffc94d" stroke-width="5"/><path d="M-8 -100 a10 10 0 1 0 12 -8 a8 8 0 1 1 -12 8z" fill="#ffc94d"/>
    <rect x="96" y="-60" width="22" height="160" fill="#f6efe1"/><path d="M92 -60 h30 l-15 -36z" fill="${a}"/><rect x="92" y="-14" width="30" height="8" fill="#c9a24a"/><path d="M-22 100 v-40 a22 22 0 0 1 44 0 v40z" fill="#4a2c1a"/><g fill="#1a1240">${[-60, 44].map(x => `<path d="M${x} 66 v-20 a8 8 0 0 1 16 0 v20z"/>`).join("")}</g>`,
  car: a => SH + `<path d="M-118 66 Q-120 30 -90 24 L-60 -14 Q-50 -26 -30 -26 H40 Q60 -26 74 -12 L104 22 Q124 26 122 66Z" fill="${a}"/><path d="M-50 18 L-30 -12 H0 V18Z M14 18 V-12 H40 Q54 -12 62 -2 L80 18Z" fill="#cfe6ff"/><rect x="-118" y="54" width="240" height="14" rx="7" fill="#00000033"/>
    ${[-66, 66].map(x => `<circle cx="${x}" cy="72" r="26" fill="#1a1240"/><circle cx="${x}" cy="72" r="11" fill="#c9cfdb"/>`).join("")}<circle cx="112" cy="36" r="7" fill="#ffc94d"/>`,
  oud: a => SH + `<g transform="rotate(-28)"><path d="M0 -10 C 70 -10, 86 70, 0 100 C -86 70, -70 -10, 0 -10Z" fill="#8a4b22"/><path d="M0 4 C 52 4, 64 66, 0 88 C -64 66, -52 4, 0 4Z" fill="#b5652c"/><circle cy="44" r="16" fill="#4a2c1a"/><rect x="-9" y="-110" width="18" height="110" rx="4" fill="#5a3a22"/><path d="M-14 -110 h28 l-6 -24 h-16z" fill="#4a2c1a"/><path d="M-4 -110 V80 M4 -110 V80" stroke="#f6efe1" stroke-width="1.5"/><rect x="-22" y="78" width="44" height="7" rx="3" fill="${a}"/></g>`,
  globe: a => SH + `<path d="M-60 98 h120 l-20 -16 h-80z" fill="#c9a24a"/><path d="M0 82 v-6" stroke="#c9a24a" stroke-width="8"/><circle r="78" fill="#3f7bf5"/><path d="M-50 -46 q24 -10 40 6 q4 22 -18 26 q-6 22 -30 14 q-20 -20 8 -46z M10 10 q34 -12 52 10 q6 30 -26 44 q-22 -8 -26 -54z M20 -64 q20 0 30 14 q-14 8 -30 -14z" fill="#1fb488"/><ellipse rx="78" ry="30" fill="none" stroke="#ffffff55" stroke-width="3"/><ellipse rx="30" ry="78" fill="none" stroke="#ffffff55" stroke-width="3"/><circle r="78" fill="none" stroke="${a}" stroke-width="7"/>`,
  bulb: a => SH + `<circle cy="-14" r="92" fill="${a}" opacity=".25"/><path d="M-56 -26 a56 56 0 1 1 112 0 c0 30 -24 42 -26 70 h-60 c-2 -28 -26 -40 -26 -70z" fill="#ffc94d"/><path d="M-20 44 q0 -40 -18 -60 M20 44 q0 -40 18 -60 M-38 -16 q38 26 76 0" stroke="#c48a12" stroke-width="5" fill="none"/><rect x="-32" y="44" width="64" height="16" rx="5" fill="#c9cfdb"/><rect x="-28" y="62" width="56" height="14" rx="5" fill="#9aa3b5"/><path d="M-16 78 h32 l-8 14 h-16z" fill="#5a6273"/><path d="M-20 -54 q14 -14 34 -10" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`,
  camel: a => SH + `<path d="M-96 100 l8 -78 M-66 100 l4 -78 M44 100 l-2 -80 M70 100 l6 -80" stroke="#c48a4a" stroke-width="13" stroke-linecap="round"/><path d="M-104 30 Q-110 -10 -80 -20 Q-60 -80 -20 -30 Q10 -90 50 -26 Q90 -20 86 26 Q40 46 -104 30Z" fill="#d9a05b"/>
    <path d="M78 6 Q100 -10 104 -60 Q106 -86 128 -84 Q150 -80 146 -66 Q132 -64 128 -50 Q122 -6 96 26Z" fill="#d9a05b"/><circle cx="134" cy="-74" r="3.5" fill="#2a1600"/><path d="M-60 -40 Q-30 -54 0 -40 L-6 -16 Q-30 -26 -54 -16Z" fill="#d62839"/><path d="M-60 -40 L-54 -16 M-30 -46 L-30 -22 M0 -40 L-6 -16" stroke="#ffc94d" stroke-width="4"/><path d="M-104 30 q-14 6 -12 30" stroke="#c48a4a" stroke-width="6" fill="none"/>`,
  pad: a => SH + `<path d="M-110 40 Q-120 -40 -70 -44 H70 Q120 -40 110 40 Q104 84 70 78 Q50 74 36 46 H-36 Q-50 74 -70 78 Q-104 84 -110 40Z" fill="#1a1240"/><path d="M-80 -20 v40 M-100 0 h40" stroke="#f6efe1" stroke-width="12" stroke-linecap="round"/>
    <circle cx="70" cy="-22" r="11" fill="#e8476a"/><circle cx="92" cy="0" r="11" fill="${a}"/><circle cx="48" cy="0" r="11" fill="#3f7bf5"/><circle cx="70" cy="22" r="11" fill="#ffc94d"/><rect x="-18" y="-20" width="36" height="12" rx="6" fill="#5a4f8f"/>`
};
// -------- البنر
function banner({key, title, quip, accent, emoji}) {
  const id = "b" + (++N), t = String(title), len = t.length;
  const fs = len <= 6 ? 58 : len <= 9 ? 48 : len <= 12 ? 40 : 32;
  return `<svg viewBox="0 0 600 400" role="img" aria-label="${esc(t)}">
  <defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a58"/><stop offset="1" stop-color="#0e0a24"/></linearGradient>
  <radialGradient id="${id}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${accent}" stop-opacity=".75"/><stop offset=".6" stop-color="${accent}" stop-opacity=".12"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  ${shemagh(id + "s")}</defs>
  <rect width="600" height="400" fill="url(#${id}w)"/>
  <g opacity=".07" fill="none" stroke="#fff" stroke-width="2">${[30, 110, 190, 490, 570].map(x => `<path d="M${x} 20l34 34-34 34-34-34z"/>`).join("")}</g>
  <ellipse cx="200" cy="200" rx="250" ry="190" fill="url(#${id}g)"/>
  <rect x="30" y="296" width="350" height="20" rx="6" fill="#4a2c1a"/><rect x="30" y="296" width="350" height="6" rx="3" fill="#6b4126"/>
  <g transform="translate(205 196)">${OBJ[key](accent, id, emoji)}</g>
  <g transform="rotate(-5 470 230)"><rect x="352" y="178" width="236" height="104" rx="8" fill="#ffc94d"/><rect x="352" y="274" width="236" height="8" fill="#00000022"/><rect x="430" y="166" width="80" height="22" fill="#f6efe1aa" transform="rotate(4 470 177)"/>
    <text x="470" y="${243 + (58 - fs) * .25}" text-anchor="middle" font-family="Lalezar, Tajawal" font-size="${fs}" fill="#2a1600">${esc(t)}</text></g>
  ${(() => { const q = String(quip), fz = q.length > 13 ? 34 : 40, w = Math.min(300, Math.max(170, q.length * fz * .5 + 64)), x0 = Math.min(592 - w, Math.max(296, 470 - w / 2));
    return `<g font-family="'Aref Ruqaa', serif" font-weight="700" font-size="${fz}" text-anchor="middle"><rect x="${x0}" y="28" width="${w}" height="88" rx="44" fill="#f6efe1"/><path d="M${x0 + 40} 110 l-20 32 46-28z" fill="#f6efe1"/><text x="${x0 + w / 2}" y="${q.length > 13 ? 84 : 87}" fill="#2a1600">${esc(q)}</text></g>`; })()}
  <rect y="348" width="600" height="52" fill="#d62839"/><rect y="348" width="600" height="7" fill="#1a1210"/><rect y="393" width="600" height="7" fill="#1a1210"/>
  <path d="M${Array.from({length: 25}, (_, k) => `${k * 25} ${k % 2 ? 360 : 390}`).join(" ")}" fill="none" stroke="#f6efe1" stroke-width="4"/>
</svg>`;
}
const GAMES = [
  {key: "qa", title: "سؤال وجواب", quip: "مين الأسرع؟", accent: "#3f7bf5"},
  {key: "board", title: "لوحة التحدي", quip: "٦٠٠ يا شباب!", accent: "#f0a21a"},
  {key: "salfa", title: "برا السالفة", quip: "أنا أعرفها!", accent: "#9b5cf6"},
  {key: "mafia", title: "المافيا", quip: "مين القاتل؟!", accent: "#d62839"},
  {key: "charades", title: "بدون كلام", quip: "فيلم… كلمتين!", accent: "#ff5fa2"},
  {key: "fib", title: "اكذب صح", quip: "والله صادق!", accent: "#ff6b6b"},
  {key: "draw", title: "ارسم وخمّن", quip: "هذا جمل؟!", accent: "#1fb488"},
  {key: "letters", title: "الحروف", quip: "أعطني حرف", accent: "#f0a21a"},
  {key: "pics", title: "تحدي الصور", quip: "وش يجمعهم؟", accent: "#e8476a"},
  {key: "odd", title: "مين المختلف", quip: "واحد منكم غريب", accent: "#22b8cf"}
];
const ICON_LIST = [["ball","رياضة"],["film","أفلام"],["kabsa","أكل"],["mosque","دين"],["car","سيارات"],["oud","طرب"],["globe","جغرافيا"],["bulb","معلومات"],["camel","تراث"],["pad","ألعاب"]];
const COLORS = ["#3f7bf5","#1fb488","#f0a21a","#e8476a","#9b5cf6","#22b8cf","#d62839","#ff5fa2"];
const TYPE_ICON = {qa: "bulb", charades: "film", salfa: "camel", fib: "bulb", draw: "pad", pics: "globe", letters: "bulb", board: "bulb", odd: "pad", mafia: "pad"};
const GAME = {}; GAMES.forEach(g => GAME[g.key] = g);
// قسم من لوحة التحكم بدون صورة: رسمة + لون + جملة
function section(x) {
  if (x.type === "board" && !x.bicon) return banner({key: "board", title: x.name, quip: x.bquip || GAME.board.quip, accent: x.bcolor || GAME.board.accent});
  return banner({key: "icon", emoji: ICONS[x.bicon] ? x.bicon : (TYPE_ICON[x.type] || "bulb"), title: x.name, quip: x.bquip || "يلا نلعب!", accent: /^#[0-9a-f]{6}$/i.test(x.bcolor || "") ? x.bcolor : "#3f7bf5"});
}
window.JBanner = {banner, game: t => GAME[t] ? banner(GAME[t]) : "", section, ICONS, ICON_LIST, COLORS, GAMES};
})();
