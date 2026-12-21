#!/usr/bin/env node
// Screenshot helper for the design notes. Not part of the site.
// Starts the installed Chrome headless as a child process, sets an exact viewport,
// takes screenshots, prints page facts, then closes Chrome.
//
// Usage:
//   node shot.mjs <url> <width> <height> <outPrefix> [--mobile] [--steps=N] [--full]
//                 [--png] [--dpr=N] [--wait=ms] [--reduce] [--dark]
//   --steps=N  N viewport shots spread from top to bottom: <outPrefix>-0.jpg ...
//   --full     one shot of the whole page: <outPrefix>.png (or .jpg)
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const [url, w, h, out] = args;
if (!url || !w || !h || !out) {
  console.error('usage: shot.mjs <url> <width> <height> <outPrefix> [flags]');
  process.exit(2);
}
const flags = Object.fromEntries(
  args.slice(4).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  }),
);
const width = Number(w);
const height = Number(h);
const mobile = Boolean(flags.mobile);
const dpr = Number(flags.dpr ?? (mobile ? 2 : 1));
const steps = Number(flags.steps ?? 0);
const wait = Number(flags.wait ?? 2500);
const png = Boolean(flags.png);
const ext = png ? 'png' : 'jpg';
const shotOpts = png ? { format: 'png' } : { format: 'jpeg', quality: 72 };

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const UA_DESKTOP =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_PHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'aziron-shot-'));
const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--disable-extensions',
    '--allow-file-access-from-files',
    `--window-size=${Math.max(width, 500)},${height}`,
    'about:blank',
  ],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);

let exitCode = 0;
try {
  const wsUrl = await new Promise((res, rej) => {
    let buf = '';
    const t = setTimeout(() => rej(new Error('Chrome gave no DevTools address')), 20000);
    chrome.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) {
        clearTimeout(t);
        res(m[1]);
      }
    });
    chrome.on('exit', () => rej(new Error('Chrome ended early')));
  });

  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', () => rej(new Error('websocket failed')), { once: true });
  });
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) rej(new Error(m.error.message));
      else res(m.result);
    } else {
      for (const l of listeners) l(m);
    }
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, { res, rej });
      ws.send(JSON.stringify({ id: i, method, params, sessionId }));
    });

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);

  const problems = [];
  const hosts = new Map();
  let bytes = 0;
  let requests = 0;
  let loaded = false;
  listeners.push((m) => {
    if (m.method === 'Page.loadEventFired') loaded = true;
    if (m.method === 'Network.requestWillBeSent') {
      requests++;
      try {
        const u = new URL(m.params.request.url);
        const key = u.protocol === 'file:' ? 'file:' : u.protocol === 'data:' ? 'data:' : u.host;
        hosts.set(key, (hosts.get(key) ?? 0) + 1);
      } catch {}
    }
    if (m.method === 'Network.loadingFinished') bytes += m.params.encodedDataLength ?? 0;
    if (m.method === 'Network.loadingFailed' && !m.params.canceled)
      problems.push(`request failed: ${m.params.errorText}`);
    if (m.method === 'Runtime.exceptionThrown')
      problems.push(`exception: ${m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text}`);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error')
      problems.push(`console error: ${m.params.entry.text} ${m.params.entry.url ?? ''}`);
  });

  await S('Page.enable');
  await S('Runtime.enable');
  await S('Network.enable');
  await S('Log.enable');
  await S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
  await S('Emulation.setUserAgentOverride', { userAgent: mobile ? UA_PHONE : UA_DESKTOP });
  if (mobile) await S('Emulation.setTouchEmulationEnabled', { enabled: true });
  const features = [];
  if (flags.reduce) features.push({ name: 'prefers-reduced-motion', value: 'reduce' });
  features.push({ name: 'prefers-color-scheme', value: flags.dark ? 'dark' : 'light' });
  if (features.length) await S('Emulation.setEmulatedMedia', { features });

  await S('Page.navigate', { url });
  for (let i = 0; i < 300 && !loaded; i++) await sleep(100);
  await sleep(wait);

  const evaluate = async (expression) => {
    const r = await S('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return r.result?.value;
  };

  const info = await evaluate(`(() => {
    const cs = (el) => el ? getComputedStyle(el) : null;
    const pick = (el) => {
      const s = cs(el);
      if (!s) return null;
      return {
        text: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 90),
        size: s.fontSize, weight: s.fontWeight, line: s.lineHeight, spacing: s.letterSpacing,
        family: s.fontFamily.slice(0, 70), align: s.textAlign, color: s.color,
      };
    };
    const se = document.scrollingElement;
    const b = cs(document.body);
    return {
      title: document.title,
      inner: innerWidth + 'x' + innerHeight,
      scrollWidth: se.scrollWidth,
      scrollHeight: se.scrollHeight,
      sideways: se.scrollWidth > innerWidth,
      body: { bg: b.backgroundColor, color: b.color, family: b.fontFamily.slice(0, 70), size: b.fontSize },
      h1: pick(document.querySelector('h1')),
      h2: [...document.querySelectorAll('h2')].slice(0, 8).map(pick),
      p: pick(document.querySelector('main p, p')),
    };
  })()`);

  const capture = async (file, extra = {}) => {
    const r = await S('Page.captureScreenshot', { ...shotOpts, ...extra });
    writeFileSync(file, Buffer.from(r.data, 'base64'));
    return file;
  };

  const files = [];
  if (steps > 0) {
    const max = Math.max(0, info.scrollHeight - height);
    for (let i = 0; i < steps; i++) {
      const y = steps === 1 ? 0 : Math.min(max, Math.round((i * max) / (steps - 1)));
      await evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' })`);
      await sleep(i === 0 ? 300 : 1300);
      files.push(await capture(`${out}-${i}.${ext}`));
      if (max === 0) break;
    }
  }
  if (flags.full) {
    await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
    await sleep(300);
    const m = await S('Page.getLayoutMetrics');
    const size = m.cssContentSize ?? m.contentSize;
    files.push(
      await capture(`${out}.${ext}`, {
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: Math.ceil(size.height), scale: 1 },
      }),
    );
  }
  if (!steps && !flags.full) files.push(await capture(`${out}.${ext}`));

  console.log(
    JSON.stringify(
      {
        url, viewport: `${width}x${height}@${dpr}`, ...info,
        requests, hosts: Object.fromEntries(hosts), transferredKB: Math.round(bytes / 1024),
        problems, files,
      },
      null,
      1,
    ),
  );
  await send('Browser.close').catch(() => {});
} catch (e) {
  console.error('shot failed:', e.message);
  exitCode = 1;
} finally {
  chrome.kill('SIGKILL');
  await sleep(300);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}
process.exit(exitCode);
