// SIRADAN ADAM · style sample 4: NEWSPRINT HALFTONE. Kitty Hawk, 17 December 1903, as tomorrow's
// front page prints it: the first powered flight, a man running alongside, and on the UPPER wing
// someone who was not in the history books, in a mustard jacket, waving his tea. The photograph is
// a continuous-tone original in two separations (black and one mustard spot), screened every cel
// through an AM screen into ink-gained dots on groundwood newsprint; the type is set in solid ink.
import type { Ctx, Env, Film, Layer } from "./core";
import { fractal } from "./core";
import { newTone, over, ks, screenDots, inkDots, toneAt, newsprint, clamp, type Tone } from "./halftoneKit";

const W = 1920, H = 1080, N = 120, STEP = 3;
const INK = "#1d1a17", SPOT = "#d0912a";
const PH = { x0: 120, y0: 318, x1: 1800, y1: 958 };       // the photograph on the page
const TW = 480, TH = 270;                                  // the original, quarter size

// the original, painted in separation colours: R = black density, G = spot density
const paintOriginal = (c: Ctx, q: number) => {
  c.setTransform(TW / W, 0, 0, TH / H, 0, 0); c.clearRect(0, 0, W, H);
  const t = q / N;
  // sky: pale at the horizon, a light grey overhead, a faint warm wash of morning low down
  const g = c.createLinearGradient(0, PH.y0, 0, 760); g.addColorStop(0, ks(0.3, 0)); g.addColorStop(0.75, ks(0.1, 0.12)); g.addColorStop(1, ks(0.06, 0.2));
  c.fillStyle = g; c.fillRect(0, 0, W, 780);
  // clouds: soft lighter streaks
  c.fillStyle = ks(0.04, 0.02, 0, 0.6); [[420, 430, 260, 26], [1180, 390, 340, 30], [1560, 520, 220, 18], [760, 560, 200, 14]].forEach(([x, y, w, h]) => { c.beginPath(); c.ellipse(x - t * 40, y, w, h, 0, 0, 6.283); c.fill(); });
  // the dunes: a far low one, then the near sand, the hill they launched from on the left
  c.fillStyle = ks(0.32, 0.06); c.beginPath(); c.moveTo(0, 720); c.bezierCurveTo(400, 690, 900, 735, 1300, 705); c.bezierCurveTo(1600, 690, 1800, 715, W, 700); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  c.fillStyle = ks(0.2, 0.1, 1); c.beginPath(); c.moveTo(0, 760); c.bezierCurveTo(500, 740, 1100, 790, W, 770); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  c.fillStyle = ks(0.42, 0.08, 2); c.beginPath(); c.moveTo(0, 640); c.bezierCurveTo(140, 600, 300, 640, 420, 760); c.lineTo(0, 790); c.fill();
  // the launching rail, the starting dolly at its end
  c.strokeStyle = ks(0.85, 0); c.lineWidth = 6; c.beginPath(); c.moveTo(260, 840); c.lineTo(980, 812); c.stroke();
  c.fillStyle = ks(0.8, 0); c.fillRect(960, 800, 26, 14);
  // the Flyer: it lifted off the rail; it climbs a little and drifts right through the shot
  const fx = 640 + t * 620, fy = 640 - t * 70 - Math.sin(q * 0.25) * 6, roll = Math.sin(q * 0.18) * 0.03;
  // its shadow on the sand first
  c.fillStyle = ks(0.55, 0, 0, 0.6); c.beginPath(); c.ellipse(fx + 40, 850 - t * 6, 300, 16, 0, 0, 6.283); c.fill();
  c.save(); c.translate(fx, fy); c.rotate(roll);
  // wings: two long pale fabric planes, ribs, the struts between them
  const wing = (y: number) => { c.fillStyle = ks(0.12, 0.04); c.fillRect(-330, y - 8, 660, 16); c.strokeStyle = ks(0.6, 0); c.lineWidth = 3; c.strokeRect(-330, y - 8, 660, 16); for (let x = -320; x <= 320; x += 40) { c.beginPath(); c.moveTo(x, y - 8); c.lineTo(x, y + 8); c.stroke(); } };
  wing(-60); wing(30);
  c.strokeStyle = ks(0.85, 0); c.lineWidth = 4; for (let x = -300; x <= 300; x += 100) { c.beginPath(); c.moveTo(x, -52); c.lineTo(x, 22); c.stroke(); }
  c.lineWidth = 1.6; for (let x = -300; x < 300; x += 100) { c.beginPath(); c.moveTo(x, -52); c.lineTo(x + 100, 22); c.moveTo(x + 100, -52); c.lineTo(x, 22); c.stroke(); }
  // the front elevator on its outriggers, the twin rudders behind, two propellers spinning to a blur
  c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -50); c.lineTo(-40 + 220, -20); c.moveTo(-40, 30); c.lineTo(180, -10); c.moveTo(40, 30); c.lineTo(-160, 20); c.stroke();
  c.fillStyle = ks(0.15, 0.04); c.fillRect(170, -34, 26, 34); c.strokeRect(170, -34, 26, 34);
  c.fillStyle = ks(0.15, 0.04); c.fillRect(-250, -50, 18, 64); c.fillRect(-222, -50, 18, 64); c.strokeRect(-250, -50, 18, 64); c.strokeRect(-222, -50, 18, 64);
  c.beginPath(); c.moveTo(-30, -20); c.lineTo(-240, -20); c.stroke();
  [-90, 70].forEach((x) => { c.fillStyle = ks(0.4, 0, 0, 0.55); c.beginPath(); c.ellipse(x - 30, -15, 6, 44, 0, 0, 6.283); c.fill(); });
  // the pilot, lying flat on the lower wing, in a dark suit and cap
  c.fillStyle = ks(0.85, 0); c.beginPath(); c.ellipse(10, 18, 46, 9, 0, 0, 6.283); c.fill(); c.beginPath(); c.arc(60, 14, 10, 0, 6.283); c.fill();
  // UFUK, standing on top of the upper wing where nobody should stand: mustard jacket (the spot),
  // white shirt, dark trousers, bald head with a tuft, a big nose, a black mustache, the tea held up
  const wave = Math.sin(q * 0.5) * 0.4;
  c.save(); c.translate(-40, -68); c.scale(1.45, 1.45);
  c.fillStyle = ks(0.82, 0); c.fillRect(-16, -44, 13, 44); c.fillRect(4, -44, 13, 44);                     // trousers
  c.fillStyle = ks(0.12, 0.95); c.beginPath(); c.moveTo(-24, -118); c.lineTo(24, -118); c.lineTo(28, -40); c.lineTo(-28, -40); c.fill();  // jacket
  c.fillStyle = ks(0.02, 0); c.fillRect(-6, -118, 12, 70);                                                        // shirt
  c.strokeStyle = ks(0.12, 0.95); c.lineWidth = 11; c.lineCap = "round";
  c.beginPath(); c.moveTo(20, -110); c.lineTo(20 + Math.cos(-1.1 + wave) * 52, -110 + Math.sin(-1.1 + wave) * 52); c.stroke();   // the waving arm
  c.beginPath(); c.moveTo(-20, -110); c.lineTo(-46, -150); c.stroke();                                           // the tea arm
  c.fillStyle = ks(0.35, 0); c.fillRect(-56, -178, 16, 26); c.fillStyle = ks(0.75, 0.55); c.fillRect(-54, -170, 12, 16); // tea glass, tea
  c.fillStyle = ks(0.18, 0.12); c.beginPath(); c.arc(0, -142, 26, 0, 6.283); c.fill();                          // head
  c.fillStyle = ks(0.32, 0.18); c.beginPath(); c.ellipse(10, -136, 9, 8, 0, 0, 6.283); c.fill();             // nose
  c.fillStyle = ks(0.95, 0); c.beginPath(); c.ellipse(-4, -124, 18, 6, 0, 0, 6.283); c.fill();                // mustache
  c.fillRect(-12, -150, 5, 6); c.fillRect(6, -150, 5, 6);                                                         // eyes
  c.strokeStyle = ks(0.95, 0); c.lineWidth = 3; c.beginPath(); c.moveTo(-4, -168); c.quadraticCurveTo(-8, -186, -20, -186); c.moveTo(2, -168); c.quadraticCurveTo(6, -190, 18, -188); c.stroke(); // tuft in the wind
  c.restore(); c.restore();
  // a second brother running alongside, holding on to nothing, coat flapping
  const rx = 700 + t * 520, run = Math.sin(q * 0.9);
  c.strokeStyle = ks(0.9, 0); c.lineWidth = 9; c.lineCap = "round";
  c.beginPath(); c.moveTo(rx, 780); c.lineTo(rx - 12 + run * 18, 830); c.moveTo(rx, 780); c.lineTo(rx + 10 - run * 18, 830); c.stroke();
  c.fillStyle = ks(0.9, 0); c.beginPath(); c.moveTo(rx - 16, 720); c.lineTo(rx + 16, 720); c.lineTo(rx + 20, 786); c.lineTo(rx - 22, 786); c.fill();
  c.beginPath(); c.arc(rx + 2, 706, 12, 0, 6.283); c.fill(); c.lineWidth = 7; c.beginPath(); c.moveTo(rx + 12, 730); c.lineTo(rx + 40, 712 - run * 10); c.stroke();
};

