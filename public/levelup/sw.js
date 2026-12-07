// 오프라인용: 앱 파일을 저장해 두고, 온라인이면 새 파일을 먼저 받는다(network-first).
const CACHE = 'levelup-v13';
const FILES = ['./', './index.html', './style.css', './app.js', './core.js', './avatar.js', './chara3d.js', './workout.js', './vendor/three.module.min.js', './vendor/OutlineEffect.js', './icon.svg', './manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    // no-cache: 브라우저 HTTP 캐시(깃허브 페이지는 10분)를 건너뛰고 서버에 새 파일이 있는지 꼭 확인한다
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))),
  );
});
