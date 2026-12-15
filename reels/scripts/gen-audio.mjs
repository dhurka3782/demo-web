// Generates original (copyright-free) sound: two whooshes + a soft 4-bar beat. No external audio is used.
// Trending / licensed music is added inside Instagram when you post, never baked into the file.
import { writeFileSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/audio');
mkdirSync(out, { recursive: true });
const SR = 44100;

function wav(name, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  let peak = 0;
  for (const v of samples) peak = Math.max(peak, Math.abs(v));
  const g = peak > 0 ? 0.9 / peak : 1;
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i] * g)) * 32767), 44 + i * 2);
  writeFileSync(resolve(out, name), buf);
  console.log('wrote', name, (n / SR).toFixed(1) + 's');
}

// whoosh: band-passed noise whose centre frequency sweeps up (rise) or down (fall)
function whoosh(sec, rise) {
  const n = Math.floor(sec * SR), o = new Float32Array(n);
  let lp = 0, bp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const env = Math.sin(Math.PI * Math.pow(t, rise ? 1.6 : 0.6)) ** 2;
    const fc = rise ? 300 + 5000 * t * t : 5000 - 4600 * t;
    const f = 2 * Math.sin((Math.PI * fc) / SR);
    const x = Math.random() * 2 - 1;
    lp += f * bp; const hp = x - lp - 0.35 * bp; bp += f * hp;
    o[i] = bp * env;
  }
  return o;
}

// soft beat: 90 bpm, kick on 1 & 3, quiet hat on offbeats, 4 bars (~10.7s)
function beat() {
  const bpm = 90, spb = 60 / bpm, bars = 4, n = Math.floor(bars * 4 * spb * SR), o = new Float32Array(n);
  const kick = (at) => {
    for (let i = 0; i < SR * 0.35; i++) {
      const t = i / SR, f = 48 + 90 * Math.exp(-t * 22);
      const idx = at + i; if (idx >= n) break;
      o[idx] += Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 9) * 0.9;
    }
  };
  const hat = (at) => {
    let prev = 0;
    for (let i = 0; i < SR * 0.05; i++) {
      const x = Math.random() * 2 - 1, y = x - prev; prev = x;
      const idx = at + i; if (idx >= n) break;
      o[idx] += y * Math.exp(-i / (SR * 0.012)) * 0.12;
    }
  };
  for (let b = 0; b < bars * 4; b++) {
    const at = Math.floor(b * spb * SR);
    if (b % 4 === 0 || b % 4 === 2) kick(at);
    hat(at + Math.floor(spb * 0.5 * SR));
  }
  return o;
}

wav('whoosh-in.wav', whoosh(0.9, true));
wav('whoosh-out.wav', whoosh(0.8, false));
wav('beat.wav', beat());
