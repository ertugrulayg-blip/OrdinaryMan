// greek.js: the Troy world is painted like an Attic black-figure vase: clay-orange ground, figures in glossy black,
// details INCISED (scratched through to the clay), touches of added red and white. Ufuk stays in full colour, so he
// is always the stranger in the picture.
const BF = { clay: '#D9824A', clayLt: '#E9A06A', clayDk: '#B9652F', black: '#231A15', red: '#8E2F25', white: '#EFE2C6' };
const incise = (pts, w = .6, c = BF.clay) => inkLine(pts, w, c, 'inkfine', .4);

// A hoplite in profile, facing right (flip: true faces left). (x, y) = ground between the feet.
// o: walk (phase), kneel 0..1, lean, aF / aB (front / back arm angles, radians, 0 = down, + = forward/up),
// helmet ('corinthian' | 'phrygian'), shield (bool), spear (bool), talk 0..1, lookUp, eyeX, boilKey, sq, dy (in u)
function greek(x, y, u, o = {}) {
  const id = o.boilKey ?? ('g' + (++CLAWD_N)), rs = p => boilSeed(`greek ${id} ${p}`);
  const sw = clamp(u / 16, .4, 2.4), k = clamp(o.kneel || 0), sq = o.sq || 0;
  const P = pts => pts.map(([a, b]) => [a * u, b * u]);
  rs('shadow');
  if (!o.noShadow) paint(ellPts(x, y + .1 * u, 2.6 * u, .45 * u, 16), { fill: BF.black, fillOp: 70, bleed: .2, tex: .3, ink: null });
  push(); translate(x, y + (o.dy || 0) * u); if (o.flip) scale(-1, 1); scale(1 + sq * .4, 1 - sq); if (o.lean) rotate(o.lean);
  const hipY = -3.3 + k * 1.3;
  // legs
  for (let i = 0; i < 2; i++) {
    rs('leg' + i);
    let ph = o.walk != null ? Math.sin((o.walk + i * .5) * TAU) : 0;
    let knee = [ .15 + ph * .55, hipY + 1.6 - k * .3], foot = [ph * 1.1 + .3, -.15];
    if (k > 0) { if (i === 0) { knee = [lerp(knee[0], 1.6, k), lerp(knee[1], -1.4, k)]; foot = [lerp(foot[0], 1.5, k), 0]; }
                 else { knee = [lerp(knee[0], -.6, k), lerp(knee[1], -.25, k)]; foot = [lerp(foot[0], -2.2, k), lerp(-.15, -.4, k)]; } }
    const col = i === 0 ? BF.black : mixCol(BF.black, BF.clay, .12);
    paint(ribbon(P([[0, hipY], knee, foot]), .95 * u, .6 * u), { wash: col, ink: null });
    paint(ellPts((foot[0] + .45) * u, (foot[1] - .05) * u, .7 * u, .25 * u, 10), { wash: col, ink: null });
    incise(P([[knee[0] - .2, knee[1] + .3], [foot[0] - .05, foot[1] - .7]]), sw * .5);   // greave edge
  }
  // body: chiton skirt + chest
  rs('body');
  paint(P([[-1.25, hipY - .2], [1.15, hipY - .2], [1.45, hipY + 1.0], [-1.5, hipY + 1.0]]), { wash: BF.black, ink: null });
  for (let i = 0; i < 5; i++) incise(P([[-1 + i * .5, hipY + .05], [-1.15 + i * .58, hipY + .95]]), sw * .45);
  const chest = P([[-1.1, hipY - .1], [1.2, hipY - .1], [1.55, hipY - 1.9], [1.2, hipY - 3.2], [-.9, hipY - 3.3], [-1.35, hipY - 1.8]]);
  paint(chest, { wash: BF.black, ink: null, curv: .4 });
  incise(P([[.2, hipY - 2.9], [1.0, hipY - 2.2], [.6, hipY - 1.3]]), sw * .55);
  incise(P([[-1.1, hipY - .35], [1.25, hipY - .35]]), sw * .7, BF.red);   // belt
  // back arm (holds the spear)
  rs('armB');
  const sh = [.1, hipY - 2.9], aB = o.aB ?? .2, aF = o.aF ?? .5;
  const handB = [sh[0] + Math.sin(aB) * 2.6, sh[1] + Math.cos(aB) * 2.6];
  if (o.spear !== false) inkLine(P([[handB[0] - .3, handB[1] + 3.2], [handB[0] + .6, handB[1] - 6.5]]), sw * 1.1, BF.black, 'ink', 0),
    paint(P([[handB[0] + .5, handB[1] - 6.4], [handB[0] + .85, handB[1] - 7.6], [handB[0] + .9, handB[1] - 6.3]]), { wash: BF.black, ink: null });
  paint(ribbon(P([sh, [sh[0] + Math.sin(aB) * 1.3 - .2, sh[1] + Math.cos(aB) * 1.3], handB]), .7 * u, .5 * u), { wash: mixCol(BF.black, BF.clay, .1), ink: null });
  // head + helmet
  rs('head');
  const hx = .5, hy = hipY - 4.4 + (o.bow || 0) * .5 + k * .3, lookUp = o.lookUp || 0;
  push(); translate(hx * u, hy * u); rotate(-lookUp * .5 + (o.bow || 0) * .4);
  paint(ellPts(.1 * u, .1 * u, 1.15 * u, 1.3 * u, 18), { wash: BF.black, ink: null });
  // beard
  paint(P([[.2, .7], [1.1, .6], [.9, 1.6], [.3, 2.0], [-.2, 1.2]]), { wash: BF.black, ink: null, curv: .4 });
  for (let i = 0; i < 4; i++) incise(P([[.1 + i * .22, .95], [.05 + i * .2, 1.7]]), sw * .4);
  const talk = clamp(o.talk || 0);
  if (o.helmet === 'phrygian') {
    paint(P([[-1.2, -.2], [-1.1, -1.2], [-.2, -1.75], [.9, -1.9], [1.7, -1.6], [1.3, -1.25], [1.0, -.6], [-.1, -.55]]), { wash: BF.black, ink: null, curv: .5 });
    paint(P([[-.9, -1.4], [0, -2.5], [1.6, -2.6], [1.9, -2.1], [.8, -1.75]]), { wash: BF.red, ink: null, curv: .5 });
    incise(P([[-1.15, -.45], [.95, -.75]]), sw * .6);
    // face shows: the eye and a mouth
    paint(ellPts(.75 * u, -.1 * u, .42 * u, .2 * u, 12), { wash: BF.white, ink: null });
    paint(ellPts((.82 + (o.eyeX || 0) * .1) * u, -.1 * u, .13 * u, .14 * u, 8), { wash: BF.black, ink: null });
    incise(P([[.3, -.4], [1.1, -.42]]), sw * .5);   // brow
    incise(P([[.55, .65], [1.12, .62 + talk * .25]]), sw * .6);
    if (talk > .2) paint(ellPts(.95 * u, (.7 + talk * .12) * u, .22 * u, (.05 + talk * .18) * u, 8), { wash: BF.red, ink: null });
  } else {
    // Corinthian helmet: cheek guards, nose guard, eye hole, tall crest
    paint(P([[-1.3, .3], [-1.3, -.9], [-.6, -1.5], [.7, -1.55], [1.35, -1.0], [1.4, -.3], [1.05, .05], [1.25, .95], [.35, 1.1], [.2, .3], [-.4, .9]]), { wash: BF.black, ink: null, curv: .3 });
    incise(P([[-1.25, -.75], [-.4, -.55], [.4, -.6], [1.3, -.95]]), sw * .55);
    paint(ellPts(.75 * u, -.25 * u, .38 * u, .18 * u, 10), { wash: BF.white, ink: null });
    paint(ellPts((.82 + (o.eyeX || 0) * .1) * u, -.25 * u, .12 * u, .13 * u, 8), { wash: BF.black, ink: null });
    const crest = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.05 - i / 10 * 1.1); crest.push([.05 + Math.cos(a) * 1.9, -1.45 - Math.sin(a) * 1.25 + Math.sin(T * 6 + i) * .03]); }
    paint(ribbon(P(crest), .55 * u, .35 * u), { wash: BF.black, ink: null });
    for (let i = 1; i < 10; i += 2) incise(P([[crest[i][0], crest[i][1] - .15], [crest[i][0], crest[i][1] + .2]]), sw * .45, BF.red);
  }
  pop();
  // front arm (+ shield)
  rs('armF');
  const shF = [.55, hipY - 2.8], handF = [shF[0] + Math.sin(aF) * 2.5, shF[1] + Math.cos(aF) * 2.5];
  paint(ribbon(P([shF, [shF[0] + Math.sin(aF) * 1.25 + .2, shF[1] + Math.cos(aF) * 1.25], handF]), .75 * u, .55 * u), { wash: BF.black, ink: null });
  paint(ellPts(handF[0] * u, handF[1] * u, .38 * u, .38 * u, 10), { wash: BF.black, ink: null });
  if (o.hold) { push(); translate(handF[0] * u, handF[1] * u); o.hold(u, sw); pop(); }
  if (o.shield) {
    rs('shield');
    const scx = (.9 + Math.sin(aF) * .6) * u, scy = (hipY - 1.6) * u;
    paint(ellPts(scx, scy, 2.25 * u, 2.3 * u, 28), { wash: BF.black, ink: null });
    paint(ellPts(scx, scy, 1.95 * u, 2.0 * u, 28), { ink: BF.clay, sw: sw * .5, br: 'inkfine' });
    // device: a white bull's-eye with red dots
    paint(ellPts(scx, scy, .7 * u, .7 * u, 16), { wash: BF.white, ink: null });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; paint(ellPts(scx + Math.cos(a) * 1.35 * u, scy + Math.sin(a) * 1.35 * u, .18 * u, .18 * u, 8), { wash: BF.red, ink: null }); }
  }
  pop();
  rs('after');
}

