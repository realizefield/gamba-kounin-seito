// 使い方: node engine/render.js out/xxx.print.html out/xxx.pdf [png接頭辞]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [,, h, pdf, png] = process.argv; const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(h)); await p.evaluate(() => document.fonts.ready);
  const title = await p.title();
  await p.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>${title}</span></div>`,
    footerTemplate: `<div style="font-size:8px;color:#aaa;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>江原予備校 GAMBA 高認通信講座</span><span class="pageNumber"></span></div>` });
  await b.close();
})();
