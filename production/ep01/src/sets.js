// Long strokes collapse to a dot under a zoomed camera (a p5.brush quirk), so long lines are drawn in short pieces.
function segLine(p0, p1, w, col, br = 'ink', step = 220) {
  const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), n = Math.max(1, Math.ceil(L / step));
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n + .002; inkLine([[lerp(p0[0], p1[0], a), lerp(p0[1], p1[1], a)], [lerp(p0[0], p1[0], Math.min(1, b)), lerp(p0[1], p1[1], Math.min(1, b))]], w, col, br, 0); }
}
// sets.js: backgrounds and big props. Café (warm, lamp-lit, Istanbul at dusk outside) and the black-figure Troy world.
const CAFE = { wall: '#E2B577', wallDk: '#C48E52', wood: '#7A4B32', woodDk: '#5A3424', floor: '#B98A5E', tile: '#A2744C',
               dusk: '#3E5A8C', duskLt: '#E7A36B', marble: '#EDE6DA', lamp: '#FFD38A' };

// The café interior, in world coordinates (about 0..1920 x 0..1080 at zoom 1). tvT drives the TV picture.
function cafeSet(t, o = {}) {
  boilSeed('cafe wall');
  paint(rectPts(-400, -300, 2720, 1700), { wash: CAFE.wall, ink: null });
  paint(rectPts(-400, -300, 2720, 420), { fill: CAFE.wallDk, fillOp: 90, bleed: .1, tex: .5, ink: null });
  // window on the left: Istanbul at dusk, the Bosphorus and a far skyline
  boilSeed('cafe window');
  paint(rectPts(60, 170, 520, 430), { wash: CAFE.dusk, ink: null });
  paint(rectPts(60, 410, 520, 190), { fill: CAFE.duskLt, fillOp: 140, bleed: .2, tex: .4, ink: null });
  paint([[60, 520], [140, 470], [200, 480], [230, 430], [250, 400], [262, 430], [290, 470], [380, 455], [420, 470], [470, 440], [520, 470], [580, 460], [580, 600], [60, 600]], { wash: '#2C3558', ink: null });
  inkLine([[250, 400], [250, 360]], 3, '#2C3558', 'ink', 0);   // a minaret
  inkLine([[470, 440], [470, 395]], 3, '#2C3558', 'ink', 0);
  for (let i = 0; i < 9; i++) glow(90 + hash(i) * 470, 500 + hash(i + 9) * 70, 14, '#FFC766', .5 + .3 * Math.sin(t * 2 + i));
  paint(rectPts(60, 170, 520, 430), { ink: CAFE.woodDk, sw: 9 });
  inkLine([[320, 170], [320, 600]], 7, CAFE.woodDk, 'ink', 0);
  inkLine([[60, 385], [580, 385]], 7, CAFE.woodDk, 'ink', 0);
  // wainscot and floor
  boilSeed('cafe wood');
  paint(rectPts(-400, 640, 2720, 230), { wash: CAFE.wood, fill: CAFE.woodDk, fillOp: 70, tex: .6, ink: null });
  for (let i = 0; i < 16; i++) inkLine([[-380 + i * 190, 655], [-380 + i * 190, 860]], 1.2, CAFE.woodDk, 'inkfine', 0);
  inkLine([[-400, 645], [2320, 645]], 5, CAFE.woodDk, 'ink', 0);
  boilSeed('cafe floor');
  paint(rectPts(-400, 860, 2720, 600), { wash: CAFE.floor, ink: null });
  for (let i = 0; i < 18; i++) inkLine([[-400 + i * 170, 860], [-700 + i * 210, 1400]], 1, CAFE.tile, 'inkfine', 0);
  for (let r = 0; r < 4; r++) inkLine([[-400, 900 + r * r * 40 + r * 40], [2320, 900 + r * r * 40 + r * 40]], 1, CAFE.tile, 'inkfine', 0);
  // the hanging lamp
  boilSeed('cafe lamp');
  glow(980, 120, 520, CAFE.lamp, .55);
  inkLine([[980, -300], [980, 70]], 2, PAL.ink, 'ink', 0);
  paint([[920, 120], [1040, 120], [1010, 70], [950, 70]], { wash: '#B5652F', ink: PAL.ink, sw: 1.5 });
  // a calendar on the wall
  boilSeed('cafe cal');
  paint(rectPts(1560, 200, 110, 140), { wash: '#F3EEE4', ink: PAL.ink, sw: 1.5 });
  paint(rectPts(1560, 200, 110, 34), { wash: '#C33F33', ink: PAL.ink, sw: 1.5 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) paint(rectPts(1572 + c * 24, 246 + r * 22, 12, 10), { wash: '#B8AFA2', ink: null });
}

// The TV on its wall bracket. (x, y) = centre of the screen. The screen shows a tiny black-figure Troy documentary.
function tvSet(x, y, s, t, o = {}) {
  boilSeed('tv body');
  inkLine([[x, y - 1.1 * s], [x, y - 2.2 * s]], s * .08, '#3A3438', 'ink', 0);
  paint(rrPts(x - 2.1 * s, y - 1.3 * s, 4.2 * s, 2.6 * s, .15 * s), { wash: '#2E2A30', ink: PAL.ink, sw: 2 });
  // screen picture
  boilSeed('tv screen');
  const sx = x - 1.9 * s, sy = y - 1.1 * s, w = 3.8 * s, h = 2.2 * s;
  paint(rectPts(sx, sy, w, h), { wash: BF.clay, ink: null });
  paint(rectPts(sx, sy + h * .72, w, h * .28), { wash: BF.clayDk, ink: null });
  push(); translate(x + .55 * s, y + .55 * s); scale(.2 * s / 10); troyFar(0, 0, 10, 7); pop();
  const march = frac(t * .15);
  for (let i = 0; i < 4; i++) { const gx = sx + w * (.05 + .14 * i) + march * w * .1; greek(gx, sy + h * .92, s * .075, { walk: t * 1.5 + i * .3, boilKey: 'tvg' + i, shield: true, noShadow: true }); }
  boilSeed('tv glass');
  for (let i = 0; i < 9; i++) inkLine([[sx, sy + i * h / 9], [sx + w, sy + i * h / 9]], .6, '#000000', 'inkfine', 0);
  paint([[sx + w * .55, sy], [sx + w * .75, sy], [sx + w * .45, sy + h], [sx + w * .25, sy + h]], { wash: '#FFFFFF', washOp: 30, ink: null });
  glow(x, y, 3.2 * s, BF.clayLt, .35 * (o.on ?? 1));
}

// The café table (marble top, iron leg). (x, y) = floor point under the table centre.
function cafeTable(x, y, s) {
  boilSeed('table');
  inkLine([[x, y], [x, y - 7 * s]], s * .45, '#2A2629', 'ink', 0);
  paint(ellPts(x, y, 1.6 * s, .35 * s, 14), { wash: '#2A2629', ink: null });
  paint(ellPts(x, y - 7.1 * s, 3.6 * s, .8 * s, 22), { wash: CAFE.marble, fill: '#C9C2B5', fillOp: 60, tex: .6, ink: PAL.ink, sw: 1.6 });
  paint(rectPts(x - 3.6 * s, y - 7.1 * s, 7.2 * s, .35 * s), { wash: '#D8D0C2', ink: PAL.ink, sw: 1.2 });
}
// A wooden bistro chair seen from the side, facing right. (x, y) = floor under the seat centre.
function cafeChair(x, y, s) {
  boilSeed('chair');
  const c = CAFE.woodDk;
  inkLine([[x - 1.6 * s, y], [x - 1.4 * s, y - 4.4 * s], [x - 1.8 * s, y - 9.5 * s]], s * .35, c, 'ink', .3);
  inkLine([[x + 1.6 * s, y], [x + 1.5 * s, y - 4.4 * s]], s * .35, c, 'ink', .3);
  paint(rrPts(x - 2 * s, y - 4.8 * s, 4 * s, .6 * s, .2 * s), { wash: CAFE.wood, ink: PAL.ink, sw: 1.4 });
  inkLine([[x - 1.75 * s, y - 7.5 * s], [x - 1.55 * s, y - 6 * s]], s * .25, c, 'ink', .3);
}

// The big wall of Troy for the ladder scene: a black mass with incised stone courses, top edge at wallTop (world y).
function bigWall(x0, x1, wallTop, bottom, t) {
  boilSeed('bigwall');
  paint(rectPts(x0, wallTop, x1 - x0, bottom - wallTop), { wash: BF.black, ink: null });
  const rowH = 120;
  for (let r = 0, y = wallTop + 160; y < bottom; r++, y += rowH) {
    segLine([x0, y], [x1, y], 3, BF.clay, 'inkfine');
    for (let c = 0; c < 9; c++) { const bx = x0 + ((c + (r % 2) * .5) * 260) % (x1 - x0); incise([[bx, y], [bx, y + rowH]], 2.4); }
  }
}
// The parapet: merlons along the top of the wall, drawn AFTER whoever stands behind it.
function parapet(x0, x1, wallTop) {
  boilSeed('parapet');
  for (let x = x0; x < x1; x += 200) paint(rectPts(x, wallTop - 110, 120, 125), { wash: BF.black, ink: null });
  paint(rectPts(x0, wallTop, x1 - x0, 170), { wash: BF.black, ink: null });
  segLine([x0, wallTop + 160], [x1, wallTop + 160], 2, BF.red, 'inkfine');
}

// A wooden ladder (Greek, so black-figure too: dark with incised rungs). From foot (x0, y0) up to top (x1, y1).
function ladder(x0, y0, x1, y1, w) {
  boilSeed('ladder');
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, rw = w * .13;
  const quad = (ax, ay, bx, by, half, col) => paint([[ax + nx * half, ay + ny * half], [bx + nx * half, by + ny * half], [bx - nx * half, by - ny * half], [ax - nx * half, ay - ny * half]], { wash: col, ink: null });
  const n = Math.floor(L / (w * .8));
  for (let i = 1; i < n; i++) {   // rungs first, rails over them
    const k = i / n, cx = x0 + dx * k, cy = y0 + dy * k;
    paint([[cx + nx * w / 2 - ux * rw * .4, cy + ny * w / 2 - uy * rw * .4], [cx + nx * w / 2 + ux * rw * .4, cy + ny * w / 2 + uy * rw * .4], [cx - nx * w / 2 + ux * rw * .4, cy - ny * w / 2 + uy * rw * .4], [cx - nx * w / 2 - ux * rw * .4, cy - ny * w / 2 - uy * rw * .4]], { wash: '#6A4A34', ink: null });
  }
  const pieces = Math.ceil(L / 200);
  for (const side of [1, -1]) for (let i = 0; i < pieces; i++) {
    const a0 = i / pieces, a1 = Math.min(1, (i + 1) / pieces + .003), ox = nx * w / 2 * side, oy = ny * w / 2 * side;
    quad(x0 + dx * a0 + ox, y0 + dy * a0 + oy, x0 + dx * a1 + ox, y0 + dy * a1 + oy, rw / 2, '#3A2A20');
  }
}

// An arrow stuck in the wall (or in flight): a clay-coloured shaft so it reads on the black wall.
function arrow(x, y, ang, len, k = 1) {
  boilSeed('arrow' + Math.round(x) + Math.round(y));
  const ex = x - Math.cos(ang) * len * k, ey = y - Math.sin(ang) * len * k;
  inkLine([[x, y], [ex, ey]], 3, BF.white, 'ink', 0);
  const fx = ex, fy = ey, a2 = ang + Math.PI;
  for (const s of [-1, 1]) paint([[fx, fy], [fx + Math.cos(a2 + s * .5) * 18, fy + Math.sin(a2 + s * .5) * 18], [fx + Math.cos(a2) * 26, fy + Math.sin(a2) * 26]], { wash: BF.red, ink: null });
}
