// сначала сеть (чтобы приходили обновления), без интернета — сохранённая копия
self.addEventListener('install', e => {
  e.waitUntil(caches.open('gryadki').then(c => c.addAll(['./', 'index.html', 'gryadki.html', 'mahjong.html', 'zahvat.html', 'raskraska.html', 'pupyrka.html', 'kompot.html', 'sortirovka.html', 'salat.html', 'storozh.html', 'music.js', 'menu.js', 'mini.js', 'mini.css', 'art.js', 'gusenica.html', 'icon-gusenica.svg', 'icon-gusenica.png', 'rostok.html', 'icon-rostok.svg', 'icon-rostok.png', 'prygun.html', 'icon-prygun.svg', 'icon-prygun.png', 'povtori.html', 'icon-povtori.svg', 'icon-povtori.png', 'icon-gryadki.svg', 'icon-gryadki.png', 'icon-mahjong.svg', 'icon-mahjong.png', 'icon-zahvat.svg', 'icon-zahvat.png', 'icon-raskraska.svg', 'icon-raskraska.png', 'icon-pupyrka.svg', 'icon-pupyrka.png', 'icon-kompot.svg', 'icon-kompot.png', 'icon-sortirovka.svg', 'icon-sortirovka.png', 'icon-salat.svg', 'icon-salat.png', 'icon-storozh.svg', 'icon-storozh.png', 'icon-hub.svg', 'icon-hub.png', 'theme.js', 'stage.js', 'nora.html', 'icon-nora.svg', 'icon-nora.png', 'spiral.html', 'icon-spiral.svg', 'icon-spiral.png', 'goroh.html', 'icon-goroh.svg', 'icon-goroh.png', 'pushka.html', 'icon-pushka.svg', 'icon-pushka.png', 'konveyer.html', 'icon-konveyer.svg', 'icon-konveyer.png'])));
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
