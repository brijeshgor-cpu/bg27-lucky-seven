// Offline support: keep the game's files on the device and refresh them in the background.
const CACHE = "lucky7-v10";
const FILES = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png",
  "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-32.png", "fonts/inter.woff2", "fonts/unbounded.woff2",
  "shots/turn.webp", "shots/bust.webp", "shots/seven.webp", "shots/forced.webp", "shots/pick.webp", "shots/steal.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Serve from the device first (works with no signal), then fetch a fresh copy for next time.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const key = req.mode === "navigate" ? "index.html" : req;
    const hit = await c.match(key, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(key, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
