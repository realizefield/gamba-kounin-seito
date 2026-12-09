#!/usr/bin/env python3
"""units/ の全教材から web版・PDF用HTML・一覧ページ(index.html) を out/ に作る。
PDFは別に: node engine/render.js out/<id>.print.html out/<id>.pdf
（英語 第1章は手組み版 build_eng01.py のPDFを使う）"""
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
css = (root / "engine/web.css").read_text(encoding="utf8")
items = ""
for subj, us in groups.items():
    items += f'<div class="sec"><h2>{E(subj)}</h2>' + "".join(
        f'<a class="unit" href="{u["id"]}.html"><span class="no">{E(u["no"])}</span><span class="tt">{E(u["title"])}</span><span class="go">学習する →</span></a>'
        f'<a class="pdf" href="{u["id"]}.pdf" target="_blank" rel="noopener">PDFを見る・ダウンロード</a>' for u in us) + "</div>"
page = f'''<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>新しいテキスト｜江原予備校 高認生</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap"><style>{css}
.unit{{display:flex;align-items:center;gap:10px;background:#f7f8f8;border-radius:12px;padding:14px;margin-top:10px;text-decoration:none;color:#222}}
.unit .no{{background:#2a9d8f;color:#fff;border-radius:8px;padding:2px 8px;font-size:14px;font-weight:700;flex:none}}.unit .tt{{flex:1;font-weight:700}}.unit .go{{color:#e76f51;font-weight:700;font-size:14px;flex:none}}
.pdf{{display:inline-block;margin:6px 0 4px 4px;font-size:14px;color:#2a9d8f}}</style></head><body>
<header class="top"><div class="series">江原予備校 GAMBA 高認通信講座</div><h1>新しいテキスト</h1></header>
<main><div class="sec"><p style="margin:0">説明は短く、例文と4択問題で進めるテキストです。<br>① 解説 → ② テスト → ③ カード → ④ 赤シート の順に使いましょう。PDFはダウンロードして印刷もできます。</p></div>{items}
<p style="text-align:center"><a href="../kounin_text.html" style="color:#888">これまでのテキスト一覧へ</a></p></main><footer class="foot">江原予備校 GAMBA 高認通信講座</footer></body></html>'''
(out / "index.html").write_text(page, encoding="utf8")
print("index ok", len(units))
