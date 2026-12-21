import { createRequire } from 'module';
const D = process.argv[2];
const require = createRequire(import.meta.url);
const { chromium } = require(D + '/dl-pw/node_modules/playwright-core');
const URL = 'file://' + D + '/prototype/index.html';
const OUT = D + '/prototype/';
const BASE = 'https://github.com/aziron-ai/aziron/releases/download/v0.2.10/';
const res = [];
const ok = (name, pass, info = '') => { res.push(pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (info ? '  [' + info + ']' : '')); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});

const dog = setTimeout(() => { console.log('\nTIMEOUT: test stopped after 300 s; ' + res.filter(Boolean).length + '/' + res.length + ' checks passed before that'); process.exit(2); }, 300000);

async function open(opts, w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, permissions: ['clipboard-read', 'clipboard-write'], ...opts });
  ctx.setDefaultTimeout(10000);
  const page = await ctx.newPage();
  const errs = [], hosts = new Set(); let bytes = 0;
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text())) errs.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => errs.push('requestfailed: ' + r.url()));
  page.on('request', (r) => hosts.add(new globalThis.URL(r.url()).protocol + '//' + new globalThis.URL(r.url()).host));
  page.on('response', async (r) => { try { bytes += (await r.body()).length; } catch {} });
  await page.goto(URL); await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; }); await sleep(2500);
  return { ctx, page, errs, hosts, get bytes() { return bytes; } };
}
const at = async (page, y) => { await page.evaluate((y) => scrollTo(0, y), y); await sleep(1200); };

