import puppeteer from 'puppeteer';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(path) {
  const p = await b.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.setViewport({ width: 540, height: 960 });
  await p.goto('http://localhost:5173/' + path, { waitUntil: 'networkidle2' }); await sleep(3000);
  p.errs = errs; return p;
}
const click = (p, sel) => p.evaluate((s) => document.querySelector(s).click(), sel);
const rep = (n, ok, e) => console.log(ok ? 'PASS' : 'FAIL', n, e && e.length ? 'ERR ' + e.join('|') : '');
let p;
// BuildMart: steel + unit chips
p = await open('buildmart/'); await click(p, '.cat .add[data-i="4"]'); await sleep(300);
await click(p, '.fl-bar'); await sleep(900);
rep('buildmart unit', await p.evaluate(() => /Steel rod/.test(document.body.innerText) && !!document.querySelector('[data-set="u4"]')), p.errs);
// Brew filter
p = await open('brewco/'); await click(p, '.bfil [data-t="hot"]'); await sleep(300);
rep('brew hot filter', await p.evaluate(() => [...document.querySelectorAll('.menu li')].filter((e) => !e.hidden).length === 1 && [...document.querySelectorAll('#more figure')].some((e) => !e.hidden)), p.errs);
// Spice: sides + per-dish portion
p = await open('spicefire/?open=order'); await sleep(1500);
await p.evaluate(() => { document.querySelector('[data-qty="s0"][data-d="1"]').click(); });
await sleep(200);
await p.evaluate(() => { document.querySelector('[data-qty="d0"][data-d="1"]').click(); }); await sleep(200);
await p.evaluate(() => document.querySelector('.fl-next').click()); await sleep(700);
rep('spice portion', await p.evaluate(() => !!document.querySelector('[data-set="pt0"][data-val="Large"]')), p.errs);
await p.evaluate(() => document.querySelector('[data-set="pt0"][data-val="Large"]').click()); await sleep(200);
rep('spice total', await p.evaluate(() => document.querySelector('.fl-sum').innerText.includes('2,950')) , p.errs);
console.log(await p.evaluate(() => document.querySelector('.fl-sum').innerText));
// Sunset check-out
p = await open('sunsetstay/?open=stay'); await sleep(1500);
await p.evaluate(() => document.querySelector('.fl-day:not([disabled])').click()); await sleep(300);
await p.evaluate(() => document.querySelectorAll('[data-set="out"]')[3].click()); await sleep(300);
rep('sunset checkout', await p.evaluate(() => /4 nights/.test(document.querySelector('.fl-body').innerText)), p.errs);
// Frame table, Lumiere slider
p = await open('framestudio/'); rep('frame table', await p.evaluate(() => document.querySelectorAll('.cmp tbody tr').length === 8), p.errs);
p = await open('lumiere/'); await p.evaluate(() => { const i = document.querySelector('.ba-s input'); i.value = 80; i.dispatchEvent(new Event('input', { bubbles: true })); });
rep('lumiere slider', await p.evaluate(() => document.querySelector('.ba-s').style.getPropertyValue('--x') === '80%'), p.errs);
await b.close();
