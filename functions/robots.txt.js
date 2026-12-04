// ⚙️ ملف مولّد تلقائياً من tools/sitemap.mjs — لا تعدّله يدوياً
export const onRequest = () => new Response("User-agent: *\nAllow: /\n\nSitemap: https://jamaaplay.com/sitemap.xml\n", {headers: {"content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600"}});
