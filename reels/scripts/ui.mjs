// Renders the phone-screen UI stills to public/ui/*.png
// Usage: node scripts/ui.mjs [variant ...]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { mkdirSync } from 'fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const all = ['qr-edit', 'qr-live', 'qr-menu', 'fav-upload', 'fav-done', 'wv-currency', 'wv-budget'];
const variants = process.argv.length > 2 ? process.argv.slice(2) : all;
mkdirSync(resolve(root, 'public/ui'), { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve(root, 'src/index.jsx'), publicDir: resolve(root, 'public') });
for (const variant of variants) {
  const inputProps = { variant };
  const composition = await selectComposition({ browserExecutable: CHROME, serveUrl, id: 'PhoneUI', inputProps });
  await renderStill({ browserExecutable: CHROME, composition, serveUrl, output: resolve(root, `public/ui/${variant}.png`), inputProps });
  console.log('ui', variant);
}
