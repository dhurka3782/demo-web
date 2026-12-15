// Records each concept site as ONE continuous phone clip: hero effect -> signature scroll -> conversion flow -> confirmation.
// Output: public/sclips/c-<site>.mp4 (1080x1920, 30fps). Taps show a white ripple like a finger.
// Usage: node scripts/record-concepts.mjs [site ...]
import puppeteer from 'puppeteer';
import { createServer } from '../../concepts/node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { spawnSync } from 'child_process';

const here = dirname(fileURLToPath(import.meta.url));
const concepts = resolve(here, '../../concepts');
const ffmpeg = process.env.FFMPEG_PATH || resolve(here, '../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const outDir = resolve(here, '../public/sclips');
mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = 540, H = 960;

const ripple = () => {
  const s = document.createElement('style');
  s.textContent = '@keyframes rp{from{transform:translate(-50%,-50%) scale(.3);opacity:.95}to{transform:translate(-50%,-50%) scale(1.6);opacity:0}}.rp{position:fixed;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.9);pointer-events:none;z-index:99999;animation:rp .6s ease-out forwards}';
  document.head.appendChild(s);
  addEventListener('pointerdown', (e) => { const d = document.createElement('div'); d.className = 'rp'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, true);
};

const api = (page) => ({
  sleep,
  async top(sel) { return page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel); },
  /** tap the nth element matching sel (scrolls the PAGE only for non-fixed targets when `scroll` is set) */
  async tap(sel, nth = 0, { scroll = false, wait = 450 } = {}) {
    const hs = await page.$$(sel);
    const h = hs[nth];
    if (!h) throw new Error('no element: ' + sel + ' #' + nth);
    if (scroll) { await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(500); }
    const b = await h.boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await sleep(wait);
  },
  async type(sel, text) {
    await this.tap(sel, 0, { wait: 250 });
    await page.keyboard.type(text, { delay: 90 });
    await sleep(350);
  },
  /** scroll the page to a y (px) or a selector's top (+ offset) with an ease */
  async scroll(to, ms = 2500, off = 0) {
    await page.evaluate(({ to, ms, off }) => new Promise((done) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      let t = typeof to === 'number' ? to : document.querySelector(to).getBoundingClientRect().top + scrollY;
      t = Math.max(0, Math.min(max, t + off));
      const from = scrollY, t0 = performance.now();
      const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
      const tick = (n) => { const p = Math.min(1, (n - t0) / ms); scrollTo(0, from + (t - from) * ease(p)); p < 1 ? requestAnimationFrame(tick) : done(); };
      requestAnimationFrame(tick);
    }), { to, ms, off });
  },
  /** slide a range input smoothly (fires input events so the page reacts) */
  async slide(sel, to, ms = 1800) {
    await page.evaluate(({ sel, to, ms }) => new Promise((done) => {
      const el = document.querySelector(sel); const from = +el.value; const t0 = performance.now();
      const tick = (n) => { const p = Math.min(1, (n - t0) / ms); const e = 1 - Math.pow(1 - p, 3); el.value = Math.round(from + (to - from) * e); el.dispatchEvent(new Event('input', { bubbles: true })); p < 1 ? requestAnimationFrame(tick) : done(); };
      requestAnimationFrame(tick);
    }), { sel, to, ms });
  },
  async next() { await this.tap('.fl-next', 0, { wait: 1100 }); },
  async name(n = 'Arun', p = '0771234567', addr) {
    await this.type('input[data-in=name]', n);
    await this.type('input[data-in=phone]', p);
    if (addr) await this.type('input[data-in=addr]', addr);
  },
});