// The meander (Greek key) frieze: a band across the screen in screen space, like the band on a vase.
function meander(y, h, col = BF.black, bg = BF.clay) {
  boilSeed('meander' + y);
  paint(rectPts(-20, y, W + 40, h), { wash: bg, ink: null });
  const s = h * .62, top = y + (h - s) / 2, n = Math.ceil(W / (s * 1.25)) + 1;
  inkLine([[-20, y + h * .08], [W + 20, y + h * .08]], h * .05, col, 'ink', 0);
  inkLine([[-20, y + h * .92], [W + 20, y + h * .92]], h * .05, col, 'ink', 0);
  for (let i = 0; i < n; i++) {
    const x0 = i * s * 1.25 - 10, q = s / 4;
    inkLine([[x0, top + s], [x0, top], [x0 + s, top], [x0 + s, top + 3 * q], [x0 + q, top + 3 * q], [x0 + q, top + q], [x0 + 3 * q, top + q], [x0 + 3 * q, top + 2 * q], [x0 + 2 * q, top + 2 * q]], h * .07, col, 'ink', 0);
    inkLine([[x0, top + s], [x0 + s * 1.25, top + s]], h * .07, col, 'ink', 0);
  }
}

// A black ship with a painted eye on the prow, rocking on the sea. (x, y) = waterline centre.
function bfShip(x, y, s, t, seed = 0) {
  boilSeed('ship' + seed);
  const rock = Math.sin(t * 1.3 + seed) * .04;
  push(); translate(x, y); rotate(rock);
  paint([[-4 * s, -.2 * s], [3.2 * s, -.2 * s], [4.4 * s, -1.6 * s], [4.6 * s, -.9 * s], [3.6 * s, .9 * s], [-3.3 * s, .9 * s], [-4.6 * s, -1.2 * s]], { wash: BF.black, ink: null, curv: .2 });
  paint(ellPts(3.3 * s, .1 * s, .32 * s, .2 * s, 10), { wash: BF.white, ink: null });
  paint(ellPts(3.36 * s, .1 * s, .12 * s, .12 * s, 8), { wash: BF.black, ink: null });
  inkLine([[0, -.2 * s], [0, -5.2 * s]], s * .22, BF.black, 'ink', 0);
  inkLine([[-2.6 * s, -4.6 * s], [2.6 * s, -4.6 * s]], s * .16, BF.black, 'ink', 0);
  for (let i = 0; i < 6; i++) inkLine([[-2.4 * s + i * .9 * s, .4 * s], [-2.8 * s + i * .9 * s, 1.6 * s]], s * .12, BF.black, 'ink', 0);
  incise([[-3.6 * s, .3 * s], [3.3 * s, .3 * s]], s * .1);
  pop();
}

