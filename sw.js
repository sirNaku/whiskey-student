/* Offline support. Bump CACHE when you change any app file so phones pick up the update. */
const CACHE = "whiskey-papi-v1.4.0";
const SHELL = ["./", "index.html", "styles.css", "app.js", "seed.js", "manifest.webmanifest"];
const ICONS = ["icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
const fresh = u => new Request(u, {cache:"reload"}); // skips the browser's copy so a new version never stores old files

self.addEventListener("install", e => {
  // A missing icon must not block the update, so icons are cached one by one.
  e.waitUntil(caches.open(CACHE).then(async c => { await c.addAll(SHELL.map(fresh)); await Promise.allSettled(ICONS.map(u => c.add(fresh(u)))); }));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Google Fonts: cache after first load so typography works offline.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); c.put(req, res.clone()); return res; } catch { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // App shell: cache first, fall back to network; page navigations fall back to the cached index.
  e.respondWith(caches.match(req, {ignoreSearch:true}).then(hit => hit || fetch(req).catch(() => req.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
