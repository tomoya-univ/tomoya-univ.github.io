/* エラー画面の文言（自己紹介サイト用）
   error.html?code=500 のように使う。404.html は data-code="404" を持つ。
   main.js より前に読み込み、data-en（英語）も一緒に設定する。 */
(function () {
  var M = {
    400: ["リクエストが正しくありません", "送られた内容に不備があり、処理できませんでした。入力内容を確かめて、もう一度お試しください。", "Bad request", "The request could not be processed because something in it was invalid. Please check what you entered and try again."],
    401: ["ログインが必要です", "このページを見るにはログインが必要です。ログインし直してから、もう一度開いてください。", "Sign-in required", "You need to sign in to view this page. Please sign in again and reopen it."],
    403: ["アクセスが許可されていません", "このページを開く権限がありません。必要な場合は、お問い合わせからご連絡ください。", "Access denied", "You do not have permission to open this page. If you need access, please get in touch via the contact page."],
    404: ["ページが見つかりません", "アドレスが間違っているか、ページが移動・削除された可能性があります。トップページからお探しください。", "Page not found", "The address may be wrong, or the page may have been moved or removed. Please start again from the home page."],
    405: ["この操作はできません", "このページでは、その方法での操作を受け付けていません。", "Method not allowed", "This page does not accept that kind of request."],
    408: ["時間切れになりました", "通信に時間がかかりすぎたため、中断しました。通信環境を確かめて、もう一度お試しください。", "Request timeout", "The request took too long and was stopped. Please check your connection and try again."],
    409: ["ほかの操作と重なりました", "同じ内容が別の場所で更新されたため、処理できませんでした。画面を開き直してからお試しください。", "Conflict", "The same item was updated elsewhere, so the request could not be completed. Please reload and try again."],
    410: ["このページは公開を終了しました", "このページは削除され、今後も表示されません。", "Gone", "This page has been removed and will not be available again."],
    413: ["データが大きすぎます", "送ろうとしたファイルや内容が大きすぎます。サイズを小さくしてお試しください。", "Payload too large", "The file or content you tried to send is too large. Please make it smaller and try again."],
    429: ["アクセスが集中しています", "短い時間に何度も操作されたため、一時的に制限しています。少し時間をおいてからお試しください。", "Too many requests", "Too many requests were made in a short time, so access is temporarily limited. Please wait a moment and try again."],
    500: ["サーバーでエラーが起きました", "サーバー側で予期しない問題が起きました。時間をおいて、もう一度お試しください。", "Internal server error", "Something unexpected went wrong on the server. Please try again later."],
    502: ["サーバーの応答が正しくありません", "中継先のサーバーから正しい応答がありませんでした。少し時間をおいてからお試しください。", "Bad gateway", "An upstream server did not respond correctly. Please wait a moment and try again."],
    503: ["一時的に利用できません", "メンテナンス中か、アクセスが集中しています。時間をおいてからお試しください。", "Service unavailable", "The service is under maintenance or very busy. Please try again later."],
    504: ["サーバーの応答が時間切れになりました", "サーバーからの応答が時間内にありませんでした。時間をおいてからお試しください。", "Gateway timeout", "The server did not respond in time. Please try again later."]
  };
  var body = document.body;
  var q = new URLSearchParams(location.search).get("code");
  var code = parseInt(q || body.getAttribute("data-code") || "500", 10);
  if (!(code >= 400 && code <= 599)) code = 500;
  var server = code >= 500;
  var m = M[code] || (server
    ? ["サーバーで問題が起きました", "サーバー側で問題が起きたため、表示できませんでした。時間をおいてからお試しください。", "Server error", "A problem on the server prevented this page from loading. Please try again later."]
    : ["リクエストに問題があります", "ブラウザから送られたリクエストに問題があったため、表示できませんでした。アドレスや入力内容を確かめてください。", "Client error", "There was a problem with the request from your browser. Please check the address or what you entered."]);
  function set(id, ja, en) { var e = document.getElementById(id); if (!e) return; e.textContent = ja; if (en) e.setAttribute("data-en", en); }
  set("e-code", String(code));
  set("e-crumb", "ERROR " + code);
  set("e-kind", server ? "サーバーエラー（5xx）" : "クライアントエラー（4xx）", server ? "Server error (5xx)" : "Client error (4xx)");
  set("e-kind-note", server
    ? "サーバー側の問題です。お使いの端末や操作には問題ありません。"
    : "ページのアドレスや、ブラウザから送られた内容に問題があります。",
    server
    ? "This is a problem on the server side. Nothing is wrong with your device."
    : "There is a problem with the page address or with what your browser sent.");
  set("e-title", m[0], m[2]);
  set("e-desc", m[1], m[3]);
  document.title = code + " — Tomoya Ogikubo";
  body.setAttribute("data-title-ja", code + " — Tomoya Ogikubo");
  body.setAttribute("data-title-en", code + " — Tomoya Ogikubo");
})();
