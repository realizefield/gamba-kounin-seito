# 高認 中学英語やりなおし 第1章 be動詞（新版）を HTML で組み立てる
import html, json, sys
E = html.escape
KANA = "アイウエ"

def ex_block(title, rows, note=None):
    r = "".join(
        f'<tr><td class="en">{E(en)}</td><td class="ja">{E(ja)}</td></tr>'
        f'<tr class="kana"><td colspan="2">{E(k)}</td></tr>' for en, ja, k in rows)
    n = f'<p class="note">{note}</p>' if note else ""
    return f'<div class="exbox"><div class="exttl">{title}</div><table class="ex">{r}</table>{n}</div>'

def quiz(items, start=1, cls=""):
    out = []
    for i, (q, opts, _a, _h) in enumerate(items, start):
        o = "".join(f'<span class="opt"><b>{KANA[j]}</b> {E(x)}</span>' for j, x in enumerate(opts))
        out.append(f'<div class="q {cls}"><div class="qn">{i}</div><div class="qb"><div class="qt">{q}</div><div class="opts">{o}</div></div><div class="ans">（　　）</div></div>')
    return "".join(out)

def page(body, n, title):
    return f'''<section class="page"><header><span class="hd">高認 中学英語やりなおし｜第1章 be動詞</span><span class="hr">{title}</span></header>{body}<footer><span>江原予備校 GAMBA 高認通信講座</span><span>{n}</span></footer></section>'''

def point(lines):
    return '<div class="point"><div class="pt">ポイント</div><ul>' + "".join(f"<li>{l}</li>" for l in lines) + "</ul></div>"

def check_row():
    return '<div class="rec">学習日　　　月　　　日　　　理解度　A ・ B ・ C</div>'

# ---------- 問題データ (問題文, 選択肢, 正解index, ひとことヒント) ----------
mini1 = [
 ("I (　　) a teacher.", ["am","is","are","be"], 0, "I には am"),
 ("「私は台所にいます」<br>I am (　　) the kitchen.", ["from","in","a","is"], 1, "in ＝ 〜の中に"),
 ("「私は日本の出身です」<br>I am (　　) Japan.", ["at","in","from","am"], 2, "from ＝ 〜から（出身）"),
]
mini2 = [
 ("He (　　) in the park.", ["am","are","is","be"], 2, "he には is"),
 ("We (　　) friends.", ["am","are","is","be"], 1, "we（2人以上）には are"),
 ("It (　　) a cat.", ["am","are","is","be"], 2, "it には is"),
]
renA = [
 ("I (　　) a student.", ["am","are","is","be"], 0, "I には am"),
 ("She (　　) a nurse.", ["am","are","is","be"], 2, "she には is"),
 ("We (　　) friends.", ["am","are","is","be"], 1, "we には are"),
 ("Tom (　　) in the park.", ["am","are","is","be"], 2, "Tom は1人 → is"),
 ("They (　　) at home.", ["am","are","is","be"], 1, "they には are"),
 ("My mother (　　) in the kitchen.", ["am","are","is","be"], 2, "my mother は1人 → is"),
 ("「私は熊本の出身です」<br>I am (　　) Kumamoto.", ["in","at","from","to"], 2, "出身は from"),
 ("「彼は学校にいます」<br>He is (　　) school.", ["at","from","a","to"], 0, "at school ＝ 学校に"),
 ("I am in the kitchen. の意味は？", ["私は台所です。","私は台所にいます。","私は台所が好きです。","私は台所に行きます。"], 1, "be動詞＋場所 ＝「〜にいる」"),
 ("You are a teacher. の意味は？", ["あなたは先生です。","私は先生です。","彼は先生です。","あなたは先生でした。"], 0, "you ＝ あなた"),
]
renB = [
 ("「私は先生ではありません」<br>I (　　) a teacher.", ["not am","am not","is not","are not"], 1, "not は be動詞のうしろ"),
 ("「彼は台所にいません」<br>He (　　) in the kitchen.", ["isn't","aren't","amn't","not is"], 0, "is not → isn't"),
 ("「彼らは中国の出身ではありません」<br>They (　　) from China.", ["isn't","not are","aren't","am not"], 2, "are not → aren't"),
 ("(　　) you a student?", ["Am","Are","Is","Do"], 1, "you には are。前に出す"),
 ("(　　) she at school?", ["Am","Are","Is","Does"], 2, "she には is。前に出す"),
 ("Are you from Japan?<br>― Yes, (　　).", ["I am","you are","I'm","he is"], 0, "you で聞かれたら I で答える。文の最後は I'm にしない"),
 ("Is he your brother?<br>― No, (　　).", ["he is","he isn't","I'm not","she isn't"], 1, "No のあとは not の形"),
 ("Is Tom in the park?<br>― Yes, (　　).", ["he are","he is","it is","she is"], 1, "Tom は he で答える"),
 ("「彼らは家にいますか」", ["They are at home?","Are they at home?","Is they at home?","Are at home they?"], 1, "are を前に出す"),
 ("She is not from Korea. の意味は？", ["彼女は韓国の出身です。","彼女は韓国にいます。","彼女は韓国の出身ではありません。","彼女は韓国に行きません。"], 2, "not ＝ 〜ではない"),
]
test = [
 ("「私は学校にいます」", ["I am at school.","I am school.","I at school.","I is at school."], 0, "be動詞＋at＋場所"),
 ("「あなたは日本の出身ですか」", ["You are from Japan.","Are you from Japan?","Is you from Japan?","Are you in Japan?"], 1, "are を前に。出身は from"),
 ("「私たちは友だちです」", ["We is friends.","We are friend.","We are friends.","We am friends."], 2, "2人以上 → are と friends"),
 ("「彼女は台所にいません」", ["She is in the kitchen.","She isn't in the kitchen.","She aren't in the kitchen.","She not is in the kitchen."], 1, "is not → isn't"),
 ("My father (　　) a doctor.", ["am","are","is","be"], 2, "my father は1人 → is"),
 ("Ken and I (　　) in the classroom.", ["am","is","are","be"], 2, "Ken と I で2人 → are"),
 ("「それは犬ですか」「いいえ、ちがいます」<br>Is it a dog? ― (　　)", ["No, it isn't.","No, it is.","No, I'm not.","Yes, it isn't."], 0, "it で聞かれたら it で答える"),
 ("I am happy. の意味は？", ["私は幸せでした。","私はうれしいです。","あなたはうれしいです。","私をうれしくする。"], 1, "am ＝「〜です」（今のこと）"),
 ("They are at the station. の意味は？", ["彼らは駅です。","彼らは駅にいます。","彼らは駅に行きます。","彼は駅にいます。"], 1, "be動詞＋場所 ＝「〜にいる」"),
 ("「トムは教室にいますか」", ["Is Tom in the classroom?","Tom is in the classroom?","Are Tom in the classroom?","Is in the classroom Tom?"], 0, "is を前に出す"),
]

