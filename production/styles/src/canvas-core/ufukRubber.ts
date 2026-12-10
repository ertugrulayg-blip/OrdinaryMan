// ufukRubber: Ufuk as a 1930s rubber-hose cartoon on the deck of the Titanic, 1912.
// Built on anidoodle's rubber-hose kit: one-weight India ink on a cel, flat greys painted on the back,
// printed on black-and-white film (grain, flicker, dust, gate weave). Animated on twos.
// THE GAG: Ufuk sways on the rail with his tea, pointing proudly forward ("full speed!"), while the
// iceberg behind him slides closer and grows. Episode idea: "Ben olsam buzdağını görürdüm."
import { rng, type Ctx, type Env } from "./core";
import type { Film } from "./film";
import { capsule, ell, filmPrint, inkCel, INK, noodle, paintFills, place, qb, cb, rect, schedule, wob, type Part } from "./rubberHoseKit";

const W = 1920, H = 1080, FPS = 24, N = 120;
const G = { sky: "#d9d3c6", cloud: "#eeeadf", sea: "#7d786f", seaDk: "#5f5b54", foam: "#eeeadf", deck: "#a59e91", plank: "#8a8378", rail: "#f3efe5", funnel: "#c9c2b5", funnelTop: "#2a2622",
  ice: "#f6f3ea", iceSh: "#b9b4a8", skin: "#e4ddd0", jacket: "#8f897f", shirt: "#f6f3ea", pants: "#5d5952", white: "#f6f3ea", tea: "#6a645b", glass: "#dcd7cb", buoy: "#f3efe5", buoyBand: "#6f6a62", paper: "#f5f2e8" };
type P = [number, number];
const part = (fills: { pts: P[]; col: string; alpha?: number }[], outline: P[][], ow: number, details: { pts: P[]; w: number; closed?: boolean }[] = [], knock?: boolean): Part =>
  ({ fills: fills.map((f) => ({ ...f, rank: 1 })), outline, ow, orank: 1, details: details.map((d) => ({ ...d, rank: 1 })), knock });

// a white four-digit glove at h, rotated a (fingers point along -y before rotation)
const glove = (h: P, a: number, s = 1.25): P[][] => [
  ell(0, -22, 21, 25, 0, 20), capsule([-12, -36], [-16, -68], 8), capsule([1, -40], [2, -76], 8.4), capsule([13, -36], [18, -64], 7.6), capsule([-16, -20], [-38, -36], 7.8),
  [[-22, 6], [0, 10], [22, 6], [18, -10], [0, -6], [-18, -10]] as P[],
].map((sh) => place(sh.map(([x, y]) => [x * s, y * s] as P), h, a));

