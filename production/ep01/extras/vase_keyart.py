"""Ep01 key art: the museum amphora that "proves" history was right.

Made with the claude drawing skill's Greek black-figure library (no image model). The joke: in the museum after the
episode, the vase shows the siege as it really went, and a small inscription records the score:
ΙΣΤΟΡΙΑ 1 · ΟΥΦΟΥΚ 0 (History 1, Ufuk 0).
python3 vase_keyart.py [out.jpg]
"""
import os, sys
LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '.claude', 'skills', 'claude', 'lib')
sys.path.insert(0, LIB)
from blackfigure import BlackFigure

out = sys.argv[1] if len(sys.argv) > 1 else 'ep01_vase_keyart.jpg'
bf = BlackFigure(1920, 1080, seed=11)
bf.museum(wall='#1c2427', plinth='#cbc2b4')
H = 930
pot = bf.throw(cx=470, foot=990, height=H)
Y = lambda f: f * H
pot.paint_handles()
for a, b in [(0, .062), (.062, .080), (.212, .244), (.320, .326), (.570, .576), (.601, .606), (.722, .745),
             (.751, .756), (.850, .928), (.940, .994)]:
    pot.band(Y(a), Y(b))
pot.palmettes(Y(.084), Y(.210), n=5)
pot.tongues(Y(.247), Y(.316))
pot.meander(Y(.578), Y(.600))
pot.rays(Y(.756), Y(.850))
pot.paint()

# upper frieze: the Greeks racing to the wall (the column stands for Troy's gate), the judge waits with the wreath
cz = pot.zone(Y(.326), Y(.570))
h = (cz.y1 - cz.y0) * 0.92
for i, x in enumerate((120, 300, 480, 660)):
    cz.runner(x, height=h, phase=i % 2, beard=(i % 2 == 0), back_arm='up' if i % 2 else 'down')
cz.letters('ΑΧΑΙΟΙ', 330, cz.y0 + 18, size=14)
cz.column(860, height=(cz.y1 - cz.y0) * 0.9)
cz.letters('ΙΛΙΟΣ', 892, cz.y0 + 40, size=12, vertical=True)
cz.bird(1000, cz.y0 + 34, size=44, facing=-1, flap=0.2)
cz.judge(1180, height=(cz.y1 - cz.y0) * 0.86, facing=-1, holds='wreath')
cz.letters('ΙΣΤΟΡΙΑ', 1240, cz.y0 + 40, size=12, vertical=True, retro=True)
cz.tripod(1420, height=(cz.y1 - cz.y0) * 0.6)

# lower frieze: one late runner far behind everybody, and the score
rz = pot.zone(Y(.606), Y(.722))
rz.runner(140, phase=1, back_arm='up')
rz.letters('ΟΥΦΟΥΚ', 70, rz.y0 + 14, size=12)
rz.column(420, height=(rz.y1 - rz.y0) * 0.78, red=False)
rz.letters('ΙΣΤΟΡΙΑ Α · ΟΥΦΟΥΚ Ο', 480, rz.y0 + 30, size=13)
rz.prize_table(880)
rz.runner(1200, phase=0, back_arm='down', beard=True)

pot.paint(); pot.incise(); pot.add_colour(); pot.fire()
pot.age(mend=(760, Y(.70), 30, 20), misfire=(pot.TW * 0.78, Y(.40), 60), chips=6, roots=12)

bands = [(Y(.326), Y(.576)), (Y(.576), Y(.606)), (Y(.606), Y(.728))]
bf.panel((905, 52, 1872, 1028), title='SIRADAN ADAM · Bölüm 1: TRUVA', subtitle='Siyah figürlü amfora · iki friz açılmış hâli',
         english='ORDINARY MAN · Ep. 1: TROY  —  "History 1, Ufuk 0", c. 1184 BC', greek='')
bf.rollout(pot, bands, 1388, 258, scale=0.82, half=0, caption='A yüzü · Akhalar surlara koşuyor; altta, çok geride: Ufuk', ticks=('0°', '180°'))
bf.rollout(pot, bands, 1388, 630, scale=0.82, half=1, caption='B yüzü · Tarih çelengiyle bekliyor (ve hep kazanıyor)', ticks=('180°', '360°'))
bf.legend(945, 1003, [('kil', 'clay'), ('siyah astar', 'black'), ('kazıma', 'incision'), ('kırmızı', 'red'), ('beyaz', 'white')])
bf.save(out)
print(out)
