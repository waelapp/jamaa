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
    <circle cx="70" cy="-22" r="11" fill="#e8476a"/><circle cx="92" cy="0" r="11" fill="${a}"/><circle cx="48" cy="0" r="11" fill="#3f7bf5"/><circle cx="70" cy="22" r="11" fill="#ffc94d"/><rect x="-18" y="-20" width="36" height="12" rx="6" fill="#5a4f8f"/>`,
  trophy: a => SH + `<path d="M-56 -66 q-46 -4 -44 30 q4 34 46 40" stroke="#e0a82e" stroke-width="12" fill="none"/><path d="M56 -66 q46 -4 44 30 q-4 34 -46 40" stroke="#e0a82e" stroke-width="12" fill="none"/>
    <path d="M-64 -84 h128 v26 q0 74 -64 86 q-64 -12 -64 -86z" fill="#ffc94d"/><path d="M-40 -76 v30 q0 34 20 52" stroke="#fff3c4" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
    <rect x="-12" y="26" width="24" height="34" fill="#e0a82e"/><rect x="-48" y="58" width="96" height="36" rx="8" fill="${a}"/><rect x="-30" y="68" width="60" height="14" rx="4" fill="#ffffff55"/>`,
  palm: a => `<ellipse cy="92" rx="104" ry="16" fill="${a}" opacity=".55"/><path d="M-12 100 Q-22 30 -2 -36 L12 -34 Q-4 30 10 100Z" fill="#8a5634"/><g stroke="#6b4126" stroke-width="4">${[80, 56, 32, 8, -16].map((y, i) => `<path d="M${-14 + i * 2} ${y} l22 -4"/>`).join("")}</g>
    <g fill="#1fb488">${[[-118, -40, -64], [-96, -96, -40], [0, -122, 0], [96, -96, 40], [118, -40, 64]].map(([x, y]) => `<path d="M4 -38 Q${x / 2} ${y - 10} ${x} ${y} Q${x / 2} ${y + 18} 4 -30Z"/>`).join("")}</g>
    <g fill="#9a4a1c">${[[-18, -22], [-8, -14], [-24, -10], [18, -20], [26, -10], [14, -10]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8"/>`).join("")}</g>`,
  atom: a => SH + `<g fill="none" stroke="#f6efe1" stroke-width="7">${[0, 60, 120].map(r => `<ellipse rx="104" ry="38" transform="rotate(${r})"/>`).join("")}</g><circle r="30" fill="${a}"/><circle cx="-8" cy="-8" r="10" fill="#ffffff66"/>
    ${[[104, 0], [-52, 90], [-52, -90]].map(([x, y]) => `<circle cx="${x * .99}" cy="${y * .42}" r="11" fill="#ffc94d"/>`).join("")}`,
  lantern: a => SH + `<path d="M0 -112 a14 14 0 1 0 12 -6 a10 10 0 1 1 -12 6z" fill="#ffc94d"/><path d="M0 -96 v14" stroke="#c9a24a" stroke-width="5"/><path d="M-40 -60 L0 -84 L40 -60Z" fill="${a}"/>
    <path d="M-44 -60 h88 l-10 112 h-68z" fill="#ffc94d"/><path d="M-30 -48 h60 l-8 90 h-44z" fill="#fff3c4"/><g stroke="${a}" stroke-width="8">${[-24, 0, 24].map(x => `<path d="M${x} -60 L${x * .8} 52"/>`).join("")}</g>
    <rect x="-52" y="50" width="104" height="16" rx="5" fill="${a}"/><path d="M-30 66 h60 l-12 24 h-36z" fill="#c9a24a"/>`,
  cassette: a => SH + `<rect x="-120" y="-60" width="240" height="150" rx="14" fill="#1a1240" stroke="#f6efe1" stroke-width="5"/><rect x="-100" y="-44" width="200" height="74" rx="8" fill="#f6efe1"/><rect x="-100" y="-44" width="200" height="20" rx="6" fill="${a}"/>
    <rect x="-62" y="-14" width="124" height="34" rx="16" fill="#1a1240"/>${[-36, 36].map(x => `<circle cx="${x}" cy="3" r="13" fill="#f6efe1"/><circle cx="${x}" cy="3" r="5" fill="#1a1240"/>`).join("")}<path d="M-70 90 l18 -34 h104 l18 34z" fill="#2b1f5c"/>`,
  chat: a => SH + `<path d="M-20 -40 h120 q16 0 16 16 v60 q0 16 -16 16 h-30 l-6 30 -26 -30 h-58 q-16 0 -16 -16 v-60 q0 -16 16 -16z" fill="${a}"/>
    <path d="M-116 -86 h120 q18 0 18 18 v66 q0 18 -18 18 h-74 l-30 32 -4 -32 h-12 q-18 0 -18 -18 v-66 q0 -18 18 -18z" fill="#f6efe1"/><g fill="#1a1240">${[-80, -46, -12].map(x => `<circle cx="${x}" cy="-35" r="10"/>`).join("")}</g>`,
  tools: a => SH + `<g transform="rotate(40)"><rect x="-10" y="-70" width="20" height="160" rx="8" fill="#8a5634"/><path d="M-46 -96 h92 v34 h-92z" fill="#c9cfdb"/><path d="M46 -96 l26 10 v14 l-26 10z" fill="#9aa3b5"/></g>
    <g transform="rotate(-40)"><rect x="-11" y="-50" width="22" height="140" rx="8" fill="${a}"/><path d="M0 -112 a34 34 0 1 0 0.1 0z M-12 -112 h24 v36 h-24z" fill="#c9cfdb" fill-rule="evenodd"/><circle cy="-78" r="16" fill="#c9cfdb"/></g>`,
  house: a => SH + `<rect x="-86" y="-10" width="172" height="110" fill="#f6efe1"/><path d="M-112 0 L0 -96 L112 0 Z" fill="${a}"/><rect x="50" y="-84" width="22" height="46" fill="#8a5634"/>
    <path d="M-22 100 v-56 h44 v56z" fill="#8a5634"/><circle cx="12" cy="72" r="4" fill="#ffc94d"/>${[-62, 40].map(x => `<rect x="${x}" y="14" width="34" height="30" rx="3" fill="#ffc94d"/><path d="M${x + 17} 14 v30 M${x} 29 h34" stroke="#c9a24a" stroke-width="3"/>`).join("")}`,
  tower: a => `<ellipse cy="98" rx="110" ry="12" fill="#00000066"/><g fill="#2b1f5c">${[[-110, 40], [-80, 10], [70, 20], [96, 46]].map(([x, h]) => `<rect x="${x}" y="${h}" width="30" height="${100 - h}"/>`).join("")}</g>
    <path d="M-44 100 L-22 -92 Q0 -128 22 -92 L44 100Z" fill="#c9d6ea"/><path d="M-22 -92 Q0 -128 22 -92 L18 -60 Q0 -76 -18 -60Z" fill="${a}"/><path d="M-14 -56 Q0 -70 14 -56 L12 -36 h-24z" fill="#0e0a24"/>
    <path d="M0 -20 V100" stroke="#ffffff66" stroke-width="3"/><g fill="#ffc94d" opacity=".8">${[-10, 20, 50, 80].map(y => `<rect x="-26" y="${y}" width="6" height="8"/><rect x="20" y="${y}" width="6" height="8"/>`).join("")}</g>`,
  scroll: a => SH + `<rect x="-90" y="-72" width="180" height="150" fill="#f6efe1"/><g stroke="#c9b38a" stroke-width="7" stroke-linecap="round">${[-44, -18, 8, 34].map((y, i) => `<path d="M-64 ${y} H${i % 2 ? 40 : 64}"/>`).join("")}</g>
    ${[-78, 78].map(y => `<rect x="-110" y="${y - 14}" width="220" height="28" rx="14" fill="#c9a24a"/><circle cx="-110" cy="${y}" r="14" fill="${a}"/><circle cx="110" cy="${y}" r="14" fill="${a}"/>`).join("")}`,
  dallah: a => SH + `<path d="M-50 96 h100 l-12 -16 h-76z" fill="#c9a24a"/><path d="M-44 80 Q-62 20 -26 -10 L-16 -40 h32 L26 -10 Q62 20 44 80Z" fill="#e0bb5e"/><path d="M-50 40 Q0 54 50 40" stroke="${a}" stroke-width="10" fill="none"/>
    <path d="M-34 0 Q-90 -10 -112 -64 l12 -6 Q-80 -30 -40 -22z" fill="#c9a24a"/><path d="M-22 -40 Q0 -78 22 -40Z" fill="#c9a24a"/><path d="M0 -70 v-16" stroke="#c9a24a" stroke-width="6"/><circle cy="-90" r="8" fill="#ffc94d"/>
    <path d="M46 -10 q46 0 30 50" stroke="#c9a24a" stroke-width="8" fill="none"/><g transform="translate(92 76)"><path d="M-22 -18 h44 l-6 30 h-32z" fill="#f6efe1"/><path d="M-22 -10 h44" stroke="${a}" stroke-width="4"/></g>`,
  frame: a => SH + `<g transform="rotate(-6)"><rect x="-104" y="-80" width="208" height="164" rx="6" fill="#c9a24a"/><rect x="-88" y="-64" width="176" height="132" fill="#22b8cf"/><circle cx="46" cy="-30" r="18" fill="#ffc94d"/>
    <path d="M-88 68 L-34 -4 L6 40 L36 12 L88 68Z" fill="${a}"/><path d="M-88 68 L-34 -4 L-14 22 L-50 68Z" fill="#ffffff33"/></g>`,
  hexes: a => OBJ.letters(a),
  hat: a => SH + `<ellipse cy="52" rx="116" ry="30" fill="#1a1240"/><path d="M-70 48 Q-76 -40 -40 -62 Q-14 -50 0 -62 Q14 -50 40 -62 Q76 -40 70 48Z" fill="#2b2147"/><path d="M-72 22 Q0 38 72 22 L70 46 Q0 62 -70 46Z" fill="${a}"/><path d="M-40 -62 Q-14 -50 0 -62 Q-6 -20 0 10" stroke="#00000055" stroke-width="5" fill="none"/><ellipse cy="52" rx="116" ry="30" fill="none" stroke="#ffffff22" stroke-width="3"/><path d="M-92 40 Q-60 58 0 58" stroke="#ffffff33" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  magnifier: a => SH + `<path d="M34 38 L96 96" stroke="#4a2c1a" stroke-width="26" stroke-linecap="round"/><path d="M40 44 L58 62" stroke="#c9a24a" stroke-width="30" stroke-linecap="round"/><circle cx="-14" cy="-10" r="70" fill="#cfe6ff"/><circle cx="-14" cy="-10" r="70" fill="none" stroke="${a}" stroke-width="16"/><path d="M-36 -30 q0 -26 24 -26 q24 0 24 22 q0 16 -22 24 v16" stroke="#1a1240" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="-12" cy="36" r="8" fill="#1a1240"/><path d="M-60 -38 q12 -24 38 -30" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`,
  puzzle: a => SH + `<path d="M-84 -60 h50 a22 22 0 1 1 40 0 h50 v50 a22 22 0 1 0 0 40 v54 h-54 a22 22 0 1 0 -40 0 h-46z" fill="${a}"/><path d="M-84 -60 h50 a22 22 0 1 1 40 0 h50 v50 a22 22 0 1 0 0 40 v54 h-54 a22 22 0 1 0 -40 0 h-46z" fill="none" stroke="#00000044" stroke-width="5"/><path d="M28 -24 h40 a20 20 0 1 1 34 0 h18 v100 h-18 a20 20 0 1 0 -34 0 h-40 v-30 a20 20 0 1 1 0 -40z" fill="#ffc94d" transform="translate(-4 4)"/><path d="M-66 -40 q20 -8 40 -4" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
  crown: a => SH + `<path d="M-96 70 L-106 -40 L-52 8 L0 -70 L52 8 L106 -40 L96 70Z" fill="#ffc94d"/><path d="M-96 70 L-106 -40 L-52 8 L0 -70 L52 8 L106 -40 L96 70Z" fill="none" stroke="#c48a12" stroke-width="5" stroke-linejoin="round"/><rect x="-100" y="58" width="200" height="28" rx="8" fill="#e0a82e"/><g fill="${a}"><circle cx="0" cy="72" r="10"/><circle cx="-56" cy="72" r="8"/><circle cx="56" cy="72" r="8"/></g><g fill="#f6efe1"><circle cx="-106" cy="-44" r="11"/><circle cx="0" cy="-76" r="12"/><circle cx="106" cy="-44" r="11"/></g><path d="M0 -20 l14 20 -14 20 -14 -20z" fill="${a}"/>`,
  book: a => SH + `<path d="M0 -40 Q-50 -66 -110 -50 V76 Q-50 60 0 86Z" fill="${a}"/><path d="M0 -40 Q50 -66 110 -50 V76 Q50 60 0 86Z" fill="${a}"/><path d="M0 -50 Q-46 -74 -100 -60 V66 Q-46 52 0 76Z" fill="#f6efe1"/><path d="M0 -50 Q46 -74 100 -60 V66 Q46 52 0 76Z" fill="#fffaf0"/><g stroke="#1a124033" stroke-width="5" stroke-linecap="round">${[-34, -12, 10, 32].map(y => `<path d="M-84 ${y} Q-46 ${y - 12} -16 ${y + 6}"/><path d="M16 ${y + 6} Q46 ${y - 12} 84 ${y}"/>`).join("")}</g><path d="M0 -50 V76" stroke="#c9a24a" stroke-width="5"/>`,
  plane: a => SH + `<path d="M-110 30 q10 -30 50 -20 q10 -30 46 -16 q30 -6 34 20 q30 6 22 30 h-146 q-20 -2 -6 -14z" fill="#f6efe1" opacity=".9"/><g transform="rotate(-24)"><path d="M-100 -8 Q-110 0 -100 8 H70 Q104 8 112 0 Q104 -8 70 -8Z" fill="#f6efe1"/><path d="M-10 -6 L-50 -76 H-28 L40 -6Z M-10 6 L-50 76 H-28 L40 6Z" fill="${a}"/><path d="M-96 -6 L-112 -44 H-98 L-70 -6Z" fill="${a}"/><g fill="#3f7bf5">${[30, 48, 66].map(x => `<circle cx="${x}" cy="-1" r="4"/>`).join("")}</g></g>`,
  rocket: a => SH + `<path d="M-30 50 q-30 10 -40 40 q30 -6 40 -20z M30 50 q30 10 40 40 q-30 -6 -40 -20z" fill="${a}"/><path d="M0 -104 Q46 -60 40 40 H-40 Q-46 -60 0 -104Z" fill="#f6efe1"/><path d="M0 -104 Q22 -84 32 -60 H-32 Q-22 -84 0 -104Z" fill="${a}"/><circle cy="-16" r="20" fill="#3f7bf5" stroke="#9aa3b5" stroke-width="7"/><path d="M-24 40 h48 l-8 14 h-32z" fill="#9aa3b5"/><path d="M-16 56 q16 50 32 0z" fill="#ffc94d"/><path d="M-8 56 q8 28 16 0z" fill="#ff6b3d"/><g fill="#ffc94d"><circle cx="-86" cy="-60" r="5"/><circle cx="84" cy="-30" r="4"/><circle cx="70" cy="-84" r="6"/></g>`,
  heart: a => SH + `<path d="M0 84 C-80 30 -112 -6 -104 -44 C-96 -84 -40 -96 0 -50 C40 -96 96 -84 104 -44 C112 -6 80 30 0 84Z" fill="${a}"/><path d="M0 84 C-80 30 -112 -6 -104 -44 C-96 -84 -40 -96 0 -50 C40 -96 96 -84 104 -44 C112 -6 80 30 0 84Z" fill="none" stroke="#00000033" stroke-width="5"/><path d="M-74 -46 q4 -24 30 -26" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`,
  mic: a => SH + `<path d="M-56 -6 v6 a56 56 0 0 0 112 0 v-6" stroke="#9aa3b5" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0 56 v28" stroke="#9aa3b5" stroke-width="10"/><rect x="-40" y="84" width="80" height="14" rx="6" fill="#5a6273"/><rect x="-36" y="-100" width="72" height="130" rx="36" fill="#2b2147"/><g stroke="#ffffff55" stroke-width="4">${[-76, -58, -40, -22].map(y => `<path d="M-30 ${y} h60"/>`).join("")}</g><rect x="-38" y="-8" width="76" height="14" fill="${a}"/><path d="M-22 -84 q0 -10 10 -12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`,
  laptop: a => SH + `<rect x="-84" y="-74" width="168" height="116" rx="10" fill="#2b2147"/><rect x="-72" y="-62" width="144" height="92" rx="4" fill="${a}"/><g fill="#ffffffcc"><rect x="-58" y="-48" width="60" height="10" rx="5"/><rect x="-58" y="-28" width="96" height="10" rx="5"/><rect x="-58" y="-8" width="40" height="10" rx="5"/></g><path d="M-112 50 H112 L100 74 H-100Z" fill="#c9cfdb"/><rect x="-24" y="50" width="48" height="8" rx="4" fill="#9aa3b5"/>`,
  palette: a => SH + `<path d="M0 -84 C70 -84 110 -40 106 8 C102 50 60 44 46 58 C32 72 52 90 20 94 C-60 100 -108 50 -108 -2 C-108 -50 -62 -84 0 -84Z" fill="#f0d9a8"/><circle cx="30" cy="40" r="15" fill="#120c2e"/><g>${[["#d62839", -60, -6], ["#ffc94d", -40, -50], ["#1fb488", 10, -58], ["#3f7bf5", 60, -30], [a, -54, 40]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>`).join("")}</g><path d="M74 -96 L20 40" stroke="#4a2c1a" stroke-width="10" stroke-linecap="round"/><path d="M24 30 q-14 20 -4 30 q14 -6 10 -28z" fill="${a}"/>`,
  flag: a => SH + `<rect x="-90" y="-100" width="12" height="196" rx="6" fill="#c9a24a"/><circle cx="-84" cy="-102" r="10" fill="#ffc94d"/><path d="M-78 -88 Q-30 -110 10 -86 Q50 -62 100 -84 V20 Q50 42 10 18 Q-30 -6 -78 16Z" fill="${a}"/><path d="M-78 -36 Q-30 -58 10 -34 Q50 -10 100 -32" stroke="#f6efe1" stroke-width="14" fill="none"/><path d="M-78 -88 Q-30 -110 10 -86 Q50 -62 100 -84 V20 Q50 42 10 18 Q-30 -6 -78 16Z" fill="none" stroke="#00000033" stroke-width="5"/>`,
  coins: a => SH + `${[[-40, 76], [-40, 58], [-40, 40], [-40, 22], [40, 76], [40, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="16" fill="#c48a12"/><ellipse cx="${x}" cy="${y - 6}" rx="52" ry="16" fill="#ffc94d"/>`).join("")}<circle cx="34" cy="-30" r="56" fill="#e0a82e"/><circle cx="34" cy="-30" r="44" fill="#ffc94d"/><path d="M34 -62 l9 20 22 3 -16 15 4 22 -19 -11 -19 11 4 -22 -16 -15 22 -3z" fill="#c48a12"/><g fill="${a}"><circle cx="-96" cy="-70" r="8"/><circle cx="104" cy="-80" r="6"/></g>`,
  fish: a => SH + `<path d="M-120 -40 L-70 0 L-120 40 Q-110 0 -120 -40Z" fill="${a}"/><path d="M-80 0 Q-30 -70 50 -50 Q100 -36 110 0 Q100 36 50 50 Q-30 70 -80 0Z" fill="${a}"/><path d="M-20 -54 q20 -40 60 -20 q-30 0 -40 26z" fill="${a}" opacity=".8"/><path d="M-30 -40 q-12 40 0 80 M0 -50 q-12 50 0 100" stroke="#ffffff44" stroke-width="6" fill="none"/><circle cx="66" cy="-10" r="12" fill="#f6efe1"/><circle cx="70" cy="-10" r="6" fill="#1a1240"/><path d="M100 14 q-12 6 -22 0" stroke="#1a1240" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#cfe6ff" opacity=".8"><circle cx="112" cy="-50" r="8"/><circle cx="100" cy="-80" r="5"/></g>`,
  tent: a => SH + `<path d="M-116 92 L0 -86 L116 92Z" fill="${a}"/><path d="M0 -86 L-40 92 H40Z" fill="#00000044"/><path d="M0 -40 L-26 92 H26Z" fill="#1a1240"/><path d="M-116 92 L0 -86 L116 92" fill="none" stroke="#00000033" stroke-width="5"/><path d="M0 -86 l-10 -20 M0 -86 l10 -20" stroke="#4a2c1a" stroke-width="7" stroke-linecap="round"/><g fill="#f6efe1" opacity=".55">${[-74, -50, 50, 74].map(x => `<path d="M${x} ${x < 0 ? 40 + x / 2 : 40 - x / 2} l${x < 0 ? -8 : 8} 14 h${x < 0 ? 16 : -16}z"/>`).join("")}</g><circle cx="-92" cy="-70" r="18" fill="#ffc94d"/>`,
  medkit: a => SH + `<rect x="-40" y="-84" width="80" height="40" rx="12" fill="none" stroke="#9aa3b5" stroke-width="12"/><rect x="-104" y="-56" width="208" height="150" rx="20" fill="#f6efe1"/><rect x="-104" y="-56" width="208" height="26" rx="12" fill="#e2d8c4"/><path d="M-18 -10 h36 v28 h28 v36 h-28 v28 h-36 v-28 h-28 v-36 h28z" fill="${a}"/>`,
  pencil: a => SH + `<g transform="rotate(-40)"><rect x="-90" y="-20" width="140" height="40" fill="#ffc94d"/><rect x="-90" y="-20" width="140" height="13" fill="#f0a21a"/><rect x="-118" y="-20" width="30" height="40" rx="6" fill="${a}"/><rect x="-92" y="-22" width="14" height="44" fill="#c9cfdb"/><path d="M50 -20 L100 0 L50 20Z" fill="#f0d9a8"/><path d="M84 -7 L100 0 L84 7Z" fill="#1a1240"/></g><path d="M-60 80 h120" stroke="#f6efe1" stroke-width="6" stroke-linecap="round" opacity=".5"/>`,
  clock: a => SH + `<circle r="84" fill="${a}"/><circle r="68" fill="#f6efe1"/><g fill="#1a1240">${Array.from({length: 12}, (_, i) => `<rect x="-3" y="-62" width="6" height="${i % 3 ? 8 : 14}" transform="rotate(${i * 30})"/>`).join("")}</g><path d="M0 0 V-44 M0 0 L32 18" stroke="#1a1240" stroke-width="9" stroke-linecap="round"/><circle r="8" fill="#d62839"/><path d="M-70 -76 l-22 -16 M70 -76 l22 -16" stroke="${a}" stroke-width="12" stroke-linecap="round"/>`,
  star: a => SH + `<path d="M0 -98 L28 -32 L100 -26 L46 22 L62 92 L0 56 L-62 92 L-46 22 L-100 -26 L-28 -32Z" fill="#ffc94d"/><path d="M0 -98 L28 -32 L100 -26 L46 22 L62 92 L0 56 L-62 92 L-46 22 L-100 -26 L-28 -32Z" fill="none" stroke="#c48a12" stroke-width="6" stroke-linejoin="round"/><path d="M0 -60 L14 -24 L52 -20 L24 6 L32 44 L0 24Z" fill="#fff3c4" opacity=".7"/><g fill="${a}"><circle cx="-96" cy="-80" r="8"/><circle cx="100" cy="60" r="7"/><circle cx="96" cy="-86" r="5"/></g>`,
  masks: a => SH + `<g transform="rotate(-12 -40 0)"><path d="M-104 -70 Q-40 -90 20 -70 Q26 10 -40 60 Q-106 10 -104 -70Z" fill="#f6efe1"/><path d="M-80 -40 q12 -10 24 0 M-24 -40 q12 -10 24 0" stroke="#1a1240" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-70 4 q30 30 60 0" stroke="#1a1240" stroke-width="8" fill="none" stroke-linecap="round"/></g><g transform="rotate(14 50 10)"><path d="M-6 -50 Q56 -70 116 -50 Q120 30 56 80 Q-8 30 -6 -50Z" fill="${a}"/><path d="M18 -16 q12 10 24 0 M72 -16 q12 10 24 0" stroke="#1a1240" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M30 44 q28 -26 56 0" stroke="#1a1240" stroke-width="8" fill="none" stroke-linecap="round"/></g>`,
  dice: a => SH + `<g transform="translate(-52 18) rotate(-14)"><rect x="-50" y="-50" width="100" height="100" rx="18" fill="#f6efe1"/><g fill="#1a1240">${[[-24, -24], [24, 24], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g></g>
    <g transform="translate(58 -4) rotate(16)"><rect x="-50" y="-50" width="100" height="100" rx="18" fill="${a}"/><g fill="#fff">${[[-24, -24], [24, -24], [-24, 24], [24, 24], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g></g>`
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
  <defs><pattern id="${id}d" width="69.33" height="52" patternUnits="userSpaceOnUse" y="348"><rect width="69.33" height="52" fill="#7c2230"/><path d="M0 39 L34.67 13 L69.33 39" fill="none" stroke="#fff3ea" stroke-width="5.63"/><path d="M22.75 44.42H46.58L34.67 28.17Z M-11.92 7.58H11.92L0 23.83Z M57.42 7.58H81.25L69.33 23.83Z" fill="#ffc94d"/></pattern></defs>
  <rect y="344" width="600" height="4" fill="#ffc94d"/><rect y="348" width="600" height="52" fill="url(#${id}d)"/>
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
const ICON_LIST = [["ball","رياضة"],["trophy","بطولات"],["palm","سعودي"],["film","أفلام"],["kabsa","أكل"],["mosque","دين"],["lantern","رمضان"],["car","سيارات"],["oud","طرب"],["globe","جغرافيا"],["atom","علوم"],["bulb","معلومات"],["camel","حيوانات"],["dallah","تراث"],["scroll","أمثال"],["cassette","الطيبين"],["chat","مواقف"],["tools","مهن"],["house","البيت"],["tower","أماكن"],["frame","صور"],["hexes","حروف"],["pad","ألعاب"],["hat","مافيا"],["magnifier","تحقيق"],["masks","تمثيل"],["puzzle","ألغاز"],["crown","ملوك"],["star","مشاهير"],["mic","مسابقات"],["book","كتب"],["pencil","مدرسة"],["rocket","فضاء"],["plane","سفر"],["flag","أعلام"],["laptop","تقنية"],["palette","فن"],["coins","اقتصاد"],["fish","بحر"],["tent","كشتة"],["medkit","صحة"],["heart","عائلة"],["clock","وقت"],["dice","عشوائي"]];
const COLORS = ["#3f7bf5","#1fb488","#f0a21a","#e8476a","#9b5cf6","#22b8cf","#d62839","#ff5fa2"];
const TYPE_ICON = {qa: "bulb", charades: "film", salfa: "camel", fib: "bulb", draw: "pad", pics: "globe", letters: "bulb", board: "bulb", odd: "pad", mafia: "pad"};
const GAME = {}; GAMES.forEach(g => GAME[g.key] = g);
// قسم من لوحة التحكم بدون صورة: رسمة + لون + جملة
function section(x) {
  if (x.type === "board" && !x.bicon) return banner({key: "board", title: x.name, quip: x.bquip || GAME.board.quip, accent: x.bcolor || GAME.board.accent});
  return banner({key: "icon", emoji: ICONS[x.bicon] ? x.bicon : (TYPE_ICON[x.type] || "bulb"), title: x.name, quip: x.bquip || "يلا نلعب!", accent: /^#[0-9a-f]{6}$/i.test(x.bcolor || "") ? x.bcolor : "#3f7bf5"});
}
// -------- شخصيات اللاعبين (بدون ملامح وجه) — نفس ستايل المجلس
let AN = 0;
const SK = ["#f2c48d", "#d9a06b", "#b8794a", "#8a5634"];
const body = (c, extra = "") => `<path d="M12 104 Q14 72 50 68 Q86 72 88 104Z" fill="${c}"/>${extra}`;
const head = (sk, cy = 46, r = 19) => `<circle cx="50" cy="${cy}" r="${r}" fill="${sk}"/>`;
const ghutra = (id, red) => `${red ? `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#f6efe1"/><path d="M0 0H7M0 3.5H7M0 0V7M3.5 0V7" stroke="#d62839" stroke-width="1.4"/></pattern>` : ""}
  <path d="M27 50 Q26 20 50 19 Q74 20 73 50 L80 84 Q64 74 60 62 L40 62 Q36 74 20 84Z" fill="${red ? `url(#${id})` : "#f6efe1"}"/>`;
const igal = `<ellipse cx="50" cy="27" rx="21" ry="5.5" fill="none" stroke="#141414" stroke-width="4.5"/>`;
const hijab = c => `<path d="M16 104 Q18 70 50 64 Q82 70 84 104Z" fill="${c}"/><path d="M28 58 Q50 86 72 58 L76 78 Q50 92 24 78Z" fill="${c}"/><circle cx="50" cy="45" r="24" fill="${c}"/><path d="M50 21 a24 24 0 0 1 22 14" stroke="#ffffff22" stroke-width="3" fill="none"/>`;
const AV = {
  m1: () => { const id = "av" + (++AN); return body("#f2f2ee") + ghutra(id, true) + head(SK[1], 44, 16) + igal; },
  m2: () => body("#f2f2ee") + ghutra("", false) + head(SK[0], 44, 16) + igal,
  m3: () => { const id = "av" + (++AN); return body("#e9e4d8") + ghutra(id, true) + head(SK[2], 44, 16) + igal; },
  m4: () => body("#3f7bf5") + head(SK[1]) + `<path d="M31 42 Q30 24 50 24 Q70 24 69 42 Q60 32 50 33 Q40 32 31 42Z" fill="#1a1210"/>`,
  m5: () => body("#f2f2ee") + ghutra("", false) + head(SK[0], 44, 16) + `<path d="M35 50 Q50 76 65 50 Q62 64 50 66 Q38 64 35 50Z" fill="#d9d9d9"/>` + igal,
  w1: () => hijab("#1a1622") + `<circle cx="50" cy="46" r="15" fill="${SK[0]}"/>`,
  w2: () => hijab("#ff5fa2") + `<circle cx="50" cy="46" r="15" fill="${SK[1]}"/>`,
  w3: () => hijab("#1fb488") + `<circle cx="50" cy="46" r="15" fill="${SK[2]}"/>`,
  w4: () => hijab("#f6efe1") + `<circle cx="50" cy="46" r="15" fill="${SK[0]}"/><path d="M40 52 h20" stroke="#c9b8a0" stroke-width="0"/>`,
  b1: () => body("#1fb488") + head(SK[0], 50, 17) + `<path d="M33 46 Q32 30 50 30 Q68 30 67 46 Q50 38 33 46Z" fill="#e8476a"/><path d="M48 40 Q72 38 80 46 L64 48Z" fill="#e8476a"/>`,
  b2: () => body("#f0a21a") + head(SK[2], 50, 17) + `<path d="M33 48 Q31 30 50 31 Q69 30 67 48 Q62 38 50 39 Q38 38 33 48Z" fill="#2a1a12"/>`,
  b3: () => body("#f2f2ee") + head(SK[1], 50, 16) + `<path d="M33 52 Q32 30 50 30 Q68 30 67 52 L72 76 Q58 70 56 62 L44 62 Q42 70 28 76Z" fill="#f6efe1"/><ellipse cx="50" cy="35" rx="17" ry="4.5" fill="none" stroke="#141414" stroke-width="4"/>`,
  g1: () => body("#9b5cf6") + `<circle cx="27" cy="50" r="8" fill="#3b2418"/><circle cx="73" cy="50" r="8" fill="#3b2418"/>` + head(SK[0], 50, 17) + `<path d="M33 48 Q32 31 50 31 Q68 31 67 48 Q58 40 50 41 Q42 40 33 48Z" fill="#3b2418"/><circle cx="27" cy="50" r="3" fill="#ffc94d"/><circle cx="73" cy="50" r="3" fill="#ffc94d"/>`,
  g2: () => body("#22b8cf") + head(SK[1], 52, 17) + `<path d="M33 50 Q32 33 50 33 Q68 33 67 50 Q58 42 50 43 Q42 42 33 50Z" fill="#1a1210"/><circle cx="50" cy="28" r="9" fill="#1a1210"/><path d="M38 26 l8 4 -8 4z M62 26 l-8 4 8 4z" fill="#e8476a"/><circle cx="50" cy="30" r="3" fill="#e8476a"/>`,
  k1: () => `<path d="M24 104 Q26 80 50 77 Q74 80 76 104Z" fill="#ffc94d"/>` + head(SK[0], 58, 20) + `<path d="M46 38 q6 -10 12 -2 q-6 -2 -6 6" fill="none" stroke="#3b2418" stroke-width="4" stroke-linecap="round"/>`
};
const AV_KEYS = ["@m1", "@m2", "@w1", "@w2", "@b1", "@g1", "@m3", "@w3", "@b2", "@g2", "@m4", "@w4", "@b3", "@m5", "@k1"];
const AV_BG = {m: "#3a2a8c", w: "#5a1e5e", b: "#1e4d6b", g: "#6b2a4d", k: "#5a4a12"};
function isAv(a) { return typeof a === "string" && a[0] === "@" && !!AV[a.slice(1)]; }
function av(a) {
  if (!isAv(a)) return esc(a);
  const k = a.slice(1);
  return `<svg viewBox="0 0 100 100" aria-hidden="true" style="display:block;width:100%;height:100%"><circle cx="50" cy="50" r="50" fill="${AV_BG[k[0]] || "#3a2a8c"}"/><circle cx="50" cy="36" r="34" fill="#ffc94d" opacity=".18"/><g clip-path="circle(50px at 50px 50px)">${AV[k]()}</g></svg>`;
}
// لعبة أساسية: الرسمة الأصلية، أو رسمة/لون/جملة يختارها صاحب اللعبة من لوحة التحكم
function game(t, o) {
  const g = GAME[t]; if (!g) return ""; o = o || {};
  const accent = /^#[0-9a-f]{6}$/i.test(o.bcolor || "") ? o.bcolor : g.accent, quip = (o.bquip || "").trim() || g.quip;
  if (o.bicon && ICONS[o.bicon]) return banner({key: "icon", emoji: o.bicon, title: g.title, quip, accent});
  return banner(Object.assign({}, g, {quip, accent}));
}

// -------- بطاقات الفئات: نفس ثيم المجلس — رسمة تناسب اسم الفئة + لوحة الاسم + سدو
const CAT_KW = [["hat", /مافيا|عصاب/], ["masks", /تمثيل|مسرح/], ["magnifier", /تحقيق|جريم|محقق|سالفة|بوليس/], ["puzzle", /ألغاز|الغاز|لغز|فوازير|ذكاء/], ["rocket", /فضاء|فلك|كواكب|نجوم السماء/], ["flag", /أعلام|اعلام|علم الدول/], ["crown", /ملوك|(^|\s)الملك|أمراء|حكام|خلفاء/], ["star", /مشاهير|مشهور|نجوم|فنانين/], ["plane", /سفر|سياح|طيران|رحلات/], ["laptop", /تقني|تكنولوج|برمج|كمبيوتر|انترنت|إنترنت|جوالات|تطبيقات/], ["palette", /رسم|فنون|لوحات|ألوان|الوان/], ["coins", /اقتصاد|فلوس|أموال|اموال|شركات|بنوك|تجار/], ["fish", /بحر($|\s)|بحار|أسماك|اسماك|محيط/], ["tent", /كشت|مخيم|رحلة بر|تخييم/], ["medkit", /صحة|(^|\s)(ال)?طب($|\s|ي)|أمراض|امراض|جسم/], ["pencil", /مدرس|دراس|منهج|طلاب|معلم/], ["book", /كتب|كتاب|روايات|رواية|أدب|ادب|قصص/], ["heart", /عائل|أسرة|اسرة|(^|\s)(ال)?حب($|\s)|زواج/], ["mic", /مسابق|برامج|تلفزيون|إذاع|اذاع/], ["clock", /وقت|ساعة|زمن|تواريخ/], ["trophy", /عالمي|بطول|أولمب|كأس|ذهبي/], ["ball", /كور|كرة|رياض|دوري|منتخب|ملعب|نادي|هداف/], ["lantern", /رمضان|عيد|فانوس/], ["mosque", /دين|إسلام|قرآن|سيرة|أنبياء|صحاب|فقه/],
  ["cassette", /طيبين|زمان|قديم|تسعين|ثمانين|ذكريات/], ["scroll", /أمثال|مثل|حكم|تاريخ|شعر/], ["dallah", /تراث|قهوة|ضيافة|شعبي|بادية/], ["kabsa", /أكل|اكل|طبخ|مطبخ|حلو|طعام|مأكولات/],
  ["film", /أفلام|افلام|فيلم|مسلسل|سينما|دراما|كرتون/], ["oud", /أغاني|اغاني|طرب|موسيق|أناشيد|شيلات/], ["pad", /أنمي|انمي|ألعاب|العاب|قيم/], ["car", /سيار/],
  ["tools", /مهن|مهنة|وظائف|وظيف|أفعال|شغل/], ["house", /بيت|منزل|أشياء|اشياء|أدوات|ادوات/], ["tower", /أماكن|اماكن|معالم|مدن|مباني|برج/], ["camel", /حيوان|طيور|نبات|بر\b|صحراء/],
  ["globe", /جغراف|أعلام|اعلام|دول|عواصم|خرائط|عملات/], ["atom", /علوم|علم\b|تقني|فضاء|اختراع|طب|جسم/], ["palm", /سعود|وطن|نخل|تأسيس|نجد|الحجاز/], ["chat", /مواقف|يومي|سوالف|اختلاف|أسئلة عامة/],
  ["frame", /صور|إيموجي|ايموجي/], ["bulb", /معلومات|غريب|ذكاء|ألغاز|الغاز|ثقافة|عامة/], ["hexes", /حروف/]];
const CAT_DEF = {qa: "bulb", letters: "hexes", salfa: "chat", charades: "film", draw: "house", pics: "frame", fib: "bulb", odd: "chat", board: "bulb"};
function catIcon(c, type) { c = c || {}; if (c.bicon && ICONS[c.bicon]) return c.bicon; const n = String(c.name || ""); const f = CAT_KW.find(([, r]) => r.test(n)); return f ? f[0] : CAT_DEF[type || c.type] || "bulb"; }
function catColor(c) { c = c || {}; if (/^#[0-9a-f]{6}$/i.test(c.bcolor || "")) return c.bcolor; let h = 0; for (const ch of String(c.name || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; }
function lines(t, max) { const w = String(t).split(/\s+/); if (t.length <= max || w.length < 2) return [t]; let best = [t], d = 1e9;
  for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "), m = Math.max(a.length, b.length); if (m < d) { d = m; best = [a, b]; } } return best; }
// بطاقة الفئة (400×200): الرسمة يمين ولوحة الاسم الورقية يسار
function tile(c, type) {
  c = c || {}; const id = "t" + (++N), a = catColor(c), ic = catIcon(c, type), name = String(c.name || ""), L = lines(name, 9), mx = Math.max(...L.map(x => x.length));
  const fs = L.length > 1 ? (mx <= 7 ? 30 : mx <= 10 ? 25 : 20) : (mx <= 5 ? 40 : mx <= 8 ? 34 : mx <= 11 ? 27 : 22);
  return `<svg viewBox="0 0 400 200" role="img" aria-label="${esc(name)}"><defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a58"/><stop offset="1" stop-color="#0e0a24"/></linearGradient>
  <radialGradient id="${id}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${a}" stop-opacity=".8"/><stop offset=".6" stop-color="${a}" stop-opacity=".14"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>${shemagh(id + "s")}
  <pattern id="${id}d" width="34.67" height="26" patternUnits="userSpaceOnUse" y="174"><rect width="34.67" height="26" fill="#7c2230"/><path d="M0 19.5 L17.33 6.5 L34.67 19.5" fill="none" stroke="#fff3ea" stroke-width="2.8"/><path d="M11.4 22.2H23.3L17.33 14.1Z M-6 3.8H6L0 11.9Z M28.7 3.8H40.6L34.67 11.9Z" fill="#ffc94d"/></pattern></defs>
  <rect width="400" height="200" fill="url(#${id}w)"/><g opacity=".07" fill="none" stroke="#fff" stroke-width="2">${[30, 370].map(x => `<path d="M${x} 14l20 20-20 20-20-20z"/>`).join("")}</g>
  <ellipse cx="290" cy="100" rx="150" ry="110" fill="url(#${id}g)"/><rect x="200" y="150" width="180" height="11" rx="4" fill="#4a2c1a"/><rect x="200" y="150" width="180" height="4" rx="2" fill="#6b4126"/>
  <g transform="translate(290 92) scale(.58)">${(ICONS[ic] || ICONS.bulb)(a, id)}</g>
  <g transform="rotate(-4 110 92)"><rect x="18" y="40" width="186" height="${L.length > 1 ? 104 : 86}" rx="8" fill="#ffc94d"/><rect x="18" y="${L.length > 1 ? 136 : 118}" width="186" height="8" fill="#00000022"/><rect x="76" y="30" width="70" height="18" fill="#f6efe1aa" transform="rotate(3 111 39)"/>
    ${L.map((t, i) => `<text x="111" y="${L.length > 1 ? 84 + i * (fs + 8) : 83 + fs * .38}" text-anchor="middle" font-family="Lalezar, Tajawal" font-size="${fs}" fill="#2a1600">${esc(t)}</text>`).join("")}</g>
  <rect y="171" width="400" height="3" fill="#ffc94d"/><rect y="174" width="400" height="26" fill="url(#${id}d)"/></svg>`;
}
// أيقونة صغيرة دائرية للفئة (للعناوين والقوائم)
function mini(c, type, size) { const a = catColor(c), ic = catIcon(c, type), id = "m" + (++N);
  return `<svg class="cat-mini" viewBox="-130 -130 260 260" width="${size || 28}" height="${size || 28}" aria-hidden="true" style="vertical-align:middle"><circle r="128" fill="#1a1240"/><circle r="128" fill="${a}" opacity=".35"/><g transform="scale(.82) translate(0 -8)">${(ICONS[ic] || ICONS.bulb)(a, id)}</g></svg>`; }
window.JBanner = {banner, game, section, ICONS, ICON_LIST, COLORS, GAMES, AV_KEYS, av, isAv, tile, mini, catIcon, catColor};
})();
