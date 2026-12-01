// 앱 목록은 apps.json 에 있다(게임 안 "다른 게임" 화면도 같은 파일을 읽는다). 여기는 페이지 공통 함수.
// 출처 추적: 주소에 ?s=yt(유튜브) / ig(인스타) / th(스레드) / cross(게임 안) 를 붙이면 스토어 주소에 실려 간다.
// 안드로이드는 Play 콘솔 "사용자 획득 > UTM 소스", 아이폰은 앱스토어 커넥트 "캠페인"에서 보인다.
window.IOS_PT = "127290265"; // 앱스토어 커넥트 제공자 ID
window.APPS_BASE = (document.currentScript && document.currentScript.src || "").replace(/apps\.js.*$/, "");
window.loadApps = function () {
  return fetch(window.APPS_BASE + "apps.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) { return (d.apps || []).filter(function (a) { return !a.hidden; }); });
};
window.srcTag = function () {
  var s = new URLSearchParams(location.search).get("s") || "";
  return /^[a-z0-9_-]{1,20}$/.test(s) ? s : "";
};
window.storeUrl = function (app, os, src) {
  src = src || "hub";
  var url = "";
  if (os === "ios" && app.ios) {
    var u = "https://apps.apple.com/kr/app/id" + app.ios;
    url = window.IOS_PT ? u + "?pt=" + window.IOS_PT + "&ct=" + src + "&mt=8" : u;
  } else if (os === "android" && app.android) {
    var ref = "utm_source=" + src + "&utm_medium=profile&utm_campaign=" + app.id;
    url = "https://play.google.com/store/apps/details?id=" + app.android + "&referrer=" + encodeURIComponent(ref);
  }
  if (url) STORE_LINKS[url] = { app_id: app.id, store: os, src: src };
  return url;
};

// 방문 집계(구글 애널리틱스 4, 속성 "뇽앱 모음"). 보는 곳: analytics.google.com > 뇽앱 모음
//   - 방문: 주소의 ?s=출처 를 utm_source 로 넘겨 "트래픽 획득" 보고서에 출처(yt/ig/th/nyong/cross)별로 찍힌다
//   - store_click: 스토어 단추를 누름 (app_id, store, src)
//   - go_redirect: go.html 바로가기로 스토어에 보냄 (app_id, store, src)
// 광고 맞춤 신호는 끈다. 집계가 막혀 있어도(차단 프로그램 등) 페이지는 그대로 동작한다.
var GA_ID = "G-X6NQBQ8S7V", STORE_LINKS = {};
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
(function () {
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === "file:") return;
  var g = document.createElement("script");
  g.async = true;
  g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(g);
  var loc = location.href, s = window.srcTag();
  if (s && !/[?&]utm_source=/.test(loc))
    loc += (loc.indexOf("?") < 0 ? "?" : "&") + "utm_source=" + s + "&utm_medium=profile";
  gtag("js", new Date());
  gtag("config", GA_ID, { page_location: loc, allow_google_signals: false, allow_ad_personalization_signals: false });
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null, info = a && STORE_LINKS[a.href];
    if (info) gtag("event", "store_click", { app_id: info.app_id, store: info.store, src: info.src, transport_type: "beacon" });
  }, true);
})();
// 집계를 보낸 뒤(늦어도 wait 밀리초 뒤) 다음 일을 한다. go.html 이 스토어로 넘기기 전에 쓴다.
window.trackThen = function (name, params, done, wait) {
  var fired = false, go = function () { if (!fired) { fired = true; done(); } };
  params = params || {};
  params.event_callback = go;
  params.transport_type = "beacon";
  try { gtag("event", name, params); } catch (e) {}
  setTimeout(go, wait || 500);
};
window.detectOS = function () {
  var ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  return "other";
};
// 날짜마다 달라지는 순서(같은 날에는 누구에게나 같다). 추천 칸을 돌려 가며 보여 주는 데 쓴다.
window.dayRank = function (id) {
  var s = id + Math.floor(Date.now() / 864e5), h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};
