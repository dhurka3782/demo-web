"""Synthesises original (royalty-free) soundtracks and muxes them into the videos.

Status: chill synth-tech, 96 BPM, beat drops in with the terminal scene.
Reel:   punchy 124 BPM house-ish beat with a hit on every wipe.
Usage:  python engine/audio.py   (needs numpy, scipy; ffmpeg path via FFMPEG env or default)
"""
import os, shutil, subprocess, tempfile, wave
import numpy as np
from scipy import signal

SR = 44100
FFMPEG = os.environ.get("FFMPEG") or "C:/Users/myyuv/AppData/Local/Programs/Python/Python312/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe"
OUT = os.path.join(os.path.dirname(__file__), "..", "out")
rng = np.random.default_rng(7)


def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d)
def lp(x, fc, order=2): return signal.sosfilt(signal.butter(order, fc, 'low', fs=SR, output='sos'), x)
def hp(x, fc, order=2): return signal.sosfilt(signal.butter(order, fc, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi): return signal.sosfilt(signal.butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)


class Track:
    def __init__(self, seconds):
        self.n = int(seconds * SR)
        self.l = np.zeros(self.n); self.r = np.zeros(self.n)
        self.duck = np.ones(self.n)

    def add(self, t, x, gain=1.0, pan=0.0):
        i = int(t * SR)
        if i >= self.n: return
        x = x[: self.n - i] * gain
        self.l[i:i + len(x)] += x * (1 - max(pan, 0)); self.r[i:i + len(x)] += x * (1 + min(pan, 0))

    def add_ducked(self, t, x, gain=1.0, pan=0.0):
        i = int(t * SR)
        if i >= self.n: return
        x = x[: self.n - i] * self.duck[i:i + len(x[: self.n - i])] * gain
        self.l[i:i + len(x)] += x * (1 - max(pan, 0)); self.r[i:i + len(x)] += x * (1 + min(pan, 0))

    def kick_duck(self, t, depth=.65, rel=.22):
        i = int(t * SR); m = min(int(rel * SR) * 2, self.n - i)
        if m <= 0: return
        k = 1 - depth * np.exp(-np.arange(m) / (rel * SR))
        self.duck[i:i + m] = np.minimum(self.duck[i:i + m], k)

    def render(self, fade_in=.25, fade_out=1.4, peak=.66):
        l, r = self.l.copy(), self.r.copy()
        # gentle bus: soft clip, then normalise
        l, r = np.tanh(l * 1.15), np.tanh(r * 1.15)
        fi, fo = int(fade_in * SR), int(fade_out * SR)
        g = np.ones(self.n); g[:fi] = np.linspace(0, 1, fi); g[-fo:] = np.linspace(1, 0, fo) ** 1.5
        l, r = l * g, r * g
        m = max(np.abs(l).max(), np.abs(r).max()); l, r = l / m * peak, r / m * peak
        return np.stack([l, r], 1)


def kick(length=.42, f0=130, f1=46):
    n = int(length * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 32)) / SR
    return np.sin(ph) * np.exp(-t / .13) * 1.1 + 0.25 * hp(rng.standard_normal(n), 2000) * np.exp(-t / .006)

def clap(length=.3):
    n = int(length * SR); t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 900, 3800)
    e = sum(np.exp(-np.clip(t - d, 0, None) / .035) * (t >= d) for d in (0, .012, .024)) * .6 + np.exp(-t / .11) * .5
    return x * e * .7

def hat(open_=False):
    n = int((.25 if open_ else .07) * SR); t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 7000) * np.exp(-t / (.07 if open_ else .018)) * .5

def bass(m, length):
    n = int(length * SR); t = np.arange(n) / SR; f = mtof(m)
    x = np.sin(2 * np.pi * f * t) + .35 * signal.sawtooth(2 * np.pi * f * t)
    return lp(x, 420) * np.minimum(t / .008, 1) * np.exp(-t / (length * .8)) * .9

def pluck(m, length=.5, bright=3500):
    n = int(length * SR); t = np.arange(n) / SR; f = mtof(m)
    x = signal.sawtooth(2 * np.pi * f * t) + signal.sawtooth(2 * np.pi * f * 1.005 * t)
    x = lp(x, bright) * env(n, .004, length * .35)
    return x * .5

def pad(notes, length, bright=1400):
    n = int(length * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for m in notes:
        f = mtof(m)
        for dt in (-.006, 0, .006):
            x += signal.sawtooth(2 * np.pi * f * (1 + dt) * t)
    x = lp(x, bright)
    a = np.minimum(t / (length * .35), 1) * np.minimum((length - t) / (length * .3), 1)
    return x * np.clip(a, 0, 1) * .16

def whoosh(length=.9, up=True):
    n = int(length * SR); t = np.arange(n) / SR; u = t / length
    x = rng.standard_normal(n)
    bands = [(250, 900, .0), (900, 3000, .5), (3000, 9000, 1.0)]  # crossfading bands = smooth sweep, no clicks
    out = np.zeros(n)
    for lo, hi, centre in bands:
        c = centre if up else 1 - centre
        out += bp(x, lo, hi) * np.exp(-((u - (.35 + .6 * c)) ** 2) / .05)
    e_ = u ** 1.6 if up else (1 - u) ** 1.6
    return out * e_ * 1.4

def impact():
    n = int(1.0 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 52 * t * np.exp(-t * .6)) * np.exp(-t / .38) * .9
            + lp(rng.standard_normal(n), 1800) * np.exp(-t / .12) * .35)

