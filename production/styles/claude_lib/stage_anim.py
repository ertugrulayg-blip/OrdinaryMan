"""Turn a claude-lib painting's saved stages into a 5 s clip: the picture builds stage by stage
(cross-dissolves), then holds on the finished picture with a slow push toward a focus point.
python3 stage_anim.py STAGES_DIR OUT.mp4 --focus X,Y [--build 3.0] [--zoom 1.25] [--fps 24] [--dur 5]"""
import sys, glob, subprocess, argparse
import numpy as np
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('out')
ap.add_argument('--focus', default='960,540'); ap.add_argument('--build', type=float, default=3.0)
ap.add_argument('--zoom', type=float, default=1.25); ap.add_argument('--fps', type=int, default=24); ap.add_argument('--dur', type=float, default=5.0)
ap.add_argument('--skip', default='', help='comma-separated stage names to leave out')
a = ap.parse_args()
skip = [s for s in a.skip.split(',') if s]
files = [f for f in sorted(glob.glob(f'{a.dir}/[0-9][0-9]_*.png')) if not any(s in f for s in skip)]
ims = [np.asarray(Image.open(f).convert('RGB'), np.float32) for f in files]
H, W = ims[0].shape[:2]; fx, fy = map(float, a.focus.split(','))
N = int(round(a.dur * a.fps)); nb = int(round(a.build * a.fps)); per = nb / (len(ims) - 1)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(a.fps), '-i', '-',
                      '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', a.out], stdin=subprocess.PIPE)
for f in range(N):
    if f < nb:
        k = f / per; i = int(k); t = k - i; t = t * t * (3 - 2 * t)
        img = ims[i] * (1 - t) + ims[min(i + 1, len(ims) - 1)] * t
        z = 1.0
    else:
        img = ims[-1]; u = (f - nb) / max(1, N - 1 - nb); u = u * u * (3 - 2 * u); z = 1 + (a.zoom - 1) * u
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    if z > 1.0001:
        w, h = W / z, H / z; cx = min(max(fx, w / 2), W - w / 2); cy = min(max(fy, h / 2), H - h / 2)
        cx = W / 2 + (cx - W / 2) * (z - 1) / (a.zoom - 1); cy = H / 2 + (cy - H / 2) * (z - 1) / (a.zoom - 1)
        im = im.resize((W, H), Image.LANCZOS, box=(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2))
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait(); print('wrote', a.out, N, 'frames from', len(files), 'stages')