const toneFor = (env: Env, q: number): Tone => {
  const key = `ufukHT:tone:${q}`; let T = env.cache.get(key) as Tone | undefined; if (T) return T;
  for (const ck of [...env.cache.keys()]) if (ck.startsWith("ufukHT:tone:")) env.cache.delete(ck);
  const L = (env.cache.get("ufukHT:L") as Layer | undefined) ?? (() => { const l = env.canvas(TW, TH); env.cache.set("ufukHT:L", l); return l; })();
  paintOriginal(L.ctx, q);
  T = newTone(TW, TH, W, H);
  // film grain and the sand's ripple: the tex hook alters each sample
  over(T, L, (x, y, mat, k, s) => {
    const g = (fractal(40 + q, x, y, 0.08, 0.08, 1) - 0.5) * 0.06;
    const rip = mat === 1 || mat === 2 ? (fractal(41, x, y, 0.004, 0.05, 2) - 0.5) * 0.2 : 0;
    return [clamp(k + g + rip), s];
  });
  env.cache.set(key, T); return T;
};

const setType = (c: Ctx, q: number) => {
  c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `900 96px "DejaVu Serif", Georgia, serif`; c.fillText("The Ordinary Times", W / 2, 128);
  c.fillRect(80, 146, W - 160, 4); c.fillRect(80, 156, W - 160, 1.5);
  c.font = `600 22px "DejaVu Serif", Georgia, serif`;
  c.textAlign = "left"; c.fillText("KITTY HAWK, N.C.", 90, 184); c.textAlign = "center"; c.fillText("FRIDAY, DECEMBER 18, 1903", W / 2, 184); c.textAlign = "right"; c.fillText("ONE CENT", W - 90, 184);
  c.fillRect(80, 196, W - 160, 1.5);
  c.textAlign = "center"; c.font = `800 64px "DejaVu Serif", Georgia, serif`; c.fillText("MAN FLIES! TWELVE SECONDS IN THE AIR", W / 2, 270);
  c.font = `italic 28px "DejaVu Serif", Georgia, serif`;
  c.fillText("Unidentified passenger on upper wing “would have gone further,” witnesses report", W / 2, 302 + 4);
  // photo frame rule and caption
  c.lineWidth = 2; c.strokeStyle = INK; c.strokeRect(PH.x0 - 6, PH.y0 - 6 + 18, PH.x1 - PH.x0 + 12, PH.y1 - PH.y0 + 12 - 18);
  c.font = `italic 24px "DejaVu Serif", Georgia, serif`; c.textAlign = "left";
  c.fillText("ABOVE: The machine in flight. The gentleman with the glass of tea (top) declined to give his name, saying only: “Ben olsam…”", PH.x0, PH.y1 + 44);
  // the start of the columns below, cut off by the bottom of the frame
  c.fillStyle = "rgba(29,26,23,0.55)";
  for (let col = 0; col < 4; col++) for (let l = 0; l < 3; l++) { const x = 120 + col * 430, w = 390 - ((col * 7 + l * 13) % 5) * 22; c.fillRect(x, PH.y1 + 70 + l * 16, w, 7); }
  void q;
};

