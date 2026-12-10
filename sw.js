// 옛 주소의 서비스워커 — 감싸는 페이지를 https://pkcdb.github.io/ 로 옮겨서(12-10) 캐시를 비우고 스스로 지운다.
// 이 판이 깔리면 열린 창을 다시 불러와 index.html(넘김 페이지)로 새 주소에 간다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (k) { return Promise.all(k.map(function (x) { return caches.delete(x); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (cs) { cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) { } }); })
  );
});
