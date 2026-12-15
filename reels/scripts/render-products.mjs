// Renders product reels. Usage: node scripts/render-products.mjs [qrinst|faviqo|wayvert ...]
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';
import { PRODUCTS } from '../src/products.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const only = process.argv.slice(2);
mkdirSync(resolve(root, 'out/products'), { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve(root, 'src/index.jsx'), publicDir: resolve(root, 'public') });
for (const id of Object.keys(PRODUCTS).filter((k) => !only.length || only.includes(k))) {
  const inputProps = { cfg: PRODUCTS[id] };
  const composition = await selectComposition({ browserExecutable: CHROME, serveUrl, id: `P-${id}`, inputProps });
  const outputLocation = resolve(root, `out/products/${id}.mp4`);
  await renderMedia({ browserExecutable: CHROME, composition, serveUrl, codec: 'h264', concurrency: 2, outputLocation, inputProps, crf: 18, pixelFormat: 'yuv420p' });
  console.log('rendered', outputLocation);
}