const scene = (q: number): Part[] => {
  // q: frame index on twos. Sway, bob and a pointing arm that pumps; the iceberg slides in.
  const t = q / N, sw = Math.sin(q * 0.21), bob = Math.abs(Math.sin(q * 0.21)) * 18, ib = 0.55 + 0.75 * t * t;
  const cx = 820 + sw * 22, hipY = 760 - bob * 0.4, tilt = sw * 0.07;
  const B = (pts: P[]) => place(pts, [cx, hipY], tilt);
  const w = (pts: P[], k: number) => wob(pts, 2.4, q * 7 + k);
  const parts: Part[] = [];
  // ---- the set: sky, clouds, sea, the iceberg, funnels, deck, rail
  parts.push(part([{ pts: rect(0, 0, W, 560), col: G.sky }], [], 0, [], false));
  [[300, 150, 1], [1250, 110, 1.3], [1700, 220, 0.8]].forEach(([x, y, s], i) => { const c = [...ell(x, y, 110 * s, 34 * s, 0, 18)]; parts.push(part([{ pts: c, col: G.cloud }], [w(c, 100 + i)], 3.5)); });
  const iceX = 1560 - 260 * t, base = 560;
  const ice: P[] = [[iceX - 300 * ib, base], [iceX - 210 * ib, base - 170 * ib], [iceX - 120 * ib, base - 150 * ib], [iceX - 40 * ib, base - 330 * ib], [iceX + 40 * ib, base - 260 * ib], [iceX + 120 * ib, base - 390 * ib], [iceX + 230 * ib, base - 180 * ib], [iceX + 320 * ib, base]];
  const iceSh: P[] = [[iceX + 120 * ib, base - 390 * ib], [iceX + 230 * ib, base - 180 * ib], [iceX + 320 * ib, base], [iceX + 90 * ib, base], [iceX + 60 * ib, base - 200 * ib]];
  parts.push(part([{ pts: ice, col: G.ice }, { pts: iceSh, col: G.iceSh }], [w(ice, 110)], 4.5, [{ pts: [[iceX - 40 * ib, base - 330 * ib], [iceX - 10 * ib, base - 150 * ib]], w: 3 }]));
  // the iceberg's sly eyes appear in the second half: it is watching him
  if (t > 0.45) { const ey = base - 220 * ib; [[-30, 0], [30, 0]].forEach(([dx], i) => { const e = ell(iceX + dx * ib, ey, 14 * ib, 9 * ib, 0, 14); parts.push(part([{ pts: e, col: G.white }, { pts: ell(iceX + dx * ib - 6, ey + 2, 5 * ib, 5 * ib, 0, 10), col: INK }], [e], 3)); }); }
  parts.push(part([{ pts: rect(0, 560, W, 760), col: G.sea }], [], 0, [{ pts: [[0, 560], [W, 560]], w: 4 }], false));
  for (let r = 0; r < 4; r++) for (let x = -200; x < W + 200; x += 180) { const xx = x + ((q * 6 + r * 90) % 180), y = 600 + r * 42; parts.push(part([], [], 0, [{ pts: qb([xx, y], [xx + 40, y - 16], [xx + 80, y]), w: 3 }])); }
  // funnels, back left, raked aft like the real ship
  [[120, 1], [330, 1]].forEach(([x], i) => { const f: P[] = [[x, 560], [x + 40, 230], [x + 190, 230], [x + 160, 560]]; const top: P[] = [[x + 40, 230], [x + 50, 160], [x + 200, 160], [x + 190, 230]];
    parts.push(part([{ pts: f, col: G.funnel }, { pts: top, col: G.funnelTop }], [w(f, 120 + i), w(top, 130 + i)], 4.5));
    const pf = (q * 0.04 + i * 0.5) % 1; const sm = ell(x + 140 + pf * 120, 120 - pf * 90, 50 + pf * 40, 30 + pf * 22, 0, 18); parts.push(part([{ pts: sm, col: G.cloud }], [w(sm, 140 + i)], 3.5)); });
  // the deck and the rail
  parts.push(part([{ pts: rect(0, 760, W, H), col: G.deck }], [], 0, [{ pts: [[0, 760], [W, 760]], w: 4.5 }, ...[860, 960, 1060].map((y) => ({ pts: [[0, y], [W, y]] as P[], w: 2.5 }))], false));
  parts.push(part([{ pts: rect(0, 620, W, 642), col: G.rail }], [rect(0, 620, W, 642)], 4, [...Array.from({ length: 14 }, (_, i) => ({ pts: [[60 + i * 140, 642], [60 + i * 140, 760]] as P[], w: 9 })), { pts: [[0, 700], [W, 700]], w: 4 }]));
  // a lifebuoy on the rail, right
  const by = ell(1720, 690, 64, 64, 0, 30), bi = ell(1720, 690, 34, 34, 0, 24);
  parts.push(part([{ pts: by, col: G.buoy }, ...[0, 1, 2, 3].map((k) => ({ pts: [...ell(1720, 690, 64, 64, 0, 30).slice(k * 7 + 2, k * 7 + 6), ...ell(1720, 690, 34, 34, 0, 30).slice(k * 7 + 2, k * 7 + 6).reverse()] as P[], col: G.buoyBand })), { pts: bi, col: G.sea }], [w(by, 150), w(bi, 151)], 4.5));
  // ---- Ufuk: shadow, legs, shoes, body, arms, gloves, head
  parts.push(part([{ pts: ell(cx + 30, 905, 150 - bob, 18, 0, 24), col: "#000000", alpha: 0.25 }], [], 0, [], false));
  const hipL = B([[-40, 0]])[0], hipR = B([[40, 0]])[0], fL: P = [cx - 90 - sw * 10, 895], fR: P = [cx + 95 - sw * 10, 895];
  parts.push(part([], [], 0, [{ pts: w(noodle(hipL, fL, 30 + sw * 20), 1), w: 22 }, { pts: w(noodle(hipR, fR, -30 + sw * 20), 2), w: 22 }]));
  const shoe = (f: P, m: boolean): P[] => place([[-18, -12], [20, -16], [52, -18], [74, -4], [68, 14], [0, 16], [-26, 10]], f, 0, 1, 1, m);
  [[fL, true], [fR, false]].forEach(([f, m], i) => { const s = shoe(f as P, m as boolean); parts.push(part([{ pts: s, col: INK }], [w(s, 3 + i)], 6)); });
  // the body: a pear in a jacket, white shirt front
  const body = B(Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2, y = -125 - Math.sin(a) * 135, k = 0.62 + 0.38 * Math.sin(a) * -1; return [Math.cos(a) * 112 * (0.78 + 0.22 * (y + 260) / 270) * (k > 0 ? 1 : 1), y] as P; }));
  const shirt = B([[-28, -240], [28, -240], [20, -80], [0, -60], [-20, -80]]);
  parts.push(part([{ pts: body, col: G.jacket }, { pts: shirt, col: G.shirt }], [w(body, 5)], 7, [{ pts: w(B([[0, -60], [0, 0]]), 6), w: 4 }, { pts: w(B(ell(-50, -120, 7, 7, 0, 10)), 7), w: 4, closed: true }, { pts: w(B(ell(-50, -70, 7, 7, 0, 10)), 8), w: 4, closed: true }]));
  const shL = B([[-85, -200]])[0], shR = B([[85, -200]])[0];
  // left hand holds the tea glass (it never spills); right arm points forward, pumping on twos
  const hL: P = [cx - 200 + sw * 10, 560 + bob * 0.5], pump = Math.sin(q * 0.42) * 28, hR: P = [cx + 260, 380 + pump];
  parts.push(part([], [], 0, [{ pts: w(noodle(shL, hL, -50), 9), w: 20 }, { pts: w(noodle(shR, hR, 40), 10), w: 20 }]));
  // the tea glass in the left glove: tulip glass, dark tea, saucer
  const gx = hL[0], gy = hL[1] - 86;
  const glass: P[] = [...cb([gx - 22, gy - 60], [gx - 20, gy - 20], [gx - 8, gy - 22], [gx - 12, gy + 2], 8), ...cb([gx - 12, gy + 2], [gx - 20, gy + 30], [gx - 22, gy + 40], [gx - 16, gy + 50], 6).slice(1), [gx + 16, gy + 50], ...cb([gx + 22, gy + 40], [gx + 20, gy + 30], [gx + 12, gy + 2], [gx + 12, gy + 2], 6).slice(1), ...cb([gx + 12, gy + 2], [gx + 8, gy - 22], [gx + 20, gy - 20], [gx + 22, gy - 60], 8).slice(1)];
  const tea: P[] = glass.filter(([, y]) => y > gy - 40);
  parts.push(part([{ pts: glass, col: G.glass }, { pts: tea, col: G.tea }, { pts: ell(gx, gy + 54, 44, 9, 0, 20), col: G.white }], [w(glass, 11), w(ell(gx, gy + 54, 44, 9, 0, 20), 12)], 4.5, [{ pts: [[gx - 8, gy - 52], [gx - 6, gy - 30]], w: 3 }]));
  // steam off the tea
  [0, 1].forEach((k) => { const ph = (q * 0.05 + k * 0.5) % 1, sx = gx - 8 + k * 16; parts.push(part([], [], 0, [{ pts: qb([sx, gy - 70 - ph * 40], [sx + 18 * (k ? 1 : -1), gy - 100 - ph * 40], [sx, gy - 130 - ph * 40]), w: 4 }])); });
  glove(hL, -0.2).forEach((g, i) => parts.push(part([{ pts: g, col: G.white }], [w(g, 20 + i)], 5.5)));
  const aR = Math.atan2(hR[1] - shR[1], hR[0] - shR[0]) + Math.PI / 2;
  glove(hR, aR).forEach((g, i) => parts.push(part([{ pts: g, col: G.white }], [w(g, 30 + i)], 5.5)));
  // the head: big, round, bald with his tuft, ears, pie-cut eyes looking forward, the nose, the mustache
  const hx = cx + sw * 14 + 10, hy = 330 - bob, hr = 128;
  const head = ell(hx, hy, hr, hr * 0.96, 0, 40);
  parts.push(part([{ pts: ell(hx - hr + 6, hy + 10, 26, 34, 0, 16), col: G.skin }], [w(ell(hx - hr + 6, hy + 10, 26, 34, 0, 16), 40)], 6));
  parts.push(part([{ pts: head, col: G.skin }, { pts: ell(hx - 60, hy - 60, 30, 18, -0.6, 14), col: G.white }], [w(head, 41)], 7,
    [{ pts: w(qb([hx - 10, hy - hr + 4], [hx - 30, hy - hr - 60], [hx - 60, hy - hr - 40]), 42), w: 7 }, { pts: w(qb([hx + 6, hy - hr + 2], [hx + 10, hy - hr - 70], [hx + 40, hy - hr - 60]), 43), w: 7 }, { pts: w(qb([hx + 20, hy - hr + 6], [hx + 50, hy - hr - 30], [hx + 70, hy - hr - 10]), 44), w: 7 }]));
  const eye = (x: number) => ell(hx + x, hy - 25, 26, 40, 0, 24);
  const pup = (x: number): P[] => { const c: P = [hx + x + 9, hy - 18], o: P[] = [c]; for (let i = 0; i <= 20; i++) { const a = -1.85 + (i / 20) * (Math.PI * 2 - 0.8); o.push([c[0] + Math.cos(a) * 13, c[1] + Math.sin(a) * 22]); } return o; };
  parts.push(part([{ pts: eye(-30), col: G.white }, { pts: eye(32), col: G.white }, { pts: pup(-30), col: INK }, { pts: pup(32), col: INK }], [w(eye(-30), 45), w(eye(32), 46)], 5.5,
    [{ pts: w(qb([hx - 62, hy - 82], [hx - 32, hy - 98], [hx - 6, hy - 84]), 47), w: 6 }, { pts: w(qb([hx + 6, hy - 86], [hx + 34, hy - 100], [hx + 62, hy - 88]), 48), w: 6 }]));
  const nose = ell(hx + 20, hy + 26, 34, 26, 0, 22);
  const must: P[] = [...cb([hx - 70, hy + 70], [hx - 40, hy + 36], [hx - 4, hy + 42], [hx + 18, hy + 52], 10), ...cb([hx + 18, hy + 52], [hx + 44, hy + 40], [hx + 84, hy + 38], [hx + 104, hy + 72], 10).slice(1), ...cb([hx + 104, hy + 72], [hx + 70, hy + 66], [hx + 40, hy + 76], [hx + 18, hy + 66], 8).slice(1), ...cb([hx + 18, hy + 66], [hx - 10, hy + 78], [hx - 44, hy + 64], [hx - 70, hy + 70], 8).slice(1)];
  const mouth: P[] = [...cb([hx - 30, hy + 82], [hx - 10, hy + 120], [hx + 40, hy + 120], [hx + 62, hy + 82], 12), [hx + 16, hy + 84]];
  parts.push(part([{ pts: mouth, col: INK }, { pts: ell(hx + 16, hy + 104, 20, 10, 0, 12), col: G.jacket }], [w(mouth, 49)], 5));
  parts.push(part([{ pts: must, col: INK }], [w(must, 50)], 5));
  parts.push(part([{ pts: nose, col: G.skin }, { pts: ell(hx + 8, hy + 16, 10, 7, -0.4, 10), col: G.white }], [w(nose, 51)], 6));
  return parts;
};

