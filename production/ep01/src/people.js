// people.js: human characters for "Ben Olsam / If It Were Me".
// human(x, y, u, o) takes the same options as clawd() (eyes, mouth, lookX, aL/aR, dy, sq, rot, emote, tint, blush,
// gloom, view, flip, walk ...) so feel(), emotions(), turn(), jump() and take() all work on people too.
// Extra options: style (a STYLE key or object), talk (0..1 mouth opening for dialogue), brow ('flat','up','angry',
// 'sad','arch','raise'), holdL / holdR (u, sw) => draws a prop UPRIGHT at the hand, whatever the arm angle.
// Body-local units (front view, feet at y 0, up is negative): legs 0..-3, torso -2.9..-7.3, head centre -9.35 (r ~2.4).

const STYLE = {
  ufuk: { skin: '#EDB58E', skinDk: '#D18D68', top: '#D39A3A', topDk: '#A46F27', shirt: '#E9E0CB', pants: '#4A4C69',
          shoes: '#3B2A25', hair: '#3A2A25', hairStyle: 'tuft', stache: 'thick', stacheCol: '#3A2A25', brows: '#3A2A25',
          belly: 1, h: 1, buttons: true },
  riza: { skin: '#D69C78', skinDk: '#B77C5C', top: '#2C2933', topDk: '#1C1A22', shirt: '#F2EBDD', pants: '#2C2933',
          shoes: '#231B19', hair: '#CFC8BD', hairStyle: 'bald', stache: 'walrus', stacheCol: '#DDD6CB', brows: '#BEB7AC',
          belly: .3, h: 1.1, apron: '#EEE6D4' },
};

// arm angle: the shared a-scale (clawd: 0 = straight out, +1.5 up, -1 down) mapped so a person's resting arms hang
const armAng = a => a <= .2 ? -1.22 + (a - .2) * .28 : -1.22 + (a - .2) * 2.05;

const HV = {
  front: { cx: 0, fw: 1, sides: [-1, 1], tw: 1, mx: 0, nx: 0 },
  q:     { cx: .8, fw: .8, sides: [-1, 1], tw: .9, mx: .45, nx: .75 },
  side:  { cx: 1.15, fw: .62, sides: [1], tw: .7, mx: .85, nx: 1.5 },
  qback: { cx: -.8, fw: .8, sides: [], tw: .9, back: true },
  back:  { cx: 0, fw: 1, sides: [], tw: 1, back: true },
};

