/* ============================================================
 * GAMBA 体験版：一覧ページ・後半の単元への出入りを止める番人
 * ------------------------------------------------------------
 * ・体験版の入口ページを開いたブラウザ（gamba_demo_start が残っている）だけで働きます。
 * ・本科の生徒さん（目印がないブラウザ）では、最初の1行で終了し、何も起きません。
 * ・止める対象：単元の一覧ページ、および体験の範囲より後ろの単元。
 *   → 体験版の入口ページ（該当の案内つき）へ戻します。
 * ・このファイルが読み込めない場合も、ページはこれまでどおり開きます。
 * 2026-09-30 作成
 * ============================================================ */
(function () {
  'use strict';
  if (window.__GAMBA_GUARD__) return;
  window.__GAMBA_GUARD__ = true;
  // 本科の合言葉の入口（gamba-gate.js）を読み込みます。合言葉が不要なときは、何もしません。
  try { if (!window.__GAMBA_GATE__) { var gs = document.createElement('script'); gs.src = 'https://realizefield.github.io/gamba-kounin-seito/gamba-gate.js'; (document.head || document.documentElement).appendChild(gs); } } catch (e) {}

  var DEMO = false;
  try { DEMO = !!parseInt(localStorage.getItem('gamba_demo_start'), 10); } catch (e) {}
  if (!DEMO) return;   // 本科の生徒さんは、ここで終了

  var ENTRANCE = 'https://realizefield.github.io/gamba-kounin-demo/gamba-kounin-demo.html?from=limit';

  // 体験期間（開いた日から7日）が過ぎたら、教材のページを開いても体験版の入口（終了のご案内）へ戻します
  var TRIAL_DAYS = 7;
  var START = 0;
  try { START = parseInt(localStorage.getItem('gamba_demo_start'), 10) || 0; } catch (e) {}
  var ON_ENTRANCE = location.pathname.indexOf('/gamba-kounin-demo/') === 0;
  if (START && !ON_ENTRANCE && Date.now() > START + TRIAL_DAYS * 24 * 60 * 60 * 1000) {
    location.replace('https://realizefield.github.io/gamba-kounin-demo/gamba-kounin-demo.html?from=expired');
    return;
  }
  var BLOCK = {"/kounin-seibutu/kyuban/index.html":1,"/kounin-seibutu/kyuban/bl06.html":1,"/kounin-seibutu/kyuban/bl06_check.html":1,"/kounin-seibutu/kyuban/bl06_drill.html":1,"/kounin-seibutu/kyuban/bl06_exam.html":1,"/kounin-seibutu/kyuban/bl09.html":1,"/kounin-seibutu/kyuban/bl09_check.html":1,"/kounin-seibutu/kyuban/bl09_drill.html":1,"/kounin-seibutu/kyuban/bl09_intro.html":1,"/kounin-seibutu/kyuban/bl10.html":1,"/kounin-seibutu/kyuban/bl10_check.html":1,"/kounin-seibutu/kyuban/bl10_drill.html":1,"/kounin-seibutu/kyuban/bl10_exam.html":1,"/kounin-seibutu/kyuban/bl10_figures.html":1,"/kounin-seibutu/kyuban/bl10_practice1.html":1,"/kounin-seibutu/kyuban/bl10_practice2.html":1,"/kounin-seibutu/kyuban/bl11.html":1,"/kounin-seibutu/kyuban/bl11_check.html":1,"/kounin-seibutu/kyuban/bl11_drill.html":1,"/kounin-seibutu/kyuban/bl11_exam.html":1,"/kounin-seibutu/kyuban/bl12.html":1,"/kounin-seibutu/kyuban/bl12_check.html":1,"/kounin-seibutu/kyuban/bl12_drill.html":1,"/kounin-seibutu/kyuban/bl12_exam.html":1,"/kounin-seibutu/kyuban/bl12_nephron.html":1,"/kounin-seibutu/kyuban/bl13.html":1,"/kounin-seibutu/kyuban/bl13_check.html":1,"/kounin-seibutu/kyuban/bl13_drill.html":1,"/kounin-seibutu/kyuban/bl13_exam.html":1,"/kounin-seibutu/kyuban/bl14.html":1,"/kounin-seibutu/kyuban/bl14_check.html":1,"/kounin-seibutu/kyuban/bl14_drill.html":1,"/kounin-seibutu/kyuban/bl14_exam.html":1,"/kounin-seibutu/kyuban/bl15.html":1,"/kounin-seibutu/kyuban/bl15_check.html":1,"/kounin-seibutu/kyuban/bl15_drill.html":1,"/kounin-seibutu/kyuban/bl15_exam.html":1,"/kounin-seibutu/kyuban/bl15a.html":1,"/kounin-seibutu/kyuban/bl15b.html":1,"/kounin-seibutu/kyuban/bl15c.html":1,"/kounin-seibutu/kyuban/bl15d.html":1,"/kounin-seibutu/kyuban/bl16.html":1,"/kounin-seibutu/kyuban/bl16_check.html":1,"/kounin-seibutu/kyuban/bl16_drill.html":1,"/kounin-seibutu/kyuban/bl16_exam.html":1,"/kounin-seibutu/kyuban/bl18.html":1,"/kounin-seibutu/kyuban/bl18_check.html":1,"/kounin-seibutu/kyuban/bl18_drill.html":1,"/kounin-seibutu/kyuban/bl18_exam.html":1,"/kounin-math1/kyuban/da01.html":1,"/kounin-math1/kyuban/da02.html":1,"/kounin-math1/kyuban/da03.html":1,"/kounin-math1/kyuban/da04.html":1,"/kounin-math1/kyuban/ef_units_table.html":1,"/kounin-math1/kyuban/qu04/check.html":1,"/kounin-math1/kyuban/qu04/drill.html":1,"/kounin-math1/kyuban/qu04/intro.html":1,"/kounin-math1/kyuban/qu06/qu06_check.html":1,"/kounin-math1/kyuban/qu06/qu06_drill.html":1,"/kounin-math1/kyuban/qu06/qu06_example.html":1,"/kounin-math1/kyuban/qu06/qu06_intro.html":1,"/kounin-math1/kyuban/qu06/check.html":1,"/kounin-math1/kyuban/qu06/drill.html":1,"/kounin-math1/kyuban/qu06/example.html":1,"/kounin-math1/kyuban/qu06/intro.html":1,"/kounin-math1/kyuban/qu07/qu07_check.html":1,"/kounin-math1/kyuban/qu07/check.html":1,"/kounin-math1/kyuban/qu07/drill - コピー.html":1,"/kounin-math1/kyuban/qu07/drill - 繧ｳ繝斐・.html":1,"/kounin-math1/kyuban/qu07/drill.html":1,"/kounin-math1/kyuban/qu07/example - コピー.html":1,"/kounin-math1/kyuban/qu07/example - 繧ｳ繝斐・.html":1,"/kounin-math1/kyuban/qu07/example.html":1,"/kounin-math1/kyuban/qu07/intro - コピー.html":1,"/kounin-math1/kyuban/qu07/intro - 繧ｳ繝斐・.html":1,"/kounin-math1/kyuban/qu07/intro.html":1,"/kounin-math1/kyuban/qu08/check.html":1,"/kounin-math1/kyuban/qu08/drill.html":1,"/kounin-math1/kyuban/qu08/example.html":1,"/kounin-math1/kyuban/qu08/intro.html":1,"/kounin-math1/kyuban/qu09/check.html":1,"/kounin-math1/kyuban/qu09/drill.html":1,"/kounin-math1/kyuban/qu09/example.html":1,"/kounin-math1/kyuban/qu09/intro.html":1,"/kounin-math1/kyuban/tr01.html":1,"/kounin-math1/kyuban/tr02.html":1,"/kounin-math1/kyuban/tr03.html":1,"/kounin-math1/kyuban/tr04.html":1,"/kounin-math1/kyuban/tr04_2.html":1,"/kounin-math1/kyuban/tr05.html":1,"/kounin-math1/kyuban/tr06.html":1,"/kounin-math1/kyuban/tr07.html":1,"/kounin-math1/kyuban/tr08.html":1,"/kounin-math1/kyuban/tr09.html":1,"/kounin-math1/kyuban/tr10.html":1,"/kounin-math1/kyuban/ef_index.html":1,"/kounin-math1/kyuban/kounin_math_index.html":1,"/rekishisougou/kyuban/v1/index.html":1,"/rekishisougou/kyuban/v1/kindai14.html":1,"/rekishisougou/kyuban/v1/kindai15.html":1,"/rekishisougou/kyuban/v1/kindai16.html":1,"/rekishisougou/kyuban/v1/kindai17.html":1,"/rekishisougou/kyuban/v1/kindai18.html":1,"/rekishisougou/kyuban/v1/kindai19.html":1,"/rekishisougou/kyuban/v1/kindai20.html":1,"/rekishisougou/kyuban/v1/kindai21.html":1,"/rekishisougou/kyuban/v1/kindai22.html":1,"/rekishisougou/kyuban/v1/kindai23.html":1,"/rekishisougou/kyuban/v1/kindai24.html":1,"/rekishisougou/kyuban/v1/kindai25.html":1,"/rekishisougou/kyuban/v1/kindai26.html":1,"/rekishisougou/kyuban/index.html":1,"/rekishisougou/kyuban/kindai14.html":1,"/rekishisougou/kyuban/kindai14_quiz.html":1,"/rekishisougou/kyuban/kindai14_test.html":1,"/rekishisougou/kyuban/kindai15.html":1,"/rekishisougou/kyuban/kindai15_quiz.html":1,"/rekishisougou/kyuban/kindai15_test.html":1,"/rekishisougou/kyuban/kindai16.html":1,"/rekishisougou/kyuban/kindai16_quiz.html":1,"/rekishisougou/kyuban/kindai16_test.html":1,"/rekishisougou/kyuban/kindai17.html":1,"/rekishisougou/kyuban/kindai17_quiz.html":1,"/rekishisougou/kyuban/kindai17_test.html":1,"/rekishisougou/kyuban/kindai18.html":1,"/rekishisougou/kyuban/kindai18_quiz.html":1,"/rekishisougou/kyuban/kindai18_test.html":1,"/rekishisougou/kyuban/kindai19.html":1,"/rekishisougou/kyuban/kindai19_quiz.html":1,"/rekishisougou/kyuban/kindai19_test.html":1,"/rekishisougou/kyuban/kindai20.html":1,"/rekishisougou/kyuban/kindai20_quiz.html":1,"/rekishisougou/kyuban/kindai20_test.html":1,"/rekishisougou/kyuban/kindai21.html":1,"/rekishisougou/kyuban/kindai21_quiz.html":1,"/rekishisougou/kyuban/kindai21_test.html":1,"/rekishisougou/kyuban/kindai22.html":1,"/rekishisougou/kyuban/kindai22_quiz.html":1,"/rekishisougou/kyuban/kindai22_test.html":1,"/rekishisougou/kyuban/kindai23.html":1,"/rekishisougou/kyuban/kindai23_quiz.html":1,"/rekishisougou/kyuban/kindai23_test.html":1,"/rekishisougou/kyuban/kindai24.html":1,"/rekishisougou/kyuban/kindai24_quiz.html":1,"/rekishisougou/kyuban/kindai24_test.html":1,"/rekishisougou/kyuban/kindai25.html":1,"/rekishisougou/kyuban/kindai25_quiz.html":1,"/rekishisougou/kyuban/kindai25_test.html":1,"/rekishisougou/kyuban/kindai26.html":1,"/rekishisougou/kyuban/kindai26_quiz.html":1,"/rekishisougou/kyuban/kindai26_test.html":1,"/rekishisougou/kyuban/v1/kindai14_quiz.html":1,"/rekishisougou/kyuban/v1/kindai14_test.html":1,"/rekishisougou/kyuban/v1/kindai15_quiz.html":1,"/rekishisougou/kyuban/v1/kindai15_test.html":1,"/rekishisougou/kyuban/v1/kindai16_quiz.html":1,"/rekishisougou/kyuban/v1/kindai16_test.html":1,"/rekishisougou/kyuban/v1/kindai17_quiz.html":1,"/rekishisougou/kyuban/v1/kindai17_test.html":1,"/rekishisougou/kyuban/v1/kindai18_quiz.html":1,"/rekishisougou/kyuban/v1/kindai18_test.html":1,"/rekishisougou/kyuban/v1/kindai19_quiz.html":1,"/rekishisougou/kyuban/v1/kindai19_test.html":1,"/rekishisougou/kyuban/v1/kindai20_quiz.html":1,"/rekishisougou/kyuban/v1/kindai20_test.html":1,"/rekishisougou/kyuban/v1/kindai21_quiz.html":1,"/rekishisougou/kyuban/v1/kindai21_test.html":1,"/rekishisougou/kyuban/v1/kindai22_quiz.html":1,"/rekishisougou/kyuban/v1/kindai22_test.html":1,"/rekishisougou/kyuban/v1/kindai23_quiz.html":1,"/rekishisougou/kyuban/v1/kindai23_test.html":1,"/rekishisougou/kyuban/v1/kindai24_quiz.html":1,"/rekishisougou/kyuban/v1/kindai24_test.html":1,"/rekishisougou/kyuban/v1/kindai25_quiz.html":1,"/rekishisougou/kyuban/v1/kindai25_test.html":1,"/rekishisougou/kyuban/v1/kindai26_quiz.html":1,"/rekishisougou/kyuban/v1/kindai26_test.html":1,"/j-engglish-word/index.html":1,"/j-engglish-word/js_adj01.html":1,"/j-engglish-word/js_adj02.html":1,"/j-engglish-word/js_adj03.html":1,"/j-engglish-word/js_adj04.html":1,"/j-engglish-word/js_adj05.html":1,"/j-engglish-word/js_adj06.html":1,"/j-engglish-word/js_adj07.html":1,"/j-engglish-word/js_adj08.html":1,"/j-engglish-word/js_adj09.html":1,"/j-engglish-word/js_adj10.html":1,"/j-engglish-word/js_adj11.html":1,"/j-engglish-word/js_adj12.html":1,"/j-engglish-word/js_adj13.html":1,"/j-engglish-word/js_adj14.html":1,"/j-engglish-word/js_adv01.html":1,"/j-engglish-word/js_adv02.html":1,"/j-engglish-word/js_adv03.html":1,"/j-engglish-word/js_adv04.html":1,"/j-engglish-word/js_adv05.html":1,"/j-engglish-word/js_adv06.html":1,"/j-engglish-word/js_adv07.html":1,"/j-engglish-word/js_adv08.html":1,"/j-engglish-word/js_adv09.html":1,"/j-engglish-word/js_cmp01.html":1,"/j-engglish-word/js_cmp02.html":1,"/j-engglish-word/js_cmp03.html":1,"/j-engglish-word/js_cmp04.html":1,"/j-engglish-word/js_cmp05.html":1,"/j-engglish-word/js_conj01.html":1,"/j-engglish-word/js_conj02.html":1,"/j-engglish-word/js_conj03.html":1,"/j-engglish-word/js_irv01.html":1,"/j-engglish-word/js_irv02.html":1,"/j-engglish-word/js_irv03.html":1,"/j-engglish-word/js_irv04.html":1,"/j-engglish-word/js_irv05.html":1,"/j-engglish-word/js_irv06.html":1,"/j-engglish-word/js_irv07.html":1,"/j-engglish-word/js_irv08.html":1,"/j-engglish-word/js_irv09.html":1,"/j-engglish-word/js_pro01.html":1,"/j-engglish-word/js_pro02.html":1,"/j-engglish-word/js_pro03.html":1,"/j-engglish-word/js_pro04.html":1,"/j-engglish-word/js_pro05.html":1,"/j-engglish-word/js_pro06.html":1,"/j-engglish-word/js_qw01.html":1,"/j-engglish-word/js_qw02.html":1,"/j-engglish-word/js_qw03.html":1,"/j-engglish-word/js_rv01.html":1,"/j-engglish-word/js_rv02.html":1,"/j-engglish-word/js_rv03.html":1,"/j-engglish-word/js_rv04.html":1,"/j-engglish-word/js_rv05.html":1,"/j-engglish-word/js_rv06.html":1,"/j-engglish-word/js_rv07.html":1,"/j-engglish-word/js_rv08.html":1,"/j-engglish-word/js_rv09.html":1,"/j-engglish-word/js_rv10.html":1,"/j-english/ea21.html":1,"/j-english/ea22.html":1,"/j-english/ea23.html":1,"/j-english/ea24.html":1,"/j-english/ea25.html":1,"/j-english/ea26.html":1,"/j-english/ea27.html":1,"/j-english/ea28.html":1,"/j-english/ea29.html":1,"/j-english/ea30.html":1,"/j-english/ea31.html":1,"/j-english/ea32.html":1,"/j-english/ea33.html":1,"/j-english/ea34.html":1,"/j-english/ea35.html":1,"/j-english/ea36.html":1,"/j-english/ea37.html":1,"/j-english/ea38.html":1,"/j-english/ea39.html":1,"/j-english/index.html":1,"/j-math/ef01/intro.html":1,"/j-math/ef02/intro_a.html":1,"/j-math/ef03/intro.html":1,"/j-math/ef04-1/ef04-1_intro.html":1,"/j-math/ef04-2/ef04-2_intro.html":1,"/j-math/ef05/intro.html":1,"/j-math/ef06-1/ef06-1_intro.html":1,"/j-math/ef06-2/ef06-2_intro.html":1,"/j-math/ef06-3/ef06-3_intro.html":1,"/j-math/ef07/intro.html":1,"/j-math/ef08/intro.html":1,"/j-math/ef09/intro.html":1,"/j-math/gamba_kounin_kiso.html":1,"/j-math/index.html":1,"/j-math/md06/intro.html":1,"/j-math/md07/intro.html":1,"/j-math/md08/intro.html":1,"/j-math/mf01/intro.html":1,"/j-math/mf02/intro.html":1,"/j-math/mf03/intro.html":1,"/j-math/mf04/intro.html":1,"/j-math/mf05/intro.html":1,"/j-math/qe01/intro.html":1,"/j-math/qe02/intro.html":1,"/j-math/qe03/intro.html":1,"/j-math/qe04/intro.html":1,"/j-math/qe05/intro.html":1,"/j-math/qe06/intro.html":1,"/j-math/sq01/intro.html":1,"/j-math/sq02/intro.html":1,"/j-math/sq03/intro.html":1,"/j-math/sq04/intro.html":1,"/j-math/sq05/intro.html":1,"/j-math/sq06/intro.html":1,"/j-math/sq07/intro.html":1,"/j-math/sq08/intro.html":1,"/japanese/kaiwa_hyojun_01.html":1,"/japanese/kaiwa_hyojun_02.html":1,"/japanese/kaiwa_hyojun_03.html":1,"/japanese/kaiwa_jissen_01.html":1,"/japanese/kaiwa_jissen_02.html":1,"/japanese/kaiwa_kiso_01.html":1,"/japanese/kaiwa_kiso_02.html":1,"/japanese/kaiwa_kiso_03.html":1,"/japanese/kaiwa_nyumon_01.html":1,"/japanese/kaiwa_nyumon_02.html":1,"/japanese/kaiwa_nyumon_03.html":1,"/japanese/kanbun_r5_2.html":1,"/japanese/kanbun_r6_2.html":1,"/japanese/kanbun_r7_1.html":1,"/japanese/kanbun_r7_2.html":1,"/japanese/yondeikou_index.html":1,"/koukyou/c02_ch4_l1.html":1,"/koukyou/c02_g5_l1.html":1,"/koukyou/c02_g5_l2.html":1,"/koukyou/c02_g5_l3.html":1,"/koukyou/c02_g5_l4.html":1,"/koukyou/c02_g6_l1.html":1,"/koukyou/c02_g6_l2.html":1,"/koukyou/c02_g6_l3.html":1,"/koukyou/c02_g6_l4.html":1,"/koukyou/c02_g7_l1.html":1,"/koukyou/c02_g7_l2.html":1,"/koukyou/c02_g8_l1.html":1,"/koukyou/c02_g8_l2.html":1,"/koukyou/c02_g8_l3.html":1,"/koukyou/c02_index.html":1,"/kounin-chiri/kouninchiri-index.html":1,"/kounin-chiri/worldall1.html":1,"/kounin-chiri/worldall2.html":1,"/kounin-chiri/worldall3.html":1,"/kounin-chiri/worldall4.html":1,"/kounin-joho/index.html":1,"/kounin-joho/kouninjoho4.html":1,"/kounin-joho/kouninjoho5.html":1,"/kounin-joho/kouninjoho6.html":1,"/kounin-kagaku/index.html":1,"/kounin-kagaku/sc12_intro.html":1,"/kounin-kagaku/sc13_intro.html":1,"/kounin-kagaku/sc14_intro.html":1,"/kounin-kagaku/sc15.html":1,"/kounin-kagaku/sc16_intro.html":1,"/kounin-kagaku/sc17_intro.html":1,"/kounin-kagaku/sc18_intro.html":1,"/kounin-kagaku/sc19_intro.html":1,"/kounin-math1/da01.html":1,"/kounin-math1/da02.html":1,"/kounin-math1/da03.html":1,"/kounin-math1/da04.html":1,"/kounin-math1/kounin_math_index.html":1,"/kounin-math1/qu06/intro.html":1,"/kounin-math1/qu07/intro.html":1,"/kounin-math1/qu08/intro.html":1,"/kounin-math1/qu09/intro.html":1,"/kounin-math1/tr01.html":1,"/kounin-math1/tr02.html":1,"/kounin-math1/tr03.html":1,"/kounin-math1/tr04.html":1,"/kounin-math1/tr05.html":1,"/kounin-math1/tr06.html":1,"/kounin-math1/tr07.html":1,"/kounin-math1/tr08.html":1,"/kounin-math1/tr09.html":1,"/kounin-math1/tr10.html":1,"/kounin-seibutu/bl06.html":1,"/kounin-seibutu/bl09_intro.html":1,"/kounin-seibutu/bl10.html":1,"/kounin-seibutu/bl11.html":1,"/kounin-seibutu/bl12.html":1,"/kounin-seibutu/bl13.html":1,"/kounin-seibutu/bl14.html":1,"/kounin-seibutu/bl15.html":1,"/kounin-seibutu/bl16.html":1,"/kounin-seibutu/bl18.html":1,"/kounin-seibutu/index.html":1,"/kounin_eng_grammer/kounineng-index.html":1,"/kounin_eng_grammer/kounineng10.html":1,"/kounin_eng_grammer/kounineng11.html":1,"/kounin_eng_grammer/kounineng7.html":1,"/kounin_eng_grammer/kounineng8.html":1,"/kounin_eng_grammer/kounineng9.html":1,"/kounin_english_word/hs_1101.html":1,"/kounin_english_word/hs_1201.html":1,"/kounin_english_word/hs_1301.html":1,"/kounin_english_word/hs_1401.html":1,"/kounin_english_word/hs_1501.html":1,"/kounin_english_word/hs_1601.html":1,"/kounin_english_word/hs_1701.html":1,"/kounin_english_word/hs_1801.html":1,"/kounin_english_word/hs_1901.html":1,"/kounin_english_word/hs_2001.html":1,"/kounin_english_word/hs_index.html":1,"/rekishisougou/index.html":1,"/rekishisougou/kindai14.html":1,"/rekishisougou/kindai15.html":1,"/rekishisougou/kindai16.html":1,"/rekishisougou/kindai17.html":1,"/rekishisougou/kindai18.html":1,"/rekishisougou/kindai19.html":1,"/rekishisougou/kindai20.html":1,"/rekishisougou/kindai21.html":1,"/rekishisougou/kindai22.html":1,"/rekishisougou/kindai23.html":1,"/rekishisougou/kindai24.html":1,"/rekishisougou/kindai25.html":1,"/rekishisougou/kindai26.html":1,"/rekishisougou/v2_zu/index.html":1,"/rekishisougou/v2_zu/kindai14.html":1,"/rekishisougou/v2_zu/kindai14_quiz.html":1,"/rekishisougou/v2_zu/kindai14_test.html":1,"/rekishisougou/v2_zu/kindai15.html":1,"/rekishisougou/v2_zu/kindai15_quiz.html":1,"/rekishisougou/v2_zu/kindai15_test.html":1,"/rekishisougou/v2_zu/kindai16.html":1,"/rekishisougou/v2_zu/kindai16_quiz.html":1,"/rekishisougou/v2_zu/kindai16_test.html":1,"/rekishisougou/v2_zu/kindai17.html":1,"/rekishisougou/v2_zu/kindai17_quiz.html":1,"/rekishisougou/v2_zu/kindai17_test.html":1,"/rekishisougou/v2_zu/kindai18.html":1,"/rekishisougou/v2_zu/kindai18_quiz.html":1,"/rekishisougou/v2_zu/kindai18_test.html":1,"/rekishisougou/v2_zu/kindai19.html":1,"/rekishisougou/v2_zu/kindai19_quiz.html":1,"/rekishisougou/v2_zu/kindai19_test.html":1,"/rekishisougou/v2_zu/kindai20.html":1,"/rekishisougou/v2_zu/kindai20_quiz.html":1,"/rekishisougou/v2_zu/kindai20_test.html":1,"/rekishisougou/v2_zu/kindai21.html":1,"/rekishisougou/v2_zu/kindai21_quiz.html":1,"/rekishisougou/v2_zu/kindai21_test.html":1,"/rekishisougou/v2_zu/kindai22.html":1,"/rekishisougou/v2_zu/kindai22_quiz.html":1,"/rekishisougou/v2_zu/kindai22_test.html":1,"/rekishisougou/v2_zu/kindai23.html":1,"/rekishisougou/v2_zu/kindai23_quiz.html":1,"/rekishisougou/v2_zu/kindai23_test.html":1,"/rekishisougou/v2_zu/kindai24.html":1,"/rekishisougou/v2_zu/kindai24_quiz.html":1,"/rekishisougou/v2_zu/kindai24_test.html":1,"/rekishisougou/v2_zu/kindai25.html":1,"/rekishisougou/v2_zu/kindai25_quiz.html":1,"/rekishisougou/v2_zu/kindai25_test.html":1,"/rekishisougou/v2_zu/kindai26.html":1,"/rekishisougou/v2_zu/kindai26_quiz.html":1,"/rekishisougou/v2_zu/kindai26_test.html":1,"/kouni-eng-kakomon/kounin_eng_index.html":1,"/kouni-eng-kakomon/kounin_eng_q4.html":1,"/kouni-eng-kakomon/kounin_eng_q5.html":1,"/kouni-eng-kakomon/kounin_eng_q6.html":1,"/kouni-eng-kakomon/gamba_eng_q4.html":1,"/kouni-eng-kakomon/gamba_eng_q5.html":1,"/kouni-eng-kakomon/gamba_eng_q6.html":1,"/seibutu/1-0_busshitsu.html":1,"/seibutu/1-1_saibou-kouzou.html":1,"/seibutu/1-2_saibou-kokkaku.html":1,"/seibutu/1-3_saibou-maku.html":1,"/seibutu/1-4_maku-hataraki.html":1,"/seibutu/1-5_tanpakushitsu.html":1,"/seibutu/1-6_meneki.html":1,"/seibutu/1-7_kouso.html":1,"/seibutu/10-1_bunrui.html":1,"/seibutu/10-2_3domain.html":1,"/seibutu/10-3_genseiseibutsu-kinrui.html":1,"/seibutu/10-4_shokubutsu-keitou.html":1,"/seibutu/10-5_doubutsu-keitou.html":1,"/seibutu/2-0_akasheet-matome.html":1,"/seibutu/2-0_nyushi-ruidai.html":1,"/seibutu/2-1_taisha-atp.html":1,"/seibutu/2-2_kokyu.html":1,"/seibutu/2-3_hakkou.html":1,"/seibutu/2-4_kougousei.html":1,"/seibutu/2-5_kagakugousei-chisso.html":1,"/seibutu/3-0_akasheet-matome.html":1,"/seibutu/3-0_nyushi-ruidai.html":1,"/seibutu/3-1_dna-fukusei.html":1,"/seibutu/3-2_tensha-honyaku.html":1,"/seibutu/3-3_totsuzen-hen-i.html":1,"/seibutu/3-4_hatsugen-chousetsu.html":1,"/seibutu/3-5_biotech.html":1,"/seibutu/4-0_akasheet-matome.html":1,"/seibutu/4-0_nyushi-ruidai.html":1,"/seibutu/4-1_senshokutai-idenshi.html":1,"/seibutu/4-2_gensuu-bunretsu.html":1,"/seibutu/4-3_idenshi-kumiawase.html":1,"/seibutu/4-4_iroiro-iden.html":1,"/seibutu/1-0_akasheet-matome.html":1,"/seibutu/1-0_nyushi-ruidai.html":1,"/seibutu/5-0_akasheet-matome.html":1,"/seibutu/5-0_nyushi-ruidai.html":1,"/seibutu/6-0_akasheet-matome.html":1,"/seibutu/6-0_nyushi-ruidai.html":1,"/seibutu/7-0_akasheet-matome.html":1,"/seibutu/7-0_nyushi-ruidai.html":1,"/seibutu/8-0_akasheet-matome.html":1,"/seibutu/8-0_nyushi-ruidai.html":1,"/seibutu/9-0_akasheet-matome.html":1,"/seibutu/9-0_nyushi-ruidai.html":1,"/seibutu/10-0_akasheet-matome.html":1,"/seibutu/10-0_nyushi-ruidai.html":1,"/seibutu/5-1_haigushi-jusei.html":1,"/seibutu/5-2_shoki-hassei.html":1,"/seibutu/5-3_yudou-keiseitai.html":1,"/seibutu/5-4_keitai-keisei.html":1,"/seibutu/5-5_shokubutsu-hassei.html":1,"/seibutu/6-1_neuron.html":1,"/seibutu/6-2_juyouki.html":1,"/seibutu/6-3_shinkeikei.html":1,"/seibutu/6-4_kinniku.html":1,"/seibutu/6-5_koudou.html":1,"/seibutu/7-1_kankyou-outou.html":1,"/seibutu/7-2_hatsuga.html":1,"/seibutu/7-3_seichou.html":1,"/seibutu/7-4_kaga-keisei.html":1,"/seibutu/7-5_stress-outou.html":1,"/seibutu/8-1_kotaigun.html":1,"/seibutu/8-2_kotaigun-kankei.html":1,"/seibutu/8-3_seibutsu-gunshuu.html":1,"/seibutu/8-4_busshitsu-seisan.html":1,"/seibutu/8-5_tayousei-hozen.html":1,"/seibutu/9-1_seimei-kigen.html":1,"/seibutu/9-2_chishitsu-jidai.html":1,"/seibutu/9-3_jinrui.html":1,"/seibutu/9-4_idenshi-hindo.html":1,"/seibutu/9-5_shinka-shikumi.html":1,"/seibutu/k3-1_taieki-junkan.html":1,"/seibutu/k3-2_kanzou-jinzou.html":1,"/seibutu/k3-3_jiritsu-shinkei.html":1,"/seibutu/k3-4_hormone.html":1,"/seibutu/k3-5_kettou-taion.html":1,"/seibutu/k3-6_meneki.html":1,"/seibutu/k4-1_shokusei-seni.html":1,"/seibutu/k4-2_biome.html":1,"/seibutu/k4-3_seitaikei.html":1,"/seibutu/k4-4_hozen.html":1,"/seibutu/k3-7_keisan-graph.html":1,"/seibutu/k3-8_hormone-shikumi.html":1,"/seibutu/k3-9_meneki-jikken.html":1,"/seibutu/5-6_hassei-jikken.html":1,"/seibutu/6-6_shinkei-jikken.html":1,"/seibutu/6-7_kinniku-koudou-jikken.html":1,"/seibutu/7-6_hormone-jikken.html":1,"/seibutu/4-5_iden-keisan.html":1,"/seibutu/5-7_ishoku-chimera.html":1,"/seibutu/5-8_shokubutsu-jikken.html":1,"/seibutu/6-8_kankaku-hansha-jikken.html":1,"/seibutu/7-7_auxin-kikou-jikken.html":1,"/seibutu/k3-0_akasheet-matome.html":1,"/seibutu/k4-0_akasheet-matome.html":1,"/seibutu/index.html":1,"/seibutu/1-8_saibou-jikken.html":1,"/seibutu/2-6_taisha-jikken.html":1,"/seibutu/3-6_idenshi-jikken.html":1,"/seibutu/8-6_kotaigun-jikken.html":1,"/seibutu/8-7_seitaikei-jikken.html":1,"/seibutu/9-6_shinka-jikken.html":1,"/seibutu/10-6_keitou-jikken.html":1,"/seibutu/11-0_sougou-mondai.html":1,"/seibutu/k3-0_nyushi-ruidai.html":1,"/seibutu/k4-0_nyushi-ruidai.html":1};

  function key(path) {
    try { path = decodeURIComponent(path); } catch (e) {}
    if (path.charAt(path.length - 1) === '/') path += 'index.html';
    return path.toLowerCase();
  }
  // 1ページに全単元が入っている教材（URLの終わりの #u番号 や #m番号 で単元が決まる）は、体験できる最後の単元番号で止めます
  var LIMIT = {"/rekishisougou/h-rekishi-sougou/h-rekishi-sougou.html":13,"/kounin-math1/nagare/index.html":14};
  function blocked(u) {
    if (u.origin !== location.origin) return false;
    var k = key(u.pathname);
    if (BLOCK[k] === 1) return true;
    var pdf = k.match(/^\/kounin-math1\/pdf\/m(\d+)-/);   // 数学のプリントも、体験の範囲だけ
    if (pdf) return +pdf[1] > LIMIT['/kounin-math1/nagare/index.html'];
    var m = LIMIT[k] && (u.hash || '').match(/^#[um](\d+)/i);
    return !!m && +m[1] > LIMIT[k];
  }

  // 1) 止める対象のページを直接開いたとき
  if (blocked(location)) { location.replace(ENTRANCE); return; }
  if (LIMIT[key(location.pathname)]) {
    // ページの中で単元を切りかえたとき（# だけが変わる）も止めます
    var check = function () { if (blocked(location)) location.replace(ENTRANCE); };
    var rs = history.replaceState;
    history.replaceState = function () { rs.apply(history, arguments); check(); };
    window.addEventListener('hashchange', check);
  }

  // 3日目・7日目（最終日）のごあいさつ：その日に最初に開いたページで1回だけ出します
  (function () {
    if (!START) return;
    var day = Math.floor((Date.now() - START) / (24 * 60 * 60 * 1000)) + 1;
    var stage = day > TRIAL_DAYS ? 0 : (day === TRIAL_DAYS ? 7 : (day >= 3 ? 3 : 1));
    if (!stage) return;
    var flag = 'gamba_demo_msg' + stage;
    try { if (localStorage.getItem(flag)) return; } catch (e) { return; }
    var APPLY = 'https://kouninbegin.com/#apply';
    var LINE = 'https://line.me/R/ti/p/@735itfta';
    var TEL = 'tel:0963826761';
    var FEEDBACK = 'https://realizefield.github.io/gamba-kounin-demo/gamba-kounin-demo.html#feedback';
    var title, body;
    if (stage === 1) {
      title = 'ようこそ、GAMBAの7日間無料体験へ。';
      body = '<p>お申し込みいただき、ありがとうございます。今日から7日間、高卒認定試験の受験科目の教材を、それぞれ前半ぶんお試しいただけます。</p>' +
             '<p style="font-weight:700;margin:12px 0 4px;">使い方</p>' +
             '<ul style="margin:0;padding-left:1.2em;">' +
             '<li>下の科目をタップして、「▶ ここから始める」を押してください。</li>' +
             '<li>単元は「解説 → 練習 → 確認」の順に進みます。気になる科目から、好きな順番でどうぞ。</li>' +
             '<li>わからないところは、画面の右下のボタンからAIに質問できます（体験中は合計5回まで）。</li>' +
             '<li>進み具合は、このブラウザに記録されます。続けるときは、同じスマホ・パソコンの同じブラウザで開いてください。</li>' +
             '</ul>' +
             '<p style="margin-top:12px;">困ったことがあれば、LINEかお電話（096-382-6761）で、いつでもご相談ください。</p>';
    } else if (stage === 3) {
      title = '体験3日目です。お試しいただいて、いかがですか。';
      body = '<p>GAMBAをお使いいただき、ありがとうございます。「ここがわかりにくい」「こんな教材がほしい」など、ご意見をいただければ、できるだけ早く改善して、使いやすくしていきます。</p>' +
             '<p>使ってみたいと思われた方は、こちらからお申し込みください。</p>' +
             '<p>もう少し話を聞きたい方は、LINEでお気軽にお問い合わせください。お電話（096-382-6761）でもかまいません。</p>';
    } else {
      title = '体験は、今日が最終日です。';
      body = '<p>7日間、GAMBAをお試しいただき、ありがとうございます。今日を過ぎると、体験版は開けなくなります。</p>' +
             '<p>続けてみたいと思われた方は、今日のうちにお申し込みいただければ、続きの単元からそのまま学習を続けられます。これまでの進み具合の記録も残ります。</p>' +
             '<p>料金のこと、続けられるかどうか、どの科目から始めるかなど、迷っていることがあれば、LINEかお電話で、野田が直接お答えします。申し込む前のご相談だけでも大歓迎です。</p>';
    }
    function btn(href, label, bg, fg, blank) {
      return '<a href="' + href + '"' + (blank ? ' target="_blank" rel="noopener"' : '') +
        ' style="display:block;text-align:center;text-decoration:none;font-weight:700;font-size:15px;padding:12px;border-radius:999px;margin-top:8px;background:' + bg + ';color:' + fg + ';">' + label + '</a>';
    }
    function show() {
      if (document.getElementById('gamba-demo-msg')) return;
      try { localStorage.setItem(flag, String(Date.now())); } catch (e) {}
      var wrap = document.createElement('div');
      wrap.id = 'gamba-demo-msg';
      wrap.setAttribute('style', 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Hiragino Sans","Noto Sans JP",sans-serif;');
      wrap.innerHTML =
        '<div role="dialog" aria-modal="true" style="background:#fff;max-width:440px;width:100%;max-height:calc(100vh - 32px);overflow:auto;border-radius:16px;padding:22px 20px 16px;color:#1f2937;box-shadow:0 10px 30px rgba(0,0,0,.2);">' +
          '<div style="font-size:12px;color:#2B5797;font-weight:700;letter-spacing:.08em;">GAMBA 7日間無料体験</div>' +
          '<h2 style="font-size:18px;line-height:1.6;margin:6px 0 10px;">' + title + '</h2>' +
          '<div style="font-size:14.5px;line-height:1.9;">' + body + '</div>' +
          (stage === 1 ? '<button type="button" class="gamba-demo-msg-x" style="display:block;width:100%;margin-top:12px;font-weight:700;font-size:15px;padding:12px;border:none;border-radius:999px;background:#2B5797;color:#fff;cursor:pointer;">はじめる</button>' + btn(LINE, '💬 LINEで相談する', '#06c755', '#fff', true)
           : btn(APPLY, '本科に申し込む', '#ff8f00', '#fff', true) +
             btn(LINE, '💬 LINEで相談する', '#06c755', '#fff', true) +
             btn(TEL, '📞 電話する（096-382-6761）', '#e8f1ff', '#123a73', false)) +
          (stage === 3 ? btn(FEEDBACK, '✏️ ご意見を書く', '#f1f5f9', '#334155', false) : '') +
          (stage === 1 ? '' : '<button type="button" id="gamba-demo-msg-close" style="display:block;width:100%;margin-top:10px;padding:10px;border:none;background:none;color:#64748b;font-size:14px;cursor:pointer;">閉じる</button>') +
        '</div>';
      document.body.appendChild(wrap);
      function close() { wrap.remove(); }
      var xs = wrap.querySelectorAll('#gamba-demo-msg-close, .gamba-demo-msg-x');
      for (var i = 0; i < xs.length; i++) xs[i].addEventListener('click', close);
      wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
      var fb = wrap.querySelector('a[href="' + FEEDBACK + '"]');
      if (fb && ON_ENTRANCE) {
        fb.addEventListener('click', function (e) { e.preventDefault(); close(); var t = document.getElementById('feedback'); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
      }
    }
    if (document.body) setTimeout(show, 800);
    else document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 800); });
  })();

  // 2) 止める対象へ進むボタン・リンクを押したとき
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el = t && t.closest ? t.closest('a[href],[onclick]') : null;
    if (!el) return;
    var h = null;
    if (el.tagName === 'A' && el.getAttribute('href')) {
      h = el.getAttribute('href');
    } else {
      var m = (el.getAttribute('onclick') || '').match(/location(?:\.href)?\s*=\s*['"]([^'"]+)['"]/);
      if (m) h = m[1];
    }
    if (!h || /^(#|javascript:|mailto:|tel:)/i.test(h)) return;
    var u;
    try { u = new URL(h, location.href); } catch (e) { return; }
    if (blocked(u)) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      location.href = ENTRANCE;
    }
  }, true);
})();
