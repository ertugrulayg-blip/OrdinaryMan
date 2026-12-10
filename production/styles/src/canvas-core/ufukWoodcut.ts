// ufukWoodcut: Ufuk in an ukiyo-e colour woodblock print. 1281: the Mongol fleet off Japan, the night of the
// "divine wind". Ufuk stands at the bow of a junk with his tea, waving the storm off ("Bu mu fırtına?"),
// while a huge carved wave curls over him. Built on anidoodle's woodcut kit: a sumi keyblock of knife-cut
// lines, flat colour blocks a hair off register, wood grain in the flats, bokashi wipes, washi paper.
// Moves on threes, like a print brought to life: the boat bobs, the crest creeps, the rain slants.
import { rng, type Ctx, type Env, type Layer, type P } from "./core";
import type { Film } from "./film";
import { bokashi, carved, fillAll, gouged, grain, path, washi } from "./woodcutKit";

const W = 1920, H = 1080, FPS = 24, N = 120, M = 60;
const SUMI = "#1f1b18", SKY = "#c6c1b0", YELLOW = "#d49c3a", SKIN = "#f1dcc0", WOOD = "#a77a4a", WATER = "#9ab5c4", AI = "#2c4a78", INDIGO = "#3a4557", RED = "#b8432f", SAIL = "#d8cdb3", RAIN = "#8a8983", FOAM = "#f4ecd8";
const box = (x0: number, y0: number, x1: number, y1: number): P[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const ell = (cx: number, cy: number, rx: number, ry: number, n = 32, rot = 0): P[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)] as P; });
const mv = (pts: P[], dx: number, dy: number, rot = 0, o: P = [0, 0]): P[] => pts.map(([x, y]) => { const c = Math.cos(rot), s = Math.sin(rot), X = x - o[0], Y = y - o[1]; return [o[0] + X * c - Y * s + dx, o[1] + X * s + Y * c + dy] as P; });
const knock = (c: Ctx, polys: P[][]) => { c.save(); c.globalCompositeOperation = "destination-out"; fillAll(c, polys, "#000"); c.restore(); };

