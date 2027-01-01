// Internetsiz ishlash: ilovaning hamma fayli telefonda saqlanadi. Ro'yxat va versiyani build.mjs qo'yadi.
const PRE = "bozorlik-app-", KESH = PRE + "2027.01.01-92cec0", FILES = ["./","manifest.webmanifest","jsQR.js","manrope-latin.woff2","manrope-latin-ext.woff2","manrope-cyrillic.woff2","manrope-cyrillic-ext.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","ikonkalar.js"];

self.addEventListener("install", e => e.waitUntil(caches.open(KESH).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))));
// github.io manzili boshqa saytlar bilan umumiy: faqat o'zimizning eski kesh o'chiriladi
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PRE) && x !== KESH).map(x => caches.delete(x))))));
self.addEventListener("message", e => { if (e.data === "yangila") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), base = new URL("./", self.location);
  if (e.request.method !== "GET" || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return; // server so'rovlari keshlanmaydi
  const key = e.request.mode === "navigate" && [base.pathname, base.pathname + "index.html"].includes(u.pathname) ? "./" : e.request;
  e.respondWith(caches.open(KESH).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
