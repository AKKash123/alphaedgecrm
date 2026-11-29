/* Alpha Edge Academy - service worker (offline app shell) */
const CACHE = 'aea-billing-v1';
const SHELL = ['./billing.html', 'style.css', 'script.js', 'logo.png', 'manifest.json', 'icon-192.png', 'icon-512.png'];
const CDN = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                       // never touch posts to Google Sheets
  const url = new URL(req.url);

  // Same-origin files: network first (so updates show up), cache when offline
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('./billing.html') : undefined)))
    );
    return;
  }

  // Libraries and fonts (jQuery, DataTables, jsPDF, Google Fonts): cache first, refresh in background
  if (CDN.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
  // everything else (script.google.com etc.) goes straight to the network
});