// everything that moves, for frame q
const world = (q: number) => {
  const t = q / N, bob = Math.sin(q * 0.16) * 14, roll = Math.sin(q * 0.16 + 0.8) * 0.035, crest = t * 60;
  const O: P = [1180, 700];
  const B = (pts: P[]) => mv(pts, 0, bob + 150, roll, O);
  // the wave: a great curl from the left whose lip hangs over the boat; foam claws on its lip
  const wave: P[] = [[M, 1020], [M, 520], [200, 330], [420, 220 - crest * 0.3], [640, 230], [800, 320], [870 + crest, 420], [820 + crest, 470], [760 + crest, 420], [700, 400], [620, 470], [560, 640], [600, 820], [760, 940], [1000, 1020]];
  const lip: P[] = [[420, 220 - crest * 0.3], [640, 230], [800, 320], [870 + crest, 420], [820 + crest, 470], [760 + crest, 420], [700, 400], [600, 330], [480, 290]];
  const claws: P[][] = Array.from({ length: 9 }, (_, i) => { const a = i / 8, x = 520 + a * (330 + crest), y = 250 + Math.pow(a, 1.6) * 170 - crest * 0.3 * (1 - a); return [[x - 18, y], [x + 4, y - 30 - (i % 3) * 8], [x + 26, y - 6], [x + 10, y + 12]] as P[]; });
  const swell: P[] = [[M, 1020], [M, 860], [500, 900], [900, 860], [1300, 900], [1700, 850], [W - M, 880], [W - M, 1020]];
  const waveLines: P[][] = Array.from({ length: 7 }, (_, i) => { const k = i / 6; return [[120 + k * 60, 900 - k * 40], [260, 620 - k * 60], [420, 420 - k * 40], [600, 330 + k * 10]] as P[]; });
  // the junk: hull, battened sail on a mast, a red pennant
  const hull: P[] = B([[880, 640], [1500, 650], [1560, 590], [1600, 600], [1520, 760], [940, 770], [850, 650]]);
  const deck: P[] = B([[880, 640], [1500, 650], [1510, 664], [890, 656]]);
  const mast: P[] = B([[1300, 650], [1312, 650], [1312, 180], [1300, 180]]);
  const sail: P[] = B([[1110, 210], [1300, 190], [1300, 610], [1080, 590], [1060, 400]]);
  const battens: P[][] = [0.15, 0.32, 0.5, 0.68, 0.84].map((k) => B([[1100 - k * 30, 210 + k * 390], [1300, 190 + k * 420]]));
  const flag: P[] = B([[1312, 180], [1420 + Math.sin(q * 0.5) * 20, 200], [1312, 230]]);
  // Ufuk at the bow: yellow jacket, white shirt, indigo trousers, his tea held up, the other arm waving off the storm
  const U: P = [1460, 640], sc = 1.0, u = (pts: P[]) => B(pts.map(([x, y]) => [U[0] + x * sc, U[1] + y * sc] as P));
  const wave2 = Math.sin(q * 0.5) * 0.35;
  const head = u(ell(0, -255, 52, 54));
  const ear = u(ell(-48, -250, 11, 15));
  const jacket = u([[-46, -200], [46, -200], [58, -60], [40, -40], [-40, -40], [-58, -60]]);
  const shirt = u([[-14, -200], [14, -200], [8, -70], [-8, -70]]);
  const legs = u([[-38, -42], [38, -42], [34, 0], [8, 0], [0, -20], [-8, 0], [-34, 0]]);
  const armL = u([[-44, -190], [-60, -150], [-96, -190], [-104, -230], [-86, -236], [-74, -196], [-52, -170]]);
  const ang = -0.9 + wave2, ax = Math.cos(ang), ay = Math.sin(ang);
  const armR = u([[44, -190], [44 + ax * 80 - 10 * ay, -190 + ay * 80 + 10 * ax], [44 + ax * 80 + 10 * ay, -190 + ay * 80 - 10 * ax], [52, -168]]);
  const handR = u(ell(44 + ax * 90, -190 + ay * 90, 14, 14, 16));
  const glass = u([[-118, -290], [-94, -290], [-100, -262], [-96, -240], [-116, -240], [-112, -262]]);
  const teaIn = u([[-116, -272], [-96, -272], [-100, -262], [-96, -244], [-116, -244], [-112, -262]]);
  const mustache = u([[-34, -222], [-12, -234], [0, -228], [12, -234], [34, -222], [20, -214], [0, -220], [-20, -214]]);
  const nose = u(ell(6, -240, 14, 11, 16));
  // the keyblock lines of the figure
  const keyU: [P[], number][] = [
    [[...head, head[0]], 4], [[...ear, ear[0]], 3], [[...jacket, jacket[0]], 4], [[...legs, legs[0]], 4], [[...armL, armL[0]], 3.4], [[...armR, armR[0]], 3.4], [[...glass, glass[0]], 3],
    [u([[-30, -270], [-14, -276], [-2, -268]]), 3], [u([[12, -268], [24, -278], [40, -270]]), 3],      // brows
    [u([[-6, -300], [-14, -330], [-30, -334]]), 3.2], [u([[4, -306], [8, -338], [24, -342]]), 3.2], [u([[14, -302], [30, -322], [44, -318]]), 3.2], // the tuft
    [u([[-10, -206], [4, -200], [16, -206]]), 3], [[...nose, nose[0]], 2.6],
  ];
  const eyes = [u(ell(-18, -255, 4.5, 6, 12)), u(ell(22, -255, 4.5, 6, 12))];
  // the rain: long carved diagonals from the upper left, sliding down each frame
  const r = rng(77), rain: [P[], number][] = [];
  for (let i = 0; i < 90; i++) { const x = r() * (W + 600) - 300, y = ((r() * H + q * 26) % (H + 200)) - 100, l = 60 + r() * 90; rain.push([[[x, y], [x + l * 0.45, y + l]], 1 + r() * 1.2]); }
  return { wave, lip, claws, swell, waveLines, hull, deck, mast, sail, battens, flag, head, ear, jacket, shirt, legs, armL, armR, handR, glass, teaIn, mustache, keyU, eyes, rain };
};

