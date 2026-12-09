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
    // iris closes on the glass
    if (lt > dur - 1.3) {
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

  shots([[0, cafe], [11.2, pour], [17.0, vortex], [20.6, camp], [26.0, command], [30.0, climb], [38.8, kadikoy], [42.4, topple], [45.8, aftermath], [51.8, card]]);
})();