/* ---------- 1440 ---------- */
{
  const { ctx, page, errs, hosts, ...rest } = await open({}, 1440, 900);
  ok('1440 no console errors/warnings', errs.length === 0, errs.join(' | '));
  ok('1440 only local requests', [...hosts].every((h) => h.startsWith('file:')), [...hosts].join(','));
  ok('1440 no sideways scroll', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const hx = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().left);
  ok('hero H1 sits on the left content edge (x<=200)', hx <= 200, 'x=' + Math.round(hx));
  const tx = await page.evaluate(() => document.querySelector('#howT').getBoundingClientRect().left);
  ok('How it works text sits on the left content edge (x<=200)', tx <= 200, 'x=' + Math.round(tx));
  ok('3D script loaded (AzScene) and no nogl', await page.evaluate(() => !!window.AzScene && !document.documentElement.classList.contains('nogl')));
  const clip = { x: 1000, y: 100, width: 420, height: 700 };
  const a = await page.screenshot({ clip });
  await page.evaluate(() => (document.getElementById('gl').style.display = 'none'));
  const b = await page.screenshot({ clip });
  await page.evaluate(() => (document.getElementById('gl').style.display = ''));
  ok('canvas draws something in the hero (right side)', Buffer.compare(a, b) !== 0);
  await page.screenshot({ path: OUT + 'pw-1440-hero.png' });

  const H = await page.evaluate(() => ({ how: document.getElementById('how').offsetTop, hh: document.getElementById('how').offsetHeight, vh: innerHeight, st: document.getElementById('stage').offsetTop }));
  await at(page, H.st - 100); await page.screenshot({ path: OUT + 'pw-1440-window.png' });
  const lv = await page.evaluate(() => getComputedStyle(document.getElementById('tilt')).getPropertyValue('--lv') || document.getElementById('tilt').style.getPropertyValue('--lv'));
  ok('app window levels out near the viewport (--lv>0.5)', parseFloat(lv) > 0.5, '--lv=' + lv);
  const stepsSeen = [];
  for (const q of [0.05, 0.35, 0.6, 0.85]) {
    await at(page, H.how + q * (H.hh - H.vh));
    stepsSeen.push(await page.evaluate(() => [...document.querySelectorAll('#steps li')].findIndex((l) => l.classList.contains('on'))));
    await page.screenshot({ path: OUT + 'pw-1440-how-' + q + '.png' });
  }
  ok('step text follows scroll (0,1,2,3)', stepsSeen.join() === '0,1,2,3', stepsSeen.join());
  const dp = await page.evaluate(() => { const r = document.querySelector('.steps li.on').getBoundingClientRect(); return [r.left, r.top, r.bottom, innerHeight]; });
  ok('active step is inside the viewport', dp[1] > 0 && dp[2] < dp[3], dp.map(Math.round).join(','));

  /* tabs */
  await page.evaluate(() => document.getElementById('control').scrollIntoView()); await sleep(900);
  const sel = async () => page.evaluate(() => [...document.querySelectorAll('[role=tab]')].map((t) => t.getAttribute('aria-selected')).join());
  const vis = async () => page.evaluate(() => [...document.querySelectorAll('[role=tabpanel]')].map((p) => !p.hidden && p.offsetParent !== null).join());
  ok('tabs: Ask selected first, only its panel visible', (await sel()) === 'true,false,false' && (await vis()) === 'true,false,false');
  await page.click('#t-auto'); ok('tabs: click Auto', (await sel()) === 'false,true,false' && (await vis()) === 'false,true,false');
  await page.focus('#t-auto'); await page.keyboard.press('ArrowRight');
  ok('tabs: ArrowRight goes to Plan and moves focus', (await sel()) === 'false,false,true' && (await page.evaluate(() => document.activeElement.id)) === 't-plan');
  await page.keyboard.press('Home'); ok('tabs: Home goes to Ask', (await sel()) === 'true,false,false');
  await page.keyboard.press('End'); ok('tabs: End goes to Plan', (await sel()) === 'false,false,true');
  await page.screenshot({ path: OUT + 'pw-1440-control.png' });

  /* downloads */
  await page.evaluate(() => document.getElementById('download').scrollIntoView()); await sleep(900);
  const links = await page.$$eval('#dlTable a', (as) => as.map((a) => a.href));
  const want = ['Aziron-0.2.10-arm64.dmg', 'Aziron-0.2.10-x64.dmg', 'Aziron-Setup-0.2.10.exe', 'Aziron-0.2.10-x86_64.AppImage', 'aziron_0.2.10_amd64.deb'].map((f) => BASE + f);
  ok('downloads: 5 correct links', want.every((w) => links.includes(w)) && links.length === 5, links.length + ' links');
  ok('downloads: all 5 rows visible', (await page.$$eval('#dlTable tbody tr', (r) => r.filter((x) => x.offsetParent !== null).length)) === 5);
  const first = await page.$$eval('#dlTable tbody tr', (r) => r.slice(0, 2).map((x) => x.dataset.g).join());
  ok('downloads: Mac suggested first on a Mac UA, both Mac rows', first === 'mac,mac', 'first rows=' + first + ' (host UA)');
  ok('unsigned notice mentions Open Anyway, Windows, checksums.txt', await page.$eval('#unsigned', (e) => /Open Anyway/.test(e.textContent) && /Windows/.test(e.textContent) && !!e.querySelector('a[href$="checksums.txt"]')));
  ok('npm/brew/pip commands present', await page.evaluate(() => ['npx @aziron/aziron', 'brew install --cask aziron-ai/aziron/aziron', 'pip install aziron', 'aziron-app install'].every((c) => document.body.textContent.includes(c))));
  await page.click('.cmd:nth-child(1) .copy'); await sleep(300);
  const clip1 = await page.evaluate(() => navigator.clipboard.readText());
  ok('copy button copies npm command', clip1 === 'npx @aziron/aziron', clip1);
  ok('copy button announces', (await page.$eval('#live', (e) => e.textContent)).startsWith('Copied'));
  await page.screenshot({ path: OUT + 'pw-1440-downloads.png' });
  await page.evaluate(() => scrollTo(0, 0)); await sleep(500);
  await page.click('.top .btn'); await sleep(1500);
  ok('header Download button scrolls to #download', await page.evaluate(() => { const r = document.getElementById('download').getBoundingClientRect(); return r.top < innerHeight * 0.6; }));
  await at(page, 0);
  await page.click('.fine a'); await sleep(1500);
  ok('hero "not signed yet" link reaches #unsigned', await page.evaluate(() => { const r = document.getElementById('unsigned').getBoundingClientRect(); return r.top > 0 && r.top < innerHeight; }));
  await ctx.close();
}

/* ---------- keyboard ---------- */
{
  const { ctx, page } = await open({}, 1440, 900);
  const seq = [];
  for (let i = 0; i < 9; i++) { await page.keyboard.press('Tab'); seq.push(await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return (e.textContent || e.id || e.tagName).trim().slice(0, 24) + '|' + (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2 ? 'ring' : 'NORING'); })); }
  console.log('     tab order:', seq.join(' > '));
  ok('keyboard: skip link first, every stop shows a focus ring', seq[0].startsWith('Skip') && seq.every((s) => s.endsWith('ring')));
  await ctx.close();
}

