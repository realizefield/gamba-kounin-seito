/*
 * GAMBA 高認 本科：合言葉の入口
 * ------------------------------------------------------------
 * ・本科のページを開いたとき、合言葉をまだ入れていないブラウザでは、
 *   ページを隠して「合言葉を入れてください」の画面を出します。
 * ・一度正しい合言葉を入れると、その合言葉の期限まで、同じブラウザでは聞かれません。
 * ・体験版の入口を開いたブラウザ（gamba_demo_start がある）では何もしません。
 *   （体験版の範囲は gamba-demo-guard.js が見張ります）
 * ・ACTIVE が false のあいだは、何もしません。
 *
 * 合言葉の決め方（先生の作業）
 *   1. 合言葉と期限を決めます（例：「みずぜんじ1月」を 2027-01-31 まで）。
 *   2. Claude に伝えると、PASSES に「合言葉の暗号（ハッシュ）」と期限を足します。
 *      合言葉そのものは、このファイルには書きません。
 *   3. 生徒さんには LINE で合言葉を伝えます。
 *
 * 注意：GitHub Pages は誰でも中身を読めるので、これは「鍵」ではなく「玄関の受付」です。
 *       URL を知っただけの人や、検索から来た人を止めるためのものです。
 * 2026-12-13 作成
 */
(function () {
  'use strict';
  if (window.__GAMBA_GATE__) return;
  window.__GAMBA_GATE__ = true;

  var ACTIVE = false;          // 合言葉が決まったら true にします
  var SALT = 'gamba-kounin-2026';
  var PASSES = [
    // { h: '合言葉のハッシュ', until: '2027-01-31' },
  ];
  var KEY = 'gamba_kounin_pass';
  var LINE = 'https://line.me/R/ti/p/@735itfta';

  if (!ACTIVE || !PASSES.length) return;
  // 生徒版の入口ページ（data-strict つきで読み込む）では、体験中のブラウザでも合言葉を聞きます
  var STRICT = !!(document.currentScript && document.currentScript.hasAttribute('data-strict'));
  try { if (!STRICT && parseInt(localStorage.getItem('gamba_demo_start'), 10)) return; } catch (e) {}

  function today() {
    var d = new Date(Date.now() + 9 * 3600 * 1000);   // 日本時間
    return d.toISOString().slice(0, 10);
  }
  function findPass(h) {
    for (var i = 0; i < PASSES.length; i++) {
      if (PASSES[i].h === h && today() <= PASSES[i].until) return PASSES[i];
    }
    return null;
  }
  function saved() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  var s = saved();
  if (s && s.h && findPass(s.h)) return;   // 期限内の合言葉が入っている

  // ここから下は、合言葉が必要なとき
  var hideCss = document.createElement('style');
  hideCss.textContent = 'body > *:not(#gamba-gate){display:none !important;}';
  (document.head || document.documentElement).appendChild(hideCss);

  function norm(v) {
    return String(v || '').normalize('NFKC').replace(/\s/g, '').toLowerCase();
  }
  function sha256(text) {
    var buf = new TextEncoder().encode(text);
    return crypto.subtle.digest('SHA-256', buf).then(function (d) {
      return Array.prototype.map.call(new Uint8Array(d), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    });
  }

  function build() {
    if (document.getElementById('gamba-gate')) return;
    var expired = !!(s && s.h);
    var box = document.createElement('div');
    box.id = 'gamba-gate';
    box.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:#f4f7fb;display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Hiragino Sans","Noto Sans JP",sans-serif;');
    box.innerHTML =
      '<div style="background:#fff;max-width:420px;width:100%;border-radius:16px;padding:28px 24px;box-shadow:0 6px 24px rgba(0,0,0,.08);text-align:center;color:#1f2937;">' +
        '<div style="font-size:13px;color:#2B5797;font-weight:700;letter-spacing:.1em;">GAMBA 高認 生徒版</div>' +
        '<h1 style="font-size:20px;margin:10px 0 12px;">合言葉を入れてください</h1>' +
        '<p style="font-size:14px;line-height:1.9;margin:0 0 16px;color:#4b5563;">' +
          (expired ? '合言葉の期限が切れました。<br>新しい合言葉を入れてください。' : 'このページは、江原予備校の生徒さん専用です。<br>LINEでお知らせした合言葉を入れてください。') +
        '</p>' +
        '<input id="gamba-gate-in" type="text" autocomplete="off" placeholder="合言葉" style="width:100%;box-sizing:border-box;font-size:17px;padding:12px 14px;border:2px solid #cbd5e1;border-radius:10px;outline:none;">' +
        '<button id="gamba-gate-btn" type="button" style="margin-top:12px;width:100%;font-size:16px;font-weight:700;padding:12px;border:none;border-radius:999px;background:#2B5797;color:#fff;cursor:pointer;">はじめる</button>' +
        '<p id="gamba-gate-err" style="display:none;font-size:13.5px;color:#b45309;margin:12px 0 0;line-height:1.8;"></p>' +
        '<p style="font-size:12.5px;color:#6b7280;margin:18px 0 0;line-height:1.8;">合言葉がわからないときは<br><a href="' + LINE + '" target="_blank" rel="noopener" style="color:#06a24a;font-weight:700;">LINEで野田先生に聞く</a></p>' +
      '</div>';
    document.body.appendChild(box);
    var input = document.getElementById('gamba-gate-in');
    var btn = document.getElementById('gamba-gate-btn');
    var err = document.getElementById('gamba-gate-err');
    function tryIt() {
      var v = norm(input.value);
      if (!v) return;
      btn.disabled = true;
      sha256(SALT + ':' + v).then(function (h) {
        btn.disabled = false;
        var p = findPass(h);
        if (p) {
          try { localStorage.setItem(KEY, JSON.stringify({ h: h, at: today() })); } catch (e) {}
          box.remove();
          hideCss.remove();
        } else {
          err.textContent = '合言葉がちがうようです。もう一度入れてみてください。';
          err.style.display = 'block';
          input.select();
        }
      });
    }
    btn.addEventListener('click', tryIt);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') tryIt(); });
    setTimeout(function () { input.focus(); }, 50);
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
