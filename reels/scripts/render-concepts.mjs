// Renders concept reels. Usage: node scripts/render-concepts.mjs [spicefire|lumiere|aurum|sunsetstay|brewco|framestudio ...]
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';
import { CONCEPTS } from '../src/concepts.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const only = process.argv.slice(2);
mkdirSync(resolve(root, 'out/concepts'), { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve(root, 'src/index.jsx'), publicDir: resolve(root, 'public') });
for (const id of Object.keys(CONCEPTS).filter((k) => !only.length || only.includes(k))) {
  const inputProps = { cfg: CONCEPTS[id] };
  const composition = await selectComposition({ browserExecutable: CHROME, serveUrl, id: `C-${id}`, inputProps });
  const outputLocation = resolve(root, `out/concepts/${id}.mp4`);
  await renderMedia({ browserExecutable: CHROME, composition, serveUrl, codec: 'h264', concurrency: 1, outputLocation, inputProps, crf: 18, pixelFormat: 'yuv420p' });
  console.log('rendered', outputLocation);
}
