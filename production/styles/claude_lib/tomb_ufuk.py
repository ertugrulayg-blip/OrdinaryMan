"""SIRADAN ADAM · style sample 7: EGYPTIAN TOMB PAINTING (claude drawing skill, lib/tomb.py).
Giza, c. 2560 BC: haulers drag a limestone block on a sledge toward the rising pyramid while a man
wets the sand in front of the runners; the overseer stands at hierarchical scale with his staff.
Ufuk, in the canon's composite view, walks against the flow rolling a WHEEL and holding his tea:
"ben olsam..." The wall is painted the way it was done (plaster, red grid, sketch, ground wash,
pigment by pigment, outlines, text, then time) and every stage is saved for the animation.
python3 tomb_ufuk.py OUTDIR
"""
import os, sys
sys.path.insert(0, '/home/user/OrdinaryMan/.claude/skills/claude/lib')
import numpy as np
from tomb import TombPainting

out = sys.argv[1] if len(sys.argv) > 1 else 'tomb_out'
os.makedirs(out, exist_ok=True)
W, H = 1920, 1080
tp = TombPainting(W, H, seed=21)
tp.wall()
tp.stage('plaster')

BL, BR = 22, W - 22
TOP, G = 105, 900                    # scene top, ground line
RIV = (912, 1014)
HF = 300                             # worker height
U = HF / 19.6
OV_H, OV_X = 640, 190

tp.grid((400, TOP + 4, BR, G), cell=U, base=G)
tp.grid((BL + 8, TOP + 4, 395, G), cell=OV_H / 19.6, base=G)
for y in (TOP, G, RIV[1]):
    tp.guide((BL, y), (BR, y))
tp.stage('grid')

# ---- the frame
tp.block_border(0, 0, W, BL); tp.block_border(0, H - BL, W, H)
tp.block_border(0, BL, BL, H - BL); tp.block_border(BR, BL, W, H - BL)
tp.kheker(BL, BR, BL + 2, 86)
tp.band(BL, BR, 86, [('rule', 2), ('blue', 8), ('rule', 2), ('yellow', 5), ('rule', 2)])
tp.band(BL, BR, G, [('rule', 2), ('red', 8), ('rule', 2)])
tp.river(BL, RIV[0], BR, RIV[1], fish=6, lotus=8, seed=5)
tp.band(BL, BR, RIV[1], [('rule', 2), ('yellow', 6), ('rule', 2), ('red', 9), ('rule', 2), ('black', 13)])

# ---- the pyramid, half built, with its mud-brick ramp
apex, base_l, base_r = (1700, 300), (1460, G - 6), (1940, G - 6)
cut = 0.62                                     # built up to here; above, only the red sketch of what is to come
yc = apex[1] + (base_l[1] - apex[1]) * (1 - cut)
xl = apex[0] + (base_l[0] - apex[0]) * cut; xr = apex[0] + (base_r[0] - apex[0]) * cut
tp.part(np.array([base_l, (xl, yc), (xr, yc), (min(base_r[0], BR - 4), base_r[1])], np.float32), 'yellow', rag=0.4)
rows = [np.array([[base_l[0] + (apex[0] - base_l[0]) * k / 14, base_l[1] - (base_l[1] - apex[1]) * k / 14],
                  [min(BR - 4, base_r[0] - (base_r[0] - apex[0]) * k / 14), base_l[1] - (base_l[1] - apex[1]) * k / 14]])
        for k in range(1, int(14 * cut) + 1)]
tp.part(None, None, paths=rows, width=1.6, sketch=False)
tp.part(None, None, paths=[np.array([(xl, yc), apex, (xr, yc)], np.float32)], ink='#b3533a', width=1.8, sketch=False)
tp.part(np.array([[1420, G - 4], [1540, yc + 40], [1580, yc + 40], [1580, G - 4]], np.float32), 'brown', rag=0.6)
tp.part(None, None, paths=[np.array([[1420 + k * 11, G - 4 - k * ((G - yc - 44) / 11.0)], [1580, G - 4 - k * ((G - yc - 44) / 11.0)]]) for k in range(1, 11)],
        width=1.2, sketch=False, ink='#4a2a18')

