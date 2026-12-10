// SIRADAN ADAM · style sample 3: PIXEL ART. 1969, the Sea of Tranquility. Ufuk got there first: he
// bounces in low gravity across the regolith in a spacesuit with his mustard jacket over it, tea
// glass in hand, past the lander. A 320x180 grid of 16 palette colours, blown up 6x, no smoothing;
// animated at 12 fps (on twos), stars twinkling on their own clocks, footprints staying behind.
import type { Film } from "./core";
import { PixelDraft, blit } from "./pixelArtKit";

const G = 320, H = 180, N = 120;
const PAL = [
  "#0b0d1a", "#1b2240", "#f2f0e6", "#b9b5ab", "#8a867e", "#5a5752", "#36343a", "#3d6fd1",
  "#4fa35a", "#e8eef5", "#f0c8a0", "#3a2418", "#d9a23a", "#c0392b", "#e8c050", "#a87a28",
];
const K = 0, NAVY = 1, WHITE = 2, L1 = 3, L2 = 4, L3 = 5, L4 = 6, BLUE = 7, GREEN = 8, CLOUD = 9, SKIN = 10, BROWN = 11, MUST = 12, RED = 13, GOLD = 14, FOIL = 15;

// a 3x5 pixel font, only the letters the card needs
const FONT: Record<string, string> = {
  S: "111100111001111", I: "111010010010111", R: "110101110101101", A: "010101111101101", D: "110101101101110",
  N: "110101101101101", M: "101111111101101", "1": "010110010010111", "9": "111101111001111", "6": "111100111101111", " ": "000000000000000", B: "110101110101110", E: "111100110100111", O: "111101101101111", L: "100100100100111",
};
const text = (d: PixelDraft, s: string, x: number, y: number, c: number, sh?: number) => {
  [...s].forEach((ch, i) => { const g = FONT[ch]; for (let k = 0; k < 15; k++) if (g[k] === "1") { if (sh !== undefined) d.px(x + i * 4 + (k % 3) + 1, y + ((k / 3) | 0) + 1, sh); d.px(x + i * 4 + (k % 3), y + ((k / 3) | 0), c); } });
};
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const groundY = (x: number) => Math.round(122 + Math.sin(x * 0.03) * 2 + Math.sin(x * 0.011 + 1) * 3);
const disc = (d: PixelDraft, cx: number, cy: number, r: number, c: number | ((x: number, y: number) => number)) => {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r) d.px(x, y, typeof c === "number" ? c : c(x, y));
};
const ellipse = (d: PixelDraft, cx: number, cy: number, rx: number, ry: number, c: number) => {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) d.px(x, y, c);
};

const HOP = 30, X0 = 150, VX = 0.42;
const ufukAt = (f: number) => { const ph = (f % HOP) / HOP; return { x: X0 + f * VX, lift: Math.sin(Math.PI * ph) * 13, ph }; };