function human(x, y, u, o = {}) {
  const st = typeof o.style === 'string' ? STYLE[o.style] : (o.style || STYLE.ufuk);
  const id = o.boilKey ?? ('h' + (++CLAWD_N)), rs = p => boilSeed(`human ${id} ${p}`);
  u *= st.h || 1;
  x += (o.dx || 0) * u;
  const V = HV[o.view] || HV.front, side = o.view === 'side', back = !!V.back;
  const dy = (o.dy || 0) * u, sq = (o.sq || 0) + (o.take || 0), sm = clamp(o.smear || 0);
  const sw = clamp(u / 16, .45, 2.6) * (o.swMul || 1), J = u * .05, b = st.belly ?? 1;
  const tc = o.tint && (TINT[o.tint] || o.tint), tk = clamp(o.tintK ?? 1);
  const skin = o.skinCol || (tc ? mixCol(st.skin, tc, .45 * tk) : st.skin);
  const skinDk = mixCol(st.skinDk, PAL.ink, .1);
  const P = pts => pts.map(([a, c]) => [a * u, c * u]);

  rs('shadow');
  if (!o.noShadow) {
    const f = 1 - Math.min(.5, Math.abs(o.dy || 0) * .05);
    paint(ellPts(x, y + u * .1, u * 3.2 * f * V.tw, u * .6 * f, 20), { fill: PAL.ink, fillOp: 85, bleed: .25, tex: .3, border: .1, ink: null });
  }
  if (sm > .05) {
    const d = o.smearDir ?? (o.flip ? -1 : 1);
    for (let i = 0; i < 4; i++) { const yy = y + dy - (10 - i * 2.4) * u, x0 = x - d * 2.2 * u, len = (2.5 + 2.5 * hash(i + 3)) * u * sm;
      inkLine([[x0, yy], [x0 - d * len, yy + jit(u * .1)]], 2 * sm, st.top, 'dry', .3); }
  }

  push();
  translate(x, y + dy);
  if (o.rot) rotate(o.rot);
  scale((o.flip ? -1 : 1) * (o.sx ?? 1) * (1 + sq * .5) * (1 + sm * .25), (o.sy ?? 1) * (1 - sq));

  // ---- arms ----
  const arm = (which, px, py, dir, shade) => {
    rs('arm' + which);
    const a = which === 'L' ? (o.aL ?? .2) : (o.aR ?? .2), ang = armAng(a), hold = which === 'L' ? o.holdL : o.holdR;
    const hook = which === 'L' ? o.armL : o.armR, bend = which === 'L' ? (o.bendL ?? 1) : (o.bendR ?? 1);
    push(); translate(px * u, py * u); scale(dir, 1); rotate(-ang);
    const col = shade ? mixCol(st.top, st.topDk, .6) : st.top;
    paint(ribbon(P([[-.1, 0], [1.55, .28 * bend], [3.0, 0]]), 1.05 * u, .78 * u), { wash: col, washOp: 255, fill: st.topDk, fillOp: 50, tex: .5, ink: PAL.ink, sw: sw * .8 });
    paint(ellPts(3.2 * u, 0, .5 * u, .46 * u, 12, J * .3), { wash: shade ? mixCol(skin, skinDk, .5) : skin, ink: PAL.ink, sw: sw * .7 });
    if (hook) { push(); translate(3.25 * u, 0); hook(u, sw); pop(); }
    if (hold) { push(); translate(3.25 * u, 0); rotate(ang); scale(dir, 1); rotate(-(o.rot || 0) * (o.flip ? -1 : 1)); rs('hold' + which); hold(u, sw); pop(); }
    pop();
  };
  const facing = 1;   // every view faces screen-right; flip mirrors
  // far arm (behind the body) in q / side / back views
  if (o.view === 'q') arm('L', -1.4, -6.75, -1, true);
  if (side) arm('L', -.2, -6.8, 1, true);
  if (back) { arm('R', -1.95, -6.7, -1, false); arm('L', 1.95, -6.7, 1, false); }

  // ---- legs ----
  const legX = side ? [-.25, .25] : o.view === 'q' ? [-.75, .95] : [-.85, .85];
  legX.forEach((lx, i) => {
    rs('leg' + i);
    let sx = 0, lift = 0;
    if (o.walk != null) {
      const ph = (o.walk + i * .5) * TAU;
      if (side || o.view === 'q') { sx = Math.sin(ph) * .75; lift = Math.max(0, Math.cos(ph)) * .45; }
      else lift = Math.max(0, Math.sin(ph)) * .4;
    }
    if (o.legs) { const L = o.legs(i); if (L) { sx += L.sx || 0; lift += L.lift || 0; } }
    const far = ((side || o.sit != null) && i === 0);
    const pc = far ? mixCol(st.pants, PAL.ink, .25) : st.pants;
    if (o.sit != null) {   // seated: thigh forward, shin down to the floor (o.sit = hip-to-floor drop in u)
      const kx = 2.1 + i * .25 + sx * .3, fy = -3.2 + o.sit - lift;
      paint(ribbon(P([[lx * .3, -3.35], [kx * .55, -3.3], [kx, -3.15], [kx + .1 + sx * .4, fy - .3]]), 1.25 * u, 1.0 * u), { wash: pc, washOp: 255, ink: PAL.ink, sw: sw * .75 });
      paint(ellPts((kx + .5 + sx * .4) * u, (fy - .1) * u, .85 * u, .38 * u, 14, J * .3), { wash: far ? mixCol(st.shoes, PAL.ink, .2) : st.shoes, ink: PAL.ink, sw: sw * .7 });
      return;
    }
    paint(ribbon(P([[lx, -3.3], [lx + sx * .55, -1.8 - lift * .5], [lx + sx, -.45 - lift]]), 1.2 * u, 1.0 * u), { wash: pc, washOp: 255, ink: PAL.ink, sw: sw * .75 });
    const toe = side || o.view === 'q' ? .45 : (lx < 0 ? -.2 : .2);
    paint(ellPts((lx + sx + toe) * u, (-.3 - lift) * u, .85 * u, .38 * u, 14, J * .3), { wash: far ? mixCol(st.shoes, PAL.ink, .2) : st.shoes, ink: PAL.ink, sw: sw * .7 });
  });

  // ---- torso ----
  rs('torso');
  const tw = V.tw, tcx = side ? .15 : o.view === 'q' ? .1 : 0;
  const T2 = (pts) => pts.map(([a, c]) => [(tcx + a * tw) * u, c * u]);
  const bellyF = side ? .55 * b : 0;   // in profile the belly pushes forward
  const torso = T2([[-1.35, -7.35], [1.35, -7.35], [1.9, -6.95], [2.15 + .2 * b + bellyF * .4, -5.8], [2.1 + .45 * b + bellyF, -4.5],
                    [1.95 + .3 * b + bellyF * .6, -3.25], [1.7, -2.8], [-1.7, -2.8], [-1.95 - .3 * b, -3.25], [-2.1 - .45 * b, -4.5],
                    [-2.15 - .2 * b, -5.8], [-1.9, -6.95]]);
  paint(torso, { wash: st.top, washOp: 255, ink: null, curv: .55 });
  // shading on the far side, soft light on the near side
  paint(T2([[-2.1 - .45 * b, -6], [-.6, -6.2], [-.9, -3], [-1.9 - .3 * b, -3]]), { fill: st.topDk, fillOp: 110, bleed: .08, tex: .6, border: .5, ink: null, curv: .5 });
  if (!back) {
    // the shirt shows between the open cardigan (or the waistcoat)
    const sx0 = side ? 1.15 + bellyF * .5 : o.view === 'q' ? .75 : 0, sw0 = side ? .35 : .62;
    paint(T2([[sx0 - sw0, -7.3], [sx0 + sw0, -7.3], [sx0 + sw0 * 1.15 + bellyF * .3, -4.6], [sx0 + sw0, -2.95], [sx0 - sw0, -2.95], [sx0 - sw0 * 1.15, -4.6]]),
      { wash: st.shirt, washOp: 255, ink: PAL.ink, sw: sw * .55, curv: .4 });
    if (st.apron && !side) paint(T2([[-1.6, -4.4], [1.6, -4.4], [1.85, -1.6], [-1.85, -1.6]]), { wash: st.apron, ink: PAL.ink, sw: sw * .6, curv: .2 });
    if (st.buttons) for (const by of [-6.2, -5.1, -4.0]) paint(ellPts((tcx + (sx0 + sw0 + .22) * tw) * u, by * u, .17 * u, .17 * u, 8), { wash: '#6B4A2A', ink: PAL.ink, sw: sw * .4 });
  }
  paint(torso, { ink: PAL.ink, sw, curv: .55 });
  // near arm(s)
  if (o.view === 'front' || !o.view) { arm('L', -1.95, -6.7, -1, false); arm('R', 1.95, -6.7, 1, false); }
  if (o.view === 'q') arm('R', 1.55, -6.75, 1, false);
  if (side) arm('R', .45, -6.75, 1, false);

  // ---- head ----
  rs('head');
  const hx = (side ? .35 : o.view === 'q' ? .25 : 0) * u, hy = -9.45 * u + (o.headDy || 0) * u, R = 2.35 * u;
  push(); translate(hx, hy); if (o.headRot) rotate(o.headRot); translate(-hx, -hy);
  // neck
  paint(rectPts(hx - .55 * u, hy + 1.6 * u, 1.1 * u, .9 * u), { wash: skinDk, ink: null });
  // ears
  const ear = ex => paint(ellPts(ex, hy + .15 * u, .42 * u, .62 * u, 12), { wash: skin, fill: skinDk, fillOp: 70, tex: .4, ink: PAL.ink, sw: sw * .65 });
  if (V.sides.length === 2) { ear(hx - (2.25 - (o.view === 'q' ? .5 : 0)) * u); if (o.view !== 'q') ear(hx + 2.25 * u); }
  else if (side) ear(hx - .35 * u);
  else if (back) { ear(hx - 2.25 * u); ear(hx + 2.25 * u); }
  const head = ellPts(hx, hy, R * (side ? .95 : 1), R * 1.06, 26, J * .4);
  paint(head, { wash: skin, washOp: 255, ink: null });
  paint(ellPts(hx - .7 * u, hy - .9 * u, R * .55, R * .4, 14), { fill: '#FFF2E2', fillOp: 70, bleed: .2, tex: .6, border: .8, ink: null });
  paint(ellPts(hx + .4 * u, hy + 1.2 * u, R * .8, R * .45, 14), { fill: skinDk, fillOp: 60, bleed: .15, tex: .5, border: .6, ink: null });
  paint(head, { ink: PAL.ink, sw });
  // hair
  rs('hair');
  const hc = st.hair;
  if (st.hairStyle === 'tuft' || st.hairStyle === 'bald') {
    const patch = (sx) => paint(P([[sx * 2.42, -.6], [sx * 2.2, .6], [sx * 1.75, -.2], [sx * 1.85, -1.3], [sx * 2.2, -1.5]]).map(([a, c]) => [a + hx, c + hy]), { wash: hc, ink: PAL.ink, sw: sw * .6, curv: .5 });
    if (side) paint(P([[-2.2, -1.4], [-1.0, -1.5], [-.6, -.6], [-1.4, .5], [-2.25, .2]]).map(([a, c]) => [a + hx, c + hy]), { wash: hc, ink: PAL.ink, sw: sw * .6, curv: .5 });
    else if (back) paint(P([[-2.3, -.3], [-1.2, .1], [1.2, .1], [2.3, -.3], [2.15, 1.2], [0, 1.75], [-2.15, 1.2]]).map(([a, c]) => [a + hx, c + hy]), { wash: hc, ink: PAL.ink, sw: sw * .6, curv: .6 });
    else { patch(-1); if (o.view !== 'q') patch(1); }
    if (st.hairStyle === 'tuft') {   // the famous tuft: three curls on top
      const tx = hx + (side ? .2 : o.view === 'q' ? .3 : 0) * u, ty = hy - R * 1.02;
      for (let i = 0; i < 3; i++) {
        const d = i - 1, wv = Math.sin(T * 3 + i) * .06, bx = d * .32;
        inkLine(P([[bx, .1], [bx + d * .15 + wv, -.45], [bx + d * .45 + wv, -.85 + Math.abs(d) * .2], [bx + d * .8, -.75 + Math.abs(d) * .25]]).map(([a, c]) => [a + tx, c + ty]), sw * 1.05, hc, 'ink', .7);
      }
    } else paint(ellPts(hx - .6 * u, hy - 1.5 * u, .7 * u, .3 * u, 10, 0, -.4), { wash: '#F5E2CF', washOp: 160, ink: null });
  }

  // ---- face ----
  if (!back) {
    const cx = hx + V.cx * u, fw = V.fw;
    rs('face');
    if (o.gloom > .02) {
      paint(ellPts(hx, hy - 1.2 * u, R * .9, R * .5, 18), { fill: PAL.indigo, fillOp: 140 * o.gloom, bleed: .1, tex: .5, border: .6, ink: null });
      for (let i = 0; i < 5; i++) { const gx = cx + (i - 2) * .55 * u * fw; inkLine([[gx, hy - 2 * u], [gx, hy - (2 - 1.1 * o.gloom) * u]], sw * .45, PAL.ink, 'inkfine', 0); }
    }
    if (o.blush) for (const s of V.sides) paint(ellPts(cx + s * 1.45 * u * fw, hy + .55 * u, .55 * u * fw, .3 * u, 12), { fill: PAL.rose, fillOp: 160 * clamp(o.blush === true ? 1 : o.blush), bleed: .2, ink: null });
    // eyes: the engine's eye set, scaled onto the face
    const k = .38;
    push(); translate(cx, hy - .3 * u); scale(k * fw, k); translate(0, 6 * u);
    eyes(u, o, sw / k * .85, V.sides, sm);
    pop();
    // brows
    rs('brows');
    const bm = o.brow || browFor(o.eyes), bUp = (o.browUp || 0) + ({ up: .45, raise: .2, arch: .15 }[bm] || 0);
    for (const s of V.sides) {
      let tilt = { angry: -.45, sad: .45, raise: s > 0 ? .25 : -.1, arch: 0, up: 0, flat: 0 }[bm] || 0;
      const by = hy - (1.35 + bUp) * u, inner = [cx + s * .35 * u * fw, by - tilt * .5 * u], outer = [cx + s * 1.55 * u * fw, by + tilt * .15 * u];
      const mid = [(inner[0] + outer[0]) / 2, by - (bm === 'arch' ? .35 : .15) * u - tilt * .15 * u];
      paint(ribbon([inner, mid, outer], .36 * u, .2 * u), { wash: st.brows, ink: null });
    }
    // nose
    rs('nose');
    const nx = cx + V.nx * u, ny = hy + .55 * u;
    paint(ellPts(nx, ny, (side ? .62 : .55) * u, .45 * u, 14, J * .2), { wash: mixCol(skin, '#D9786A', .35), ink: PAL.ink, sw: sw * .7 });
    paint(ellPts(nx - .18 * u, ny - .15 * u, .14 * u, .1 * u, 8), { wash: '#FFF0E0', washOp: 200, ink: null });
    // mouth (dialogue first, then the emotion's mouth), under the moustache
    rs('mouth');
    const mx = cx + V.mx * u, my = hy + 1.55 * u, talk = clamp(o.talk || 0);
    if (talk > .04) {
      paint(ellPts(mx, my + talk * .15 * u, .5 * u * fw * (1 - talk * .2), (.1 + .45 * talk) * u, 14), { wash: '#4A1F2A', ink: PAL.ink, sw: sw * .6 });
      if (talk > .35) paint(ellPts(mx, my + (.1 + .35 * talk) * u, .3 * u * fw, .12 * u, 10), { wash: PAL.rose, ink: null });
    } else if (o.mouth) {
      const km = .55;
      push(); translate(mx, my); scale(km * fw, km); translate(0, 4.3 * u); mouth(u, o.mouth, sw / km * .85); pop();
    }
    // moustache
    rs('stache');
    if (st.stache) {
      const big = st.stache === 'walrus', w = (big ? 1.5 : 1.3) * fw, hgt = big ? .8 : .62, sy = hy + (big ? 1.2 : 1.05) * u, scx = cx + V.mx * u * .9;
      const lift = o.mouth === 'grin' || o.mouth === 'laugh' || o.mouth === 'smile' ? -.12 : o.mouth === 'frown' ? .1 : 0;
      const wig = talk * .08;
      const lobe = s => P([[0, -.05], [s * w * .55, -.18 - wig], [s * w, .05 + lift], [s * w * 1.05, hgt * .65 + lift + (big ? .35 : 0)], [s * w * .7, hgt * .55 + lift], [s * w * .3, hgt * .7], [0, hgt * .45]])
        .map(([a, c]) => [a + scx, c + sy]);
      for (const s of (side ? [1, -.6] : [-1, 1])) paint(lobe(s), { wash: st.stacheCol, ink: PAL.ink, sw: sw * .6, curv: .5 });
    }
  }
  pop();   // head rotation

  if (o.draw) { rs('draw'); o.draw(u, sw); }
  pop();

  rs('emote');
  if (o.emote) {
    const dir = o.flip ? -1 : 1, top = EMOTE_TOP.includes(o.emote);
    const ex = x + dir * (top ? .3 : 2.6) * u, ey = y + dy + (top ? -13.6 : -12.2) * u * (1 - sq);
    emote(o.emote, ex, ey, u * .75, o.emoteK ?? 1, o.emoteAge ?? T);
  }
  rs('after');
}
function browFor(e) {
  const k = Array.isArray(e) ? e[1] : e;
  return { angry: 'angry', determined: 'angry', sad: 'sad', teary: 'sad', cry: 'sad', scared: 'up', wide: 'up', shine: 'arch',
           spark: 'up', happy: 'arch', closed: 'arch', narrow: 'raise', squeeze: 'angry', sleepy: 'flat', blank: 'up', x: 'flat' }[k] || 'flat';
}