/* ---------- no JS ---------- */
{
  const { ctx, page } = await open({ javaScriptEnabled: false }, 1440, 900);
  
  await page.screenshot({ path: OUT + 'pw-1440-nojs.png', fullPage: true });
  const r = await page.evaluate(() => ({
    steps: [...document.querySelectorAll('#steps li')].filter((l) => l.offsetParent !== null).length,
    panels: [...document.querySelectorAll('[role=tabpanel]')].filter((p) => p.offsetParent !== null).length,
    rows: [...document.querySelectorAll('#dlTable tbody tr')].filter((x) => x.offsetParent !== null).length,
    copy: [...document.querySelectorAll('.copy')].filter((b) => b.offsetParent !== null).length,
    heroLinks: document.querySelectorAll('#heroCta a').length,
    sw: document.documentElement.scrollWidth, iw: innerWidth,
  }));
  ok('no-JS: 4 steps, 3 panels, 5 download rows visible, no copy buttons', r.steps === 4 && r.panels === 3 && r.rows === 5 && r.copy === 0, JSON.stringify(r));
  ok('no-JS: both Mac buttons in the hero', r.heroLinks === 2);
  ok('no-JS: no sideways scroll', r.sw <= r.iw);
  await ctx.close();
}

/* ---------- reduced motion ---------- */
{
  const { ctx, page, errs } = await open({ reducedMotion: 'reduce' }, 1440, 900);
  const r = await page.evaluate(() => ({ lv: document.getElementById('tilt').style.getPropertyValue('--lv'), rv: [...document.querySelectorAll('.rv')].every((e) => e.classList.contains('in')) }));
  ok('reduced motion: window level, reveals shown, no errors', r.lv === '1.000' && r.rv && errs.length === 0, JSON.stringify(r) + errs.join('|'));
  await page.screenshot({ path: OUT + 'pw-1440-reduce.png' });
  await ctx.close();
}

/* ---------- Windows UA ---------- */
{
  const { ctx, page } = await open({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' }, 1440, 900);
  const t = await page.$eval('#heroCta a', (a) => a.textContent.trim());
  ok('Windows UA: hero offers Windows, table starts with Windows row', /Windows/.test(t) && (await page.$eval('#dlTable tbody tr', (r) => r.dataset.g)) === 'win', t);
  await ctx.close();
}

/* ---------- 375 ---------- */
{
  const { ctx, page, errs } = await open({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, 375, 812);
  ok('375 no console errors', errs.length === 0, errs.join('|'));
  ok('375 no sideways scroll (page is exactly 375 wide)', await page.evaluate(() => document.documentElement.scrollWidth <= 375 && innerWidth === 375), await page.evaluate(() => document.documentElement.scrollWidth + ' vs ' + innerWidth));
  const over = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1 && !e.closest('.win') && !e.closest('svg'); }).slice(0, 5).map((e) => e.tagName + '.' + e.className + ' r=' + Math.round(e.getBoundingClientRect().right)));
  ok('375 nothing outside the screen (outside the window drawing)', over.length === 0, over.join(' ; '));
  await page.screenshot({ path: OUT + 'pw-375-0.png' });
  const H = await page.evaluate(() => ({ how: document.getElementById('how').offsetTop, hh: document.getElementById('how').offsetHeight, vh: innerHeight, st: document.getElementById('stage').offsetTop }));
  await at(page, H.st - 60); await page.screenshot({ path: OUT + 'pw-375-1-window.png' });
  await at(page, H.how + 0.35 * (H.hh - H.vh)); await page.screenshot({ path: OUT + 'pw-375-2-how.png' });
  await page.evaluate(() => document.getElementById('control').scrollIntoView()); await sleep(900); await page.screenshot({ path: OUT + 'pw-375-3-control.png' });
  await page.evaluate(() => document.getElementById('download').scrollIntoView()); await sleep(900); await page.screenshot({ path: OUT + 'pw-375-4-downloads.png' });
  await page.evaluate(() => scrollTo(0, 0)); await sleep(400);
  await page.tap('.menu summary', { timeout: 4000 }).catch(() => {}); await sleep(300);
  ok('375 menu opens', await page.$eval('.menu', (m) => m.open));
  await page.screenshot({ path: OUT + 'pw-375-menu.png' });
  await page.keyboard.press('Escape'); await sleep(200);
  ok('375 Escape closes the menu', !(await page.$eval('.menu', (m) => m.open)));
  await page.tap('.menu summary').catch(() => {}); await sleep(200);
  await page.tap('.menu nav a[href="#control"]').catch(() => {}); await sleep(1200);
  ok('375 menu link goes to Control', await page.evaluate(() => { const r = document.getElementById('control').getBoundingClientRect(); return r.top < innerHeight * 0.6 && r.bottom > 0; }));
  await ctx.close();
}

/* ---------- 768 ---------- */
{
  const { ctx, page } = await open({}, 768, 1024);
  ok('768 no sideways scroll', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({ path: OUT + 'pw-768-0.png' });
  await ctx.close();
}
await browser.close(); clearTimeout(dog);
console.log(`\n${res.filter(Boolean).length}/${res.length} checks passed`);
