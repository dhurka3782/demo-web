// Records each concept site as a 1080x1920 clip (real-time scroll) with the ribbon + CTA hidden (?rec=1).
// Usage: node scripts/record.mjs [site ...]     (no args = all enabled sites)
import puppeteer from 'puppeteer';
// ffmpeg-static's download was corrupted by the flaky network; Remotion ships a working ffmpeg.
const ffmpegPath = process.env.FFMPEG_PATH || fileURLToPath(new URL('../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe', import.meta.url));
import { createServer } from '../../concepts/node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { spawnSync } from 'child_process';
import { SITES } from './sites.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const concepts = resolve(here, '../../concepts');
const outDir = resolve(here, '../public/clips');
mkdirSync(outDir, { recursive: true });

const DESK = process.argv.includes('--desk'); // laptop-style: desktop layout 1280x800
const want = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const VW = DESK ? 1280 : 540, VH = DESK ? 800 : 960;
const keys = Object.keys(SITES).filter((k) => (want.length ? want.includes(k) : SITES[k].enabled));

const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), server: { port: 5173, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--enable-gpu', '--use-angle=default', '--ignore-gpu-blocklist'] });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const k of keys) {
  const s = SITES[k];
  const page = await browser.newPage();
  // 540x960 CSS px at 2x = 1080x1920, and below the 560px breakpoint so the mobile layout is used.
  await page.setViewport(DESK ? { width: VW, height: VH, deviceScaleFactor: 1 } : { width: 540, height: 960, deviceScaleFactor: 2 });
  await page.goto(`${base}${s.path}?rec=1`, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.mouse.move(VW / 2, VH / 2);
  const out = resolve(outDir, `${k}${DESK ? '-desk' : ''}.mp4`);
  console.log('recording', k, '->', out);
  // Own recorder (puppeteer's screencast needs an ffmpeg build we can't rely on): CDP jpeg frames + timestamps,
  // then ffmpeg turns them into a constant 30fps h264 mp4.
  const tmp = mkdtempSync(resolve(tmpdir(), 'reel-'));
  const frames = [];
  const cdp = await page.createCDPSession();
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    frames.push({ t: metadata.timestamp, data });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
  const rec = {
    async stop() {
      await cdp.send('Page.stopScreencast');
      const lines = [];
      frames.forEach((f, i) => {
        const name = resolve(tmp, `${String(i).padStart(6, '0')}.jpg`);
        writeFileSync(name, Buffer.from(f.data, 'base64'));
        const dt = i < frames.length - 1 ? frames[i + 1].t - f.t : 0.04;
        lines.push(`file '${name.split('\\').join('/')}'`,`duration ${Math.max(dt, 0.001).toFixed(4)}`);
      });
      lines.push(`file '${resolve(tmp, String(frames.length - 1).padStart(6, '0') + '.jpg').split('\\').join('/')}'`);
      writeFileSync(resolve(tmp, 'list.txt'), lines.join(String.fromCharCode(10)));
      const r = spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(tmp, 'list.txt'), '-r', '30', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-g', '30', '-bf', '0', '-fps_mode', 'cfr', '-movflags', '+faststart', out], { encoding: 'utf8' });
      if (r.status !== 0) console.error(r.stderr);
      console.log(k, frames.length, 'frames ->', out);
      rmSync(tmp, { recursive: true, force: true });
    },
  };
  await sleep(s.intro * 1000);

  const mouse = s.mouse
    ? (async () => {
        const t0 = Date.now();
        while (Date.now() - t0 < s.dur * 1000) {
          const t = (Date.now() - t0) / 1000;
          await page.mouse.move(VW / 2 + Math.sin(t * 1.3) * VW * 0.37, VH / 2 + Math.sin(t * 2.1) * VH * 0.34);
          await sleep(16);
        }
      })()
    : null;

  await page.evaluate(
    ({ dur, from, to }) =>
      new Promise((done) => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / (dur * 1000));
          const q = 0.8 * p + 0.2 * ease(p); // mostly steady, soft start and stop
          scrollTo(0, max * (from + (to - from) * q));
          p < 1 ? requestAnimationFrame(tick) : done();
        };
        requestAnimationFrame(tick);
      }),
    { dur: s.dur, from: s.from, to: s.to }
  );
  await mouse;
  await sleep(800);
  await rec.stop();
  await page.close();
}

await browser.close();
await server.close();
console.log('done');