def sparkle(m):
    n = int(.6 * SR); t = np.arange(n) / SR; f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2 * t)) * env(n, .002, .18) * .22


def chord_notes(root, minor=True): return [root, root + (3 if minor else 4), root + 7]


def make(spec):
    bpm, dur, beat_in, hits, prog, style = spec['bpm'], spec['dur'], spec['beat_in'], spec['hits'], spec['prog'], spec['style']
    tr = Track(dur); beat = 60 / bpm; bar = beat * 4
    nbars = int(dur / bar) + 1
    # kick positions first (for ducking)
    kicks = []
    if style == 'reel':
        for b in range(int(beat_in / beat), int(dur / beat)): kicks.append(b * beat)
    else:
        for bi in range(nbars):
            for off in (0, 2.5):  # beat 1 and the "and" of 3: laid back
                t = bi * bar + off * beat
                if t >= beat_in and t < dur - .5: kicks.append(t)
    for t in kicks: tr.kick_duck(t, .6 if style == 'reel' else .45)

    # harmony
    for bi in range(nbars):
        t0 = bi * bar
        if t0 >= dur: break
        root = prog[bi % len(prog)]
        notes = [root + 12 + x for x in (0, 3, 7)] if True else []
        tr.add_ducked(t0, pad([root + 12, root + 15, root + 19, root + 24], bar * 1.05), 1.0 if style == 'status' else .8, 0)
        # bass
        if t0 >= beat_in - bar * .01:
            pat = [0, 1.5, 2, 3.5] if style == 'status' else [0.5, 1.5, 2.5, 3.5]
            for q in pat:
                tb = t0 + q * beat
                if tb < dur: tr.add_ducked(tb, bass(root, beat * (.9 if style == 'status' else .45)), .85 if style == 'status' else .8)
        # arp (16ths for reel, 8ths for status)
        step = beat / 4 if style == 'reel' else beat / 2
        seq = [0, 7, 12, 7, 15, 12, 7, 3] if style == 'reel' else [0, 7, 12, 15, 12, 7, 15, 19]
        k = 0; t = t0
        while t < t0 + bar - 1e-6 and t < dur:
            if t >= (beat_in * .55 if style == 'status' else 0):
                m = root + 12 + seq[k % len(seq)]
                tr.add_ducked(t, pluck(m, .45 if style == 'status' else .22, 2600 if style == 'status' else 4200), .55 if style == 'status' else .42, pan=((k % 4) - 1.5) * .18)
            k += 1; t += step

    # drums
    for t in kicks: tr.add(t, kick(), .95 if style == 'reel' else .8)
    for bi in range(nbars):
        t0 = bi * bar
        if t0 + bar < beat_in: continue
        for q in (1, 3):
            t = t0 + q * beat
            if beat_in <= t < dur - .4: tr.add(t, clap(), .55 if style == 'reel' else .4, pan=.05)
        for e in range(8):
            t = t0 + e * beat / 2
            if beat_in <= t < dur - .3:
                tr.add(t, hat(e % 4 == 3 and style == 'reel'), .5 if (e % 2) else .32, pan=-.1)
        if style == 'reel':
            for e in range(8):
                t = t0 + e * beat / 2 + beat / 4
                if beat_in <= t < dur - .3: tr.add(t, hat(False), .18, pan=.15)

    # scene-transition FX: riser into the hit, impact on the hit, sparkle after
    for t in hits:
        if t > .8:
            tr.add(t - .55, whoosh(.55, True), .55 if style == 'reel' else .35)
        tr.add(t, impact(), .5 if style == 'reel' else .32)
        tr.add(t + .08, sparkle(root_note(prog, t, bar) + 24), .5, pan=.2)
    # opening hit
    tr.add(0.0, impact(), .45)
    return tr.render(fade_out=1.6 if style == 'status' else 1.3)


def root_note(prog, t, bar): return prog[int(t // bar) % len(prog)]


A2, F2, C3, G2 = 45, 41, 48, 43   # Am F C G (bass register)

SPECS = {
    'whatsapp-status.mp4': dict(bpm=96, dur=20.0, beat_in=3.0, hits=[3.0, 9.2, 13.9, 16.5], prog=[A2, F2, C3, G2], style='status'),
    'instagram-reel.mp4': dict(bpm=124, dur=28.5, beat_in=0.0, hits=[2.5, 4.9, 7.3, 9.7, 12.1, 14.5, 16.9, 19.3, 21.7, 24.3], prog=[A2, F2, C3, G2], style='reel'),
}


def write_wav(path, data):
    pcm = (np.clip(data, -1, 1) * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())


if __name__ == '__main__':
    tmp = tempfile.mkdtemp()
    for name, spec in SPECS.items():
        wav = os.path.join(tmp, name + '.wav')
        write_wav(wav, make(spec))
        src = os.path.join(OUT, name)
        dst = os.path.join(tmp, 'mux_' + name)
        subprocess.run([FFMPEG, '-y', '-loglevel', 'error', '-i', src, '-i', wav, '-map', '0:v', '-map', '1:a',
                        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', dst], check=True)
        shutil.move(dst, src)
        # keep standalone audio for reuse (e.g. Instagram "original audio")
        subprocess.run([FFMPEG, '-y', '-loglevel', 'error', '-i', wav, '-b:a', '192k', os.path.join(OUT, name.replace('.mp4', '-audio.m4a'))], check=True)
        print('audio ->', name)
