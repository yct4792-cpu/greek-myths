/* Keeps a copy of the app on the device. It opens from that copy at once, online or
   offline, and fetches the newest files in the background for the next time.
   If you add a file to the app, add it to FILES and raise the number in CACHE. */
const CACHE = 'greek-myths-1';
const FILES = [
  './',
  'index.html',
  'fonts.css',
  'style.css',
  'data.js',
  'icons.js',
  'ship.js',
  'app.js',
  'manifest.webmanifest',
  'fonts/alegreya-greek-500-normal.woff2',
  'fonts/alegreya-greek-ext-500-normal.woff2',
  'fonts/alegreya-latin-ext-500-normal.woff2',
  'fonts/alegreya-latin-500-normal.woff2',
  'fonts/alegreya-greek-700-normal.woff2',
  'fonts/alegreya-greek-ext-700-normal.woff2',
  'fonts/alegreya-latin-ext-700-normal.woff2',
  'fonts/alegreya-latin-700-normal.woff2',
  'fonts/alegreya-greek-800-normal.woff2',
  'fonts/alegreya-greek-ext-800-normal.woff2',
  'fonts/alegreya-latin-ext-800-normal.woff2',
  'fonts/alegreya-latin-800-normal.woff2',
  'fonts/alegreya-sans-greek-400-normal.woff2',
  'fonts/alegreya-sans-greek-ext-400-normal.woff2',
  'fonts/alegreya-sans-latin-ext-400-normal.woff2',
  'fonts/alegreya-sans-latin-400-normal.woff2',
  'fonts/alegreya-sans-latin-ext-500-normal.woff2',
  'fonts/alegreya-sans-latin-500-normal.woff2',
  'fonts/alegreya-sans-latin-ext-700-normal.woff2',
  'fonts/alegreya-sans-latin-700-normal.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting())));

// Other apps on the same github.io address share this storage, so only remove our own old copies.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('greek-myths-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const fresh = caches.open(CACHE).then(c =>
    fetch(url.href, { cache: 'no-cache' }).then(res => {
      if (res.ok && !res.redirected) return c.put(url.origin + url.pathname, res.clone()).then(() => res);
      return res;
    }));
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(r, { ignoreSearch: true }))
    .then(hit => hit || fresh));
});