# ---- the overseer and his titles
ov = tp.figure(OV_X, G, OV_H, 'staff', facing=1, wig='long', dress='long')
tp.staff(ov['hand_f'], OV_H * 0.98, facing=1, z=ov['z_hand_f'] - 0.01, lw=ov['lw'])
cols = np.linspace(BL + 22, 380, 5)
for i in range(4):
    tp.column(cols[i], TOP + 10, cols[i + 1], 330, facing=1, n=14, seed=100 + i, rules=(i == 0))
    tp.part(None, None, paths=[np.array([[cols[i + 1], TOP + 10], [cols[i + 1], 330]])], width=1.6, layer='text')

# ---- the block on its sledge, and the haulers
blk_x0, blk_x1 = 470, 640
tp.part(np.array([[blk_x0 - 20, G - 6], [blk_x1 + 40, G - 6], [blk_x1 + 60, G - 30], [blk_x0 - 30, G - 26]], np.float32), 'brown')
tp.part(np.array([[blk_x0, G - 26], [blk_x1, G - 26], [blk_x1, G - 196], [blk_x0, G - 196]], np.float32), 'white', rag=0.5)
tp.part(None, None, paths=[np.array([[blk_x0 + 6, G - 110], [blk_x1 - 6, G - 106]])], ink='#9a8f80', width=1.4, sketch=False)
haul = []
for i, x in enumerate((830, 960, 1090)):
    f = tp.figure(x, G, HF, 'hold', facing=1, wig='cap' if i % 2 else 'short', collar=False, dress='loin', lean=22,
                  wf=(6.0, 11.0), wb=(5.0, 10.6))
    haul.append(f)
rope = np.array([[blk_x1 + 54, G - 28]] + [h['hand_f'] for h in haul], np.float32)
tp.part(None, None, paths=[rope], ink='#7b4a2c', width=4.5, sketch=False, z=haul[-1]['z_hand_f'] + 0.5)
# a man on the sledge pours water on the sand in front of the runners
wp_ = tp.figure(690, G, HF * 0.95, 'scoop', facing=1, collar=False, wig='cap', dress='loin', wf=(7.0, 12.0), wb=(6.0, 11.0))
jar = wp_['hand_f']
tp.part(np.array([jar + (-14, -26), jar + (14, -26), jar + (18, 10), jar + (0, 22), jar + (-18, 10)], np.float32), 'red', z=wp_['z_hand_f'] - 0.01)
tp.grain_stream(jar + (16, 12), (jar[0] + 70, G - 8), n=20, spread=3, colour='lblue')

# ---- UFUK, against the flow: facing left, rolling a wheel, the tea in his other hand
uf = tp.figure(1395, G, HF * 1.02, 'walk', facing=-1, wig='cap', collar=False, dress='kilt', wf=(5.4, 8.6), wb=(-2.0, 12.6),
               hf='open', hb='fist')
uu = HF * 1.02 / 19.6
T = uf['T']
# the mustard jacket over the canon torso
jk = np.array([T(p) for p in [(-2.55, 6.25), (2.55, 6.25), (2.1, 2.6), (1.7, 0.3), (-1.5, 0.3), (-2.0, 2.6)]], np.float32)
tp.part(jk, 'ochre', z=uf['z_top'] - 4.5)
tp.part(None, None, paths=[np.array([T((0.15, 6.2)), T((0.1, 0.4))])], ink='#efe8d8', width=7, sketch=False, z=uf['z_top'] - 4.45)
# bald head: a skin dome over the cap, a big nose, a black mustache, the tuft
hd, ht = uf['head'], uf['head_top']
th = np.linspace(0, 2 * np.pi, 28)
dome = np.stack([hd[0] + 0.42 * uu + 1.12 * uu * np.cos(th), hd[1] - 0.42 * uu + 0.95 * uu * np.sin(th)], 1)
tp.part(dome.astype(np.float32), 'skin', z=uf['z_top'] - 0.9)
nose = np.stack([hd[0] - 1.08 * uu + 0.32 * uu * np.cos(th), hd[1] + 0.25 * uu + 0.26 * uu * np.sin(th)], 1)
tp.part(nose.astype(np.float32), 'skin', z=uf['z_top'] + 0.3)
mus = np.array([hd + (-0.4 * uu, 0.62 * uu), hd + (-1.35 * uu, 0.5 * uu), hd + (-1.55 * uu, 0.86 * uu), hd + (-1.0 * uu, 0.82 * uu),
                hd + (-0.5 * uu, 0.95 * uu), hd + (-0.2 * uu, 0.8 * uu)], np.float32)
