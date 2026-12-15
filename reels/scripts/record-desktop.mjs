// Records each concept site on a desktop viewport (1280x800): hero then a smooth scroll. Output public/sclips/d-<site>.mp4
// Usage: node scripts/record-desktop.mjs [site ...]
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
const fwd = (x) => x.split(String.fromCharCode(92)).join('/');
const W = 1280, H = 800;



const want = process.argv.slice(2);
const SITES = ['spicefire','lumiere','aurum','sunsetstay','brewco','framestudio'];
const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), server: { port: 5198, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--enable-gpu', '--use-angle=default', '--ignore-gpu-blocklist'] });
for (const site of SITES) {
  if (want.length && !want.includes(site)) continue;
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const tmp = mkdtempSync(resolve(tmpdir(), 'dd-'));
  const frames = [];
  const cdp = await page.createCDPSession();
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { frames.push({ t: metadata.timestamp, data }); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await page.goto(`${base}${site}/?rec=1`, { waitUntil: 'load', timeout: 60000 });
  await sleep(1500);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  await sleep(900);
  await page.evaluate(() => new Promise((done) => {
    const max = document.documentElement.scrollHeight - innerHeight, to = Math.min(max, innerHeight * 7), t0 = performance.now(), ms = 8500;
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const tick = (n) => { const p = Math.min(1, (n - t0) / ms); scrollTo(0, to * ease(p)); p < 1 ? requestAnimationFrame(tick) : done(); };
    requestAnimationFrame(tick);
  }));
  await sleep(600);
  const stopT = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  const lines = [];
  frames.forEach((f, i) => {
    const file = resolve(tmp, `${String(i).padStart(6, '0')}.jpg`);
    writeFileSync(file, Buffer.from(f.data, 'base64'));
    const dt = i < frames.length - 1 ? frames[i + 1].t - f.t : Math.max(0.04, stopT - f.t);
    lines.push(`file '${fwd(file)}'`, `duration ${Math.max(dt, 0.001).toFixed(4)}`);
  });
  lines.push(`file '${fwd(resolve(tmp, String(frames.length - 1).padStart(6, '0') + '.jpg'))}'`);
  writeFileSync(resolve(tmp, 'list.txt'), lines.join(String.fromCharCode(10)));
  const out = resolve(outDir, `d-${site}.mp4`);
  const r = spawnSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(tmp, 'list.txt'), '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-fps_mode', 'cfr', out], { encoding: 'utf8' });
  if (r.status !== 0) console.error(r.stderr);
  console.log(site, frames.length, 'frames ->', out);
  rmSync(tmp, { recursive: true, force: true });
  await page.close();
}
await browser.close();
await server.close();
