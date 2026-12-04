// 🩺 تشخيص مؤقت: يستقبل تقرير من تطبيق التلفزيون ويحفظه (يمر عن طريق jamaaplay.com لو الجهاز يحجب Firebase)
export const onRequestPost = async ({request}) => {
  const b = await request.text();
  if (!b || b.length > 6000) return new Response("bad", {status: 400});
  const id = "diag_s_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await fetch("https://jamaa-3b3e9-default-rtdb.europe-west1.firebasedatabase.app/rooms/REPORTS/reports/" + id + ".json", {method: "PUT", headers: {"content-type": "application/json"}, body: b});
  return new Response("ok", {headers: {"cache-control": "no-store"}});
};