pages = []
# 1 表紙
pages.append('''<section class="page cover">
<div class="cv-top">江原予備校 GAMBA 高認通信講座</div>
<div class="cv-sub">高認 中学英語やりなおし</div>
<div class="cv-ttl">第1章<br><span>be動詞</span></div>
<div class="cv-words">am ・ are ・ is</div>
<div class="cv-goal"><div class="gt">この章でできるようになること</div>
<ol><li>「〜です」「〜にいる」を英語で言える</li><li>am / are / is を正しく選べる</li><li>「〜ではない」「〜ですか？」が言える</li></ol></div>
<div class="cv-how"><div class="gt">すすめ方</div><p>① 例文をながめる → ② 声に出して読む → ③ 4択問題をとく → ④ 最後のページで答え合わせ</p><p class="small">説明は短くしてあります。わからなくても大丈夫。例文を何度も読むと、だんだん形が見えてきます。</p></div>
<div class="cv-name">名前　＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</div>
</section>''')

# 2 be動詞の意味
b = '<h2><span class="num">1</span>be動詞は「〜です」「〜にいる」</h2>' + check_row()
b += point(["be動詞 ＝ <b>am / are / is</b>", "意味は2つ　<b>「〜です」</b>と<b>「〜にいる」</b>"])
b += ex_block("例文まとめ　I am 〜.", [
 ("I am a teacher.", "私は先生です。", "アイ アム ア ティーチャー"),
 ("I am happy.", "私はうれしいです。", "アイ アム ハッピー"),
 ("I am in the kitchen.", "私は台所にいます。", "アイ アム イン ザ キッチン"),
 ("I am at school.", "私は学校にいます。", "アイ アム アット スクール"),
 ("I am from Japan.", "私は日本の出身です。", "アイ アム フロム ジャパン"),
], "<b>in</b> 〜の中に　　<b>at</b> 〜（の場所）に　　<b>from</b> 〜から（出身）")
b += '<div class="try"><div class="tryt">すぐやってみよう</div>' + quiz(mini1, cls="sm") + '</div>'
pages.append(page(b, 1, "1　意味"))

