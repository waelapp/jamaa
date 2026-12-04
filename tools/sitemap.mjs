// 🗺️ جَمعة · يبني sitemap.xml تلقائياً من صفحات الموقع
// القاعدة: كل صفحة .html عامة وتنضاف — إلا اللي فيها <meta name="robots" content="noindex"> (خاصة)
// © 2026 WAEL
import {readdirSync, readFileSync, writeFileSync, statSync, mkdirSync} from "node:fs";
import {execSync} from "node:child_process";
import {join, relative} from "node:path";

const SITE = "https://jamaaplay.com", ROOT = process.cwd();
const SKIP_DIRS = new Set([".git", ".github", "node_modules", "android", "tools", "functions"]);
const pages = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) { if (!SKIP_DIRS.has(n)) walk(p); continue; }
    if (!n.endsWith(".html")) continue;
    if (/^google[0-9a-f]+\.html$/i.test(n) || n === "404.html") continue;       // ملفات تحقق قوقل وصفحة الخطأ
    const html = readFileSync(p, "utf8");
    if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;       // 🔒 صفحة خاصة
    pages.push(relative(ROOT, p).split("\\").join("/"));
  }
})(ROOT);

const lastmod = f => { try { return execSync(`git log -1 --format=%cs -- "${f}"`, {encoding: "utf8"}).trim(); } catch (e) { return ""; } };
const url = f => f === "index.html" ? "/" : "/" + f.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");   // روابط مختصرة (Cloudflare يحذف .html)
pages.sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(f => { const d = lastmod(f); return `  <url><loc>${SITE}${url(f)}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}<priority>${f === "index.html" ? "1.0" : "0.7"}</priority></url>`; }).join("\n")}
</urlset>
`;
writeFileSync(join(ROOT, "sitemap.xml"), xml);
// ⚠️ بناء Cloudflare Pages ينسخ html/js/صور بس — فنقدّم sitemap.xml و robots.txt عن طريق Pages Functions
const fn = (body, type) => `// ⚙️ ملف مولّد تلقائياً من tools/sitemap.mjs — لا تعدّله يدوياً\nexport const onRequest = () => new Response(${JSON.stringify(body)}, {headers: {"content-type": "${type}; charset=utf-8", "cache-control": "public, max-age=3600"}});\n`;
mkdirSync(join(ROOT, "functions"), {recursive: true});
writeFileSync(join(ROOT, "functions", "sitemap.xml.js"), fn(xml, "application/xml"));
writeFileSync(join(ROOT, "functions", "robots.txt.js"), fn(readFileSync(join(ROOT, "robots.txt"), "utf8"), "text/plain"));
console.log("sitemap:", pages.map(url).join("  "));
