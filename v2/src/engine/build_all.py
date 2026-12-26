#!/usr/bin/env python3
"""units/ の全教材から out/ に作る:
  各回の web版 <id>.html と PDF <id>.pdf、科目ごとの1冊PDF book-<科目>.pdf、一覧 index.html
（PDF化には node と Playwright が必要）"""
import json, pathlib, subprocess, sys, html
E = html.escape
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "out"; out.mkdir(exist_ok=True)
units = [json.loads(p.read_text(encoding="utf8")) for p in sorted((root / "units").glob("*.json"))]
for p in sorted((root / "units").glob("*.json")):
    subprocess.run([sys.executable, str(root / "engine/build.py"), str(p), str(out)], check=True)
import shutil
if (root / "img").exists():
    shutil.copytree(root / "img", out / "img", dirs_exist_ok=True)
groups = {}
for u in units: groups.setdefault(u["subject"], []).append(u)
sys.path.insert(0, str(root / "engine")); import build as B
def render(h, pdf):
    subprocess.run(["node", str(root / "engine/render.js"), str(h), str(pdf)], check=True)
    return int(next(l.split()[1] for l in subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout.splitlines() if l.startswith("Pages:")))
books = {}
for subj, us in groups.items():
    pages = [render(out / f'{u["id"]}.print.html', out / f'{u["id"]}.pdf') for u in us]
    slug = us[0]["id"].split("-")[0]
    (out / f"book-{slug}.print.html").write_text(B.build_book(subj, us, pages), encoding="utf8")
    n = render(out / f"book-{slug}.print.html", out / f"book-{slug}.pdf")
    books[subj] = (f"book-{slug}.pdf", n)
    print("book", subj, n, "pages")
css = (root / "engine/web.css").read_text(encoding="utf8")
items = ""
for subj, us in groups.items():
    bf, bn = books[subj]
    items += f'<div class="sec"><h2>{E(subj)}</h2><a class="book" href="{bf}" target="_blank" rel="noopener">📘 {E(us[0]["series"])}　1冊まとめPDF（{bn}ページ）</a>' + "".join(
        f'<a class="unit" href="{u["id"]}.html"><span class="no">{E(u["no"])}</span><span class="tt">{E(u["title"])}</span><span class="go">学習する →</span></a>'
        f'<a class="pdf" href="{u["id"]}.pdf" target="_blank" rel="noopener">この回だけのPDF</a>' for u in us) + "</div>"
page = f'''<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>新しいテキスト｜江原予備校 高認生</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap"><style>{css}
.unit{{display:flex;align-items:center;gap:10px;background:#f7f8f8;border-radius:12px;padding:14px;margin-top:10px;text-decoration:none;color:#222}}
.unit .no{{background:#2a9d8f;color:#fff;border-radius:8px;padding:2px 8px;font-size:14px;font-weight:700;flex:none}}.unit .tt{{flex:1;font-weight:700}}.unit .go{{color:#e76f51;font-weight:700;font-size:14px;flex:none}}
.book{{display:block;background:#0b3f8a;color:#fff;border-radius:12px;padding:12px 14px;text-decoration:none;font-weight:700}}\n.pdf{{display:inline-block;margin:6px 0 4px 4px;font-size:14px;color:#2a9d8f}}</style></head><body>
<header class="top"><div class="series">江原予備校 GAMBA 高認通信講座</div><h1>新しいテキスト</h1></header>
<main><div class="sec"><p style="margin:0">説明は短く、例文と4択問題で進めるテキストです。<br>① 解説 → ② テスト → ③ カード → ④ 赤シート の順に使いましょう。PDFはダウンロードして印刷もできます。</p></div>{items}
<p style="text-align:center"><a href="../kounin_text.html" style="color:#888">これまでのテキスト一覧へ</a></p></main><footer class="foot">江原予備校 GAMBA 高認通信講座</footer></body></html>'''
(out / "index.html").write_text(page, encoding="utf8")
print("index ok", len(units))
