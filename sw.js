// сначала сеть (чтобы приходили обновления), без интернета — сохранённая копия
self.addEventListener('install', e => {
  e.waitUntil(caches.open('gryadki').then(c => c.addAll(['./', 'index.html', 'mahjong.html', 'zahvat.html', 'music.js'])));
  self.skipWaiting();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open('gryadki').then(c => c.put(e.request, copy))); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
