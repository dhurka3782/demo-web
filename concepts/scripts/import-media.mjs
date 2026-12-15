// Usage: node scripts/import-media.mjs <site> <folder-with-downloaded-photos>
// Takes the photos in the folder IN FILENAME ORDER, resizes to width 1080 (jpg, ~100-150 KB) and saves them as the exact
// names the site expects in public/media/<site>/. Needs ffmpeg on PATH. Order = the SHOTS list in IMAGE_SHOTLIST.md.
import { readdirSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';

const NAMES = {
  threadhouse: ['hero-2', 'hero-3', 'cat-1', 'cat-2', 'cat-3', 'cat-4', 'p-1', 'p-2', 'p-3', 'p-4', 'p-5', 'p-6', 'p-7', 'p-8'],
  buildmart: ['job-1', 'job-2', 'job-3', 'cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6'],
  volthub: ['p-1', 'p-2', 'p-3', 'p-4', 'p-5', 'p-6'],
};
const [site, dir] = process.argv.slice(2);
if (!NAMES[site] || !dir) { console.error('usage: node scripts/import-media.mjs <threadhouse|buildmart|volthub> <folder>'); process.exit(1); }
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const out = join(import.meta.dirname, '..', 'public', 'media', site);
mkdirSync(out, { recursive: true });
files.slice(0, NAMES[site].length).forEach((f, i) => {
  const dest = join(out, NAMES[site][i] + '.jpg');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(dir, f), '-vf', 'scale=1080:-2', '-q:v', '5', dest]);
  console.log(f, '->', dest);
});
if (files.length < NAMES[site].length) console.log(`only ${files.length} of ${NAMES[site].length} slots filled; the rest keep the emoji fallback`);
