const { chromium } = require('playwright');
(async () => {
  const [,, htmlPath, pdfPath, pngPrefix] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + htmlPath); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (pngPrefix) { await p.setViewportSize({ width: 794, height: 1123 });
    const els = await p.$$('section.page');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `${pngPrefix}${i+1}.png` }); }
  await b.close();
})();
