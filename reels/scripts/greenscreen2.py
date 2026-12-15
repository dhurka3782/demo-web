"""Stabilised green-screen replace. Two passes: track the screen quad on every frame, smooth it over time, then composite.
usage: python greenscreen2.py IN.mp4 OUT.mp4 image.png@0 [image2.png@3.0 ...] [--thr=55] [--sigma=3]
"""
import subprocess, sys
import cv2, numpy as np
from scipy.ndimage import gaussian_filter1d

THR = next((int(a.split('=')[1]) for a in sys.argv if a.startswith('--thr=')), 55)
SIG = next((float(a.split('=')[1]) for a in sys.argv if a.startswith('--sigma=')), 3.0)
args = [a for a in sys.argv[1:] if not a.startswith('--')]
src, out, states = args[0], args[1], args[2:]
imgs = [(float((s.split('@') + ['0'])[1]), cv2.imread(s.split('@')[0])) for s in states]
W, H = 1080, 1920

def order(p):
    p = p.reshape(-1, 2).astype(np.float32)
    s = p.sum(1); d = np.diff(p, axis=1).ravel()
    return np.array([p[np.argmin(s)], p[np.argmin(d)], p[np.argmax(s)], p[np.argmax(d)]], np.float32)

def keymask(fr):
    b, g, r = [c.astype(np.int16) for c in cv2.split(fr)]
    m = (((g - np.maximum(r, b)) > THR) & (g > 120)).astype(np.uint8) * 255
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))

def quad_of(m):
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs: return None
    c = max(cs, key=cv2.contourArea)
    if cv2.contourArea(c) < 6000: return None
    q = order(cv2.boxPoints(cv2.minAreaRect(c)))
    ap = cv2.approxPolyDP(cv2.convexHull(c), 0.03 * cv2.arcLength(cv2.convexHull(c), True), True)
    if len(ap) == 4: q = order(ap)
    return q

# pass 1: track
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS); frames = []; quads = []
while True:
    ok, fr = cap.read()
    if not ok: break
    fr = cv2.resize(fr, (W, H), interpolation=cv2.INTER_CUBIC)
    if '--crop-wm' in sys.argv:  # AI watermark top-left: zoom 9% anchored bottom-right
        z = 1.09; fr = cv2.warpAffine(fr, np.float32([[z, 0, -(z - 1) * W], [0, z, -(z - 1) * H]]), (W, H), flags=cv2.INTER_CUBIC)
    frames.append(fr); quads.append(quad_of(keymask(fr)))
n = len(frames)
idx = [i for i, q in enumerate(quads) if q is not None]
Q = np.zeros((n, 8), np.float32)
if idx:
    flat = np.array([quads[i].ravel() for i in idx])
    for k in range(8): Q[:, k] = np.interp(np.arange(n), idx, flat[:, k])
    # reject single-frame outliers (jump vs. median of neighbours), then smooth
    med = np.array([np.median(Q[max(0, i - 3):i + 4], axis=0) for i in range(n)])
    bad = np.abs(Q - med).max(1) > 12
    for k in range(8): Q[:, k] = np.interp(np.arange(n), np.where(~bad)[0], Q[~bad, k])
    Q = gaussian_filter1d(Q, SIG, axis=0, mode='nearest')
print('tracked', len(idx), '/', n, 'frames')

def state_img(t):
    cur = imgs[0][1]
    for i, (st, im) in enumerate(imgs):
        if i and t >= st:
            a = min(1.0, (t - st) / 0.25)
            cur = im if a >= 1 else cv2.addWeighted(imgs[i - 1][1], 1 - a, im, a, 0)
    return cur

ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-',
                       '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
for i, fr in enumerate(frames):
    if idx:
        m = keymask(fr)
        q = Q[i].reshape(4, 2); c = q.mean(0); q = c + (q - c) * 1.015
        ui = state_img(i / fps); h, w = ui.shape[:2]
        M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), q.astype(np.float32))
        warped = cv2.warpPerspective(ui, M, (W, H), flags=cv2.INTER_AREA)
        alpha = cv2.GaussianBlur(m, (5, 5), 0).astype(np.float32)[..., None] / 255.0
        b, g, r = [x.astype(np.int16) for x in cv2.split(fr)]
        f2 = fr.astype(np.int16); f2[..., 1] = np.minimum(f2[..., 1], np.maximum(r, b) + 10)
        fr = (np.clip(f2, 0, 255).astype(np.uint8) * (1 - alpha) + warped * alpha).astype(np.uint8)
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait(); print('done', out)
