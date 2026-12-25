// Shared helpers: HTML -> PNG, and HTML (CSS animations) -> MP4 by seeking the animation timeline frame by frame.
import puppeteer from 'puppeteer-core';
import QRCode from 'qrcode';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SOCIAL = fileURLToPath(new URL('../', import.meta.url));
export const OUT = join(SOCIAL, 'out/');
mkdirSync(OUT, { recursive: true });

export const FFMPEG = process.env.FFMPEG ||
  'C:/Users/myyuv/AppData/Local/Programs/Python/Python312/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe';
const BROWSER = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync);
if (!BROWSER) throw new Error('Edge/Chrome not found');

export const img = (name) => 'data:image/png;base64,' + readFileSync(join(SOCIAL, 'assets', name)).toString('base64');
export const SITE_URL = 'https://qrinst.mdxtora.com/developers';
export const URL_TXT = 'qrinst.mdxtora.com/developers';

/** css animation shorthand: name, duration(s), delay(s) */
export const an = (name, dur, delay = 0, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') =>
  `animation:${name} ${dur}s ${ease} ${delay}s ${fill}`;

export const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{overflow:hidden}
body{font-family:'Segoe UI Variable Display','Segoe UI',Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeUp{from{opacity:0;transform:translateY(46px)}to{opacity:1;transform:none}}
@keyframes popIn{0%{opacity:0;transform:scale(.5)}60%{opacity:1;transform:scale(1.09)}100%{opacity:1;transform:scale(1)}}
@keyframes blurIn{from{opacity:0;filter:blur(22px);transform:translateY(34px) scale(1.06)}to{opacity:1;filter:blur(0);transform:none}}
@keyframes slideL{from{opacity:0;transform:translateX(-160px)}to{opacity:1;transform:none}}
@keyframes slideR{from{opacity:0;transform:translateX(160px)}to{opacity:1;transform:none}}
@keyframes cell{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}
@keyframes typeW{from{width:0}to{width:calc(var(--n)*1ch)}}
@keyframes caret{0%{opacity:0}1%{opacity:1}99%{opacity:1}100%{opacity:0}}
@keyframes strike{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes ringPulse{0%{transform:scale(.75);opacity:.65}100%{transform:scale(1.7);opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
@keyframes scanY{0%{top:6%}100%{top:90%}}
@keyframes wipeIn{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes scIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
@keyframes scOut{from{opacity:1}to{opacity:0;transform:scale(1.03)}}
@keyframes sweep{from{transform:translateX(-120%)}to{transform:translateX(220%)}}
@keyframes drift1{0%,100%{transform:translate(0,0)}50%{transform:translate(-120px,140px)}}
@keyframes drift2{0%,100%{transform:translate(0,0)}50%{transform:translate(140px,-120px)}}
@property --n{syntax:'<integer>';initial-value:0;inherits:true}
.cnt:after{counter-reset:c var(--n);content:counter(c)}
`;

/** counter keyframes for a target number: use class cnt + animation:cNN */
export const counterCss = (...targets) => targets.map((t) => `@keyframes c${t}{from{--n:0}to{--n:${t}}}`).join('');

/** QR as inline SVG. anim: {base, spread} animates cells popping from the centre outwards. */
export function qrSvg(text, { fg = '#111315', ec = 'M', rx = 0, anim = null, fill = null, hole = 0 } = {}) {
  const q = QRCode.create(text, { errorCorrectionLevel: ec });
  const n = q.modules.size, mid = n / 2, maxD = Math.hypot(mid, mid);
  let rects = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!q.modules.get(r, c)) continue;
    if (hole && Math.abs(c - mid + .5) < hole && Math.abs(r - mid + .5) < hole) continue;
    const d = Math.hypot(c + .5 - mid, r + .5 - mid) / maxD;
    const st = anim ? `style="transform-box:fill-box;transform-origin:center;${an('cell', .4, +(anim.base + d * anim.spread).toFixed(3), 'cubic-bezier(.3,1.4,.5,1)')}"` : '';
    rects += `<rect x="${c}" y="${r}" width="1.02" height="1.02" ${rx ? `rx="${rx}"` : ''} ${st}/>`;
  }
  const defs = fill ? `<defs><linearGradient id="${fill.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${fill.a}"/><stop offset="1" stop-color="${fill.b}"/></linearGradient></defs>` : '';
  return `<svg viewBox="0 0 ${n} ${n}" style="width:100%;height:100%;display:block" ${rx ? '' : 'shape-rendering="crispEdges"'} fill="${fill ? `url(#${fill.id})` : fg}">${defs}${rects}</svg>`;
}

export const icons = {
  stack: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>',
  loop: '<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2m0 5v-5h-5"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 0 0 4 0"/>',
  brush: '<path d="M14 4l6 6-8 8-6-6 8-8zM6 12l-2 8 8-2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9 2 2 4-4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M14 10h4M14 14h4M6 16c.6-1.5 5.4-1.5 6 0"/>',
  menu: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2.2 1.6-2.6 5.4 0 8v10"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
};
export const svgIcon = (n, color, size = 44, sw = 2) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;

async function openPage(html, w, h, browser) {
  const dir = mkdtempSync(join(tmpdir(), 'qrinst-page-'));
  const file = join(dir, 'p.html');
  writeFileSync(file, html);
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { page, dir };
}
const launch = () => puppeteer.launch({ executablePath: BROWSER, headless: 'new', args: ['--hide-scrollbars', '--disable-gpu', '--font-render-hinting=none'] });

export async function renderPngs(items, w, h) {
  const browser = await launch();
  for (const { html, file } of items) {
    const { page, dir } = await openPage(html, w, h, browser);
    await page.screenshot({ path: join(OUT, file), type: 'png' });
    await page.close(); rmSync(dir, { recursive: true, force: true });
    console.log('png', file);
  }
  await browser.close();
}

export async function renderVideo(html, { w = 1080, h = 1920, seconds, fps = 30, file }) {
  const browser = await launch();
  const { page, dir } = await openPage(html, w, h, browser);
  await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-f', 'lavfi', '-t', String(seconds), '-i', 'anullsrc=r=44100:cl=stereo',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps),
    '-c:a', 'aac', '-shortest', '-movflags', '+faststart', join(OUT, file)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => { ff.on('close', (c) => (c ? rej(new Error('ffmpeg ' + c)) : res())); });
  const total = Math.round(seconds * fps);
  for (let i = 0; i < total; i++) {
    const t = (i / fps) * 1000;
    await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.currentTime = ms; }), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 60 === 0) process.stdout.write(`\r${file} ${i}/${total}`);
  }
  ff.stdin.end();
  await done;
  console.log(`\rvideo ${file} (${seconds}s)        `);
  await browser.close(); rmSync(dir, { recursive: true, force: true });
}

/** dev helper: PNG stills of a video page at given times (seconds) into the scratch dir given by PREVIEW_DIR */
export async function previewFrames(html, { w = 1080, h = 1920, times, prefix }) {
  const browser = await launch();
  const { page, dir } = await openPage(html, w, h, browser);
  await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  for (const t of times) {
    await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.currentTime = ms; }), t * 1000);
    await page.screenshot({ path: join(process.env.PREVIEW_DIR, `${prefix}-${t}.png`), type: 'png' });
  }
  await browser.close(); rmSync(dir, { recursive: true, force: true });
}