export const ufukHalftone: Film = {
  meta: { title: "Siradan Adam · newsprint · 1903", W, H, fps: 24, bpm: 120, durationFrames: N, step: STEP } as Film["meta"],
  assets: { images: {} },
  shots: [{
    id: "kittyhawk", start: 0, end: N, draw: (ctx, f, env) => {
      const q = f - (f % STEP), k = env.scale, T = toneFor(env, q);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(newsprint(env, `ufukHT:paper:${k}`).canvas, 0, 0);
      const b = { x0: PH.x0, y0: PH.y0 + 18, x1: PH.x1, y1: PH.y1 };
      const inside = (x: number, y: number) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;
      // the camera shook a little on its tripod: the whole picture jitters by a dot between cels
      const jx = Math.sin(q * 1.7) * 1.5, jy = Math.cos(q * 2.3) * 1.2;
      const sDots = screenDots(b, 6, 15, (x, y) => (inside(x, y) ? toneAt(T, T.s, x + jx, y + jy) : 0), 0.3, 0.0016);
      const kDots = screenDots(b, 6, 45, (x, y) => (inside(x, y) ? toneAt(T, T.k, x + jx, y + jy) : 0), 0.45);
      ctx.save(); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = SPOT; ctx.save(); ctx.translate(1.4, 1.8); inkDots(ctx, sDots, 11 + q); ctx.restore();
      ctx.fillStyle = INK; inkDots(ctx, kDots, 7 + q);
      ctx.globalCompositeOperation = "source-over"; setType(ctx, q); ctx.restore();
    },
  }],
};
