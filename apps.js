// 앱 목록. 새 앱은 맨 위에 한 덩어리 추가하고 icons/<id>.png (256x256) 를 넣으면 끝.
// type: "게임" 또는 "앱", color: 카드 색(아이콘 대표색).
// ios: 앱스토어 숫자 ID, android: 패키지 이름. 아직 없는 스토어는 "" 로 둔다.
window.APPS = [
  { id: "paddle-kayak", type: "게임", color: "#ff7030", name: "영차영차 카약", desc: "왼쪽 오른쪽 번갈아 노 젓기! 네 물길 60판 카약 경주", ios: "6839649710", android: "com.paddlekayak.game" },
  { id: "stitch-realm", type: "게임", color: "#e2574c", name: "한 땀 왕국", desc: "조각을 천 위에 수놓아 점수를 모으는 블록 퍼즐 60판", ios: "6839574260", android: "com.stitchrealm.game" },
  { id: "bag-check", type: "게임", color: "#4a5fc1", name: "수학여행 가방 검사", desc: "선생님이 되어 가방 속 숨긴 물건을 찾아라! 소지품 검사 60판", ios: "6838589372", android: "com.bagcheck.game" },
  { id: "canal-village", type: "게임", color: "#2f62b5", name: "물길 마을", desc: "주사위 타일로 물길과 돌길을 잇는 퍼즐 60판", ios: "6838750364", android: "com.canalvillage.game" },
  { id: "cat-lure", type: "게임", color: "#ffd23f", name: "고양이 꼬시기", desc: "간식 세 장이면 고양이가 온다! 혼자 하는 카드 게임 60판", ios: "6837890797", android: "com.catlure.game" },
  { id: "tissue-toss", type: "게임", color: "#ffd23f", name: "휴지 버리기", desc: "바람을 읽고 휴지통에 쏙! 60판 던지기 게임", ios: "6837565461", android: "com.tissuetoss.game" },
  { id: "dino-sneak", type: "게임", color: "#2f7d76", name: "공룡 몰래 하기", desc: "공룡이 자는 동안만 살금살금! 60판 눈치 게임", ios: "6837283590", android: "com.dinosneak.game" },
  { id: "crusoe-escape", type: "게임", color: "#f5b82e", name: "무인도 탈출기", desc: "카드를 뒤집어 살아남는 무인도 탈출 카드 게임", ios: "6838010151", android: "com.crusoeescape.game" },
  { id: "building-smash", type: "게임", color: "#e23d3d", name: "건물 부수기", desc: "떨어지는 건물을 칼 한 자루로! 60스테이지 액션", ios: "6836839953", android: "com.buildingsmash.game" },
  { id: "bomb-dodge", type: "게임", color: "#ff8a2b", name: "폭탄피하기", desc: "터지기 전에 피해라! 50스테이지 도전", ios: "6835925150", android: "com.bombdodge.game" },
  { id: "nemo-count", type: "게임", color: "#5b7083", name: "네모 세기", desc: "숫자 합 퍼즐", ios: "6836317802", android: "com.nemocount.game" },
  { id: "fruits-bell", type: "게임", color: "#ff4f86", name: "후르츠 벨", desc: "실시간 1대1 종치기 대결", ios: "6791893061", android: "com.haligali.app" },
  { id: "nyong", type: "앱", color: "#3fa9f5", name: "뇽뇽이", desc: "습관 만들기, 66일 챌린지", ios: "6664070484", android: "com.sixsixdaylaw" },
];

// 출처 추적: 프로필 링크에 ?s=yt(유튜브) / ig(인스타) / th(스레드) 를 붙이면 스토어 주소에 실려 간다.
// 안드로이드는 Play 콘솔 "사용자 획득 > UTM 소스", 아이폰은 앱스토어 커넥트 "캠페인"에서 보인다.
// IOS_PT 는 앱스토어 커넥트 제공자 ID. 비어 있으면 아이폰 쪽은 추적 없이 그냥 보낸다.
window.IOS_PT = "127290265";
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
