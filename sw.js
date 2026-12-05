// Monedero: funciona sin conexión. Sube VERSION cuando cambies archivos.
const VERSION = 'monedero-v5';
const SHELL = ['./', 'index.html', 'lucide.min.js', 'manifest.webmanifest', 'firebase-config.js', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Página: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (req.mode === 'navigate' || url.pathname.endsWith('firebase-config.js')) {
    e.respondWith(fetch(req.mode === 'navigate' ? new URL(req.url).pathname : req.url, { cache: 'no-store', credentials: 'same-origin' }).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(req.mode === 'navigate' ? 'index.html' : req, c)); return r; })
      .catch(() => caches.match(req.mode === 'navigate' ? 'index.html' : req)));
    return;
  }
  // Resto (íconos, librería, fuentes): copia guardada primero.
  if (url.origin === location.origin || /(fonts\.googleapis|fonts\.gstatic|www\.gstatic)\.com$/.test(url.hostname) && !url.pathname.includes('/firestore/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
