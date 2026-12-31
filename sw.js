// 저장해 둔 화면과 사진을 바로 보여주고, 새 버전은 뒤에서 받아 통째로 바꿉니다.
const CACHE = "bean-finder-v13";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "img/air.webp", "img/basic.webp", "img/bean1.webp", "img/bean2.webp", "img/bean3.webp", "img/bean4.webp", "img/bean5.webp", "img/bean6.webp", "img/boilers.webp", "img/brita.webp", "img/carbon.webp", "img/drum.webp", "img/group.webp", "img/halogen.webp", "img/heater.webp", "img/layers.webp", "img/m100.webp", "img/pipes.webp", "img/porta.webp", "img/resin.webp", "img/roastdrum.webp", "img/s7x.webp", "img/smart.webp", "img/wand.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("bean-finder-") && k !== CACHE && k !== "bean-finder-font").map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const own = u.href.startsWith(self.registration.scope), font = u.hostname === "cdn.jsdelivr.net";
  if (e.request.method !== "GET" || !(own || font)) return;
  if (font) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r => {
    if (r.ok || r.type === "opaque") { const copy = r.clone(); e.waitUntil(caches.open("bean-finder-font").then(c => c.put(e.request, copy))); }
    return r;
  })));
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request).then(n => {
    if (n.ok) { const copy = n.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request.mode === "navigate" ? "index.html" : e.request, copy))); }
    return n;
  })));
});
