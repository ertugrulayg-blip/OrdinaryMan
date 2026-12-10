// ep01.js: "ORDINARY MAN / SIRADAN ADAM" - Episode 1 cold open: TROY. See STORYBOARD.md for the reads and timings.
(() => {
  // dialogue, placed on the timeline (word timings from the generated voice lines, relative to `at`)
  const L = {
    n1: { at: 1.0, words: [[0, .24], [.32, .64], [.72, 1.04], [1.12, 1.76], [1.8, 1.84], [1.92, 2.24], [2.32, 2.56], [2.72, 3.12], [3.16, 3.2], [3.28, 3.36], [3.52, 3.92], [4, 4.32], [4.36, 4.4], [4.56, 5.28]] },
    u1: { at: 6.9, words: [[.56, .8], [.88, 1.44], [2, 2.24], [2.36, 2.48], [2.56, 2.64], [2.72, 2.96], [3, 3.04], [3.12, 3.2], [3.36, 3.84]] },
    r1: { at: 13.0, words: [[.16, .4], [.52, 1.04]] },
    u2: { at: 14.4, words: [[.16, 1.36]] },
    u3: { at: 26.3, words: [[.16, .8], [.96, 1.68], [1.76, 1.92], [1.96, 2], [2.08, 2.96]] },
    g1: { at: 36.5, words: [[.16, .56], [.64, 1.04], [1.28, 1.44], [1.52, 1.6], [1.68, 1.76], [1.92, 2.4]] },
    u4: { at: 40.1, words: [[.16, 1.04]] },
    u5: { at: 49.0, words: [[.22, 1.04], [1.36, 1.52], [1.6, 2.4]] },
    // the montage (v2): seven more plans, fast
    m2: { at: 45.9, words: [[.08, 1.12]] },
    m3: { at: 48.05, words: [[.16, .96]] },
    m4: { at: 50.25, words: [[.24, .72], [.8, 1.52]] },
    m5: { at: 52.6, words: [[.52, .72], [.88, 1.76]] },
    m6: { at: 54.65, words: [[.08, .4], [.48, 1.2]] },
    g1b: { at: 57.7, words: [[.16, .56], [.64, 1.04], [1.28, 1.44], [1.52, 1.6], [1.68, 1.76], [1.92, 2.4]] },
    u4b: { at: 60.1, words: [[.16, 1.04]] },
    m8: { at: 61.95, words: [[.24, 1], [1.28, 1.52], [1.6, 1.84], [1.92, 2.72]] },
    h1: { at: 75.6, words: [[.24, 1.08], [1.28, 1.44], [1.52, 2.48]] },
    r2: { at: 54.3, words: [[.16, .4], [.52, 1.04]] },
  };
  window.EP01_LINES = L;
  const GLASS = (u) => teaGlass(0, -.25 * u, u * .55);
  const bands = () => { meander(0, 44); meander(H - 44, 44); };
  const dust = (x, y, s, age, seed = 0) => {   // a burst of dust puffs that grow and fade
    if (age < 0 || age > 1.6) return;
    for (let i = 0; i < 7; i++) {
      boilSeed('dust' + seed + i);
      const a = Math.PI + (i / 6) * Math.PI, k = easeOut(seg(age, 0, 1.2)), r = s * (.35 + .5 * hash(i + seed)) * (1 + k * 1.6);
      const px = x + Math.cos(a) * s * 1.4 * k * (1 + hash(i) * .6), py = y + Math.sin(a) * s * .5 * k;
      paint(ellPts(px, py, r, r * .8, 14), { wash: BF.clayLt, washOp: 255 * (1 - seg(age, .7, 1.6)), ink: age < 1 ? BF.clayDk : null, sw: 1.2 });
    }
  };

  // ---------- A: the café. The TV documentary; Ufuk scoffs. ----------
  function cafe(t, lt, dur) {
    const z = kf(t, [[0, 3.4], [2.8, 3.4], [6.2, 1.35], [6.6, 1.35], [11.2, 1.75]], ease);
    const cx = kf(t, [[0, 1350], [2.8, 1350], [6.2, 1030], [6.6, 1030], [11.2, 880]], ease);
    const cy = kf(t, [[0, 360], [2.8, 360], [6.2, 620], [6.6, 620], [11.2, 700]], ease);
    camBegin(cx + wob(t, .07) * 6, cy + wob(t, .05, .3) * 4, z);
    cafeSet(t);
    tvSet(1350, 360, 70, t);
    cafeChair(735, 1000, 30);
    cafeTable(1030, 1000, 26);
    boilSeed('saucer'); paint(ellPts(1060, 815, 46, 10, 16), { wash: '#F3EEE4', ink: PAL.ink, sw: 1 });
    const mood = emotions(t, [[0, 'neutral', { lookX: .9, lookY: -.7 }], [3.2, 'bored', { lookX: .9, lookY: -.6 }], [6.7, 'smug', { lookX: -.15, lookY: 0 }]]);
    const sip = seg(t, 2.0, 2.4) - seg(t, 3.3, 3.8), gest = t > 8.8 && t < 10.8 ? .25 * Math.sin((t - 8.8) * 7) : 0;
    const talk = talkAt(t, L.u1);
    human(760, 949, 30, { ...mood, view: 'q', sit: 5.05, noShadow: true, boilKey: 'ufuk',
      aR: lerp(.35, 1.05, ease(sip)) + gest + .35 * seg(t, 8.7, 9.0) - .35 * seg(t, 10.7, 11.1) - .1 * seg(t, 11.0, 11.2), aL: t > 8.9 && t < 10.9 ? .4 + .2 * Math.sin(t * 5) : mood.aL,
      headRot: -.12 * ease(sip), talk, holdR: t < 11.05 ? GLASS : null, mouth: talk ? null : mood.mouth });
    if (t >= 11.05) { boilSeed('tglass'); teaGlass(1060, 812, 16.5, { level: .35 }); }
    camEnd();
    if (lt < .7) iris(W / 2, H / 2, lerp(0, 1300, easeIn(lt / .7)));
  }

  // ---------- B: Riza pours. "Emin misin?" "Absolutely." ----------
  function pour(t, lt, dur) {
    camBegin(1060 + wob(t, .06) * 5, 700, 1.55 + .05 * lt / dur);
    cafeSet(t);
    tvSet(1350, 360, 70, t, { on: .6 });
    cafeChair(735, 1000, 30);
    cafeTable(1030, 1000, 26);
    boilSeed('saucer'); paint(ellPts(1060, 815, 46, 10, 16), { wash: '#F3EEE4', ink: PAL.ink, sw: 1 });
    // Riza walks in from the right and pours into the glass on the saucer
    const w = stroll(t, 11.2, 12.5, 1700, 1243, 30 * 1.1);
    const tilt = -.75 * ease(seg(t, 12.6, 12.9)) + .75 * ease(seg(t, 13.9, 14.2));
    const rm = emotions(t, [[0, 'neutral', { lookX: .6 }], [12.9, 'smug', { lookX: .7, lookY: .2, brow: 'raise' }], [14.4, 'neutral', { lookX: .5, brow: 'raise' }]], { take: .4 });
    const rTalk = talkAt(t, L.r1);
    const rz = { ...rm, style: 'riza', flip: true, view: t < 12.5 ? 'side' : 'q', walk: t < 12.5 ? w.walk : null, dy: rm.dy + (t < 12.5 ? w.dy : 0),
      aR: lerp(.2, 1.2, ease(seg(t, 12.3, 12.7))) - 1.0 * ease(seg(t, 14.3, 14.8)), aL: -.6, boilKey: 'riza', talk: rTalk, mouth: rTalk ? null : rm.mouth,
      holdR: (u) => caydanlik(0, .45 * u, u * .45, { tilt }) };
    const um = emotions(t, [[0, 'smug', { lookX: .7 }], [12.6, 'neutral', { lookX: .8, lookY: .3 }], [13.2, 'neutral', { lookX: .9, lookY: -.4 }], [14.3, 'proud'], [15.9, 'smug']]);
    const pick = ease(seg(t, 15.6, 16.0)), toMouth = ease(seg(t, 16.2, 16.9));
    const uTalk = talkAt(t, L.u2), level = .35 + .5 * seg(t, 12.85, 13.95);
    const held = t > 15.8;
    const uo = { ...um, view: 'q', sit: 5.05, noShadow: true, boilKey: 'ufuk', aR: held ? .3 + .25 * pick + .8 * toMouth : .25, aL: um.aL, talk: uTalk,
      mouth: uTalk ? null : um.mouth, holdR: held ? (u) => teaGlass(0, -.25 * u, u * .55, { level: .85 }) : null };
    human(760, 949, 30, uo);
    if (!held) { boilSeed('tglass'); teaGlass(1060, 812, 16.5, { level }); }
    human(w.x, 1000, 30, rz);
    if (t > 12.8 && t < 13.95) {
      const [hx, hy] = handPos(w.x, 1000, 30, rz, 'R');
      boilSeed('stream');
      paint(ribbon([[hx - 42, hy + 2], [hx - 58, hy + 30], [1062, 760]], 5, 3), { wash: '#B4352A', ink: PAL.ink, sw: .5 });
    }
    camEnd();
  }

  // ---------- C: the glass. The tea becomes a whirlpool and swallows Ufuk. ----------
  function vortex(t, lt, dur) {
    camBegin(960, 620, 1 + .25 * easeIn(seg(lt, 0, 2.8)), lt * .05 * easeIn(seg(lt, 1.2, 3.2)));
    boilSeed('vbg');
    paint(rectPts(-300, -300, W + 600, H + 600), { wash: CAFE.wall, ink: null });
    glow(960, 200, 700, CAFE.lamp, .5);
    const shake = shakeXY(t, 6 * seg(lt, .4, 1.6));
    teaGlass(960 + shake[0], 980, 140, { level: .85, saucer: true });
    // swirl lines on the tea surface, faster and faster
    const sp = lt * lt * 3, cyT = 980 - 3.2 * 140 * .85;
    for (let i = 0; i < 2; i++) {
      boilSeed('swirl' + i);
      const pts = []; for (let k = 0; k < 14; k++) { const a = sp + i * 3.1 + k * .45, r = k * 4.6 * seg(lt, .3, 1.0); pts.push([960 + shake[0] + Math.cos(a) * r, cyT + 4 + Math.sin(a) * r * .28]); }
      inkLine(pts, 2.4, '#6E1A14', 'ink', .6);
    }
    // Ufuk leans in from the right to look at his tea
    const um = emotions(t, [[17.0, 'neutral', { lookX: 1, lookY: .5 }], [17.6, 'confused', { lookX: 1, lookY: .6 }], [18.4, 'scared', { lookX: 1, lookY: .6 }]], { take: .8 });
    if (lt < 1.9) human(1560 - 40 * easeOut(seg(lt, 0, .6)) - 60 * easeIn(seg(lt, 1.5, 1.9)), 1480, 62, { ...um, smear: seg(lt, 1.6, 1.9), smearDir: -1, view: 'q', flip: true, aL: -.8, aR: -.8, noShadow: true, boilKey: 'ufukecu' });
    camEnd();
    // the whirlpool opens out of the glass and fills the frame (screen space)
    const k = easeIn(seg(lt, 1.3, 2.7));
    if (k > 0) {
      const col = mixCol('#B4352A', BF.clay, seg(lt, 2.9, 3.5));
      const c0 = toScreen(960, 980 - 3.2 * 140 * .85, LAST_CAM), ccx = lerp(c0[0], 960, k), ccy = lerp(c0[1], 560, k);
      boilSeed('whirl');
      paint(ellPts(ccx, ccy, 60 + 1300 * k, 20 + 1100 * k, 40), { wash: col, ink: null });
      for (let i = 0; i < 5; i++) {
        const pts = []; for (let j = 0; j < 22; j++) { const a = lt * 6 + i * 1.25 + j * .32, r = j * (3 + 62 * k); pts.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r * (.35 + .45 * k)]); }
        inkLine(pts, 2 + 7 * k, mixCol(col, PAL.ink, .35), 'ink', .6);
      }
      // Ufuk, tiny, spinning into the centre
      const s = seg(lt, 1.9, 3.2);
      if (s > 0 && s < 1) {
        const ang = Math.atan2(800 - ccy, 1430 - ccx) + s * s * 9, rr = Math.hypot(1430 - ccx, 800 - ccy) * (1 - easeOut(s));
        human(ccx + Math.cos(ang) * rr, ccy + Math.sin(ang) * rr, 34 * (1 - s * .85), { ...feel('scared', t, { mouth: 'wail' }), rot: s * 14, aL: 1.3, aR: 1.4, boilKey: 'ufukspin', noShadow: true, holdR: GLASS });
      }
    }
    if (lt > dur - .35) flash(seg(lt, dur - .35, dur) * .6, BF.clayLt);
  }

  // ---------- D: the Greek camp. Ufuk drops in; the soldiers take him for an oracle. ----------
  function campBg(t) {
    boilSeed('camp sky');
    paint(rectPts(-400, -400, 2800, 1600), { wash: BF.clay, ink: null });
    paint(rectPts(-400, -400, 2800, 520), { fill: BF.clayLt, fillOp: 120, bleed: .15, tex: .5, ink: null });
    // sea and ships on the left
    boilSeed('camp sea');
    paint(rectPts(-400, 700, 1250, 125), { wash: BF.black, ink: null });
    for (let r = 0; r < 3; r++) { const pts = []; for (let i = 0; i < 30; i++) pts.push([-400 + i * 42, 730 + r * 32 + Math.sin(i * 1.3 + t * 2 + r) * 6]); incise(pts, 1.2); }
    bfShip(160, 712, 20, t, 1); bfShip(520, 722, 15, t, 2);
    troyFar(1690, 650, 15, 3);
    // ground
    boilSeed('camp ground');
    paint(rectPts(-400, 820, 2800, 700), { wash: BF.clayDk, ink: null });
    segLine([-400, 822], [2400, 822], 5, BF.black);
    for (let i = 0; i < 9; i++) incise([[-300 + i * 300, 900 + hash(i) * 120], [-200 + i * 300, 900 + hash(i) * 120]], 1.2, BF.black);
    bfTent(1060, 822, 55, 1); bfTent(1290, 822, 42, 2);
  }
  function camp(t, lt, dur) {
    const z = kf(t, [[20.6, 1], [24.4, 1], [26.0, 1.3]], ease);
    camBegin(kf(t, [[20.6, 960], [24.4, 960], [26.0, 900]], ease), kf(t, [[20.6, 540], [24.4, 540], [26.0, 560]], ease), z);
    campBg(t);
    // three hoplites: a take when he lands, then they kneel one after another
    [[1170, 0], [1330, 1], [1490, 2]].forEach(([gx, i]) => {
      const kn = ease(seg(t, 23.3 + i * .18, 23.75 + i * .18)), tk = take(t, 21.3 + i * .06, .9);
      greek(gx, 822, 24, { flip: true, shield: true, kneel: kn, bow: kn * .7, sq: tk.sq, dy: tk.dy, eyeX: t > 21.3 ? 1 : 0, boilKey: 'hop' + i, aB: .1 + .05 * i });
    });
    // Ufuk falls in, lands, checks the glass, notices the soldiers, then swells with pride
    const fall = seg(t, 20.6, 21.25), y = lerp(-260, 822, easeIn(fall));
    const land = t > 21.25 ? spring(t, 21.25, 7, 16) * .5 : 0;
    const mood = emotions(t, [[20.6, 'scared', { lookY: -.8 }], [21.6, 'nervous', { lookX: .5, lookY: -1 }], [22.3, 'relieved', { lookY: -.8 }], [23.1, 'surprised', { lookX: 1 }], [23.9, 'confused', { lookX: 1 }], [24.6, 'proud']]);
    human(760, y, 30, { ...mood, view: t < 23.0 ? 'front' : 'q', sq: (fall < 1 ? -.22 * fall : 0) + land + (mood.sq || 0) * .5, dy: mood.dy,
      aR: t < 22.3 ? 1.45 : lerp(1.45, .6, ease(seg(t, 22.3, 22.8))), aL: fall < 1 ? 1.3 : mood.aL, boilKey: 'ufuk', holdR: GLASS,
      smear: fall > .2 && fall < 1 ? .5 : 0, smearDir: 0, rot: fall < 1 ? .15 * Math.sin(t * 14) : 0 });
    dust(760, 822, 60, t - 21.25, 1);
    camEnd();
    bands();
    if (lt < .4) flash((1 - lt / .4) * .6, BF.clayLt);
  }

  // ---------- E: "Ladders! Everybody, up the walls!" ----------
  function command(t, lt, dur) {
    const whip = easeIn(seg(lt, dur - .6, dur));
    camBegin(880 + whip * 1400, 520, 1.55 - .25 * whip);
    campBg(t);
    // soldiers rise and run off to the right with ladders over their heads
    for (let i = 0; i < 3; i++) {
      const up = ease(seg(t, 28.0 + i * .1, 28.4 + i * .1)), run = seg(t, 28.5 + i * .12, 30.4);
      const gx = [1170, 1330, 1490][i] + run * run * 900;
      greek(gx, 822, 24, { flip: run <= 0, kneel: 1 - up, bow: (1 - up) * .7, walk: run > 0 ? t * 2.6 + i * .3 : null, lean: run > 0 ? .18 : 0, aF: run > 0 ? 2.6 : .5,
        shield: run <= 0, boilKey: 'hop' + i, spear: run <= 0 });
      if (run > 0 && i < 2) { const lx = gx - 40, ly = 822 - 24 * 7.6; ladder(lx - 160, ly, lx + 190, ly - 10, 40); }
    }
    const mood = emotions(t, [[26.0, 'proud'], [26.3, 'determined', { lookX: 1, lookY: -.3 }], [29.3, 'excited']], { take: .7 });
    const talk = talkAt(t, L.u3);
    const point = ease(seg(t, 26.2, 26.5));
    human(760, 822, 30, { ...mood, view: 'q', aR: lerp(.6, 1.25, point) + .08 * Math.sin(t * 9) * point, aL: lerp(mood.aL ?? .2, 1.1, point * .6), talk, mouth: talk ? null : mood.mouth,
      boilKey: 'ufuk', holdL: GLASS, dy: mood.dy - .3 * pulse(t, 8) * point });
    camEnd();
    bands();
    if (whip > .05) { boilSeed('whiplines'); for (let i = 0; i < 9; i++) { const yy = 120 + i * 105 + hash(i) * 40; inkLine([[0, yy], [W * whip * 1.2, yy]], 3 + 6 * whip, BF.black, 'dry', 0); } }
  }

  // ---------- F: the ladder. It reaches about a third of the way up. ----------
  let AFTER_NO_IRIS = false;
  const FOOT = [700, 1000], LADL = 1100, WALLX = 1000, WALLTOP = -1500;
  const ladAng = t => -Math.asin(clamp((WALLX - 5 - FOOT[0]) / LADL, -1, 1)) + .26 * easeIn(seg(t, 38.6, 42.4)) + 1.25 * easeIn(seg(t, 42.4, 44.0));   // 0 = vertical; - leans on the wall
  const ladTop = t => { const a = ladAng(t); return [FOOT[0] - Math.sin(a) * LADL, FOOT[1] - Math.cos(a) * LADL]; };
  function wallBg(t) {
    boilSeed('wall sky');
    paint(rectPts(-1600, -2600, 4800, 4000), { wash: BF.clay, ink: null });
    paint(rectPts(-1600, 1000, 4800, 600), { wash: BF.clayDk, ink: null });
    segLine([-1600, 1002], [3200, 1002], 5, BF.black);
    bigWall(WALLX, 3200, WALLTOP, 1002, t);
  }
  function ufukOnLadder(t, k, extra = {}) {
    const a = ladAng(t), p = [FOOT[0] - Math.sin(a) * LADL * k, FOOT[1] - Math.cos(a) * LADL * k];
    const ph = extra.ph ?? 0;
    human(p[0] - 20, p[1], 28, { view: 'side', rot: -a * .9 + (extra.lean || 0), aL: .95 + .45 * Math.sin(ph), aR: 1.35, boilKey: 'ufuk', holdR: GLASS,
      legs: i => ({ lift: Math.max(0, Math.sin(ph + i * Math.PI)) * .9 }), ...extra.o });
    return p;
  }
  function climb(t, lt, dur) {
    const k = kf(t, [[30.0, .02], [33.2, .8]], x => x);
    const ph = (t - 30) * 6.5 * (t < 33.2 ? 1 : 0);
    const camY = kf(t, [[30, 700], [33.2, 260], [33.8, 220], [35.6, -1420], [36.0, -1420], [36.4, -1590], [37.6, -1590], [38.5, -780]], ease);
    const camZ = kf(t, [[30, 1.0], [33.8, 1.0], [35.6, .9], [36.0, .9], [36.4, 1.55], [37.6, 1.55], [38.5, .5]], ease);
    const camX = kf(t, [[30, 820], [35.6, 1080], [36.0, 1080], [36.4, 1110], [37.6, 1110], [38.5, 940]], ease);
    camBegin(camX, camY, camZ);
    wallBg(t);
    const top = ladTop(t);
    ladder(FOOT[0], FOOT[1], top[0], top[1], 46);
    // arrows thunk into the wall beside him while he climbs
    for (const [ta, ax, ay] of [[31.6, 1010, 520], [32.3, 1012, 330], [32.9, 1008, 150]]) if (t > ta) arrow(ax, ay, Math.PI + .25, 80, 1);
    const mood = emotions(t, [[30, 'determined'], [31.6, 'surprised', { lookX: 1 }], [32.0, 'determined'], [33.3, 'thinking', { lookY: -1, lookX: .3 }], [34.0, 'neutral', { lookY: -1 }]], { take: .6 });
    ufukOnLadder(t, k, { ph, lean: -.12 * seg(t, 33.4, 34.0), o: { ...mood, headRot: -.25 * seg(t, 33.3, 33.9) } });
    // the guard leans over the parapet, very far up, and asks politely
    const pop = backOut(seg(t, 35.9, 36.4));
    if (pop > 0) greek(1112, WALLTOP - 20 + (1 - pop) * 230, 34, { flip: true, helmet: 'phrygian', lookUp: -.5, bow: .2, eyeX: 0, talk: talkAt(t, L.g1), boilKey: 'guard', spear: false, noShadow: true, aF: .3 });
    parapet(WALLX - 60, 3200, WALLTOP);
    camEnd();
    bands();
  }

  // ---------- F2: close on Ufuk. "...Kadıköy." The ladder starts to leave the wall. ----------
  function kadikoy(t, lt, dur) {
    const p = ladTop(t), a = ladAng(t);
    const uk = .8, up = [FOOT[0] - Math.sin(a) * LADL * uk, FOOT[1] - Math.cos(a) * LADL * uk];
    camBegin(up[0] + 60, up[1] - 230, 1.75 - .1 * lt / dur);
    wallBg(t);
    ladder(FOOT[0], FOOT[1], p[0], p[1], 46);
    for (const [ax, ay] of [[1010, 520], [1012, 330], [1008, 150]]) arrow(ax, ay, Math.PI + .25, 80, 1);
    const talk = talkAt(t, L.u4);
    const mood = emotions(t, [[38.8, 'nervous', { lookY: -1, lookX: .3 }], [41.2, 'nervous', { lookX: 1, lookY: .6 }], [41.7, 'scared', { lookX: 1, lookY: .5 }]], { take: 1 });
    ufukOnLadder(t, uk, { lean: -.12, o: { ...mood, headRot: t < 41.2 ? -.25 : 0, talk, mouth: talk ? null : mood.mouth } });
    camEnd();
    bands();
  }

  // ---------- G: the ladder tips over backwards. ----------
  function topple(t, lt, dur) {
    const crash = t > 44.0, sh = crash ? shakeXY(t, 14 * (1 - seg(t, 44.0, 44.7))) : [0, 0];
    camBegin(kf(t, [[42.4, 650], [44.0, 250]], ease) + sh[0], kf(t, [[42.4, 380], [44.0, 640]], ease) + sh[1], kf(t, [[42.4, .62], [44.0, .78]], ease));
    wallBg(t);
    const p = ladTop(t);
    ladder(FOOT[0], FOOT[1], p[0], p[1], 46);
    for (const [ax, ay] of [[1010, 520], [1012, 330], [1008, 150]]) arrow(ax, ay, Math.PI + .25, 80, 1);
    if (!crash) {
      const m = feel('scared', t, { mouth: 'wail' });
      ufukOnLadder(t, .8, { lean: -.12 - .4 * seg(t, 42.4, 44.0), o: { ...m, aL: 1.4 + .2 * Math.sin(t * 20), smear: seg(t, 43.4, 44.0) * .6, smearDir: 0 } });
    }
    dust(p[0], 1000, 150, t - 44.0, 7);
    camEnd();
    bands();
    if (crash) flash((1 - seg(t, 44.0, 44.25)) * .8, BF.clayLt);
  }

  // ---------- H: flat on his back. The glass survives. "...Okay. Two weeks." ----------
  function aftermath(t, lt, dur) {
    camBegin(930, 800, 1.35 + .05 * lt / dur);
    wallBg(t);
    boilSeed('rubble');
    paint(ribbon([[260, 960], [700, 975], [1200, 985]], 26, 22), { wash: '#3A2A20', ink: null });   // the ladder on the ground
    for (let i = 1; i < 10; i++) inkLine([[260 + i * 94, 948], [262 + i * 94, 990]], 5, '#5A4232', 'ink', 0);
    const lift = ease(seg(t, 46.9, 47.3)) - ease(seg(t, 48.9, 49.3)) * .5;
    const sip = ease(seg(t, 47.9, 48.3)) - ease(seg(t, 48.7, 49.0));
    const talk = talkAt(t, L.u5);
    const mood = emotions(t, [[45.8, 'ko'], [46.9, 'relieved', { lookX: -.3, lookY: -1 }], [48.9, 'sleepy']], { take: .5 });
    const hd = [1160 - 36 * 9.6, 990 - 36 * .3];
    human(1160, 990, 36, { ...mood, emote: null, view: 'side', rot: -Math.PI / 2 + .04, sq: .05, dy: 0, aR: .8 + .45 * sip, aL: -.6, headRot: -.35 * lift, noShadow: true,
      talk, mouth: talk ? null : mood.mouth, boilKey: 'ufuk', holdR: GLASS, legs: i => ({ lift: 0 }) });
    if (mood.emote) emote(mood.emote, hd[0] - 30, hd[1] - 150, 26, mood.emoteK ?? 1, mood.emoteAge ?? T);
    dust(1000, 990, 120, lt + .9, 9);
    camEnd();
    bands();
    // iris closes on the glass (v1 only: in v2 the horse comes next)
    if (!AFTER_NO_IRIS && lt > dur - 1.3) {
      const g = toScreen(1160 - 36 * 6.8, 990 - 36 * 6.4, LAST_CAM);
      iris(...(g || [W / 2, H / 2]), lerp(1400, 0, easeIn(seg(lt, dur - 1.3, dur - .15))));
    }
  }

  // ---------- I: end card ----------
  function card(t, lt, dur) {
    boilSeed('card bg');
    paint(rectPts(-40, -40, W + 80, H + 80), { wash: '#F3EBDC', ink: null });
    meander(0, 44, '#B4352A', '#F3EBDC'); meander(H - 44, 44, '#B4352A', '#F3EBDC');
    const gk = backOut(seg(lt, .15, .6));
    if (gk > 0) {
      push(); translate(560, 820); scale(gk); teaGlass(0, 0, 105, { saucer: true, spoon: true, level: .85 }); pop();
      if (t > 54.3) { const sp = (t - 54.3) * (t - 54.3) * 4; for (let i = 0; i < 3; i++) { boilSeed('csw' + i); const pts = []; for (let k = 0; k < 12; k++) { const a = sp + i * 2.1 + k * .5; pts.push([560 + Math.cos(a) * k * 3.2, 820 - 3.2 * 105 * .85 + 60 + Math.sin(a) * k * 1.4]); } inkLine(pts, 2, '#6E1A14', 'ink', .6); } }
    }
    letter('ORDINARY MAN', 1250, 430, 128, '#B4352A', { pop: seg(lt, .5, .75) * 2.2, stroke: '#F3EBDC', rot: -.03 });
    letter('SIRADAN ADAM', 1230, 590, 70, '#3A2A25', { pop: seg(lt, 1.0, 1.2) * 2.2, rot: -.02 });
    letter('HISTORY 1  ·  UFUK 0', 1230, 760, 58, '#3A2A25', { pop: seg(lt, 1.7, 1.9) * 2.2, rot: .02 });
    letter('TARİH 1  ·  UFUK 0', 1230, 840, 34, '#8A7A6A', { pop: seg(lt, 1.9, 2.1) * 2.2, rot: .02, ink: false });
    flushLetters();
    if (lt < .5) iris(560, 700, lerp(0, 1500, easeIn(lt / .5)));
    if (lt > dur - .9) iris(560, 700, lerp(1500, 0, easeIn(seg(lt, dur - .9, dur - .1))));
  }

  // =====================================================================================================
  // v2: the montage. He does not stop at one plan: seven more, fast. Up, down. Up, down. Then he gives up,
  // and from the ground he watches the plan that really worked roll past him: the horse.
  // =====================================================================================================
  const G = 1002, WX = 1000;
  const MON = [[45.8, 2], [48.0, 3], [50.2, 4], [52.4, 5], [54.6, 6], [56.8, 7], [61.9, 8]];
  const MON_END = 65.0, D_AFTER = 19.2, D_CARD = 27.2;

  // the attempt counter: a black-figure roundel with the number, top left
  function badge(t) {
    let i = 0; while (i + 1 < MON.length && t >= MON[i + 1][0]) i++;
    const [t0, n] = MON[i], k = backOut(seg(t, t0, t0 + .3));
    push(); translate(150, 150); scale(.5 + .5 * k); rotate(-.06);
    boilSeed('badge');
    paint(ellPts(0, 0, 88, 88, 30), { wash: BF.black, ink: null });
    paint(ellPts(0, 0, 76, 76, 30), { wash: BF.red, ink: null });
    paint(ellPts(0, 0, 66, 66, 30), { wash: BF.black, ink: null });
    pop();
    letter('#' + n, 150, 156, 70 * (.5 + .5 * k), BF.white, { ink: false });
  }
  const cutFlash = (t) => { for (const [t0] of MON) if (t >= t0 && t < t0 + .17) flash((1 - (t - t0) / .17) * .55, BF.clayLt); };
  const stars = (x, y, s, t) => emote('stars', x, y, s, 1, t);
  function spoon(x, y, s) { inkLine([[x, y], [x + .2 * s, y - 2.4 * s]], s * .14, '#B9B6AE', 'ink', 0); paint(ellPts(x + .25 * s, y - 2.7 * s, .3 * s, .45 * s, 10, 0, .1), { wash: '#C9C6BE', ink: PAL.ink, sw: .8 }); }
  function groundCover(x0, x1) { boilSeed('gcover'); paint(rectPts(x0, G + 6, x1 - x0, 900), { wash: BF.clayDk, ink: null }); segLine([x0, G + 2], [x1, G + 2], 5, BF.black); }
  function hole(x, y, w, seed) { boilSeed('hole' + seed); paint(ellPts(x, y, w, w * .22, 18), { wash: BF.black, ink: null }); }

  // a wooden siege catapult (black-figure brown); ang = arm angle in screen radians; returns the cup position
  function catapult(x, y, s, ang) {
    boilSeed('cata');
    paint(rectPts(x - 2.4 * s, y - .75 * s, 4.8 * s, .45 * s), { wash: '#3A2A20', ink: null });
    paint([[x - .9 * s, y - .6 * s], [x - .12 * s, y - 2.25 * s], [x + .12 * s, y - 2.25 * s], [x + .9 * s, y - .6 * s], [x + .6 * s, y - .6 * s], [x, y - 1.8 * s], [x - .6 * s, y - .6 * s]], { wash: '#3A2A20', ink: null });
    for (const dx of [-1.7, 1.7]) { paint(ellPts(x + dx * s, y - .45 * s, .48 * s, .48 * s, 14), { wash: BF.black, ink: null }); incise([[x + dx * s - .3 * s, y - .45 * s], [x + dx * s + .3 * s, y - .45 * s]], 1.4); }
    const px = x, py = y - 2.1 * s, L = 3.0 * s, cx = px + Math.cos(ang) * L, cy = py + Math.sin(ang) * L;
    paint(ribbon([[px - Math.cos(ang) * .5 * s, py - Math.sin(ang) * .5 * s], [cx, cy]], .3 * s, .22 * s), { wash: '#5A4232', ink: null });
    paint(ellPts(cx, cy, .75 * s, .32 * s, 14, 0, ang + Math.PI / 2), { wash: '#3A2A20', ink: null });
    paint(ellPts(px, py, .2 * s, .2 * s, 10), { wash: BF.clay, ink: null });
    return [cx, cy];
  }

  // the gate of Troy, seen from the front: wall, double doors (open 0..1), a hatch at head height (hatch 0..1)
  const GX = 1100, GW = 540, GTOP = 330;
  function gateBg(t, open = 0, hatch = 0, o = {}) {
    boilSeed('gate sky');
    paint(rectPts(-1200, -900, 4400, 1300), { wash: BF.clay, ink: null });
    paint(rectPts(-1200, -900, 4400, 1100), { wash: BF.clayLt, ink: null });
    boilSeed('gate wall');
    const WC = '#C06C3A';
    paint(rectPts(-1200, 190, 4400, G - 190), { wash: WC, ink: null });
    for (let x = -1200; x < 3200; x += 200) paint(rectPts(x, 90, 120, 110), { wash: WC, ink: null });
    segLine([-1200, 192], [3200, 192], 4, BF.black);
    for (let r = 0, y = 330; y < G; r++, y += 115) {
      segLine([-1200, y], [3200, y], 2.2, BF.black, 'inkfine');
      for (let c = 0; c < 17; c++) { const bx = -1200 + ((c + (r % 2) * .5) * 260); if (Math.abs(bx - GX) > GW / 2 + 30) incise([[bx, y], [bx, y + 115]], 2, BF.black); }
    }
    segLine([-1200, 300], [3200, 300], 3, BF.red, 'inkfine');
    // the opening and what is behind it: a bright street of Troy
    boilSeed('gate in');
    const x0 = GX - GW / 2;
    paint([[x0, G], [x0, GTOP + 120], [GX, GTOP], [x0 + GW, GTOP + 120], [x0 + GW, G]], { wash: BF.clayLt, ink: null });
    for (let i = 0; i < 4; i++) paint(rectPts(x0 + 40 + i * 120, 560 - 50 * hash(i + 4), 80, 460), { wash: mixCol(BF.clay, BF.black, .25), ink: null });
    if (o.inside) o.inside();
    // the two leaves swing inward: they get narrower as they open
    for (const side of [-1, 1]) {
      boilSeed('leaf' + side);
      const w = GW / 2 * (1 - .82 * ease(open)), hx = side < 0 ? x0 : x0 + GW, ex = hx - side * w;
      const top = (k) => GTOP + 120 * (1 - k) + (side < 0 ? 0 : 0);
      const pts = side < 0 ? [[hx, G], [hx, GTOP + 120], [ex, GTOP + 120 * (1 - w / (GW / 2)) + 6], [ex, G]] : [[hx, G], [hx, GTOP + 120], [ex, GTOP + 120 * (1 - w / (GW / 2)) + 6], [ex, G]];
      paint(pts, { wash: '#3A2A20', ink: null });
      for (let k = 1; k < 4; k++) { const xx = lerp(hx, ex, k / 4); incise([[xx, G - 10], [xx, GTOP + 140]], 1.8, '#5A4232'); }
      for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const xx = lerp(hx, ex, (k + .5) / 3), yy = 470 + r * 135; paint(ellPts(xx, yy, 7, 7, 8), { wash: BF.white, ink: null }); }
      top(0);
    }
    // the hatch on the right leaf
    if (open < .05) {
      boilSeed('hatch');
      const hx = GX + 140, hy = 650, hw = 120, hh = 50;
      paint(rectPts(hx - hw / 2 - 8, hy - hh / 2 - 8, hw + 16, hh + 16), { wash: BF.black, ink: null });
      if (hatch > 0) {
        paint(rectPts(hx - hw / 2, hy - hh / 2, hw, hh), { wash: BF.clayDk, ink: null });
        if (o.eyes !== false) for (const ex of [-22, 22]) { paint(ellPts(hx + ex, hy + 2, 13, 11, 10), { wash: BF.white, ink: null }); paint(ellPts(hx + ex + (o.eyeX || 0) * 5, hy + 5, 5, 5, 8), { wash: BF.black, ink: null }); }
        const sl = hw * (1 - ease(hatch));
        if (sl > 2) paint(rectPts(hx - hw / 2, hy - hh / 2, sl, hh), { wash: '#5A4232', ink: null });
      } else paint(rectPts(hx - hw / 2, hy - hh / 2, hw, hh), { wash: '#5A4232', ink: null });
    }
    boilSeed('gate ground');
    paint(rectPts(-1200, G, 4400, 700), { wash: BF.clayDk, ink: null });
    segLine([-1200, G + 2], [3200, G + 2], 5, BF.black);
    for (let i = 0; i < 9; i++) incise([[-300 + i * 330, 1070 + hash(i + 2) * 90], [-200 + i * 330, 1070 + hash(i + 2) * 90]], 1.2, BF.black);
  }
  // a Corinthian helmet with a red crest, for the disguise (drawn at a head centre hx, hy; s ~ u)
  function helmet(hx, hy, s) {
    boilSeed('helmet');
    paint([[hx - 2.5 * s, hy + .6 * s], [hx - 2.6 * s, hy - 1.2 * s], [hx - 1.4 * s, hy - 2.6 * s], [hx + 1.2 * s, hy - 2.6 * s], [hx + 2.5 * s, hy - 1.2 * s], [hx + 2.4 * s, hy - .2 * s], [hx + .6 * s, hy - .4 * s], [hx - .9 * s, hy + .7 * s]], { wash: BF.black, ink: null });
    incise([[hx - 2.3 * s, hy - .9 * s], [hx + 2.2 * s, hy - 1 * s]], 1.4);
    paint(ribbon([[hx - 2.8 * s, hy - 1.6 * s], [hx - .6 * s, hy - 4.2 * s], [hx + 1.6 * s, hy - 3.4 * s]], 1.1 * s, .5 * s), { wash: BF.red, ink: null });
  }
  // the wooden horse on its wheeled platform, facing right; (x, y) = ground under the middle; s ~ u
  function woodenHorse(x, y, s, t) {
    boilSeed('horse');
    const P = pts => pts.map(([a, b]) => [x + a * s, y + b * s]);
    paint(P([[-3.4, -1.3], [3.4, -1.3], [3.4, -.75], [-3.4, -.75]]), { wash: '#3A2A20', ink: null });
    for (const wx of [-2.6, -1, 1, 2.6]) {
      const r = (t * 3) % TAU;
      paint(ellPts(x + wx * s, y - .55 * s, .55 * s, .55 * s, 14), { wash: BF.black, ink: null });
      incise([[x + wx * s - Math.cos(r) * .45 * s, y - .55 * s - Math.sin(r) * .45 * s], [x + wx * s + Math.cos(r) * .45 * s, y - .55 * s + Math.sin(r) * .45 * s]], 1.6);
    }
    for (const lx of [-2.5, -1.8, 1.8, 2.5]) paint(P([[lx - .25, -1.3], [lx - .3, -4.4], [lx + .3, -4.4], [lx + .25, -1.3]]), { wash: lx < 0 === lx < -2 ? BF.black : mixCol(BF.black, BF.clay, .12), ink: null });
    paint(ellPts(x, y - 5.2 * s, 3.4 * s, 1.45 * s, 26), { wash: BF.black, ink: null });
    paint(P([[2.1, -5.9], [3.0, -9.0], [4.0, -8.8], [3.6, -5.2]]), { wash: BF.black, ink: null });
    paint(ellPts(x + 4.2 * s, y - 8.6 * s, 1.25 * s, .6 * s, 16, 0, .45), { wash: BF.black, ink: null });
    paint(P([[3.1, -9.2], [3.3, -10.1], [3.6, -9.1]]), { wash: BF.black, ink: null });
    paint(ribbon(P([[-3.2, -5.6], [-3.9, -4.6], [-3.8, -3.2]]), .5 * s, .2 * s), { wash: BF.black, ink: null });
    for (let i = 0; i < 6; i++) incise(P([[2.4 + i * .2, -6.2 - i * .5], [2.9 + i * .2, -6.4 - i * .5]]), 1.6, BF.red);
    for (const yy of [-5.9, -5.2, -4.5]) incise(P([[-3, yy], [3, yy]]), 1.3);
    incise(P([[-.8, -4.1], [.8, -4.1], [.8, -4.6], [-.8, -4.6], [-.8, -4.1]]), 1.6, BF.white);   // the trapdoor
    paint(ellPts(x + 4.5 * s, y - 8.75 * s, .14 * s, .14 * s, 8), { wash: BF.white, ink: null });
  }

  // ---------- M1: side view at the wall: catapult, tunnel, battering ram, pole vault, the bare-hand climb ----------
  function montageSide(t, lt, dur) {
    const att = t < 48.0 ? 2 : t < 50.2 ? 3 : t < 52.4 ? 4 : t < 56.8 ? 6 : 8;
    const bonk = att === 4 && t > 51.3 ? shakeXY(t, 16 * (1 - seg(t, 51.3, 51.7))) : att === 2 && t > 47.4 ? shakeXY(t, 10 * (1 - seg(t, 47.4, 47.7))) : [0, 0];
    const cams = { 2: [760, 690, 1.0], 3: [720, 720, 1.1], 4: [700, 720, 1.05], 6: [760, 620, .95], 8: [900, 760, 1.35] }[att];
    camBegin(cams[0] + bonk[0], cams[1] + bonk[1], cams[2] + .02 * Math.sin(t));
    wallBg(t);
    const u = 28;
    if (att === 2) {   // CATAPULT: up he goes, flat against the wall, slides down
      const fire = easeIn(seg(t, 46.85, 47.05));
      const ang = lerp(Math.PI - .25, 1.5 * Math.PI + .3, fire);
      const cup = catapult(330, G, 62, ang);
      const talk = talkAt(t, L.m2);
      if (t < 47.05) {
        const m = emotions(t, [[45.8, 'determined'], [46.3, 'smug']]);
        human(cup[0], cup[1] - 6, 22, { ...m, view: 'q', aR: 1.3, aL: .3, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdR: GLASS, noShadow: true });
      } else if (t < 47.4) {
        const k = seg(t, 47.05, 47.4), p = arcPt([cup[0], cup[1]], [WX - 30, 560], 180, k);
        human(p[0], p[1], 22, { ...feel('scared', t, { mouth: 'wail' }), rot: k * 5, aL: 1.4, aR: 1.4, boilKey: 'ufukfly', holdR: GLASS, noShadow: true, smear: .6 });
      } else {
        const sl = easeIn(seg(t, 47.55, 48.0)), y = lerp(560 + 7 * 28, G, sl);
        human(WX - 16, y, 28, { ...feel('ko', t), view: 'side', sx: .55, sy: 1.05, aL: 1.2, aR: 1.3, boilKey: 'ufuk', holdR: GLASS, noShadow: true });
        sfx('SPLAT!', WX - 260, 470, 70, BF.white, t - 47.4, { life: .6, font: '70px "Permanent Marker"' });
      }
    } else if (att === 3) {   // TUNNEL, with a tea spoon. He comes up... on the wrong side.
      const talk = talkAt(t, L.m3), digT = t - 48.2;
      if (t < 49.3) {
        const dive = easeIn(seg(t, 49.0, 49.3)), dig = t < 49.0 ? Math.sin(digT * 22) : 0;
        const m = emotions(t, [[48.0, 'determined']]);
        const o = { ...m, view: 'q', rot: .35 + dive * 1.6, aR: -.2 + .5 * dig, aL: .2, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdL: GLASS,
          holdR: (s) => spoon(0, 0, s * .9), noShadow: dive > 0 };
        human(860 + dive * 60, G + dive * 260, u, o);
        groundCover(-1600, WX);
        hole(930, G + 4, 40 + 50 * seg(t, 48.2, 49.0), 1);
        for (let i = 0; i < 6; i++) { const a = ((digT * 2.2 + i / 6) % 1); if (digT > 0 && t < 49.1) { const p = arcPt([920, G - 10], [600 - 60 * hash(i), G - 10], 160, a); paint(ellPts(p[0], p[1], 12, 9, 8), { wash: BF.clayDk, ink: BF.black, sw: 1 }); } }
        boilSeed('dirtpile'); paint(ellPts(640, G, 90 * seg(t, 48.2, 49.0) + 10, 30 * seg(t, 48.2, 49.0) + 4, 16), { wash: BF.clayDk, ink: BF.black, sw: 1.2 });
      } else {
        hole(930, G + 4, 90, 1);
        boilSeed('dirtpile'); paint(ellPts(640, G, 100, 34, 16), { wash: BF.clayDk, ink: BF.black, sw: 1.2 });
        const up = backOut(seg(t, 49.55, 49.85));
        const m = emotions(t, [[49.5, 'surprised', { lookX: -1 }], [49.95, 'confused', { lookX: 1 }]]);
        human(250, G + (1 - up) * 330, u, { ...m, view: 'front', aL: .3, aR: 1.0, boilKey: 'ufuk', holdR: GLASS, noShadow: true });
        groundCover(-1600, WX);
        hole(250, G + 4, 80, 2);
        dust(250, G, 50, t - 49.6, 3);
      }
    } else if (att === 4) {   // BATTERING RAM, alone. BONK.
      const talk = talkAt(t, L.m4);
      const run = seg(t, 50.45, 51.3), back = easeOut(seg(t, 51.3, 51.65));
      const x = t < 51.3 ? lerp(120, 780, easeIn(run)) : lerp(780, 520, back);
      const m = emotions(t, [[50.2, 'determined'], [51.3, 'dizzy']]);
      const logY = G - 5.4 * u;
      if (t < 51.3) {
        human(x, G, u, { ...m, view: 'q', walk: run > 0 ? t * 3.2 : null, lean: .12, aR: -.1, aL: -.1, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdL: GLASS });
        boilSeed('log'); paint(ribbon([[x - 100, logY + 4], [x + 220, logY]], 34, 30), { wash: '#5A4232', ink: BF.black, sw: 1.5 });
      } else {
        boilSeed('log'); paint(ribbon([[x - 40, G - 14], [x + 300, G - 18]], 30, 28), { wash: '#5A4232', ink: BF.black, sw: 1.5 });
        human(x, G, u, { ...m, view: 'front', sit: 2.6, rot: -.08, aL: .1, aR: 1.0, boilKey: 'ufuk', holdR: GLASS });
        stars(x, G - 13 * u, 26, t - 51.3);
        sfx('BONK!', WX - 120, 560, 90, BF.white, t - 51.3, { life: .7, font: '90px "Permanent Marker"' });
      }
    } else if (att === 6) {   // POLE VAULT with a spear: up to a quarter of the wall, then straight down
      const talk = talkAt(t, L.m6);
      const run = seg(t, 54.75, 55.4), vault = seg(t, 55.4, 55.9), fallK = easeIn(seg(t, 56.0, 56.25));
      const plant = [880, G];
      if (t < 55.4) {
        const x = lerp(140, 640, run);
        const m = emotions(t, [[54.6, 'excited']]);
        human(x, G, u, { ...m, view: 'q', walk: run > 0 ? t * 3.2 : null, lean: .1, aR: .1, aL: .2, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdL: GLASS });
        inkLine([[x - 60, G - 5 * u], [x + 300, G - 5.6 * u]], 7, BF.black, 'ink', 0);
      } else {
        const ang = lerp(-1.2, -.08, ease(vault)), L2 = 560;
        const tip = [plant[0] + Math.sin(ang) * L2, plant[1] - Math.cos(ang) * L2];
        const top = t < 56.0 ? tip : [tip[0] + 10, lerp(tip[1] + 5 * u, G, fallK)];
        boilSeed('pole');
        if (t < 56.0) paint(ribbon([plant, tip], 9, 7), { wash: BF.black, ink: null });
        else paint(ribbon([[640, G - 8], [980, G - 24]], 9, 7), { wash: BF.black, ink: null });
        if (t < 56.25) {
          const m = t < 55.9 ? feel('excited', t) : feel('surprised', t, { lookY: -1 });
          human(top[0], t < 56 ? top[1] + 5.5 * u : top[1], u, { ...m, view: 'q', rot: t < 56 ? -.4 * (1 - vault) : 0, aR: 1.5, aL: 1.4, boilKey: 'ufuk', holdL: GLASS, noShadow: true, smear: fallK > .2 ? .6 : 0, smearDir: 0 });
        } else {
          human(plant[0] + 10, G, u, { ...feel('dizzy', t), sq: .25 * (1 - seg(t, 56.25, 56.5)), view: 'front', aR: 1.1, aL: .2, boilKey: 'ufuk', holdR: GLASS });
          dust(plant[0] + 10, G, 60, t - 56.25, 6);
        }
      }
    } else {   // 8: "Fine. I'll just climb." Bare hands on a bare wall.
      const talk = talkAt(t, L.m8);
      const jumpK = seg(t, 64.0, 64.12), slide = easeIn(seg(t, 64.15, 64.55)), fallB = easeIn(seg(t, 64.55, 64.95));
      if (t < 64.0) {
        const m = emotions(t, [[61.9, 'sad', { lookY: -.6 }], [63.0, 'determined', { lookX: 1, lookY: -.8 }]]);
        human(930, G, u, { ...m, view: 'q', aR: .2 + .15 * Math.sin(t * 6) * seg(t, 63.2, 63.9), aL: .2, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdL: GLASS, headRot: -.2 });
      } else if (t < 64.55) {
        const y = G - 90 * jumpK + 90 * slide;
        human(WX - 30, y, u, { ...feel('determined', t), view: 'side', aR: 1.55, aL: 1.0, boilKey: 'ufuk', holdL: GLASS, noShadow: true,
          legs: i => ({ lift: Math.max(0, Math.sin(t * 40 + i * Math.PI)) * .9 }) });
        if (slide > 0) for (let i = 0; i < 3; i++) inkLine([[WX - 8, y - 7 * u - i * 30], [WX - 8, y - 7 * u - i * 30 - 60 * slide]], 3, BF.white, 'dry', 0);
      } else {
        human(WX - 30 - 200 * fallB, G, u, { ...feel('scared', t, { mouth: 'wail' }), view: 'side', rot: -fallB * Math.PI / 2, aR: 1.5, aL: 1.2, boilKey: 'ufuk', holdL: GLASS, noShadow: true });
        if (fallB >= 1) dust(WX - 330, G, 80, t - 64.95, 8);
      }
    }
    camEnd();
    bands();
    badge(t);
    cutFlash(t);
  }

  // ---------- M2: front of the gate: knocking ("Delivery!"), then the disguise ("Kadıköy" again) ----------
  function montageGate(t, lt, dur) {
    const knock = t < 56.8, u = 30;
    const slam = knock ? 53.85 : 61.4, sh = t > slam ? shakeXY(t, 9 * (1 - seg(t, slam, slam + .3))) : [0, 0];
    camBegin(1060 + sh[0], 640 + sh[1], 1.15);
    const hatch = knock ? seg(t, 53.15, 53.3) - seg(t, 53.8, 53.88) : seg(t, 57.55, 57.7) - seg(t, 61.35, 61.42);
    gateBg(t, 0, hatch, { eyeX: knock ? -1 : -1 });
    if (knock) {
      const talk = talkAt(t, L.m5), tap = [52.5, 52.68, 52.86].some(k => t > k && t < k + .12) ? 1 : 0;
      const m = emotions(t, [[52.4, 'happy'], [53.2, 'excited'], [53.9, 'sad', { lookX: 1 }]]);
      human(980, G, u, { ...m, view: 'q', aR: t < 53.0 ? .9 + .25 * tap : .2, aL: .9, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdL: GLASS });
      if (t > slam) sfx('SLAM!', 1240, 560, 60, BF.white, t - slam, { life: .6, font: '60px "Permanent Marker"' });
    } else {
      const walk = seg(t, 56.8, 57.55), run = easeIn(seg(t, 61.62, 61.9));
      const x = t < 61.6 ? lerp(560, 960, walk) : lerp(960, 300, run);
      const talk = talkAt(t, L.u4b);
      const m = emotions(t, [[56.8, 'cool'], [57.8, 'nervous', { lookX: 1, lookY: -.2 }], [60.05, 'nervous', { lookX: .2, lookY: .4 }], [61.45, 'scared']]);
      const o = { ...m, view: 'q', flip: t > 61.6, walk: walk > 0 && walk < 1 ? t * 2.4 : run > 0 ? t * 3.4 : null, aR: .25, aL: .25, talk, mouth: talk ? null : m.mouth,
        boilKey: 'ufuk', holdR: GLASS, smear: run > .1 ? .6 : 0 };
      human(x, G, u, o);
      if (t < 61.45) helmet(x + (o.flip ? -1 : 1) * .3 * u, G - 11.2 * u + (o.dy || 0) * u, u * .85);
      for (const [ta, ax] of [[61.5, 1010], [61.6, 880], [61.7, 1100]]) if (t > ta) arrow(ax, G - 6, -Math.PI / 2 - .35, 90, 1);
    }
    camEnd();
    bands();
    badge(t);
    cutFlash(t);
  }

  // ---------- H2: from the ground he watches the real plan roll in. "Ohh... a horse." ----------
  function horse(t, lt, dur) {
    camBegin(980, 600, .86);
    const open = seg(t, 73.2, 73.8) - seg(t, 75.1, 75.6);
    const into = ease(seg(t, 74.0, 75.0)), hx = lerp(-700, GX, easeOut(seg(t, 71.2, 74.0)));
    const group = () => {
      const s = lerp(1, .42, into), y = lerp(G, G - 60, into);
      push(); translate(hx, y); scale(s); translate(-hx, -y);
      for (const [dx, i] of [[-470, 0], [-610, 1]]) greek(hx + dx, y, 24, { walk: t < 74.0 ? t * 1.8 + i * .4 : null, lean: .3, aF: 1.4, aB: 1.2, spear: false, boilKey: 'push' + i, noShadow: into > .2 });
      woodenHorse(hx, y, 62, t);
      pop();
    };
    gateBg(t, open, 0, { inside: into > .02 && t < 75.0 ? group : null });
    if (into <= .02) group();
    // Ufuk sits on the ground in front, left, and watches
    const talk = talkAt(t, L.h1);
    const m = emotions(t, [[71.0, 'sleepy'], [72.2, 'confused', { lookX: 1, lookY: -.3 }], [73.4, 'surprised', { lookX: 1, lookY: -.4 }], [75.2, 'thinking', { lookX: 1 }], [76.9, 'idea']]);
    const sip = ease(seg(t, 77.95, 78.25));
    human(250, G + 30, 30, { ...m, view: 'q', sit: 2.6, rot: -.06, aR: .55 + .6 * sip, aL: .05, talk, mouth: talk ? null : m.mouth, boilKey: 'ufuk', holdR: GLASS, headRot: -.15 * sip });
    camEnd();
    bands();
    if (lt > dur - .85) {
      const p = toScreen(250, G - 120, LAST_CAM);
      iris(...(p || [W / 2, H / 2]), lerp(1500, 0, easeIn(seg(lt, dur - .85, dur - .1))));
    }
  }

  const afterV2 = (t, lt, dur) => { AFTER_NO_IRIS = true; aftermath(t - D_AFTER, lt, dur); AFTER_NO_IRIS = false; };
  const cardV2 = (t, lt, dur) => card(t - D_CARD, lt, dur);
  shots([[0, cafe], [11.2, pour], [17.0, vortex], [20.6, camp], [26.0, command], [30.0, climb], [38.8, kadikoy], [42.4, topple],
         [45.8, montageSide], [52.4, montageGate], [54.6, montageSide], [56.8, montageGate], [61.9, montageSide],
         [MON_END, afterV2], [71.0, horse], [79.0, cardV2]]);

})();
