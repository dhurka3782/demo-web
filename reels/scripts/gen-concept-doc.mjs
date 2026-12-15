// Writes ../CONCEPT_REELS.md (voice transcripts + scene plan) from src/concepts.js, so the doc never drifts from the reels.
import { CONCEPTS } from '../src/concepts.js';
import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
const here = dirname(fileURLToPath(import.meta.url));

const ORDER = ['spicefire', 'lumiere', 'aurum', 'sunsetstay', 'brewco', 'framestudio'];
const TITLE = {
  spicefire: 'Spice & Fire (restaurant): order flow', lumiere: 'Lumière (salon / bridal): booking flow', aurum: 'Aurum (jewellery): price + private viewing',
  sunsetstay: 'Sunset Stay (guesthouse): booking request', brewco: 'Brew & Co (café): pre-order, skip the queue', framestudio: 'Frame Studio (photographer): free-date calendar',
};
const words = (s) => s.trim().split(/\s+/).length;
let md = `# Concept reels: voice transcripts

Generated from \`reels/src/concepts.js\` (run \`node scripts/gen-concept-doc.mjs\` in \`reels/\` after editing). 6 reels, one per concept site.

**How to give me the voice:** read each transcript in your own voice (same ElevenLabs voice as the product reels is fine), one file per reel, and drop them in \`reels/public/vo3/\` named \`spicefire.mp3\`, \`lumiere.mp3\`, \`aurum.mp3\`, \`sunsetstay.mp3\`, \`brewco.mp3\`, \`framestudio.mp3\`. Tell me "concept voice vandhuduchu" and I retime every scene to your sentences and re-render.

- Read it as **one continuous take**, normal speed, with a small pause between lines (the numbers in brackets are only my timing guess, do not rush).
- Keep the English words (Scroll, DM, concept, website, booking...) as written.
- Reels are about **35 to 40 seconds**. Draft versions without voice are in \`reels/out/concepts/\`.
- Last line of every reel is the call to action: it plays over the end card ("Need a website for your business?", email + DM).

`;
for (const id of ORDER) {
  const c = CONCEPTS[id];
  const total = c.scenes.reduce((a, s) => a + s.dur, 0) + c.endSec;
  md += `---\n\n## ${TITLE[id]}\n\nReel length about ${total.toFixed(0)} s (draft, no voice). File to send: \`${id}.mp3\`\n\n### Transcript (read this)\n\n`;
  const lines = [...c.scenes.map((s) => [s.say, s.dur]), [c.endSay, c.endSec]];
  md += lines.map(([t]) => t).join(' ') + '\n\n';
  md += `### Line by line (so you can see what is on screen)\n\n| # | Say | On screen | Target |\n|---|---|---|---|\n`;
  c.scenes.forEach((s, i) => { md += `| ${i + 1} | ${s.say} | ${s.en.join(' ')} | ~${s.dur.toFixed(1)} s (${words(s.say)} words) |\n`; });
  md += `| ${c.scenes.length + 1} | ${c.endSay} | End card: Need a website for your business? | ~${c.endSec.toFixed(1)} s |\n\n`;
}
writeFileSync(resolve(here, '../../CONCEPT_REELS.md'), md);
console.log('wrote CONCEPT_REELS.md');
