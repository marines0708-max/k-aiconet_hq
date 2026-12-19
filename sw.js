// 2026-12-19: k-aiconet.com 홈페이지 앱 설치를 끝냈다 — 설치 앱은 USAI Exchange(exchange.k-aiconet.com) 하나.
// 예전에 등록된 서비스워커가 이 파일을 받으면 캐시를 지우고 스스로 등록을 해제한다.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
    await self.registration.unregister();
  })());
});