const paint = (f: number) => {
  const d = new PixelDraft(G, H, K);
  // sky: a faint navy band above the horizon, dithered into black
  for (let y = 80; y < 125; y++) for (let x = 0; x < G; x++) if (PixelDraft.dith(x, y, Math.min(4, Math.floor((y - 80) / 9)))) d.px(x, y, NAVY);
  // stars, each twinkling on its own clock
  for (let i = 0; i < 90; i++) { const x = Math.floor(hash(i) * G), y = Math.floor(hash(i + 400) * 112), tw = Math.sin(f * 0.35 + i * 1.7) > 0.6; d.px(x, y, tw ? WHITE : hash(i + 800) > 0.5 ? L2 : L3); if (tw && hash(i + 900) > 0.8) { d.px(x + 1, y, L3); d.px(x - 1, y, L3); d.px(x, y + 1, L3); d.px(x, y - 1, L3); } }
  // the Earth, half lit, its clouds drifting
  const EX = 262, EY = 34, ER = 15;
  disc(d, EX, EY, ER, (x, y) => {
    const u = (x - EX) / ER, v = (y - EY) / ER, lit = u * 0.8 - v * 0.3 > -0.25;
    if (!lit) return NAVY;
    const lon = Math.atan2(u, Math.sqrt(Math.max(0, 1 - u * u - v * v))) + f * 0.012;
    const land = Math.sin(lon * 3 + v * 4) + Math.sin(v * 7 - lon * 2) > 0.7, cloud = Math.sin(lon * 5 + v * 11 + f * 0.02) > 0.82;
    return cloud ? CLOUD : land ? GREEN : BLUE;
  });
  // the ground: three tones of regolith with dithered transitions, craters, rocks
  for (let x = 0; x < G; x++) { const gy = groundY(x); for (let y = gy; y < H; y++) { const k = y - gy; d.px(x, y, k < 3 ? L1 : k < 26 ? (PixelDraft.dith(x, y, Math.min(4, (k - 3) >> 2)) ? L2 : L1) : PixelDraft.dith(x, y, Math.min(4, (k - 26) >> 3)) ? L3 : L2); } }
  const crater = (cx: number, cy: number, rx: number) => { ellipse(d, cx, cy, rx, rx * 0.3, L3); ellipse(d, cx + 1, cy + 0.5, rx - 2, rx * 0.3 - 1, L4); ellipse(d, cx + rx * 0.35, cy + 0.6, rx * 0.5, rx * 0.12, L2); for (let x = -rx; x <= rx; x++) d.px(cx + x, Math.round(cy - rx * 0.3 * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2))) - 1, WHITE); };
  crater(36, 150, 18); crater(240, 140, 12); crater(292, 166, 22); crater(130, 168, 9); crater(196, 132, 5);
  [[20, 128], [118, 131], [210, 126], [305, 129], [176, 158]].forEach(([x, y], i) => { ellipse(d, x, y, 3 + (i % 2), 2, L3); d.px(x - 1, y - 1, L1); d.px(x + 3, y + 2, L4); });
  // far ridge on the horizon
  for (let x = 0; x < G; x++) { const r = Math.round(4 + Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13) * 1.5); for (let y = groundY(x) - r; y < groundY(x); y++) d.px(x, y, y === groundY(x) - r ? L1 : L2); }
  // the lander: gold-foil descent stage on four legs, a grey ascent stage, a window, an antenna
  const LX = 58, LY = groundY(80) - 1;
  [[-26, 0], [24, 0]].forEach(([dx]) => { d.line(LX + 22 + dx * 0.4, LY - 22, LX + 22 + dx, LY - 2, L1); ellipse(d, LX + 22 + dx, LY - 1, 4, 1.5, L1); });
  d.rect(LX + 6, LY - 34, 32, 14, FOIL); for (let y = 0; y < 14; y++) for (let x = 0; x < 32; x++) if ((x * 3 + y * 5 + Math.floor(hash(x * 31 + y) * 4)) % 7 === 0) d.px(LX + 6 + x, LY - 34 + y, GOLD);
  d.rect(LX + 6, LY - 34, 32, 1, GOLD); d.rect(LX + 6, LY - 21, 32, 1, BROWN);
  d.rect(LX + 18, LY - 24, 8, 4, L3); d.line(LX + 22, LY - 20, LX + 22, LY - 12, L1); d.rect(LX + 17, LY - 12, 10, 1, L1); // the ladder porch
  for (let i = 0; i < 5; i++) d.rect(LX + 20, LY - 11 + i * 2, 4, 1, L2);
  const asc: [number, number][] = [[LX + 8, LY - 34], [LX + 12, LY - 50], [LX + 30, LY - 52], [LX + 38, LY - 42], [LX + 36, LY - 34]];
  PixelDraft.cover(asc, G, H).forEach((i) => d.px(i % G, (i / G) | 0, L1));
  PixelDraft.cover([[LX + 30, LY - 52], [LX + 38, LY - 42], [LX + 36, LY - 34], [LX + 31, LY - 34]], G, H).forEach((i) => d.px(i % G, (i / G) | 0, L2));
  d.rect(LX + 14, LY - 46, 6, 5, K); d.px(LX + 15, LY - 45, BLUE); d.line(LX + 16, LY - 52, LX + 12, LY - 60, L3); ellipse(d, LX + 11, LY - 61, 3, 1.4, WHITE);
  // a flag of no nation in particular, with a stiff wire on top; Ufuk's tea saucer leans on its pole
  const FX = 118, FY = groundY(118);
  d.line(FX, FY, FX, FY - 30, L1); d.line(FX, FY - 30, FX + 16, FY - 30, L1);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 15; x++) d.px(FX + 1 + x, FY - 29 + y, (y >> 1) % 2 ? WHITE : RED);
  // footprints of every hop already landed: two dark pixels each, a little offset per foot
  const u = ufukAt(f), hopsDone = Math.floor(f / HOP);
  for (let h = 0; h <= hopsDone; h++) { const x = Math.round(X0 + h * HOP * VX), y = groundY(x) + 1; d.px(x - 2, y, L4); d.px(x - 1, y, L4); d.px(x + 2, y + 1, L4); d.px(x + 3, y + 1, L4); }
  // shadow on the ground, shrinking as he rises
  const bx = Math.round(u.x), gy = groundY(bx);
  ellipse(d, bx + 1, gy + 1, Math.max(3, 8 - u.lift * 0.35), 1.2, L4);
  // dust puff right after a landing
  if (u.ph < 0.25 && f > 2) { const s = u.ph / 0.25; for (let i = 0; i < 8; i++) { const a = Math.PI + (i / 7) * Math.PI, r = 3 + s * 9; d.px(bx + Math.round(Math.cos(a) * r * 1.4), gy + Math.round(Math.sin(a) * r * 0.35) - 1, s < 0.6 ? L1 : L2); } }
  // UFUK. feet at (bx, gy - lift). White suit, mustard jacket over it, a bubble helmet, his face inside
  const fy = Math.round(gy - u.lift), legSwing = u.lift > 3 ? 1 : 0;
  d.rect(bx - 5, fy - 8, 4, 8 - legSwing, L3); d.rect(bx + 1, fy - 8 + legSwing, 4, 8 - legSwing, WHITE); // legs
  d.rect(bx - 6, fy - 2 + 0, 5, 2, L4); d.rect(bx + 1, fy - 2 + legSwing, 5, 2, L4);                 // boots
  d.rect(bx - 7, fy - 21, 14, 13, MUST); d.rect(bx - 7, fy - 9, 14, 1, FOIL);                          // the mustard jacket
  d.rect(bx - 2, fy - 21, 4, 11, WHITE); d.px(bx, fy - 17, RED); d.px(bx, fy - 14, RED);              // suit front, buttons
  d.rect(bx - 10, fy - 25, 8, 6, L3); d.rect(bx - 10, fy - 25, 8, 1, WHITE);                          // life-support pack peeking out
  // right arm raised high with the tea glass, swinging a little with each hop
  const lift = Math.round(Math.sin((f / HOP) * Math.PI * 2) * 1.5);
  d.rect(bx + 7, fy - 30 + lift, 3, 11 - lift, MUST); d.rect(bx + 7, fy - 32 + lift, 3, 2, WHITE);
  d.rect(bx + 6, fy - 39 + lift, 5, 7, L3); d.rect(bx + 7, fy - 37 + lift, 3, 4, RED); d.rect(bx + 7, fy - 39 + lift, 3, 1, WHITE); // tea glass, tea in it
  // the tea floats out of the glass in low gravity: a few red droplets drifting up
  for (let i = 0; i < 4; i++) { const t = ((f * 0.03 + i * 0.25) % 1); d.px(bx + 8 + Math.round(Math.sin(t * 6 + i) * 2), fy - 41 + lift - Math.round(t * 14), t < 0.7 ? RED : FOIL); }
  // left arm, waving at the camera
  const w = (f >> 2) % 2;
  d.rect(bx - 10, fy - 20, 3, 8, MUST); d.rect(bx - 12 - w, fy - 23, 3, 3, WHITE);
  // helmet: a bubble, the face inside: skin, big nose, black mustache, the tuft pressed against the glass
  const hx = bx, hy = fy - 30;
  disc(d, hx, hy, 9.5, L2); disc(d, hx, hy, 8.5, (x, y) => (x - hx + (y - hy) < -7 ? L3 : NAVY));
  disc(d, hx, hy + 1, 7.2, SKIN);
  d.rect(hx - 3, hy - 1, 2, 2, K); d.rect(hx + 2, hy - 1, 2, 2, K); d.px(hx - 3, hy - 1, WHITE); d.px(hx + 2, hy - 1, WHITE); // eyes
  d.line(hx + 1, hy - 1, hx + 2, hy + 1, FOIL); d.rect(hx - 1, hy + 2, 4, 1, FOIL); d.px(hx - 1, hy + 1, FOIL); // nose with a shade
  d.rect(hx - 4, hy + 3, 9, 2, K); d.px(hx - 5, hy + 4, K); d.px(hx + 5, hy + 4, K); d.px(hx - 5, hy + 5, K); d.px(hx + 5, hy + 5, K); // the mustache
  d.rect(hx - 2, hy + 6, 4, 1, RED);                                                                // the grin
  d.px(hx - 1, hy - 6, K); d.px(hx, hy - 7, K); d.px(hx + 1, hy - 7, K); d.px(hx + 2, hy - 6, K); d.px(hx - 2, hy - 7, K); // tuft
  d.px(hx - 6, hy - 5, WHITE); d.px(hx - 5, hy - 6, WHITE); d.px(hx - 4, hy - 7, CLOUD);               // glare on the bubble
  d.rect(hx - 6, hy + 8, 12, 2, L3);                                                                  // neck ring
  // a speech bubble from the hero's catchphrase, as a game would print it
  if (f >= 54) {
    const t = "BEN OLSAM", bxx = Math.min(G - 52, bx - 6), byy = hy - 34, nch = Math.min(t.length, Math.floor((f - 54) / 2));
    d.rect(bxx, byy, 44, 11, WHITE); d.rect(bxx + 1, byy + 11, 42, 1, L3); d.rect(bxx + 8, byy + 11, 3, 2, WHITE); d.px(bxx + 9, byy + 13, WHITE);
    text(d, t.slice(0, nch), bxx + 4, byy + 3, K);
  }
  // the card: a title and a year, in the pixel font with a drop shadow
  text(d, "SIRADAN ADAM", 8, 166, MUST, BROWN); text(d, "1969", 8, 8, WHITE, L3);
  return d.buf;
};

export const ufukPixel: Film = {
  meta: { title: "Siradan Adam · pixel · 1969", W: 1920, H: 1080, fps: 24, bpm: 120, durationFrames: N, step: 2 } as Film["meta"],
  assets: { images: {} },
  shots: [{
    id: "tranquility", start: 0, end: N, draw: (ctx, f, env) => {
      const q = f - (f % 2);
      blit(ctx, paint(q), G, H, PAL, Math.round(env.W * env.scale), Math.round(env.H * env.scale), PAL[0]);
    },
  }],
};