// ---------- dialogue: mouth flaps from word timings ----------
// line = { at: start time (s), words: [[s, e], ...] relative to at }. Returns 0..1 mouth opening.
function talkAt(t, line) {
  if (!line) return 0;
  const lt = t - line.at;
  for (const [s, e] of line.words) if (lt >= s && lt <= e) {
    const k = (lt - s) / Math.max(.05, e - s), syl = Math.max(1, Math.round((e - s) / .16));
    return clamp(.25 + .75 * Math.abs(Math.sin(k * syl * Math.PI)));
  }
  return 0;
}

// ---------- props ----------
// The tulip tea glass (ince belli bardak), drawn upright around its base centre (0, 0). s ~ u. level 0..1 of tea.
function teaGlass(x, y, s, o = {}) {
  const sw = clamp(s / 14, .35, 2) * (o.swMul || 1), lv = o.level ?? .85;
  const G = [[-.62, -3.2], [-.5, -2.5], [-.33, -1.75], [-.5, -1.05], [-.58, -.45], [-.45, 0], [.45, 0], [.58, -.45], [.5, -1.05], [.33, -1.75], [.5, -2.5], [.62, -3.2]];
  const pts = G.map(([a, b]) => [x + a * s, y + b * s]);
  push();
  if (o.rot) { translate(x, y); rotate(o.rot); translate(-x, -y); }
  if (o.saucer) {
    paint(ellPts(x, y + .05 * s, 1.55 * s, .36 * s, 20), { wash: '#F3EEE4', ink: PAL.ink, sw: sw * .7 });
    paint(ellPts(x, y + .02 * s, 1.1 * s, .2 * s, 16), { wash: '#C33F33', washOp: 150, ink: null });
  }
  // tea: the glass shape clipped at the level, as a polygon
  const top = -3.2 * lv + .05;
  const tea = G.filter(([, b]) => b >= top).map(([a, b]) => [x + a * s * .9, y + b * s * .96 - .04 * s]);
  if (tea.length > 2) {
    const wl = (b) => { for (let i = 0; i < 5; i++) { const [a0, b0] = G[i], [a1, b1] = G[i + 1]; if (b >= b0 && b <= b1) return lerp(a0, a1, (b - b0) / (b1 - b0)); } return .5; };
    const halfW = Math.abs(wl(top)) * .9;
    const poly = [[x - halfW * s, y + top * s], ...tea, [x + halfW * s, y + top * s]];
    paint(poly, { wash: o.teaCol || '#B4352A', washOp: 235, fill: '#6E1A14', fillOp: 70, tex: .4, ink: null });
    paint(ellPts(x, y + top * s, halfW * s, .12 * s, 12), { wash: '#D9603F', ink: null });
  }
  paint(pts, { wash: '#EAF2F4', washOp: 70, ink: PAL.ink, sw: sw * .8, curv: .5 });
  inkLine([[x - .38 * s, y - 2.9 * s], [x - .3 * s, y - 2.3 * s]], sw * 1.1, '#FFFFFF', 'inkfine', 0);
  inkLine([[x - .4 * s, y - .9 * s], [x - .38 * s, y - .4 * s]], sw * .9, '#FFFFFF', 'inkfine', 0);
  if (o.spoon) inkLine([[x + .15 * s, y - .2 * s], [x + .55 * s, y - 3.8 * s]], sw * 1.2, '#B9B6AE', 'ink', 0);
  pop();
}

