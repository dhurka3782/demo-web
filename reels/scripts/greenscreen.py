"""Replace the green phone screen in an AI clip with a UI image, tracked per frame.

usage: python greenscreen.py IN.mp4 OUT.mp4 STATE [STATE ...] [--crop-wm]
STATE = image.png@start_sec   (first state starts at 0; later states cross-fade in over 0.25s)
Output: 1080x1920 h264, original audio dropped.
"""
import subprocess, sys
import cv2
import numpy as np

THR = next((int(a.split('=')[1]) for a in sys.argv if a.startswith('--thr=')), 55)
args = [a for a in sys.argv[1:] if not a.startswith('--')]
crop_wm = '--crop-wm' in sys.argv
src, out, states = args[0], args[1], args[2:]
imgs = []
for s in states:
    p, t = (s.split('@') + ['0'])[:2]
    im = cv2.imread(p)
    imgs.append((float(t), im))

cap = cv2.VideoCapture(src)
fps = cap.get(cv2.CAP_PROP_FPS)
W, H = 1080, 1920
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-',
                       '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)

def order_quad(pts):
    pts = pts.reshape(-1, 2).astype(np.float32)
    s = pts.sum(1); d = np.diff(pts, axis=1).ravel()
    return np.array([pts[np.argmin(s)], pts[np.argmin(d)], pts[np.argmax(s)], pts[np.argmax(d)]], np.float32)  # tl,tr,br,bl

def state_img(t):
    cur = imgs[0][1]
    for i, (st, im) in enumerate(imgs):
        if t >= st:
            if i == 0: cur = im
            else:
                a = min(1.0, (t - st) / 0.25)
                cur = cv2.addWeighted(imgs[i - 1][1] if a < 1 else im, 1 - a, im, a, 0) if a < 1 else im
    return cur

prev_quad = None
n = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    fr = cv2.resize(fr, (W, H), interpolation=cv2.INTER_CUBIC)
    if crop_wm:  # CapCut AI watermark sits top-left: zoom 9% anchored bottom-right
        z = 1.09
        fr = cv2.warpAffine(fr, np.float32([[z, 0, -(z - 1) * W], [0, z, -(z - 1) * H]]), (W, H), flags=cv2.INTER_CUBIC)
    b, g, r = [c.astype(np.int16) for c in cv2.split(fr)]
    mask = ((g - np.maximum(r, b)) > THR) & (g > 120)
    mask = mask.astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    if THR < 55: mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=3)
    cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    quad = None
    if cs:
        c = max(cs, key=cv2.contourArea)
        if cv2.contourArea(c) > 6000:
            quad = order_quad(cv2.boxPoints(cv2.minAreaRect(c)))
            hull = cv2.convexHull(c)
            ap = cv2.approxPolyDP(hull, 0.03 * cv2.arcLength(hull, True), True)
            if len(ap) == 4: quad = order_quad(ap)
    if '--despill' in sys.argv:
        fr2 = fr.astype(np.int16); fr2[..., 1] = np.minimum(fr2[..., 1], np.maximum(r, b) + 6)
        fr = np.clip(fr2, 0, 255).astype(np.uint8)
    elif quad is not None and imgs:
        prev_quad = quad if prev_quad is None else 0.5 * prev_quad + 0.5 * quad  # light smoothing
        ui = state_img(n / fps)
        h, w = ui.shape[:2]
        # grow quad ~1.5% so the UI always covers the keyed region
        ctr = prev_quad.mean(0); q = ctr + (prev_quad - ctr) * 1.015
        M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), q)
        warped = cv2.warpPerspective(ui, M, (W, H), flags=cv2.INTER_AREA)
        alpha = cv2.GaussianBlur(mask, (5, 5), 0).astype(np.float32)[..., None] / 255.0
        # despill: pull remaining green out of edge pixels
        spill = np.clip(g - np.maximum(r, b), 0, None)
        fr2 = fr.astype(np.int16); fr2[..., 1] = np.minimum(fr2[..., 1], np.maximum(r, b) + 10)
        fr = np.clip(fr2, 0, 255).astype(np.uint8)
        fr = (fr * (1 - alpha) + warped * alpha).astype(np.uint8)
    ff.stdin.write(fr.tobytes())
    n += 1
ff.stdin.close(); ff.wait(); cap.release()
print('done', out, n, 'frames')
