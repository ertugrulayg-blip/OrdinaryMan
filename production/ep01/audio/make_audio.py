"""Score and sound effects for Ep01 "Troy", synthesized in code (numpy only).

Director's note on the score: the café and Troy share ONE melody in the Hicaz makam. In the café it is played on a
plucked saz-like voice with a darbuka; in Troy the same tune comes back on a lyre with a frame drum. The two worlds
rhyme, and the end card brings the tune home.

Writes music.wav, sfx.wav and mix.wav (48 kHz stereo) next to this file. If assets/vo/*.mp3 exist, they are mixed in
at the times the animation uses (see VO below), with the music ducked under them.
"""
import json, os, subprocess, wave
import numpy as np

SR, DUR = 48000, 83.2
N = int(SR * DUR)
HERE = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)
BPM = 100.0
BEAT = 60.0 / BPM


def buf():
    return np.zeros(N)


def place(dst, sig, t, gain=1.0):
    i = int(t * SR)
    if i >= N:
        return
    j = min(N, i + len(sig))
    dst[i:j] += sig[: j - i] * gain


def lp(x, fc):
    """Smooth FFT low-pass (good enough for sound design)."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / fc) ** 4)
    return np.fft.irfft(X, len(x))


def hp(x, fc):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (fc / np.maximum(f, 1)) ** 4)
    return np.fft.irfft(X, len(x))


def env(n, a=.005, r=.2):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr and nr < n:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def pluck(freq, dur, bright=.5, decay=.996):
    """Karplus-Strong string."""
    n = int(dur * SR)
    p = max(2, int(SR / freq))
    ring = rng.uniform(-1, 1, p)
    ring = lp(np.concatenate([ring] * 4), 2000 + 8000 * bright)[:p]
    out = np.empty(n)
    idx = 0
    for k in range(n):
        out[k] = ring[idx]
        nxt = (idx + 1) % p
        ring[idx] = decay * .5 * (ring[idx] + ring[nxt])
        idx = nxt
    return out * env(n, .001, .05)


def tone(freq, dur, kind='sine', vib=0.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(freq * (1 + vib * np.sin(2 * np.pi * 5.5 * t))) / SR if np.ndim(freq) == 0 else 2 * np.pi * np.cumsum(freq) / SR
    if kind == 'sine':
        return np.sin(ph)
    if kind == 'saw':
        return 2 * ((ph / (2 * np.pi)) % 1) - 1
    if kind == 'square':
        return np.sign(np.sin(ph))
    if kind == 'tri':
        return 2 * np.abs(2 * ((ph / (2 * np.pi)) % 1) - 1) - 1
    raise ValueError(kind)


def noise(dur):
    return rng.uniform(-1, 1, int(dur * SR))


def drum(kind):
    if kind == 'dum':   # darbuka / frame drum low
        n = int(.35 * SR); t = np.arange(n) / SR
        return np.sin(2 * np.pi * (90 + 60 * np.exp(-t * 30)) * t) * np.exp(-t * 9)
    if kind == 'tek':
        n = int(.12 * SR); t = np.arange(n) / SR
        return hp(noise(.12), 2500) * np.exp(-t * 45) * .7 + np.sin(2 * np.pi * 700 * t) * np.exp(-t * 60) * .4
    if kind == 'ka':
        n = int(.09 * SR); t = np.arange(n) / SR
        return hp(noise(.09), 4000) * np.exp(-t * 70) * .5
    raise ValueError(kind)


def M(*parts):
    """Sum signals of different lengths."""
    out = np.zeros(max(len(p) for p in parts))
    for p in parts:
        out[:len(p)] += p
    return out


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


# Hicaz on D: D Eb F# G A Bb C D
HICAZ = [62, 63, 66, 67, 69, 70, 72, 74]
# the theme: (scale degree, beats)
THEME = [(0, .5), (1, .5), (2, .5), (3, .5), (4, 1), (3, .5), (2, .5), (1, .5), (2, .5), (1, .5), (0, 1.5),
         (4, .5), (5, .5), (4, .5), (3, .5), (2, 1), (1, .5), (2, .5), (0, 2)]


def play_theme(dst, t0, voice, gain=.5, transpose=0, tempo=1.0, bars=None):
    t = t0
    for deg, b in THEME:
        f = midi(HICAZ[deg % 8] + transpose + 12 * (deg // 8))
        d = b * BEAT / tempo
        if voice == 'saz':
            a, b2 = pluck(f, d + .25, .75, .9965) * .8, pluck(f * 2.003, d + .25, .9, .994) * .25
            s = a + b2[:len(a)]
        elif voice == 'lyre':
            s = pluck(f, d + .6, .35, .998) * .9
        elif voice == 'pizz':
            s = pluck(f, .25, .6, .99)
        place(dst, s, t, gain)
        t += d
    return t


def groove(dst, t0, t1, style='darbuka', gain=.35):
    """Rhythm bed: darbuka (maqsum-ish) in the café, frame drum in Troy."""
    pat = [('dum', 0), ('tek', .5), ('tek', 1.0), ('dum', 1.5), ('tek', 2.0), ('ka', 2.5), ('tek', 3.0), ('ka', 3.5)] if style == 'darbuka' \
        else [('dum', 0), ('dum', 1.5), ('tek', 2.0), ('dum', 3.0)]
    t = t0
    while t < t1:
        for k, b in pat:
            tt = t + b * BEAT
            if tt < t1:
                place(dst, drum(k), tt, gain * (1.2 if k == 'dum' else 1))
        t += 4 * BEAT


def bass(dst, t0, t1, root=50, gain=.25):
    t = t0
    seq = [0, 0, 7, 5]
    i = 0
    while t < t1:
        f = midi(root + seq[i % 4])
        place(dst, lp(tone(f, BEAT * .9, 'tri'), 600) * env(int(BEAT * .9 * SR), .01, .15), t, gain)
        t += BEAT
        i += 1


music = buf()
sfx = buf()

# --- A: the TV documentary: a pompous low drone and a solemn horn line, cut dead by Ufuk's scoff ---
dr = lp(tone(midi(38), 5.9, 'saw') + .6 * tone(midi(45), 5.9, 'saw'), 500) * env(int(5.9 * SR), 1.0, .05) * .18
place(music, dr, .5)
for i, (m, d) in enumerate([(62, 1.2), (65, 1.2), (69, 2.0), (67, 1.0)]):
    place(music, lp(tone(midi(m), d, 'saw', .004), 1400) * env(int(d * SR), .15, .3) * .1, .8 + sum(x[1] for x in [(62, 1.2), (65, 1.2), (69, 2.0), (67, 1.0)][:i]))
# TV hum
place(sfx, lp(noise(6.2), 300) * .02, .3)
# the café groove comes in as Ufuk starts showing off
groove(music, 7.0, 16.8, 'darbuka', .22)
bass(music, 7.0, 16.8, 50, .16)
play_theme(music, 8.2, 'saz', .32)

# --- B: the pour ---
pour = lp(noise(1.15), 1800) * (0.6 + .4 * np.sin(np.linspace(0, 40, int(1.15 * SR)))) * env(int(1.15 * SR), .05, .15)
place(sfx, pour * .35, 12.82)
place(sfx, pluck(midi(96), .5, .9, .99) * .4, 11.02)   # glass on the saucer: clink
place(sfx, pluck(midi(98), .4, .9, .99) * .3, 15.85)

# --- C: the whirlpool: rising swirl, then a big suck into the other world ---
n = int(3.6 * SR); tt = np.arange(n) / SR
sw = np.sin(2 * np.pi * np.cumsum(120 + 900 * (tt / 3.6) ** 2) / SR) * (tt / 3.6) ** 1.5
place(sfx, sw * .25 + lp(noise(3.6), 3000) * (tt / 3.6) ** 2 * .25, 17.0)
place(music, lp(tone(midi(50), 3.4, 'saw', .02), 900) * env(n - int(.2 * SR), .5, .1) * .12, 17.2)
place(sfx, np.sin(2 * np.pi * np.cumsum(np.linspace(1400, 300, int(.6 * SR))) / SR) * env(int(.6 * SR), .01, .2) * .25, 20.0)

# --- D/E: Troy. Same tune on the lyre, frame drum ---
fall = np.sin(2 * np.pi * np.cumsum(np.linspace(1800, 500, int(.65 * SR))) / SR) * .22   # slide whistle down
place(sfx, fall, 20.6)
place(sfx, M(drum('dum') * 1.2, lp(noise(.4), 400) * np.exp(-np.arange(int(.4 * SR)) / SR * 8) * .6), 21.25)   # thud
for i in range(3):
    place(sfx, hp(noise(.15), 3000) * np.exp(-np.arange(int(.15 * SR)) / SR * 30) * .25, 21.3 + i * .06)   # armour rattle
    place(sfx, drum('tek') * .4, 23.3 + i * .18)
play_theme(music, 22.4, 'lyre', .34)
groove(music, 22.4, 29.8, 'frame', .3)
place(sfx, lp(noise(.6), 5000) * np.linspace(0, 1, int(.6 * SR)) ** 2 * .3, 29.4)   # whip pan whoosh

# --- F: the climb, the endless wall, the polite guard ---
for i in range(14):
    place(sfx, M(drum('ka') * .5, pluck(midi(55 + (i % 4)), .15, .3, .98) * .15), 30.1 + i * .22)   # rung creaks / steps
    place(music, pluck(midi(HICAZ[i % 8] + 12), .3, .6, .99) * .2, 30.1 + i * .22)               # pizzicato climbing the scale
for ta in (31.6, 32.3, 32.9):
    th = M(drum('tek') * .6, np.sin(2 * np.pi * 180 * np.arange(int(.2 * SR)) / SR) * np.exp(-np.arange(int(.2 * SR)) / SR * 25) * .6)
    place(sfx, th, ta)
    place(sfx, lp(noise(.25), 7000) * np.linspace(0, 1, int(.25 * SR)) * .12, ta - .25)
n = int(1.9 * SR)
place(music, (tone(midi(62), 1.9, 'tri') + tone(midi(69), 1.9, 'tri') * .6) * np.linspace(0, 1, n) ** 2 * env(n, .01, .3) * .12, 33.8)   # the tilt up: a long rising swell
gl = np.concatenate([pluck(midi(m), .12, .8, .99) for m in [74, 76, 78, 79, 81, 83, 86]])
place(music, gl * .25, 35.9)   # harp gliss: the guard appears
place(sfx, lp(noise(9), 500) * .03, 36.0)   # high wind
# --- F2: "Kadıköy". Silence but for the wind, then the ladder starts to creak ---
place(sfx, lp(noise(7), 400) * .035, 38.8)
for i in range(6):
    n = int(.35 * SR); f = 120 + 40 * i
    place(sfx, lp(tone(f, .35, 'saw', .05), 900) * env(n, .05, .1) * .1, 38.9 + i * .6)
# --- G: the fall and the crash ---
n = int(1.6 * SR)
place(sfx, np.sin(2 * np.pi * np.cumsum(np.linspace(1500, 250, n)) / SR) * .2, 42.4)
place(sfx, lp(noise(1.6), 6000) * np.linspace(0, 1, n) ** 2 * .2, 42.4)
n = int(1.4 * SR); tt = np.arange(n) / SR
crash = (lp(noise(1.4), 2500) * np.exp(-tt * 3) * .9 + np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 6) * .9)
for i in range(5):
    place(crash, pluck(midi(40 + i * 3), .4, .2, .98) * .3, .05 * i)
place(sfx, crash, 44.0)
# --- H: birds (KO), a sip, "two weeks", and a sad trombone ---
for i in range(5):
    n = int(.12 * SR); tt = np.arange(n) / SR
    place(sfx, np.sin(2 * np.pi * (3200 + 900 * np.sin(tt * 90)) * tt) * env(n, .01, .05) * .08, 65.1 + i * .23)
place(sfx, lp(noise(.5), 2500) * (np.sin(np.linspace(0, 30, int(.5 * SR))) ** 2) * .2, 67.2)   # slurp
for i, (m, d) in enumerate([(55, .22), (54, .22), (53, .22), (52, .55)]):   # sad trombone, right after "weeks"
    n = int(d * SR)
    place(music, lp(tone(midi(m), d, 'saw', .02 if i < 3 else .06), 1200) * env(n, .03, .1) * .14, 70.65 + i * .22)


# --- M (v2): the montage. A fast frame-drum and the theme on pizzicato, double time; a sting on every failure ---
groove(music, 45.8, 61.8, 'frame', .26)
bass(music, 45.8, 61.8, 50, .12)
for k in range(4):
    play_theme(music, 45.9 + k * 4.0, 'pizz', .22, transpose=12 if k % 2 else 0, tempo=2.2)
def thud(t, g=.8):
    n = int(.5 * SR); tt = np.arange(n) / SR
    place(sfx, (np.sin(2 * np.pi * 60 * tt) * np.exp(-tt * 9) + lp(noise(.5), 600) * np.exp(-tt * 12) * .5) * g, t)
def whoosh(t, d=.4, g=.25):
    place(sfx, lp(noise(d), 5000) * np.linspace(0, 1, int(d * SR)) ** 2 * g, t)
def slide(t, f0, f1, d, g=.2):
    place(sfx, np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, int(d * SR))) / SR) * env(int(d * SR), .01, .1) * g, t)
def fail_sting(t):   # two descending plucks: "nope"
    place(music, pluck(midi(62), .3, .7, .99) * .35, t); place(music, pluck(midi(61), .5, .7, .99) * .35, t + .16)
# 2 catapult
for i in range(4): place(sfx, M(drum('ka') * .5, pluck(midi(48 + i), .12, .3, .98) * .2), 46.2 + i * .15)   # winding creak
place(sfx, M(drum('dum') * .8, hp(noise(.2), 1500) * np.exp(-np.arange(int(.2 * SR)) / SR * 20) * .4), 46.88)   # release THWACK
slide(47.05, 500, 1800, .35); thud(47.4, 1.0); fail_sting(47.45); slide(47.55, 900, 300, .45, .12)
# 3 tunnel
for i in range(12): place(sfx, hp(noise(.07), 2000) * np.exp(-np.arange(int(.07 * SR)) / SR * 40) * .3, 48.25 + i * .066)   # spoon scrapes
slide(49.0, 1200, 200, .3, .18); place(sfx, M(drum('dum'), drum('tek') * .4), 49.6); fail_sting(49.95)
# 4 ram
for i in range(6): place(sfx, drum('ka') * .6, 50.5 + i * .14)
n = int(1.0 * SR); tt = np.arange(n) / SR
place(sfx, (np.sin(2 * np.pi * 110 * tt) + .5 * np.sin(2 * np.pi * 167 * tt)) * np.exp(-tt * 5) * .7, 51.3)   # BONK
thud(51.3, .7); fail_sting(51.45)
for i in range(4):
    n = int(.12 * SR); tt = np.arange(n) / SR
    place(sfx, np.sin(2 * np.pi * (3200 + 900 * np.sin(tt * 90)) * tt) * env(n, .01, .05) * .06, 51.55 + i * .2)
# 5 knock
for k in (52.5, 52.68, 52.86): place(sfx, drum('dum') * .5, k)
place(sfx, lp(noise(.15), 3000) * .25, 53.15); thud(53.85, .9); fail_sting(53.95)
# 6 pole vault
for i in range(5): place(sfx, drum('ka') * .6, 54.75 + i * .13)
place(sfx, pluck(midi(45), .4, .3, .99) * .4, 55.4); slide(55.45, 400, 1400, .45); slide(56.0, 1400, 300, .25, .2); thud(56.25, .9); fail_sting(56.35)
# 7 disguise: a jaunty whistle on the way in, then the hatch, Kadıköy, and arrows
for i, m in enumerate([74, 76, 78, 79, 78, 76]):
    place(music, tone(midi(m + 12), .11, 'sine', .01) * env(int(.11 * SR), .01, .04) * .08, 56.85 + i * .12)
place(sfx, lp(noise(.15), 3000) * .25, 57.55); thud(61.4, .8)
for ta in (61.5, 61.6, 61.7):
    place(sfx, M(drum('tek') * .6, np.sin(2 * np.pi * 180 * np.arange(int(.2 * SR)) / SR) * np.exp(-np.arange(int(.2 * SR)) / SR * 25) * .5), ta)
whoosh(61.62, .3); fail_sting(61.75)
# 8 bare hands
for i in range(8): place(sfx, hp(noise(.05), 3000) * .2, 64.05 + i * .06)
slide(64.15, 900, 500, .4, .12); slide(64.55, 700, 250, .4, .15); thud(64.95, 1.0)

# --- H2 (v2): the horse. Wheels rumble, the gate creaks open, the theme returns slowly on the lyre: the real plan ---
n = int(3.3 * SR); tt = np.arange(n) / SR
place(sfx, lp(noise(3.3), 250) * (0.6 + .4 * np.sin(2 * np.pi * 6 * tt)) * env(n, .5, .5) * .5, 71.2)
for i in range(10): place(sfx, pluck(midi(40 + (i % 3)), .3, .2, .98) * .15, 71.3 + i * .33)   # wooden creaks
n = int(.9 * SR); place(sfx, lp(tone(np.linspace(90, 140, n), .9, 'saw'), 700) * env(n, .1, .2) * .15, 73.2)   # gate creak
thud(75.5, .8)
play_theme(music, 71.4, 'lyre', .3, tempo=.9)
place(sfx, lp(noise(.5), 2500) * (np.sin(np.linspace(0, 30, int(.5 * SR))) ** 2) * .18, 77.95)   # slurp

# --- I: the end card: the theme comes home, on both instruments, with pops for the titles ---
for t_ in (79.5, 80.0, 80.7, 80.9):
    place(sfx, np.sin(2 * np.pi * np.linspace(600, 1200, int(.08 * SR)) * np.arange(int(.08 * SR)) / SR) * env(int(.08 * SR), .002, .05) * .15, t_)
play_theme(music, 79.65, 'saz', .3, tempo=1.35)
play_theme(music, 79.65, 'lyre', .18, transpose=-12, tempo=1.35)
groove(music, 79.65, 83.0, 'darbuka', .2)
place(sfx, sw[: int(1.2 * SR)] * .15, 81.5)

# --- ambience beds so no second is ever dead silent ---
def bed(t0, t1, fc, g):
    n = int((t1 - t0) * SR)
    b = lp(noise(t1 - t0), fc) * (0.7 + .3 * np.sin(np.linspace(0, 2 * np.pi * (t1 - t0) / 4, n)))
    place(sfx, b * env(n, .4, .4) * g, t0)
bed(6.2, 17.0, 900, .05)      # café room tone
bed(20.6, 79.0, 500, .06)     # Troy: sea wind
bed(79.0, 83.2, 900, .03)
for i in range(4):            # gulls over the beach
    n = int(.4 * SR); tt = np.arange(n) / SR
    place(sfx, np.sin(2 * np.pi * (1500 - 500 * tt / .4 + 200 * np.sin(tt * 40)) * tt) * env(n, .05, .2) * .05, 22.0 + i * 1.7)


def normalize(x, peak=.89):
    m = np.max(np.abs(x)) or 1
    return x * (peak / m)


def write(path, x):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())


# --- VO, if the files are present: placed where the animation lip-syncs them; music ducks under speech ---
VO = {'n1': 1.0, 'u1': 6.9, 'r1': 13.0, 'u2': 14.4, 'u3': 26.3, 'g1': 36.5, 'u4': 40.1,
      'm2': 45.9, 'm3': 48.05, 'm4': 50.25, 'm5': 52.6, 'm6': 54.65, 'g1b': 57.7, 'u4b': 60.1, 'm8': 61.95,
      'u5': 68.2, 'h1': 75.6, 'r2': 81.5}
FILES = {'n1': 'n1_narrator.mp3', 'u1': 'u1_tenyears.mp3', 'r1': 'r1_emin.mp3', 'u2': 'u2_absolutely.mp3', 'u3': 'u3_ladders.mp3',
         'g1': 'g1_where.mp3', 'u4': 'u4_kadikoy.mp3', 'u5': 'u5_twoweeks.mp3', 'r2': 'r1_emin.mp3',
         'm2': 'm2_catapult.mp3', 'm3': 'm3_tunnel.mp3', 'm4': 'm4_ram.mp3', 'm5': 'm5_delivery.mp3', 'm6': 'm6_polevault.mp3',
         'g1b': 'g1_where.mp3', 'u4b': 'u4_kadikoy.mp3', 'm8': 'm8_climb.mp3', 'h1': 'h1_horse.mp3'}
vo = buf()
duck = np.ones(N)
vodir = os.path.join(HERE, '..', 'assets', 'vo')
found = []
for k, t in VO.items():
    f = os.path.join(vodir, FILES[k])
    if not os.path.exists(f):
        continue
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    s = np.frombuffer(raw, '<i2').astype(float) / 32768
    if k == 'n1':   # the narrator comes out of a TV: band-limit it
        s = hp(lp(s, 3800), 250) * 1.3
    place(vo, s, t, 1.0)
    i0, i1 = int(t * SR), min(N, int((t + len(s) / SR) * SR))
    duck[max(0, i0 - 2400):i1 + 4800] = .45
    found.append(k)
duck = np.convolve(duck, np.ones(2400) / 2400, mode='same')

music = normalize(music, .5)
sfx = normalize(sfx, .6)
write(os.path.join(HERE, 'music.wav'), music)
write(os.path.join(HERE, 'sfx.wav'), sfx)
mix = music * duck + sfx + vo * .95
fade = np.ones(N); fade[-int(1.2 * SR):] = np.linspace(1, 0, int(1.2 * SR)) ** 2
mix *= fade
write(os.path.join(HERE, 'mix.wav'), normalize(mix, .92))
print('VO lines mixed:', found or 'none (files missing)')