// Each flow starts right after page load (preloader is part of the clip).
const FLOWS = {
  spicefire: async (a) => {
    await a.sleep(4300); // preloader + title reveal
    const mt = await a.top('#menu');                                // absolute top of the pinned section
    await a.scroll(mt, 3200); await a.sleep(900);                  // pinned dish section
    await a.tap('#dAdd', 0, { wait: 1100 });                       // biryani
    await a.scroll(mt + 816 * 2 + 40, 2600); await a.sleep(900);   // tandoori
    await a.tap('#dAdd', 0, { wait: 1000 });
    await a.scroll(mt + 816 * 5 + 40, 2200); await a.sleep(500);   // lassi
    await a.tap('#dAdd', 0, { wait: 1100 });
    await a.tap('.fl-bar', 0, { wait: 1500 });                     // open order
    await a.sleep(1200);
    await a.next(); await a.sleep(500);
    await a.tap('[data-set=mode][data-val=delivery]', 0, { wait: 600 });
    await a.tap('[data-set=when][data-val="7:30 PM"]', 0, { wait: 900 });
    await a.next();
    await a.name('Arun', '0771234567', '12 Main Street'); await a.sleep(500);
    await a.next(); await a.sleep(4200);                           // ticket
  },
  lumiere: async (a) => {
    await a.sleep(4800); // preloader + the light drifting on its own
    await a.scroll('#services', 3200, -40); await a.sleep(1300);
    await a.tap('.services li', 0, { wait: 1500 });               // Bridal
    await a.sleep(1000);
    await a.next(); await a.sleep(400);
    await a.tap('.fl-day:not(:disabled)', 2, { wait: 800 });
    await a.tap('.fl-slot:not(:disabled)', 1, { wait: 1000 });
    await a.next();
    await a.name('Priya', '0771234567'); await a.sleep(500);
    await a.next(); await a.sleep(4200);
  },
  aurum: async (a) => {
    await a.sleep(4200);
    await a.scroll(2800, 7500); await a.sleep(500);               // the ring turns, chapters pass
    await a.scroll(0, 1400); await a.sleep(500);
    await a.tap('.navbtn', 0, { wait: 1500 });
    await a.sleep(900);
    await a.tap('[data-set=t][data-val=set]', 0, { wait: 900 });
    await a.next(); await a.sleep(600);
    await a.slide('input[data-range=g]', 52, 2600); await a.sleep(1200);
    await a.next(); await a.sleep(300);
    await a.tap('.fl-day:not(:disabled)', 2, { wait: 700 });
    await a.name('Kumar', '0771234567'); await a.sleep(500);
    await a.next(); await a.sleep(4200);
  },
  sunsetstay: async (a) => {
    await a.sleep(4200);
    await a.scroll(3650, 10500); await a.sleep(600);              // day turns to night
    await a.scroll('#rooms', 2200, -20); await a.sleep(800);
    await a.tap('.cards article[data-room=suite]', 0, { wait: 1500, scroll: true });
    await a.sleep(900);
    await a.tap('.fl-day:not(:disabled)', 3, { wait: 800 });
    await a.tap('[data-set=nights][data-val="3"]', 0, { wait: 900 });
    await a.next(); await a.sleep(500);
    await a.tap('[data-set=dinner]', 0, { wait: 1100 });
    await a.next(); await a.sleep(300);
    await a.tap('[data-set=guests][data-val="2"]', 0, { wait: 400 });
    await a.name('Nisha', '0771234567'); await a.sleep(500);
    await a.next(); await a.sleep(4200);
  },
  brewco: async (a) => {
    await a.sleep(4200);
    await a.scroll(4000, 10500); await a.sleep(600);              // the pour
    await a.scroll('#menu', 2200, -20); await a.sleep(700);
    await a.tap('.menu .add', 0, { wait: 900, scroll: true });
    await a.tap('.menu .add', 1, { wait: 900 });
    await a.tap('.menu .add', 3, { wait: 900 });
    await a.tap('.fl-bar', 0, { wait: 1500 });
    await a.sleep(1200);
    await a.next(); await a.sleep(500);
    await a.tap('[data-set=when][data-val="30 min"]', 0, { wait: 900 });
    await a.next();
    await a.name('Sam', '0771234567'); await a.sleep(500);
    await a.next(); await a.sleep(4200);
  },
  framestudio: async (a) => {
    await a.sleep(4200);
    await a.scroll(3300, 9000); await a.sleep(500);               // the 3D ring
    await a.scroll('#packages', 2200, -30); await a.sleep(1000);
    await a.tap('.pk [data-pk=cinematic]', 0, { wait: 1500, scroll: true });
    await a.sleep(800);
    await a.tap('[data-set=kind][data-val=Wedding]', 0, { wait: 900 });
    await a.next(); await a.sleep(900);
    await a.tap('.fl-cal:not(:disabled)', 8, { wait: 1200 });
    await a.next(); await a.sleep(900);
    await a.next();
    await a.name('Dilan', '0771234567'); await a.sleep(500);
    await a.next(); await a.sleep(4200);
  },
};

const want = process.argv.slice(2);
const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), server: { port: 5197, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--enable-gpu', '--use-angle=default', '--ignore-gpu-blocklist'] });

for (const [site, flow] of Object.entries(FLOWS)) {
  if (want.length && !want.includes(site)) continue;
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.evaluateOnNewDocument(ripple);
  const tmp = mkdtempSync(resolve(tmpdir(), 'cc-'));
  const frames = [];
  const cdp = await page.createCDPSession();
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { frames.push({ t: metadata.timestamp, data }); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await page.goto(`${base}${site}/?rec=1`, { waitUntil: 'load', timeout: 60000 });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 });
  const t0 = Date.now();
  try { await flow(api(page)); } catch (e) { console.log('  flow error in', site, e.message); }
  const stopT = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  console.log('  span', (frames.at(-1).t - frames[0].t).toFixed(1), 's of page time, wall', ((Date.now() - t0) / 1000).toFixed(1));
  const lines = [];
  frames.forEach((f, i) => {
    const file = resolve(tmp, `${String(i).padStart(6, '0')}.jpg`);
    writeFileSync(file, Buffer.from(f.data, 'base64'));
    const dt = i < frames.length - 1 ? frames[i + 1].t - f.t : Math.max(0.04, stopT - f.t); // hold the last (static) frame until the flow ended
    lines.push(`file '${file.split('\\').join('/')}'`, `duration ${Math.max(dt, 0.001).toFixed(4)}`);
  });
  lines.push(`file '${resolve(tmp, String(frames.length - 1).padStart(6, '0') + '.jpg').split('\\').join('/')}'`);
  writeFileSync(resolve(tmp, 'list.txt'), lines.join('\n'));
  const out = resolve(outDir, `c-${site}.mp4`);
  const r = spawnSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(tmp, 'list.txt'), '-vf', 'scale=1080:1920:flags=lanczos', '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-g', '30', '-bf', '0', '-fps_mode', 'cfr', '-movflags', '+faststart', out], { encoding: 'utf8' });
  if (r.status !== 0) console.error(r.stderr);
  console.log(site, frames.length, 'frames,', ((Date.now() - t0) / 1000).toFixed(1), 's ->', out);
  rmSync(tmp, { recursive: true, force: true });
  await page.close();
}
await browser.close();
await server.close();
