import { createRequire } from 'module';
const D = process.argv[2];
const require = createRequire(import.meta.url);
const { chromium } = require(D + '/dl-pw/node_modules/playwright-core');
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const p = await c.newPage();
await p.goto('file://' + D + '/prototype/index.html'); await new Promise(r => setTimeout(r, 1500));
const r = await p.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const out = [...document.querySelectorAll('body *')].filter(e => { const x = e.getBoundingClientRect(); return x.width > 0 && x.right > vw + 1 && !e.closest('svg'); }).slice(0, 12).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className) + ' right=' + Math.round(e.getBoundingClientRect().right));
  return { vw, iw: innerWidth, sw: document.documentElement.scrollWidth, out };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
