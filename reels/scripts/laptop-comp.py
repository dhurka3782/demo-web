# Puts the desktop recording (public/sclips/d-<site>.mp4) onto the green screen of the AI laptop clip
# (public/pclips/c-<site>-laptop.mp4) frame by frame (tracks the green quad). Output public/pclips/c-<site>-lap.mp4
import cv2, numpy as np, sys, subprocess, os
R = 'd:/Development/Projects/product/post/reels/'
FF = R + 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
CROP = 40  # px cut from the top to drop the AI watermark, then scaled back
def order(p):
    s = p.sum(1); d = np.diff(p, axis=1).ravel()
    return np.array([p[s.argmin()], p[d.argmin()], p[s.argmax()], p[d.argmax()]], np.float32)  # tl tr br bl
def quad(mask):
    cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs: return None
    c = max(cs, key=cv2.contourArea)
    if cv2.contourArea(c) < 4000: return None
    h = cv2.convexHull(c); per = cv2.arcLength(h, True)
    for e in np.linspace(0.01, 0.1, 19):
        a = cv2.approxPolyDP(h, e * per, True)
        if len(a) == 4: return order(a.reshape(-1, 2).astype(np.float32))
    return order(cv2.boxPoints(cv2.minAreaRect(h)))
def run(site):
    cap = cv2.VideoCapture(R + f'public/pclips/c-{site}-laptop.mp4'); dk = cv2.VideoCapture(R + f'public/sclips/d-{site}.mp4')
    fps = cap.get(cv2.CAP_PROP_FPS) or 24; W = int(cap.get(3)); H = int(cap.get(4))
    dfps = dk.get(cv2.CAP_PROP_FPS) or 30; dframes = []
    while True:
        ok, f = dk.read()
        if not ok: break
        dframes.append(f)
    tmp = R + f'public/pclips/_{site}.avi'
    out = cv2.VideoWriter(tmp, cv2.VideoWriter_fourcc(*'MJPG'), fps, (W, H))
    # pass 1: read frames + track the green quad; drop leading/trailing frames with no usable quad
    frames, quads = [], []
    lastq = None
    while True:
        ok, f = cap.read()
        if not ok: break
        f = cv2.resize(f[CROP:], (W, H), interpolation=cv2.INTER_CUBIC)
        m = cv2.inRange(cv2.cvtColor(f, cv2.COLOR_BGR2HSV), (40, 90, 70), (85, 255, 255))
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        q = quad(m)
        frames.append((f, m)); quads.append(q)
    areas = [cv2.contourArea(q) for q in quads if q is not None]
    med = float(np.median(areas))
    quads = [q if (q is not None and abs(cv2.contourArea(q) / med - 1) < 0.3) else None for q in quads]  # drop partial / glare frames
    ok_i = [k for k, q in enumerate(quads) if q is not None]
    lo, hi = ok_i[0], ok_i[-1]
    print(site, 'usable frames', lo, '-', hi, 'of', len(frames))
    prev = None; i = 0
    for k in range(lo, hi + 1):
        f, m = frames[k]; q = quads[k] if quads[k] is not None else prev
        prev = q if prev is None else prev * 0.5 + q * 0.5
        q = prev
        d = dframes[min(len(dframes) - 1, int(i / fps * dfps))]
        dh, dw = d.shape[:2]
        M = cv2.getPerspectiveTransform(np.float32([[0, 0], [dw, 0], [dw, dh], [0, dh]]), q)
        w = cv2.warpPerspective(d, M, (W, H), flags=cv2.INTER_AREA)
        a = np.zeros((H, W), np.uint8); cv2.fillConvexPoly(a, q.astype(np.int32), 255)
        a = cv2.GaussianBlur(a, (3, 3), 0).astype(np.float32)[..., None] / 255
        f = (f * (1 - a) + w * 0.96 * a).astype(np.uint8)
        # despill: any green left near the screen becomes neutral
        b_, g_, r_ = [f[..., c].astype(np.int16) for c in range(3)]
        sp = (g_ > np.maximum(r_, b_) + 40)
        near = cv2.dilate(a.squeeze().astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        sp &= near
        f[..., 1] = np.where(sp, np.maximum(r_, b_), g_).astype(np.uint8)
        out.write(f); i += 1
    out.release()
    final = R + f'public/pclips/c-{site}-lap.mp4'
    subprocess.run([FF, '-y', '-loglevel', 'error', '-i', tmp, '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '18', '-movflags', '+faststart', final], check=True)
    os.remove(tmp); print(site, i, 'frames ->', final)
for s in (sys.argv[1:] or ['spicefire', 'lumiere', 'aurum', 'sunsetstay', 'brewco', 'framestudio']): run(s)
