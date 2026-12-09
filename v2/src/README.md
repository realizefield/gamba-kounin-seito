# 高認 新しいテキスト（v2）の作り方

教材データ `units/*.json` 1つから、web版（解説・4択テスト・フラッシュカード・赤シート）とPDFを作ります。
これまでのテキスト（gamba-text などのPDF）は変更していません。

## データの書き方（units/xxx.json）
- `sections`：解説。`point`（ポイント2〜3行）、`rows`（用語と説明の表）、`examples`（英文・和訳・カタカナ読み）、`note`
- `[[ことば]]` … 赤字（赤シートでかくれる）　`**ことば**` … 太字
- `quiz`：4択 `[問題, [ア,イ,ウ,エ], 正解の番号(0〜3), ひとことヒント]`
- `cards`：フラッシュカード／一問一答 `[おもて, うら]`

## 作る手順
```
python3 engine/build_all.py                       # web版と一覧を out/ に作る
node engine/render.js out/<id>.print.html out/<id>.pdf   # PDFを作る（Playwright）
```
PDFの日本語フォントは BIZ UDPゴシック（`npm pack @fontsource/biz-udpgothic` の 400.css / 700.css と files/ を `fonts/` に置く）。
英語 第1章のPDFだけは手組み版（`build_eng01.py` + `text.css` + `render.js`）。

## イラスト
`img/<教材id>-<ポイント番号>.png`（例 `img/seikei-02-kokkai-3.png`）を置いてビルドすると、そのポイントの右上に入ります。
ChatGPT への依頼文はプロジェクトの「イラスト依頼文_ChatGPT用.md」。
