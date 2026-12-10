# Sıradan Adam · 10 tarz denemesi (5'er saniye, sessiz)

Her klipte Ufuk (kel, tepede bir tutam saç, büyük burun, siyah bıyık, hardal ceket, çay bardağı)
ve o tarza uygun bir tarihsel arka plan var. Hepsi kodla çizildi, görüntü üretim modeli yok.

| # | Tarz | Dünya | Beceri / kaynak |
|---|------|-------|-----------------|
| 1 | Rubber hose, 1930'lar çizgi filmi | Titanik 1912 | anidoodle · `src/canvas-core/ufukRubber.ts` |
| 2 | Ukiyo-e ahşap baskı | Moğol donanması 1281 | anidoodle · `ufukWoodcut.ts` |
| 3 | Piksel sanat (320×180, 16 renk) | Ay'a iniş 1969 | anidoodle · `ufukPixel.ts` |
| 4 | Gazete raster (halftone) baskı | İlk motorlu uçuş 1903 | anidoodle · `ufukHalftone.ts` |
| 5 | Karagöz gölge oyunu | Gemilerin karadan yürütülmesi 1453 | huashu-art-motion · `scenes/u1_karagoz.js` |
| 6 | Fars minyatürü | İpek Yolu kervanı 1271 | huashu-art-motion · `scenes/u2_minyatur.js` |
| 7 | Mısır mezar duvar resmi | Piramit inşaatı, MÖ 2560 | claude çizim (lib/tomb.py) · `claude_lib/tomb_ufuk.py` |
| 8 | Kil stop-motion (12 kare/sn) | Rusya kışı 1812 | claude çizim (lib/clay.py) · `claude_lib/clay_ufuk.py` |
| 9 | Geometrik vektör anlatım | Newton 1666 | Manim Community · `manim/newton_ufuk.py` |
| 10 | Art-deco seyahat afişi | Kolomb 1492 | HyperFrames (HTML+SVG+GSAP) · `hf_kolomb/index.html` |

`klipler/` içinde tek tek klipler, `00_tarz_makarasi_10x5sn.mp4` (hepsi arka arkaya, etiketli) ve
`00_temas_sayfasi.jpg` var. Karagöz ve minyatür sahneleri huashu motorunun `scenes/` klasöründe durur
(`.agents/skills/huashu-art-motion/scripts/engine/`), `eras_ufuk.js` ile render edilir.

Render:
- anidoodle: bu klasörde `node ../../.claude/skills/anidoodle/engine/tools/render.mjs ufukWoodcut --out out/x.mp4`
- huashu: motor klasöründe `HUASHU_BROWSER=<chrome> uv run --with playwright python render.py --film ufuk --solo u1_karagoz --from 0 --to 5 --fps 24 --no-counter --out x.mp4`
- Mısır: `python3 claude_lib/tomb_ufuk.py DIR` + `python3 claude_lib/stage_anim.py DIR out.mp4 --focus 1300,700 --build 3.2 --zoom 1.6`
- Kil: `python3 claude_lib/clay_ufuk.py DIR 0 60`, sonra 12 kare/sn ile ffmpeg
- Manim: `manim -qh --fps 24 manim/newton_ufuk.py NewtonUfuk`
- HyperFrames: `hf_kolomb` içinde `npx hyperframes render --fps 24`