// The double teapot (çaydanlık): kettle with a small teapot on top. Drawn around its base (0, 0); tilt pours to the right.
function caydanlik(x, y, s, o = {}) {
  const sw = clamp(s / 14, .35, 2);
  push(); translate(x, y); rotate(o.tilt || 0);
  paint(rrPts(-1.9 * s, -3.2 * s, 3.8 * s, 3.2 * s, 1.1 * s), { wash: '#C9CBD0', fill: '#8E9199', fillOp: 90, tex: .5, ink: PAL.ink, sw });
  paint([[1.7 * s, -2.2 * s], [3.2 * s, -3.4 * s], [3.4 * s, -3.1 * s], [1.9 * s, -1.4 * s]], { wash: '#B9BBC1', ink: PAL.ink, sw: sw * .8 });
  paint(rrPts(-1.2 * s, -5.4 * s, 2.4 * s, 2.3 * s, .8 * s), { wash: '#C33F33', fill: '#8E2A22', fillOp: 70, tex: .5, ink: PAL.ink, sw });
  paint(ellPts(0, -5.6 * s, .5 * s, .25 * s, 10), { wash: '#C33F33', ink: PAL.ink, sw: sw * .7 });
  paint(ellPts(-.6 * s, -4.6 * s, .25 * s, .4 * s, 8), { wash: '#F1B6A8', washOp: 200, ink: null });
  inkLine([[-1.6 * s, -3.0 * s], [-2.6 * s, -4.4 * s], [-1.2 * s, -5.9 * s], [.6 * s, -5.9 * s]], sw * 1.6, '#3A3438', 'ink', .7);
  pop();
}

// Where a person's hand is in world space (approximately: ignores squash and body rotation). which: 'L' | 'R'.
function handPos(x, y, u, o, which = 'R') {
  const st = typeof o.style === 'string' ? STYLE[o.style] : (o.style || STYLE.ufuk);
  u *= st.h || 1;
  const v = o.view || 'front';
  const sh = { front: { L: [-1.95, -6.7, -1], R: [1.95, -6.7, 1] }, q: { L: [-1.4, -6.75, -1], R: [1.55, -6.75, 1] },
               side: { L: [-.2, -6.8, 1], R: [.45, -6.75, 1] } }[v] || { L: [-1.95, -6.7, -1], R: [1.95, -6.7, 1] };
  const [px, py, dir] = sh[which], ang = armAng(which === 'L' ? (o.aL ?? .2) : (o.aR ?? .2));
  const lx = px * u + dir * Math.cos(ang) * 3.25 * u, ly = py * u - Math.sin(ang) * 3.25 * u;
  return [x + (o.dx || 0) * u + lx * (o.flip ? -1 : 1), y + (o.dy || 0) * u + ly];
}