tp.part(mus, 'black', z=uf['z_top'] + 0.4)
tuft = [np.array([ht + (dx * uu, 0.1 * uu), ht + (dx * uu * 1.6 + s * 0.3 * uu, -0.9 * uu)], np.float32) for dx, s in ((-0.1, -1), (0.2, 0), (0.5, 1))]
tp.part(None, None, paths=tuft, ink='#201a17', width=3.2, sketch=False, z=uf['z_top'] + 0.5)
# the wheel he rolls, held by its rim with the front hand
hf_ = uf['hand_f']; wc = np.array([hf_[0] - 74, G - 70], np.float32); R = 70
rim = np.stack([wc[0] + R * np.cos(th), wc[1] + R * np.sin(th)], 1).astype(np.float32)
tp.part(rim, 'ochre', z=uf['z_hand_f'] - 0.2)
hub = np.stack([wc[0] + 52 * np.cos(th), wc[1] + 52 * np.sin(th)], 1).astype(np.float32)
tp.part(hub, 'yellow', z=uf['z_hand_f'] - 0.15)
tp.part(None, None, paths=[np.array([wc + (52 * np.cos(a), 52 * np.sin(a)), wc - (52 * np.cos(a), 52 * np.sin(a))], np.float32) for a in (0.3, 1.35, 2.4)],
        ink='#7b4a2c', width=6, sketch=False, z=uf['z_hand_f'] - 0.1)
tp.part(np.stack([wc[0] + 12 * np.cos(th), wc[1] + 12 * np.sin(th)], 1).astype(np.float32), 'brown', z=uf['z_hand_f'] - 0.05)
# the tea glass, raised in the back hand
hb_ = uf['hand_b']
tp.part(np.array([hb_ + (-12, -50), hb_ + (12, -50), hb_ + (8, -26), hb_ + (11, -6), hb_ + (-11, -6), hb_ + (-8, -26)], np.float32), 'linen', z=uf['z_hand_b'] + 0.3)
tp.part(np.array([hb_ + (-9, -40), hb_ + (9, -40), hb_ + (6, -26), hb_ + (9, -9), hb_ + (-9, -9), hb_ + (-6, -26)], np.float32), 'red', z=uf['z_hand_b'] + 0.35, outline=False)
# a short column of signs over Ufuk, as if the scribe had to write something about him
for j in range(2):
    tp.column(1300 + j * 36, TOP + 20, 1336 + j * 36, TOP + 240, facing=-1, n=8, seed=700 + j, rules=False)
for j in range(3):
    tp.part(None, None, paths=[np.array([[1300 + j * 36, TOP + 20], [1300 + j * 36, TOP + 240]])], width=1.4, layer='text')
# the sun disk over the pyramid
tp.part(np.stack([1700 + 46 * np.cos(th), 200 + 46 * np.sin(th)], 1).astype(np.float32), 'red')

# ---- paint it, pot by pot
tp.sketch(); tp.stage('sketch')
tp.ground('#d9bf86'); tp.stage('ground')
tp.colour(['skin', 'skin_f', 'red', 'brown', 'ochre']); tp.stage('reds')
tp.colour(['linen', 'white', 'yellow']); tp.stage('whites')
tp.colour(['blue', 'lblue', 'green', 'lgreen', 'dkgreen']); tp.stage('blues')
tp.colour(); tp.ink(); tp.stage('outlines')
tp.colour(layer='text'); tp.ink(layer='text'); tp.stage('text')
tp.age(losses=[(1890, 560, 38, 80), (260, 1050, 70, 24), (60, 420, 26, 60)], zones=[(300, 600, 30), (1700, 400, 22)], cracks=7, seed=3)
tp.save(f'{out}/final.png', stages_dir=out)
print('saved', out)