type Blk = { id: string; alpha: number; reg: P; grain: number; seed: number; cut: (c: Ctx, w: ReturnType<typeof world>, q: number) => void };
const k = (c: Ctx, pts: P[], w: number, seed: number, o?: Parameters<typeof carved>[3]) => fillAll(c, [carved(pts, w, seed, o)], SUMI);
const BLOCKS: Blk[] = [
  { id: "key", alpha: 1, reg: [0, 0], grain: 0.05, seed: 1, cut: (c, w) => {
    w.waveLines.forEach((l, i) => k(c, l, 2.6, 10 + i));
    k(c, [...w.wave.slice(1, 12)], 4.4, 30); k(c, w.lip, 3.2, 31);
    w.claws.forEach((cl, i) => k(c, [...cl, cl[0]], 2.2, 40 + i, { smooth: false }));
    k(c, [...w.swell.slice(1, 7)], 3.4, 50);
    k(c, [...w.hull, w.hull[0]], 4.2, 60, { smooth: false }); k(c, [...w.sail, w.sail[0]], 3.4, 61, { smooth: false }); w.battens.forEach((b, i) => k(c, b, 3, 62 + i, { smooth: false }));
    k(c, [...w.mast, w.mast[0]], 2.4, 70, { smooth: false }); k(c, [...w.flag, w.flag[0]], 2.4, 71, { smooth: false });
    w.keyU.forEach(([p, wd], i) => k(c, p, wd, 100 + i));
    fillAll(c, [gouged(w.mustache, 5), ...w.eyes], SUMI);
    w.rain.forEach(([p, wd], i) => fillAll(c, [carved(p, wd, 500 + i, { smooth: false, tail: 0.6 })], SUMI));
  } },
  { id: "sky", alpha: 0.9, reg: [1.5, -1], grain: 0.34, seed: 2, cut: (c, w) => { fillAll(c, [box(M, M, W - M, 880)], SKY); knock(c, [w.wave, w.sail, w.hull, w.head, w.jacket, w.legs, w.armL, w.armR]); } },
  { id: "yellow", alpha: 0.92, reg: [-1, 1.5], grain: 0.06, seed: 3, cut: (c, w) => { fillAll(c, [w.jacket, w.armL, w.armR], YELLOW); } },
  { id: "skin", alpha: 0.85, reg: [1, 1], grain: 0.04, seed: 13, cut: (c, w) => { fillAll(c, [w.head, w.ear, w.handR], SKIN); } },
  { id: "red", alpha: 0.9, reg: [2, -1], grain: 0.08, seed: 14, cut: (c, w) => { fillAll(c, [w.flag, w.teaIn], RED); } },
  { id: "sail", alpha: 0.85, reg: [-1.5, 0.5], grain: 0.22, seed: 5, cut: (c, w) => { fillAll(c, [w.sail], SAIL); } },
  { id: "wood", alpha: 0.9, reg: [1, 2], grain: 0.3, seed: 6, cut: (c, w) => { fillAll(c, [w.hull, w.mast], WOOD); } },
  { id: "water", alpha: 0.88, reg: [-2, 1], grain: 0.34, seed: 7, cut: (c, w) => { fillAll(c, [w.wave, w.swell], WATER); knock(c, [...w.claws]); } },
  { id: "indigo", alpha: 0.9, reg: [1, -1], grain: 0.1, seed: 15, cut: (c, w) => { fillAll(c, [w.legs], INDIGO); } },
  { id: "rain", alpha: 0.7, reg: [0, 0], grain: 0.05, seed: 9, cut: (c, w) => { w.rain.forEach(([p, wd], i) => fillAll(c, [carved(p.map(([x, y]) => [x + 9, y] as P), wd * 1.4, 900 + i, { smooth: false, tail: 0.6 })], RAIN)); } },
  { id: "bokSky", alpha: 0.9, reg: [0.5, 0], grain: 0.26, seed: 10, cut: (c, w) => { bokashi(c, M, W - M, M, 420, INDIGO, 841, box(M, M, W - M, 520)); knock(c, [w.wave, w.sail, w.mast, w.flag, w.head, w.armR, w.handR]); } },
  { id: "bokWater", alpha: 0.9, reg: [-1, 1], grain: 0.26, seed: 11, cut: (c, w) => { bokashi(c, M, W - M, 260, 700, AI, 842, w.wave); bokashi(c, M, W - M, H - M, 860, AI, 843, box(M, 820, W - M, H - M)); knock(c, [...w.claws]); } },
];

