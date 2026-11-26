// Service worker: gjør at appen kan installeres og åpnes raskt, også uten nett.
// Når du endrer filer: øk versjonsnummeret under, så får alle brukere den nye versjonen.
const VERSJON = 'brukerhjelp-v3';
const FILER = ['./', 'index.html', 'lenker.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSJON).then(c => c.addAll(FILER)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== VERSJON).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Hent alltid nyeste versjon fra nett først, bruk lagret kopi hvis nettet er nede.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const kopi = res.clone();
      caches.open(VERSJON).then(c => c.put(e.request, kopi));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
