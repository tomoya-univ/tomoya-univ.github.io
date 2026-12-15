// TSUNAGU（連携先・協賛の管理）：ホーム画面追加用の最小限のサービスワーカー
// 画面ファイルはネット優先（更新がすぐ反映される）、オフライン時のみキャッシュを使う。
// 申請データ（Apps Script への通信）はキャッシュしない。
const CACHE = "tsunagu-v14";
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
  // ページを開くとき（ナビゲーション）はクエリ付きでも index.html として扱う
  const isNav = e.request.mode === "navigate";
  const reqUrl = isNav && url.search ? new URL("./index.html", location.href).href : e.request.url;
  e.respondWith(
    // ブラウザのキャッシュを使わず毎回サーバーに確認する（更新がすぐ反映されるように）
    fetch(reqUrl, { cache: "no-cache", credentials: "same-origin" })
      .then(res => {
        // 正常な応答・同じオリジン・クエリなしのときだけキャッシュする
        const u = new URL(res.url || reqUrl);
        if (res.ok && u.origin === location.origin && !u.search) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(reqUrl, copy)).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(reqUrl).then(r => r || caches.match("./index.html")))
  );
});
