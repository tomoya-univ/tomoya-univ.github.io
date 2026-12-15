// SHIORI（引き継ぎ資料）：ホーム画面追加用の最小限のサービスワーカー
// 画面ファイルはネット優先（更新がすぐ反映される）、オフライン時のみキャッシュを使う。
// 申請データ（Apps Script への通信）はキャッシュしない。
const CACHE = "shiori-v14";
const SHELL = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    // ブラウザのキャッシュを使わず毎回サーバーに確認する（更新がすぐ反映されるように）
    fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" })
      .then(res => {
        // 正しく取れた同じオリジンの応答で、URL にクエリ(?)が無いものだけをキャッシュする
        if (res.ok && res.type === "basic" && !url.search) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined)).then(r => r || Response.error()))
  );
});
