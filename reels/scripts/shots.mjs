// Quick visual check of the concept sites: node scripts/shots.mjs <outdir> [--desk]
// Takes a few screenshots per site at fixed scroll anchors.
import puppeteer from 'puppeteer';
import { createServer } from '../../concepts/node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';

const here = dirname(fileURLToPath(import.meta.url));
const concepts = resolve(here, '../../concepts');
const out = process.argv[2] || resolve(here, '../out/shots');
const DESK = process.argv.includes('--desk');
mkdirSync(out, { recursive: true });
// [selector to scroll to, extra px offset]
const SHOTS = {
  spicefire: [['#info', 0], ['.ex-grid', 0]],
  lumiere: [['#info', 0], ['.ex-grid', 0]],
  aurum: [['#info', 0], ['.ex-grid', 0]],
  sunsetstay: [['#info', 0], ['.ex-grid', 0]],
  brewco: [['#info', 0], ['.ex-grid', 0]],
  framestudio: [['#info', 0], ['.ex-grid', 0]],
};
const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), server: { port: 5198, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const only = process.argv.slice(3).filter((a) => !a.startsWith('--'));
for (const [k, list] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(k)) continue;
  const page = await browser.newPage();
  await page.setViewport(DESK ? { width: 1280, height: 800 } : { width: 430, height: 900, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await page.goto(`${base}${k}/`, { waitUntil: 'load', timeout: 60000 });
  await sleep(3800);
  let n = 0;
  for (const [sel, off] of list) {
    await page.evaluate((s, o) => { const e = document.querySelector(s); window.scrollTo(0, e.getBoundingClientRect().top + scrollY + o); }, sel, off);
    await sleep(1600);
    await page.screenshot({ path: resolve(out, `${k}-${++n}.png`) });
  }
  await page.close();
}
await browser.close();
await server.close();