// A tent: a black triangle with incised seams. (x, y) = ground centre.
function bfTent(x, y, s, seed = 0) {
  boilSeed('tent' + seed);
  paint([[-2.6 * s, 0], [0, -3.4 * s], [2.6 * s, 0]], { wash: BF.black, ink: null });
  incise([[0, -3.4 * s], [-.9 * s, 0]], s * .12); incise([[0, -3.4 * s], [.9 * s, 0]], s * .12);
  paint([[-.55 * s, 0], [0, -1.6 * s], [.55 * s, 0]], { wash: BF.clayDk, ink: null });
  inkLine([[0, -3.4 * s], [0, -4.3 * s]], s * .12, BF.black, 'ink', 0);
  paint([[0, -4.3 * s], [1.1 * s, -4.0 * s], [0, -3.75 * s]], { wash: BF.red, ink: null });
}

// The walls of Troy as a far silhouette on a hill (wide shots / the TV).
function troyFar(x, y, s, seed = 0) {
  boilSeed('troyfar' + seed);
  paint([[-9 * s, 1 * s], [-6 * s, -.6 * s], [6 * s, -.6 * s], [9 * s, 1 * s]], { wash: BF.clayDk, ink: null, curv: .5 });
  paint(rectPts(-6 * s, -3.2 * s, 12 * s, 2.7 * s), { wash: BF.black, ink: null });
  for (const tx of [-5.4, -1.6, 2.2, 5.0]) paint(rectPts((tx - .7) * s, -4.6 * s, 1.4 * s, 4.1 * s), { wash: BF.black, ink: null });
  for (let i = 0; i < 12; i++) paint(rectPts((-6 + i * 1.04) * s, -3.6 * s, .55 * s, .45 * s), { wash: BF.black, ink: null });
  paint(rectPts(-.55 * s, -2.0 * s, 1.1 * s, 1.5 * s), { wash: BF.clayDk, ink: null });
  for (let r = 0; r < 3; r++) incise([[-6 * s, (-2.6 + r * .7) * s], [6 * s, (-2.6 + r * .7) * s]], s * .08);
}