const draw = (ctx: Ctx, f: number, env: Env) => {
  const q = f - (f % 2); // on twos
  ctx.setTransform(env.scale, 0, 0, env.scale, 0, 0);
  ctx.fillStyle = G.paper; ctx.fillRect(0, 0, W, H);
  const parts = scene(q), sch = schedule(parts);
  const lay = (k: string) => { let L = env.cache.get(k) as any; if (!L) { L = env.canvas(Math.round(W * env.scale), Math.round(H * env.scale)); env.cache.set(k, L); } const c = L.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.clearRect(0, 0, L.canvas.width, L.canvas.height); c.setTransform(env.scale, 0, 0, env.scale, 0, 0); return L; };
  const F = lay("ur:F"), K = lay("ur:K");
  paintFills(F.ctx, parts, sch.fill, 1); inkCel(K.ctx, parts, sch.ink, 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(F.canvas, 0, 0); ctx.drawImage(K.canvas, 0, 0); ctx.restore();
  // the title card lettering of the era, bottom left
  ctx.save(); ctx.font = "bold 46px Georgia, serif"; ctx.fillStyle = INK; ctx.fillText("ORDINARY MAN", 70, 1010); ctx.font = "italic 28px Georgia, serif"; ctx.fillText("in  “Full Speed Ahead!”  · 1912", 72, 1046); ctx.restore();
  // printed on film; the gate weaves a little
  filmPrint(ctx, env, 1 + q);
  void rng;
};

export const ufukRubber: Film = {
  meta: { title: "Ordinary Man · rubber hose · Titanic", W, H, fps: FPS, bpm: 60, durationFrames: N, onTwos: true },
  assets: { images: {} },
  shots: [{ id: "deck", start: 0, end: N, draw }],
};