const layer = (env: Env, key: string): Layer => { let L = env.cache.get(key) as Layer | undefined; if (!L) { L = env.canvas(Math.round(W * env.scale), Math.round(H * env.scale)); env.cache.set(key, L); } return L; };
const draw = (ctx: Ctx, f: number, env: Env) => {
  const q = f - (f % 3), s = env.scale, w = world(q);
  const out = layer(env, "uw:out"), oc = out.ctx; oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalCompositeOperation = "source-over"; oc.globalAlpha = 1; oc.drawImage(washi(env).canvas, 0, 0);
  const B = layer(env, "uw:blk"), c = B.ctx;
  for (const b of BLOCKS) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.clearRect(0, 0, B.canvas.width, B.canvas.height);
    c.setTransform(s, 0, 0, s, b.reg[0] * s, b.reg[1] * s); c.save(); path(c, box(M - 2, M - 2, W - M + 2, H - M + 2)); c.clip(); b.cut(c, w, q); c.restore();
    grain(c, env, b.grain, [b.seed * 97 % 512, b.seed * 211 % 512], ((b.seed % 3) - 1) * 0.004);
    oc.globalCompositeOperation = "multiply"; oc.globalAlpha = b.alpha; oc.drawImage(B.canvas, 0, 0);
  }
  oc.globalCompositeOperation = "source-over"; oc.globalAlpha = 1;
  // the cartouche, top right: a title slip with a vermilion seal, as on a Hiroshige sheet
  oc.setTransform(s, 0, 0, s, 0, 0);
  oc.fillStyle = "#efe2c4"; oc.fillRect(1700, 100, 120, 380); oc.strokeStyle = SUMI; oc.lineWidth = 3; oc.strokeRect(1700, 100, 120, 380);
  oc.fillStyle = SUMI; oc.font = "bold 40px serif"; oc.textAlign = "center"; "SIRADAN".split("").forEach((ch, i) => oc.fillText(ch, 1745, 150 + i * 44)); oc.font = "28px serif"; "ADAM".split("").forEach((ch, i) => oc.fillText(ch, 1790, 160 + i * 40));
  oc.fillStyle = RED; oc.fillRect(1728, 500, 64, 64); oc.fillStyle = "#efe2c4"; oc.font = "bold 22px serif"; oc.fillText("1281", 1760, 540);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(out.canvas, 0, 0);
};

export const ufukWoodcut: Film = {
  meta: { title: "Ordinary Man · ukiyo-e woodblock · 1281", W, H, fps: FPS, bpm: 60, durationFrames: N, raster: "cpu", step: 3 },
  assets: { images: {} },
  shots: [{ id: "storm", start: 0, end: N, draw }],
};
