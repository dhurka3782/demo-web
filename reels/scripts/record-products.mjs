// Records real interactions on the live product sites as 1080x1920 clips -> public/sclips/*.mp4
// usage: node scripts/record-products.mjs [clip-name ...]   (no args = all)
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { spawnSync } from 'child_process';

const here = dirname(fileURLToPath(import.meta.url));
const ffmpeg = process.env.FFMPEG_PATH || resolve(here, '../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const outDir = resolve(here, '../public/sclips');
mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = 540, H = 960;

// ---- helpers (run in page context where needed) ----
const ripple = () => {
  if (window.__rip) return; window.__rip = true;
  const s = document.createElement('style');
  s.textContent = '@keyframes rp{from{transform:translate(-50%,-50%) scale(.3);opacity:.9}to{transform:translate(-50%,-50%) scale(1.6);opacity:0}}.rp{position:fixed;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.55);border:3px solid rgba(0,0,0,.35);pointer-events:none;z-index:2147483647;animation:rp .6s ease-out forwards}';
  document.head.appendChild(s);
  addEventListener('pointerdown', (e) => { const d = document.createElement('div'); d.className = 'rp'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, true);
};

const api = (page) => ({
  async tapEl(h) { await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' })); await sleep(700); const b = await h.boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await sleep(600); },
  async tapText(text, sel = 'button,a,label,[role=button],[role=tab],[role=option],li,span', nth = 0) {
    const hs = await page.$$(sel);
    const hits = [];
    for (const h of hs) { const t = await h.evaluate((e) => (e.innerText || '').trim()); if (t === text || t.startsWith(text)) { const b = await h.boundingBox(); if (b && b.width > 0) hits.push(h); } }
    if (!hits[nth]) throw new Error('no element with text ' + text);
    await this.tapEl(hits[nth]);
  },
  async tap(sel, nth = 0) { const hs = await page.$$(sel); if (!hs[nth]) throw new Error('no ' + sel); await this.tapEl(hs[nth]); },
  async type(sel, text, { clear = true, nth = 0 } = {}) {
    const hs = await page.$$(sel); const h = hs[nth]; if (!h) throw new Error('no ' + sel);
    await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' })); await sleep(600);
    const b = await h.boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await sleep(300);
    if (clear) { await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control'); await page.keyboard.press('Backspace'); }
    await page.keyboard.type(text, { delay: 85 }); await sleep(500);
  },
  async scroll(to, ms = 2500) { // to = px or 'end' or selector
    await page.evaluate(({ to, ms }) => new Promise((done) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      let target = typeof to === 'number' ? to : to === 'end' ? max : (() => { const e = document.querySelector(to); return e ? e.getBoundingClientRect().top + scrollY - 70 : scrollY; })();
      target = Math.max(0, Math.min(max, target));
      const from = scrollY, t0 = performance.now();
      const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const tick = (n) => { const p = Math.min(1, (n - t0) / ms); scrollTo(0, from + (target - from) * ease(p)); p < 1 ? requestAnimationFrame(tick) : done(); };
      requestAnimationFrame(tick);
    }), { to, ms });
  },
  sleep,
});

async function record(browser, name, url, flow) {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(ripple);
  const a = api(page);
  try { await a.tapText('Reject'); } catch {} // cookie banner
  await sleep(800);
  const tmp = mkdtempSync(resolve(tmpdir(), 'sc-'));
  const frames = [];
  const cdp = await page.createCDPSession();
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { frames.push({ t: metadata.timestamp, data }); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 });
  try { await flow(a, page); } catch (e) { console.log('  flow error in', name, e.message); }
  await cdp.send('Page.stopScreencast');
  const lines = [];
  frames.forEach((f, i) => {
    const file = resolve(tmp, `${String(i).padStart(6, '0')}.jpg`);
    writeFileSync(file, Buffer.from(f.data, 'base64'));
    const dt = i < frames.length - 1 ? frames[i + 1].t - f.t : 0.04;
    lines.push(`file '${file.split('\\').join('/')}'`, `duration ${Math.max(dt, 0.001).toFixed(4)}`);
  });
  lines.push(`file '${resolve(tmp, String(frames.length - 1).padStart(6, '0') + '.jpg').split('\\').join('/')}'`);
  writeFileSync(resolve(tmp, 'list.txt'), lines.join('\n'));
  const out = resolve(outDir, `${name}.mp4`);
  const r = spawnSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(tmp, 'list.txt'), '-vf', 'scale=1080:1920:flags=lanczos', '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-g', '30', '-bf', '0', '-fps_mode', 'cfr', '-movflags', '+faststart', out], { encoding: 'utf8' });
  if (r.status !== 0) console.error(r.stderr);
  console.log(name, frames.length, 'frames ->', out);
  rmSync(tmp, { recursive: true, force: true });
  await page.close();
}

const FLOWS = (await import('./product-flows.mjs')).FLOWS;
const want = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
for (const [name, f] of Object.entries(FLOWS)) {
  if (want.length && !want.includes(name)) continue;
  await record(browser, name, f.url, f.run);
}
await browser.close();
