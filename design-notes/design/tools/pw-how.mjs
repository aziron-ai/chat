// Short scene check for the design notes. Not part of the site.
// Usage: node tools/pw-how.mjs <designDir> <width> <height> <tag> <q,q,q> [reduce]
// Opens the prototype, scrolls to each position q (0..1) inside #how, saves prototype/pw-<width>-<tag>-<q>.jpg.
import { createRequire } from 'module';
const [D, W, H, tag, qs, mode] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const { chromium } = require(D + '/dl-pw/node_modules/playwright-core');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const dog = setTimeout(() => { console.log('TIMEOUT after 90 s'); process.exit(2); }, 90000);
const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const phone = +W < 500;
const ctx = await browser.newContext({
  viewport: { width: +W, height: +H }, reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
  ...(phone ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}),
});
ctx.setDefaultTimeout(10000);
const page = await ctx.newPage();
const errs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text())) errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => errs.push('requestfailed: ' + r.url()));
await page.goto('file://' + D + '/prototype/index.html');
await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
await sleep(2500);
const M = await page.evaluate(() => ({ how: document.getElementById('how').offsetTop, hh: document.getElementById('how').offsetHeight, vh: innerHeight }));
for (const q of qs.split(',')) {
  await page.evaluate((y) => scrollTo(0, y), M.how + Number(q) * (M.hh - M.vh));
  await sleep(1500);
  const step = await page.evaluate(() => [...document.querySelectorAll('#steps li')].findIndex((l) => l.classList.contains('on')));
  const file = `pw-${W}-${tag}-${q}.jpg`;
  await page.screenshot({ path: D + '/prototype/' + file, type: 'jpeg', quality: 78 });
  console.log(file, 'step', step + 1);
}
console.log('scrollWidth', await page.evaluate(() => document.documentElement.scrollWidth), 'of', W);
console.log(errs.length ? 'PROBLEMS: ' + errs.join(' | ') : 'no console errors, no failed requests');
await browser.close(); clearTimeout(dog);
