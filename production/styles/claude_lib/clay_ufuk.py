"""SIRADAN ADAM · style sample 8: STOP-MOTION CLAY (claude drawing skill, lib/clay.py).
Russia, winter 1812: a plasticine set. A smeared grey-violet sky, a low sun, clay onion domes far
off, snow banks of white coils. A snowman wearing a bicorne hat stands where the army gave up.
Ufuk in a mustard clay coat and a red scarf trudges in, stops, and lifts his steaming tea glass to
the snowman: "ben olsam..." Shot like real stop-motion: 12 drawings a second, every frame the set
is rebuilt so the clay "boils" a little (new fingerprints, lumps), snowflakes are rolled balls.
python3 clay_ufuk.py OUTDIR FRAME0 FRAME1   (renders frames [FRAME0, FRAME1) of 60)
"""
import os, sys
sys.path.insert(0, '/home/user/OrdinaryMan/.claude/skills/claude/lib')
import numpy as np
from PIL import Image
from clay import Clay, hexc
from core import spline, noise2d, smoothstep

out = sys.argv[1]; f0, f1 = int(sys.argv[2]), int(sys.argv[3])
os.makedirs(out, exist_ok=True)
W, H, N = 1920, 1080, 60
HOR = 640
MUST, SCARF, SKIN, INK, SNOW = '#d9a136', '#c43b2e', '#f0c49a', '#2a2422', '#f6f7fb'


