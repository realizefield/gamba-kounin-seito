#!/usr/bin/env python3
"""教材データ(units/*.json) 1つから、PDF用HTML と web教材HTML を作る。
使い方: python3 engine/build.py units/xxx.json out/
  → out/xxx.print.html（PDF化用）, out/xxx.html（web: 解説・ミニテスト・フラッシュカード・赤シート）
"""
import html, json, re, sys, pathlib
E = html.escape
KANA = "アイウエ"
HERE = pathlib.Path(__file__).parent

def md(s):
    s = E(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    s = re.sub(r"\[\[(.+?)\]\]", r'<span class="red">\1</span>', s)
    return s

def plain(s):
    return re.sub(r"\[\[(.+?)\]\]|\*\*(.+?)\*\*", lambda m: m.group(1) or m.group(2), s)

IMGDIR = HERE.parent / "img"
UID = ""

def section_html(i, s):
    h = f'<div class="sec"><h2><span class="num">{i}</span>{md(s["h"])}</h2>'
    for ext in ("png", "jpg", "webp"):
        f = IMGDIR / f"{UID}-{i}.{ext}"
        if f.exists():
            h += f'<img class="ill" src="img/{f.name}" alt="">'
            break
    if s.get("point"):
        h += '<div class="point"><div class="pt">ポイント</div><ul>' + "".join(f"<li>{md(p)}</li>" for p in s["point"]) + "</ul></div>"
    if s.get("rows"):
        h += '<table class="rows">' + "".join(f'<tr><th>{md(a)}</th><td>{md(b)}</td></tr>' for a, b in s["rows"]) + "</table>"
    if s.get("examples"):
        h += '<div class="exbox">' + (f'<div class="exttl">{md(s.get("extitle","例文まとめ"))}</div>') + '<table class="ex">'
        for ex in s["examples"]:
            en, ja = ex[0], ex[1]; k = ex[2] if len(ex) > 2 else ""
            h += f'<tr><td class="en">{md(en)}</td><td class="ja">{md(ja)}</td></tr>'
            if k: h += f'<tr class="kana"><td colspan="2">{E(k)}</td></tr>'
        h += "</table></div>"
    if s.get("note"):
        h += f'<p class="note">{md(s["note"])}</p>'
    return h + "</div>"

def quiz_html(items):
    out = []
    for i, (q, opts, _a, _h) in enumerate(items, 1):
        o = "".join(f'<span class="opt"><b>{KANA[j]}</b> {md(x)}</span>' for j, x in enumerate(opts))
        out.append(f'<div class="q"><div class="qn">{i}</div><div class="qb"><div class="qt">{md(q)}</div><div class="opts">{o}</div></div><div class="ans">（　　）</div></div>')
    return "".join(out)

def build_print(u):
    css = (HERE / "print.css").read_text(encoding="utf8")
    goals = "".join(f"<li>{md(g)}</li>" for g in u.get("goals", []))
    src = f'<p class="small" style="position:absolute;bottom:24mm;left:6mm">{E(u["source"])}</p>' if u.get("source") else ''
    cover = f'''<section class="cover"><div class="cv-top">江原予備校 GAMBA 高認通信講座</div>
<div class="cv-sub">{E(u["series"])}</div><div class="cv-ttl">{E(u["no"])}<br><span>{E(u["title"])}</span></div>
<div class="cv-goal"><div class="gt">この回でできるようになること</div><ol>{goals}</ol></div>
<div class="cv-goal"><div class="gt">すすめ方</div><p>① ポイントと表をながめる → ② <span class="red">赤い字</span>を赤シートでかくして言ってみる → ③ ミニテスト → ④ 一問一答で仕上げ</p>
<p class="small">説明は短くしてあります。全部覚えなくても大丈夫。赤い字だけでも覚えれば点になります。</p></div>
{src}<div class="cv-name">名前　＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</div></section>'''
    body = '<section class="flow">' + "".join(section_html(i, s) for i, s in enumerate(u["sections"], 1)) + "</section>"
    body += f'<section class="flow brk"><h2 class="pr">ミニテスト　4択</h2><p class="lead">正しいものを ア〜エ から1つ選びましょう。<span class="score">　　／{len(u["quiz"])}</span></p>{quiz_html(u["quiz"])}</section>'
    if u.get("cards"):
        rows = "".join(f'<tr><td class="cn">{i}</td><td>{md(f)}</td><td class="red cb">{md(b)}</td></tr>' for i, (f, b) in enumerate(u["cards"], 1))
        body += f'<section class="flow brk"><h2 class="pr">重要事項まとめ　一問一答</h2><p class="lead">右の<span class="red">赤い答え</span>を赤シートでかくして、言えるかためしましょう。</p><table class="qa">{rows}</table></section>'
    arows = "".join(f'<tr><td class="an">{i}</td><td class="ak">{KANA[a]}</td><td>{md(opts[a])}</td><td class="ah">{md(h)}</td></tr>' for i, (q, opts, a, h) in enumerate(u["quiz"], 1))
    body += f'<section class="flow brk"><h2 class="pr">ミニテストの答えとヒント</h2><table class="atab">{arows}</table><p class="lead end">まちがえた問題は、解説のページにもどって<span class="red">赤い字</span>を見直しましょう。</p></section>'
    fonts = '<link rel="stylesheet" href="../fonts/400.css"><link rel="stylesheet" href="../fonts/700.css">'
    return f'<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>{E(u["series"])} {E(u["no"])} {E(u["title"])}</title>{fonts}<style>{css}</style></head><body>{cover}{body}</body></html>'

def build_web(u):
    css = (HERE / "web.css").read_text(encoding="utf8")
    js = (HERE / "web.js").read_text(encoding="utf8")
    secs = "".join(section_html(i, s) for i, s in enumerate(u["sections"], 1))
    data = {"id": u["id"], "quiz": [[md(q), [md(o) for o in opts], a, md(h)] for q, opts, a, h in u["quiz"]],
            "cards": [[md(f), md(b)] for f, b in u.get("cards", [])]}
    pdf = u["id"] + ".pdf"
    return f'''<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>{E(u["no"])} {E(u["title"])}｜{E(u["series"])}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap">
<style>{css}</style></head><body>
<header class="top"><div class="series">{E(u["series"])}</div><h1>{E(u["no"])}　{E(u["title"])}</h1>
<a class="dl" href="{pdf}" download>PDFをダウンロード</a></header>
<nav class="tabs"><button data-t="learn" class="on">① 解説</button><button data-t="quiz">② テスト</button><button data-t="cards">③ カード</button><button data-t="sheet">④ 赤シート</button></nav>
<main>
<section id="learn" class="pane on">{secs}<button class="next" data-go="quiz">ミニテストへ進む →</button></section>
<section id="quiz" class="pane"><div id="qbox"></div></section>
<section id="cards" class="pane"><div class="cbar"><span id="cprog"></span><label><input type="checkbox" id="conly"> まだの カードだけ</label></div><div id="cbox"></div></section>
<section id="sheet" class="pane"><div class="sbar"><button id="hideall">全部かくす</button><button id="showall">全部見せる</button><span class="tip">赤い字をタップすると1つずつ開きます</span></div><div class="sheet">{secs}</div></section>
</main>
<footer class="foot">江原予備校 GAMBA 高認通信講座{"<br>"+E(u["source"]) if u.get("source") else ""}</footer>
<script>const UNIT={json.dumps(data, ensure_ascii=False)};</script><script>{js}</script></body></html>'''

if __name__ == "__main__":
    src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    u = json.loads(src.read_text(encoding="utf8"))
    UID = u["id"]
    (out / f'{u["id"]}.print.html').write_text(build_print(u), encoding="utf8")
    (out / f'{u["id"]}.html').write_text(build_web(u), encoding="utf8")
    print("built", u["id"])
