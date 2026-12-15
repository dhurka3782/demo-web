// Captures hero screenshots: reels/public/shots/<site>.jpg (carousel) and concepts/public/og/<site>.jpg (link preview 1200x630).
import puppeteer from 'puppeteer';
import { createServer } from '../../concepts/node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';
import { SITES } from './sites.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const concepts = resolve(here, '../../concepts');
const shots = resolve(here, '../public/shots');
const og = resolve(concepts, 'public/og');
mkdirSync(shots, { recursive: true });
mkdirSync(og, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });

for (const [k, s] of Object.entries(SITES)) {
  const p = await browser.newPage();
  await p.setViewport({ width: 540, height: 960, deviceScaleFactor: 2 });
  await p.goto(`${base}${s.path}?rec=1`, { waitUntil: 'networkidle0' });
  await sleep(5000);
  await p.screenshot({ path: resolve(shots, `${k}.jpg`), type: 'jpeg', quality: 88 });
  await p.setViewport({ width: 1200, height: 630 });
  await p.reload({ waitUntil: 'networkidle0' });
  await sleep(5000);
  await p.screenshot({ path: resolve(og, `${k}.jpg`), type: 'jpeg', quality: 85 });
  await p.close();
  console.log('shots', k);
}
const p = await browser.newPage();
await p.setViewport({ width: 1200, height: 630 });
await p.goto(base, { waitUntil: 'networkidle0' });
await sleep(1000);
await p.screenshot({ path: resolve(og, 'hub.jpg'), type: 'jpeg', quality: 85 });
await browser.close();
await server.close();
