// Renders the final reels (MP4) and the portfolio carousel (PNG).
// Usage: node scripts/render.mjs [reels|slides|all] [site ...]
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync, existsSync } from 'fs';
import { SITES } from './sites.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const mode = process.argv[2] || 'all';
const only = process.argv.slice(3);
mkdirSync(resolve(root, 'out/reels'), { recursive: true });
mkdirSync(resolve(root, 'out/carousel'), { recursive: true });

const serveUrl = await bundle({ entryPoint: resolve(root, 'src/index.jsx'), publicDir: resolve(root, 'public') });
const keys = Object.keys(SITES).filter((k) => (only.length ? only.includes(k) : SITES[k].enabled));

if (mode === 'laptop' || mode === 'all') {
  mkdirSync(resolve(root, 'out/laptop'), { recursive: true });
  for (const k of keys) {
    const s = SITES[k];
    if (!existsSync(resolve(root, `public/clips/${k}-desk.mp4`))) { console.log('skip (no desktop clip, run: npm run record -- --desk):', k); continue; }
    const inputProps = { site: k, name: s.name, accent: s.accent, hookEn: s.hookEn, hookTa: s.hookTa, trimStart: 1.5 };
    const comp = await selectComposition({ browserExecutable: CHROME, serveUrl, id: 'LaptopReel', inputProps });
    const outputLocation = resolve(root, `out/laptop/${k}.mp4`);
    await renderMedia({ browserExecutable: CHROME, composition: comp, serveUrl, codec: 'h264', concurrency: 2, outputLocation, inputProps, crf: 18, pixelFormat: 'yuv420p' });
    console.log('rendered', outputLocation);
  }
}

if (mode === 'reels' || mode === 'all') {
  for (const k of keys) {
    const s = SITES[k];
    if (!existsSync(resolve(root, `public/clips/${k}.mp4`))) { console.log('skip (no clip, run npm run record):', k); continue; }
    const inputProps = { site: k, name: s.name, kind: s.kind, accent: s.accent, hookEn: s.hookEn, hookTa: s.hookTa, trimStart: 1.6 };
    const comp = await selectComposition({ browserExecutable: CHROME, serveUrl, id: 'Reel', inputProps });
    const outputLocation = resolve(root, `out/reels/${k}.mp4`);
    await renderMedia({ browserExecutable: CHROME, composition: comp, serveUrl, codec: 'h264', concurrency: 2, outputLocation, inputProps, crf: 18, pixelFormat: 'yuv420p' });
    console.log('rendered', outputLocation);
  }
}

if (mode === 'slides' || mode === 'all') {
  const lines = {
    spicefire: 'Counter preloader, pinned dish scroll',
    lumiere: 'The light follows your cursor',
    brewco: 'Scroll to pour the coffee',
    aurum: 'A 3D gold ring that follows your scroll',
    sunsetstay: 'Scroll and the day turns to night',
  };
  const list = Object.keys(SITES).filter((k) => SITES[k].enabled);
  const slides = [
    { variant: 'cover' },
    ...list.map((k, i) => ({ variant: 'site', site: k, name: SITES[k].name, kind: SITES[k].kind, line: lines[k], accent: SITES[k].accent, index: i + 1, total: list.length })),
    { variant: 'contact' },
  ];
  for (let i = 0; i < slides.length; i++) {
    const inputProps = slides[i];
    const comp = await selectComposition({ browserExecutable: CHROME, serveUrl, id: 'Slide', inputProps });
    const output = resolve(root, `out/carousel/${String(i + 1).padStart(2, '0')}-${inputProps.site || inputProps.variant}.png`);
    await renderStill({ browserExecutable: CHROME, composition: comp, serveUrl, output, inputProps });
    console.log('slide', output);
  }
}
