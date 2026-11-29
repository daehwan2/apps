#!/usr/bin/env python3
"""apps.json 을 검사하고 게임별 소개 페이지(g/<id>/index.html)와 sitemap.xml 을 만든다.
커밋할 때 자동으로 돈다(tools/pre-commit). 손으로 돌릴 때: python3 tools/build.py"""
import html, json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://daehwan2.github.io/apps/"
PT = "127290265"
e = html.escape


def fail(msg):
    sys.exit("apps.json 오류: " + msg)


def store(app, os_name):
    if os_name == "ios":
        return "https://apps.apple.com/kr/app/id%s?pt=%s&ct=web&mt=8" % (app["ios"], PT)
    return ("https://play.google.com/store/apps/details?id=%s&referrer=utm_source%%3Dweb%%26utm_medium%%3Dpage%%26utm_campaign%%3D%s"
            % (app["android"], app["id"]))


def page(app, others):
    i = app["id"]
    shots = [n for n in (1, 2, 3) if os.path.exists("%s/shots/%s/%d.jpg" % (ROOT, i, n))]
    og = "shots/%s/og.jpg" % i if os.path.exists("%s/shots/%s/og.jpg" % (ROOT, i)) else "icons/%s.png" % i
    kind = (app.get("genre", "") + (" 게임" if app["type"] == "게임" else " 앱")).strip()
    title = "%s | 무료 %s" % (app["name"], kind)
    btns = ""
    if app.get("ios"):
        btns += '<a class="btn" data-os="ios" href="%s">App Store</a>' % e(store(app, "ios"))
    if app.get("android"):
        btns += '<a class="btn" data-os="android" href="%s">Google Play</a>' % e(store(app, "android"))
    more = "".join(
        '<a class="mini" style="--c:%s" href="../%s/"><img src="../../icons/%s.png" alt="" loading="lazy" width="72" height="72"><span>%s</span></a>'
        % (e(o.get("color", "#888")), o["id"], o["id"], e(o["name"])) for o in others)
    shot_html = ""
    if shots:
        shot_html = '<div class="shots">%s</div>' % "".join(
            '<img src="../../shots/%s/%d.jpg" alt="%s 화면 %d" loading="lazy">' % (i, n, e(app["name"]), n) for n in shots)
    return """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc} 아이폰과 안드로이드에서 무료로 받을 수 있어요.">
<link rel="canonical" href="{site}g/{id}/">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{site}{og}">
<meta property="og:url" content="{site}g/{id}/">
<link rel="icon" href="../../icons/{id}.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../../style.css">
</head>
<body>
<main style="--c:{color}">
  <a class="back" id="back" href="../../">← 김대환이 만든 앱 모음</a>
  <div class="hero">
    <img src="../../icons/{id}.png" alt="{name} 아이콘" width="112" height="112">
    <div><span class="tag">{kind}</span><h1>{name}</h1><p>{desc}</p></div>
  </div>
  <div class="btns" id="btns">{btns}</div>
  {shots}
  <h2>다른 게임</h2>
  <div class="row">{more}</div>
  <footer>무료 · 광고 포함<br>© 김대환</footer>
</main>
<script src="../../apps.js"></script>
<script>
  // 기기에 맞는 스토어 단추만 남기고, 들어온 출처(?s=)를 스토어 주소에 실어 보낸다.
  var app = {app}, os = detectOS(), src = srcTag() || "web", box = document.getElementById("btns");
  [].slice.call(box.children).forEach(function (b) {{
    var kind = b.getAttribute("data-os");
    b.href = storeUrl(app, kind, src);
    if (os !== "other" && storeUrl(app, os, src)) {{ if (kind === os) b.textContent = "무료로 받기"; else b.remove(); }}
  }});
  if (srcTag()) document.getElementById("back").href += "?s=" + srcTag();
</script>
</body>
</html>
""".format(title=e(title), desc=e(app["desc"]), site=SITE, id=i, og=og, color=e(app.get("color", "#888")),
           name=e(app["name"]), kind=e(kind), btns=btns, more=more, shots=shot_html,
           app=json.dumps({"id": i, "ios": app.get("ios", ""), "android": app.get("android", "")}))


def main():
    try:
        data = json.load(open(ROOT + "/apps.json", encoding="utf-8"))
    except ValueError as err:
        fail("JSON 형식이 깨졌다 (%s)" % err)
    apps = data.get("apps")
    if not isinstance(apps, list):
        fail('"apps" 목록이 없다')
    seen = set()
    for a in apps:
        for k in ("id", "type", "name", "desc"):
            if not a.get(k):
                fail("%s 에 %s 가 없다" % (a.get("id", "?"), k))
        if a["id"] in seen:
            fail("id 가 겹친다: " + a["id"])
        seen.add(a["id"])
        if not (a.get("ios") or a.get("android")):
            fail(a["id"] + " 에 스토어가 하나도 없다")
        if not os.path.exists("%s/icons/%s.png" % (ROOT, a["id"])):
            fail("icons/%s.png 가 없다" % a["id"])
    live = [a for a in apps if not a.get("hidden")]
    shutil.rmtree(ROOT + "/g", ignore_errors=True)
    for a in live:
        same = [o for o in live if o is not a and o.get("genre") == a.get("genre")]
        rest = [o for o in live if o is not a and o not in same]
        os.makedirs("%s/g/%s" % (ROOT, a["id"]))
        with open("%s/g/%s/index.html" % (ROOT, a["id"]), "w", encoding="utf-8") as f:
            f.write(page(a, (same + rest)[:6]))
    urls = [SITE] + [SITE + "g/%s/" % a["id"] for a in live]
    with open(ROOT + "/sitemap.xml", "w") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + "".join("<url><loc>%s</loc></url>\n" % u for u in urls) + "</urlset>\n")
    print("앱 %d개, 소개 페이지 %d개" % (len(apps), len(live)))


if __name__ == "__main__":
    main()