def frame(i):
    c = Clay(W, H, seed=100 + i % 3)                      # three alternating clay "boils"
    rng = np.random.default_rng(5)                        # the set itself stays put
    t = i / 12.0
    # ---- sky: a cold smear, violet to pale peach at the horizon
    c.backdrop('#c9c6d8')
    sky = c.gradient('#7f86a8', '#f1d2bf', 0, HOR)
    c.smear(c.rrect(-40, -40, W + 40, HOR + 30, 10), sky, strokes=260, angle=0.05, spread=0.3, height=4)
    c.pad(c.circle(1500, 470, 70), '#f6b267', height=14, round=14)          # the low sun
    # ---- far city: onion domes and towers on the horizon, in muted clay
    for (x, w, h, col) in [(220, 70, 150, '#8e7fa6'), (330, 90, 200, '#a37a8a'), (450, 60, 130, '#8e7fa6'), (980, 80, 170, '#9a8aa8'), (1110, 60, 120, '#a37a8a')]:
        c.pad(c.rrect(x - w * 0.35, HOR - h, x + w * 0.35, HOR + 10, 6), col, height=8, round=4)
        m = np.maximum(c.ellipse(x, HOR - h - w * 0.25, w * 0.5, w * 0.42), c.poly([(x - w * 0.18, HOR - h - w * 0.5), (x, HOR - h - w * 1.05), (x + w * 0.18, HOR - h - w * 0.5)]))
        c.pad(m, '#d9b44a' if x in (330, 980) else '#5d8a7a', height=12, round=10)
    # ---- the snowfield: a white slab with coil drifts
    c.pad(c.rrect(-40, HOR - 4, W + 40, H + 40, 8), '#e9edf6', height=10, round=6)
    for k in range(6):
        y = HOR + 40 + k * 72
        pts = [(x, y + 14 * np.sin(x * 0.006 + k)) for x in np.linspace(-40, W + 40, 9)]
        c.snake(pts, 10 + k * 2, SNOW, squash=0.6)
    # footprints behind Ufuk (pokes), more of them as he walks
    walk = min(1.0, t / 2.4)
    ux = 1280 - 560 * (1 - (1 - walk) ** 2)               # he comes in from the left? no: from the right, toward the snowman
    ux = 1700 - 480 * (1 - (1 - walk) ** 2)
    for k in range(int(walk * 9)):
        px = 1720 - k * 52
        c.poke(px, 930 + (k % 2) * 18, 14, 6)
    # ---- the snowman with a bicorne hat and a hand tucked into a coat lapel (a black coil)
    SX = 700
    c.pad(c.circle(SX, 830, 120), SNOW, height=60, round=60)
    c.pad(c.circle(SX, 680, 84), SNOW, height=50, round=46)
    c.pad(c.circle(SX, 560, 62), SNOW, height=44, round=36)
    bic = c.poly([(SX - 112, 516), (SX - 60, 470), (SX, 446), (SX + 60, 470), (SX + 112, 516), (SX, 500)])
    c.pad(bic, '#2b2a33', height=20, round=8)
    c.ball(SX + 40, 478, 12, '#c43b2e')                    # cockade
    c.ball(SX - 20, 552, 7, INK); c.ball(SX + 18, 552, 7, INK)
    c.snake([(SX - 4, 570), (SX + 40, 578)], 8, '#e9853a', taper=(1, 0.3))   # carrot
    c.snake([(SX - 24, 596), (SX, 606), (SX + 24, 596)], 4, INK)            # a stern mouth
    c.snake([(SX - 70, 660), (SX - 150, 610), (SX - 180, 560)], 8, '#6b4a32', taper=(1, 0.5))   # stick arm
    c.pad(c.ellipse(SX + 10, 690, 26, 30), '#2b2a33', height=10, round=6)  # the hand in the coat
    for k in range(3): c.ball(SX, 650 + k * 40, 8, INK)
    # ---- UFUK in clay: pear-shaped mustard coat, white shirt strip, red scarf, bald head with the tuft
    step = np.sin(t * 9) if walk < 1 else 0.0
    bob = abs(step) * 10
    U0 = np.array([ux, 960 - bob])
    legL = [(ux - 26, 880 - bob), (ux - 30 + step * 16, 960)]
    legR = [(ux + 26, 880 - bob), (ux + 30 - step * 16, 960)]
    c.snake(legL, 20, '#3a4458'); c.snake(legR, 20, '#3a4458')
    c.pad(c.ellipse(ux - 40 + step * 16, 966, 34, 14), '#3a2a24', height=12, round=8)
    c.pad(c.ellipse(ux + 22 - step * 16, 966, 34, 14), '#3a2a24', height=12, round=8)
    body = c.blob(ux, 790 - bob, 92, 120, rough=0.04)
    c.pad(body, MUST, height=48, round=40)
    c.pad(c.rrect(ux - 12, 690 - bob, ux + 12, 880 - bob, 8), '#f4ecd8', height=6, round=6, base=None)
    for k in range(3): c.ball(ux + 26, 730 + k * 40 - bob, 7, '#8a5a1a')
    c.snake([(ux - 70, 690 - bob), (ux, 712 - bob), (ux + 70, 690 - bob)], 18, SCARF)
    c.snake([(ux + 40, 700 - bob), (ux + 60, 780 - bob)], 14, SCARF, taper=(1, 0.8))
    # arms: the left one swings, the right lifts the tea once he has stopped
    lift = smoothstep(2.4, 3.1, t)
    c.snake([(ux + 80, 730 - bob), (ux + 120, 790 - bob - 30 * step)], 18, MUST)
    ang = np.radians(200 - 70 * lift)
    hx, hy = ux - 80 + np.cos(ang) * 90, 730 - bob + np.sin(ang) * 90 * (1 - 1.8 * lift)
    c.snake([(ux - 80, 730 - bob), (hx, hy)], 18, MUST)
    c.ball(hx, hy, 17, SKIN)
    # the tea glass: a tulip of translucent-looking pale clay with red tea, steam coils
    gx, gy = hx - 6, hy - 40
    c.pad(c.poly([(gx - 16, gy - 26), (gx + 16, gy - 26), (gx + 10, gy), (gx + 14, gy + 24), (gx - 14, gy + 24), (gx - 10, gy)]), '#eadfd2', height=14, round=4)
    c.pad(c.poly([(gx - 12, gy - 14), (gx + 12, gy - 14), (gx + 8, gy), (gx + 11, gy + 20), (gx - 11, gy + 20), (gx - 8, gy)]), '#b0321e', height=16, round=3)
    for k in range(2):
        ph = t * 3 + k * 2
        c.snake([(gx - 6 + k * 12, gy - 34), (gx - 14 + k * 12 + 8 * np.sin(ph), gy - 60), (gx - 4 + k * 12 + 8 * np.sin(ph + 1), gy - 92)], 4, '#fbfbff', taper=(1, 0.4))
    # head
    HX, HY = ux - 6, 610 - bob
    c.pad(c.circle(HX, HY, 62), SKIN, height=40, round=34)
    c.ball(HX + 58, HY + 4, 7, SKIN)                     # ear
    c.ball(HX - 52, HY + 12, 24, '#eaa880')              # the big nose (he faces left)
    c.snake([(HX - 20, HY + 36), (HX - 52, HY + 40), (HX - 84, HY + 30)], 11, INK, taper=(1, 0.5))
    c.snake([(HX - 20, HY + 36), (HX + 6, HY + 46)], 10, INK, taper=(1, 0.6))
    blink = 1.0 if (i % 30) not in (14, 15) else 0.25
    c.ball(HX - 28, HY - 14, 9, '#fbfaf5', squash=0.5 * blink + 0.1)
    c.ball(HX - 31, HY - 13, 5, INK)
    c.snake([(HX - 46, HY - 36), (HX - 24, HY - 44), (HX - 6, HY - 38)], 5, INK)
    for dx in (-10, 4, 18):
        c.snake([(HX + dx, HY - 58), (HX + dx * 1.6 - 4, HY - 96), (HX + dx * 2.0 - 14, HY - 108)], 4, INK, taper=(1, 0.5))
    # ---- falling snow: rolled white balls drifting down, each on its own path
    r = np.random.default_rng(42)
    for k in range(70):
        x0, y0, v, s = r.uniform(0, W), r.uniform(-100, H), r.uniform(60, 140), r.uniform(4, 9)
        y = (y0 + v * t) % (H + 100) - 50; x = x0 + 30 * np.sin(t * 1.3 + k)
        c.ball(x, y, s, '#ffffff', squash=0.9)
    # ---- the title in puffy letters
    c.text('SIRADAN ADAM', 460, 120, 92, '#d9a136')
    c.text('1812', 1740, 110, 64, '#c43b2e')
    img = c.render(key=('#fff1de', 1.05), fill=('#b9c8ff', 0.34))
    Image.fromarray((img * 255).astype(np.uint8)).save(f'{out}/{i:03d}.png')


for i in range(f0, f1):
    frame(i)
    print('frame', i, flush=True)
