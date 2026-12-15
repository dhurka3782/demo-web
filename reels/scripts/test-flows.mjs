// Smoke test for the concept conversion flows: drives every flow to the confirmation screen on a phone
// viewport, screenshots each step, and reports console errors.
// Usage: node scripts/test-flows.mjs [site ...] [--desk] [--out=<dir>]
import puppeteer from 'puppeteer';
import { createServer } from '../../concepts/node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';

const here = dirname(fileURLToPath(import.meta.url));
const concepts = resolve(here, '../../concepts');
const args = process.argv.slice(2);
const DESK = args.includes('--desk');
const outArg = args.find((a) => a.startsWith('--out='));
const out = outArg ? outArg.slice(6) : resolve(here, '../out/flow-tests');
mkdirSync(out, { recursive: true });
const FLOWS = { spicefire: 'order', lumiere: 'book', aurum: 'estimate', sunsetstay: 'stay', brewco: 'preorder', framestudio: 'date' };
const want = args.filter((a) => !a.startsWith('--'));
const keys = Object.keys(FLOWS).filter((k) => !want.length || want.includes(k));

const server = await createServer({ root: concepts, configFile: resolve(concepts, 'vite.config.js'), server: { port: 5199, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;

for (const k of keys) {
  const page = await browser.newPage();
  await page.setViewport(DESK ? { width: 1280, height: 800, deviceScaleFactor: 1 } : { width: 540, height: 960, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.goto(`${base}${k}/?rec=1&open=${FLOWS[k]}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('.fl.on', { timeout: 15000 }).catch(() => errors.push('flow did not open'));
  await sleep(900);
  let step = 0, doneOk = false;
  for (let guard = 0; guard < 8; guard++) {
    // act on the current step like a user would
    await page.evaluate(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const body = document.querySelector('.fl-body');
      const click = async (el) => { el && el.click(); await sleep(60); };
      for (const q of body.querySelectorAll('.fl-row [data-d="1"]')) { await click(q); break; }
      const days = [...body.querySelectorAll('.fl-day:not(:disabled)')];
      if (days.length) await click(days[2] || days[0]);
      const cals = [...body.querySelectorAll('.fl-cal:not(:disabled)')];
      if (cals.length) await click(cals[Math.min(9, cals.length - 1)]);
      const slots = [...document.querySelectorAll('.fl-slot:not(:disabled)')];
      if (slots.length) await click(slots[1] || slots[0]);
      const opts = [...document.querySelectorAll('.fl-opt')];
      if (opts.length && !document.querySelector('.fl-opt.on')) await click(opts[Math.min(1, opts.length - 1)]);
      const chips = [...document.querySelectorAll('.fl-chip')];
      if (chips.length && !document.querySelector('.fl-chip.on')) await click(chips[0]);
      for (const i of body.querySelectorAll('input[data-in]')) {
        i.value = i.dataset.in === 'phone' ? '0771234567' : i.dataset.in === 'addr' ? '12 Main Street' : 'Anbu';
        i.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    await sleep(350);
    await page.screenshot({ path: resolve(out, `${k}-${String(++step).padStart(2, '0')}.png`) });
    const state = await page.evaluate(() => {
      const n = document.querySelector('.fl-next');
      return { disabled: n.disabled, label: n.textContent, done: document.querySelector('.fl-sheet').classList.contains('done') };
    });
    if (state.done) { doneOk = true; break; }
    if (state.disabled) { errors.push(`step ${step}: Continue stays disabled after filling`); break; }
    await page.click('.fl-next');
    await sleep(900);
    if (await page.evaluate(() => document.querySelector('.fl-sheet').classList.contains('done'))) {
      await sleep(900);
      await page.screenshot({ path: resolve(out, `${k}-${String(++step).padStart(2, '0')}-done.png`) });
      doneOk = true;
      break;
    }
  }
  if (!doneOk) errors.push('never reached confirmation');
  console.log(errors.length ? `FAIL ${k}: ${errors.join(' | ')}` : `ok   ${k} (${step} shots)`);
  bad += errors.length ? 1 : 0;
  await page.close();
}
await browser.close();
await server.close();
process.exit(bad ? 1 : 0);