# 3 主語で変わる
b = '<h2><span class="num">2</span>だれのことかで am / are / is が変わる</h2>' + check_row()
b += '''<table class="subj"><tr><th>I（私）</th><td class="v">am</td></tr>
<tr><th>you（あなた）・we（私たち）・they（彼ら）<br><small>2人以上のときも</small></th><td class="v">are</td></tr>
<tr><th>he（彼）・she（彼女）・it（それ）<br><small>Tom・my mother など1人・1つのとき</small></th><td class="v">is</td></tr></table>'''
b += ex_block("例文まとめ", [
 ("You are a nurse.", "あなたは看護師です。", "ユー アー ア ナース"),
 ("He is in the park.", "彼は公園にいます。", "ヒー イズ イン ザ パーク"),
 ("She is from Korea.", "彼女は韓国の出身です。", "シー イズ フロム コリア"),
 ("It is a cat.", "それはねこです。", "イット イズ ア キャット"),
 ("We are friends.", "私たちは友だちです。", "ウィー アー フレンズ"),
 ("They are at home.", "彼らは家にいます。", "ゼイ アー アット ホーム"),
])
b += '<div class="try"><div class="tryt">すぐやってみよう</div>' + quiz(mini2, start=4, cls="sm") + '</div>'
pages.append(page(b, 2, "2　am / are / is"))

# 4 練習A
b = '<h2 class="pr">練習 A　4択問題</h2><p class="lead">正しいものを ア〜エ から1つ選んで、（　）に書きましょう。</p>' + check_row() + quiz(renA)
pages.append(page(b, 3, "練習A"))

# 5 否定・疑問
b = '<h2><span class="num">3</span>「〜ではない」は not をつける</h2>' + check_row()
b += point(["be動詞のうしろに <b>not</b>", "is not → <b>isn't</b>　are not → <b>aren't</b>　I am not → <b>I'm not</b>"])
b += ex_block("例文まとめ", [
 ("I am not a teacher.", "私は先生ではありません。", "アイ アム ノット ア ティーチャー"),
 ("He is not in the kitchen.", "彼は台所にいません。", "ヒー イズ ノット イン ザ キッチン"),
 ("They aren't from Japan.", "彼らは日本の出身ではありません。", "ゼイ アーント フロム ジャパン"),
])
b += '<h2><span class="num">4</span>「〜ですか？」は be動詞を前に出す</h2>'
b += point(["be動詞を <b>文のはじめ</b>に出して、最後に <b>？</b>", "答えは <b>Yes, 〜 am/are/is.</b>　<b>No, 〜 not.</b>"])
b += ex_block("例文まとめ", [
 ("Are you a student?", "あなたは学生ですか。", "アー ユー ア スチューデント"),
 ("― Yes, I am. / No, I'm not.", "はい、そうです。／いいえ、ちがいます。", "イエス アイ アム ／ ノー アイム ノット"),
 ("Is he at school?", "彼は学校にいますか。", "イズ ヒー アット スクール"),
 ("― Yes, he is. / No, he isn't.", "はい、います。／いいえ、いません。", "イエス ヒー イズ ／ ノー ヒー イズント"),
])
pages.append(page(b, 4, "3・4　not と ？"))

# 6 練習B
b = '<h2 class="pr">練習 B　4択問題</h2><p class="lead">正しいものを ア〜エ から1つ選んで、（　）に書きましょう。</p>' + check_row() + quiz(renB)
pages.append(page(b, 5, "練習B"))

# 7 まとめテスト
b = '<h2 class="pr">まとめテスト</h2><p class="lead">日本語に合う英文・英文に合う日本語を選びましょう。　<span class="score">　　／10</span></p>' + check_row() + quiz(test)
pages.append(page(b, 6, "まとめテスト"))

# 8 解答
def ans_list(name, items, start=1):
    rows = "".join(f'<tr><td class="an">{i}</td><td class="ak">{KANA[a]}</td><td class="ah">{E(h)}</td></tr>' for i, (_q, _o, a, h) in enumerate(items, start))
    return f'<div class="ablk"><div class="abt">{name}</div><table class="atab">{rows}</table></div>'
b = '<h2 class="pr">答えとひとことヒント</h2><div class="acols">'
b += ans_list("すぐやってみよう", mini1 + mini2) + ans_list("練習 A", renA)
b += ans_list("練習 B", renB) + ans_list("まとめテスト", test)
b += '</div><p class="lead end">まちがえた問題は、例文のページにもどって声に出して読みましょう。<br>まとめテストが8問以上できたら、第2章（一般動詞）へ進みましょう。</p>'
pages.append(page(b, 7, "答え"))

css = open(sys.argv[1], encoding="utf8").read()
out = f'<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>高認 中学英語やりなおし 第1章 be動詞</title><link rel="stylesheet" href="fonts/400.css"><link rel="stylesheet" href="fonts/700.css"><style>{css}</style></head><body>{"".join(pages)}</body></html>'
open(sys.argv[2], "w", encoding="utf8").write(out)
