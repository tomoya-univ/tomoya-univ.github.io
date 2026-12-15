// UTSUSU（撮影許諾書システム）：ホーム画面追加用の最小限のサービスワーカー
// 画面ファイルはネット優先（更新がすぐ反映される）、オフライン時のみキャッシュを使う。
// 申請データ（Apps Script への通信）はキャッシュしない。
const CACHE = "utsusu-v14";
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
        // 正常な応答で、同じオリジン、URL にクエリ（?）が無いものだけ保存する（?s= ?p= などの個別のページは保存しない）
        if (res.ok && new URL(res.url || e.request.url).origin === location.origin && !url.search) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        }
        return res;
      })
      // オフライン時：クエリ付きの画面（ナビゲーション）は index.html として出す
      .catch(() => caches.match(e.request.mode === "navigate" && url.search ? "./index.html" : e.request).then(r => r || caches.match("./index.html")))
  );
});
