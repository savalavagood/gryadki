// сначала сеть (чтобы приходили обновления), без интернета — сохранённая копия
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open('gryadki').then(c => c.put(e.request, copy))); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
