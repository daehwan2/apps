# 김대환 앱 모음

인스타/유튜브/스레드 프로필에 거는 다운로드 페이지. 아이폰은 앱스토어, 안드로이드는 플레이스토어로 보낸다.
게임 안 "다른 게임" 화면(교차 홍보)도 여기의 `apps.json` 을 읽는다.

- `apps.json` 앱 목록 (하나뿐인 원본)
- `index.html` 전체 목록: 찾기, 장르, 새로 나온 게임, 오늘의 추천
- `g/<id>/` 게임별 소개 페이지 (커밋할 때 `tools/build.py` 가 만든다. 손으로 고치지 않는다)
- `go.html?a=<id>` 앱 하나로 바로 보내는 주소
- `shots/<id>/1.jpg ~ 3.jpg` 소개 페이지 스크린샷, `og.jpg` 공유 미리보기 그림 (없어도 된다)

## 바꾸면 안 되는 것
출시된 게임이 `https://daehwan2.github.io/apps/apps.json` 과 `icons/<id>.png` 를 직접 읽는다.
- 이 두 주소를 옮기지 않는다.
- apps.json 의 칸 이름(id, type, genre, name, desc, name_en, desc_en, ios, android, push, hidden)을 바꾸거나 지우지 않는다. 칸을 새로 더하는 것은 괜찮다.
- 맨 바깥 모양 `{"v": 1, "apps": [...]}` 을 유지한다.
페이지 디자인, index.html, style.css 는 마음대로 바꿔도 게임에 영향이 없다.

## apps.json 칸
- `id` 주소와 아이콘 파일 이름. 한번 정하면 안 바꾼다.
- `type` "게임" 또는 "앱", `genre` 장르(페이지 분류와 게임 안 추천에 쓴다)
- `name`, `desc` 한국어. `name_en`, `desc_en` 은 게임 안 글자가 영어로 나오는 게임만 넣는다.
- `ios` 앱스토어 숫자 ID, `android` 패키지 이름. 아직 없는 스토어는 "".
- `released` 출시일(YYYY-MM-DD). "새로 나온 게임"에 쓴다.
- `push` 밀어주기. 숫자가 클수록 게임 안 목록과 "오늘의 추천"에서 앞에 온다. 월 5달러 미달이면 1, 플레이가 거의 없으면 2, 목표를 넘으면 0.
- `hidden` true 면 어디에도 안 보인다(내린 게임).

## 새 앱 추가
1. `icons/<id>.png` 에 256x256 아이콘을 넣는다.
2. `apps.json` 의 `apps` 맨 위에 한 줄 추가한다.
3. (있으면) 스크린샷을 `shots/<id>/` 에 넣는다.
4. 커밋하고 push 하면 배포된다. 커밋할 때 `tools/build.py` 가 자동으로 돌아 apps.json 을 검사하고 소개 페이지와 sitemap.xml 을 다시 만든다. apps.json 에 문제가 있으면 커밋이 멈춘다.
   (자동 실행은 `.git/hooks/pre-commit` 에 들어 있다. 저장소를 새로 받으면 `cp tools/pre-commit .git/hooks/pre-commit` 를 한 번 해 준다.)

## 출처 추적
주소 끝에 `?s=yt`(유튜브), `?s=ig`(인스타), `?s=th`(스레드)를 붙여 건다. 게임 안에서는 `cross`, 소개 페이지로 바로 들어오면 `web`.
예: `https://daehwan2.github.io/apps/?s=ig`, `go.html?a=bomb-dodge&s=yt`, `g/bomb-dodge/?s=yt`.
안드로이드는 Play 콘솔 사용자 획득 보고서의 UTM 소스, 아이폰은 앱스토어 커넥트 캠페인으로 잡힌다.
