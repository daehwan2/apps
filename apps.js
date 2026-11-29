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
  if (os === "ios" && app.ios) {
    var u = "https://apps.apple.com/kr/app/id" + app.ios;
    return window.IOS_PT ? u + "?pt=" + window.IOS_PT + "&ct=" + src + "&mt=8" : u;
  }
  if (os === "android" && app.android) {
    var ref = "utm_source=" + src + "&utm_medium=profile&utm_campaign=" + app.id;
    return "https://play.google.com/store/apps/details?id=" + app.android + "&referrer=" + encodeURIComponent(ref);
  }
  return "";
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
