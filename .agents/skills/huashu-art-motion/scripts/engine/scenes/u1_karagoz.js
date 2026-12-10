// SIRADAN ADAM · style sample 5: KARAGÖZ SHADOW THEATRE. Istanbul, 1453: the night the ships went
// over the hill. Translucent dyed-leather pieces pressed to a white muslin screen lit by an oil
// lamp behind it; every piece carved through with tiny holes so the light comes through, each one
// held on a single rod at a right angle to the screen (a dark blurred dot where it touches).
// Ufuk is a jointed leather figure in profile: head, torso, the tea arm on a rivet, jerky at 10 fps.
// Pipeline (34_shadowpuppet): screen glow -> each piece on its own layer: fill, carve out
// (destination-out), leather rim, outline -> multiply onto the screen with an offset soft shadow.
SCENES['u1_karagoz'] = (() => {
  const W = 1920, H = 1080, { clamp, lerp } = U, P = PAINT, K = P.carve;
  const RED = '#b8352a', GRN = '#2f7d4c', AMB = '#d89a2e', MUS = '#d6a136', BLU = '#2c5a8a', EDGE = '#3a160a', LEA = '#c98a48', PUR = '#6a3a7a';
  const step = (t, fps = 10) => U.stepTime(t, fps);
  const piece = (g, path, col, carve, edge = 5) => P.piece(g, path, col, carve, { edge, line: EDGE });
  const stamp = (c, layer, dx = 7, dy = 5) => P.stamp(c, layer, { dx, dy });
  const sm = (pts) => RIG.smooth(pts);
  const poly = (pts) => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); return p; };
  const rodDot = (c, x, y) => { c.save(); c.globalCompositeOperation = 'multiply'; c.filter = 'blur(3px)'; c.fillStyle = 'rgba(50,25,10,.75)'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.restore(); };

  // the screen (ayna): warm lamp glow, weave, a dark vignette toward the edges
  function screen(c, t) {
    const ft = step(t, 15), fl = 0.5 * P.noise(ft * 3, 1) + 0.3 * P.noise(ft * 9, 4);
    const cx = 960 + fl * 24, cy = 520 + P.noise(ft * 2, 7) * 16;
    const g = c.createRadialGradient(cx, cy, 40, cx, cy + 40, 1100);
    g.addColorStop(0, '#fff6dc'); g.addColorStop(0.4, '#f4dcaa'); g.addColorStop(0.75, '#d6a462'); g.addColorStop(1, '#8a5424');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.globalCompositeOperation = 'multiply'; c.drawImage(P.cached('kg_weave', W, H, (w) => {
      w.fillStyle = '#fff'; w.fillRect(0, 0, W, H); w.strokeStyle = 'rgba(120,90,50,.07)'; w.lineWidth = 1;
      for (let x = 0; x < W; x += 3) { w.beginPath(); w.moveTo(x, 0); w.lineTo(x, H); w.stroke(); } for (let y = 0; y < H; y += 3) { w.beginPath(); w.moveTo(0, y); w.lineTo(W, y); w.stroke(); }
    }), 0, 0); c.restore();
    return fl;
  }

  // the göstermelik: the city across the water, domes, towers and the sea walls; a cypress and a
  // tulip-tree in front; the hill of Galata the ships climb. One cached layer.
  const city = () => P.cached('kg_city', W, H, (g) => {
    // the water of the Golden Horn: a long blue piece carved with wave lines
    piece(g, poly([[60, 830], [1860, 830], [1860, 880], [60, 880]]), BLU, (q) => { for (let x = 80; x < 1840; x += 46) K.lines(q, [[[x, 848], [x + 14, 842], [x + 28, 848]]], 3); K.dots(q, 80, 868, 1840, 876, 18, 2.4); }, 3);
    // the far shore: walls with crenellations, towers, domes of churches and a palace
    const wall = new Path2D(); wall.moveTo(980, 830); wall.lineTo(980, 700);
    for (let x = 980; x < 1840; x += 28) { wall.lineTo(x, 690); wall.lineTo(x + 14, 690); wall.lineTo(x + 14, 700); wall.lineTo(x + 28, 700); }
    wall.lineTo(1840, 830); wall.closePath();
    piece(g, wall, LEA, (q) => { K.lattice(q, 990, 712, 1830, 820, 30, 9); }, 4);
    [[1040, 600], [1320, 610], [1610, 590], [1800, 620]].forEach(([x, y]) => piece(g, poly([[x - 26, 830], [x - 26, y + 20], [x - 34, y + 10], [x, y - 30], [x + 34, y + 10], [x + 26, y + 20], [x + 26, 830]]), RED, (q) => { K.dots(q, x - 20, y + 20, x + 20, 820, 16, 3); q.fillRect(x - 6, y + 24, 12, 22); }, 4));
    // the great dome with its half-domes and buttresses (a church in 1453)
    const dome = new Path2D(); dome.moveTo(1340, 700); dome.lineTo(1360, 600); dome.quadraticCurveTo(1450, 470, 1540, 600); dome.lineTo(1560, 700); dome.closePath();
    piece(g, dome, PUR, (q) => { K.flowers(q, 1370, 560, 1530, 690, 40, 5); for (let a = 0; a < 8; a++) q.fillRect(1368 + a * 22, 606, 8, 14); }, 5);
    piece(g, sm([[1290, 700], [1310, 640], [1360, 620], [1360, 700]]), PUR, (q) => K.dots(q, 1300, 640, 1360, 700, 14, 3), 3);
    piece(g, sm([[1540, 700], [1540, 620], [1590, 640], [1610, 700]]), PUR, (q) => K.dots(q, 1540, 640, 1600, 700, 14, 3), 3);
    piece(g, poly([[1444, 538], [1456, 538], [1452, 500], [1448, 500]]), AMB, null, 2);
    [[1150, 660, 50], [1700, 650, 44]].forEach(([x, y, r]) => { const d = new Path2D(); d.moveTo(x - r, 700); d.lineTo(x - r, y); d.quadraticCurveTo(x, y - r * 1.6, x + r, y); d.lineTo(x + r, 700); d.closePath(); piece(g, d, GRN, (q) => K.clouds(q, x - r, y - r, x + r, 700, 26), 4); });
    // the hill on the near shore, the slipway of greased logs laid up it
    const hill = new Path2D(); hill.moveTo(60, 830); hill.bezierCurveTo(260, 820, 420, 560, 700, 540); hill.bezierCurveTo(840, 530, 930, 700, 1000, 830); hill.closePath();
    piece(g, hill, GRN, (q) => { K.clouds(q, 160, 600, 960, 820, 44); }, 6);
    for (let i = 0; i < 12; i++) { const u = i / 11, x = lerp(110, 960, u), y = (u < 0.55 ? lerp(822, 556, (u / 0.55) ** 0.8) : lerp(556, 812, ((u - 0.55) / 0.45) ** 1.4)); piece(g, (() => { const p = new Path2D(); p.ellipse(x, y - 4, 10, 7, 0, 0, 7); return p; })(), AMB, (q) => { q.beginPath(); q.arc(x, y - 4, 3, 0, 7); q.fill(); }, 2); }
    // a cypress on the far left
    piece(g, sm([[130, 820], [110, 600], [140, 380], [170, 600], [150, 820]]), GRN, (q) => K.lines(q, [[[140, 420], [130, 480]], [[142, 480], [128, 560]], [[144, 560], [128, 660]], [[146, 640], [134, 760]]], 4), 4);
  });

  const hillY = (x) => { const u = clamp((x - 110) / 850); return u < 0.55 ? lerp(822, 556, (u / 0.55) ** 0.8) : lerp(556, 812, ((u - 0.55) / 0.45) ** 1.4); };

  // the galley, hauled over the hill on its logs: hull, oars shipped, lateen sail, a pennant
  function ship(c, t) {
    const ts = step(t), L = P.scratch('kgShip'), g = L.getContext('2d'); g.reset();
    const x = 160 + ts * 95, y = hillY(x + 140) - 6, ang = clamp(Math.atan2(hillY(x + 190) - hillY(x + 90), 100), -0.32, 0.32);
    g.save(); g.translate(x + 140, y); g.rotate(ang + 0.02 * Math.sin(ts * 7)); g.translate(-140, 0);
    const hull = sm([[-20, -70], [310, -70], [360, -110], [330, -40], [260, 0], [30, 0], [-30, -40]]);
    piece(g, hull, RED, (q) => { K.flowers(q, 20, -62, 290, -10, 38, 5); for (let i = 0; i < 9; i++) q.fillRect(30 + i * 28, -56, 8, 8); }, 5);
    g.strokeStyle = EDGE; g.lineWidth = 4; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(50 + i * 34, -44); g.lineTo(40 + i * 34, -4); g.stroke(); }
    piece(g, poly([[150, -70], [158, -70], [158, -330], [150, -330]]), LEA, null, 2);
    const sail = sm([[154, -330], [300, -120], [170, -110], [60, -140]]);
    piece(g, sail, '#e8cf9a', (q) => { K.lines(q, [[[154, -300], [140, -130]], [[180, -260], [200, -120]], [[210, -220], [250, -120]]], 3); K.dots(q, 80, -150, 280, -120, 16, 3); }, 4);
    piece(g, poly([[158, -330], [230, -318 + 8 * Math.sin(ts * 12)], [158, -304]]), GRN, null, 2);
    g.restore();
    stamp(c, L, 6, 4); rodDot(c, x + 150, y - 60);
  }

  // UFUK as a Karagöz figure: walks in from the right, stops, turns his head to the audience,
  // lifts his tea. Pieces: legs (one piece, swapped every other step), torso (mustard jacket,
  // carved with tulips), the head (bald, a tuft, a huge nose, a long black mustache, one big eye
  // in profile), the tea arm on a rivet at the shoulder.
  function ufuk(c, t, lt) {
    const ts = step(t), L = P.scratch('kgUfuk'), g = L.getContext('2d'); g.reset();
    const walk = clamp(ts / 2.6), x = lerp(1700, 1240, 1 - (1 - walk) ** 2), hop = walk < 1 ? Math.abs(Math.sin(ts * 9)) * 14 : 0, y = 840 - hop;
    const lean = walk < 1 ? -0.08 : 0.04 * Math.sin(ts * 4);
    g.save(); g.translate(x, y); g.scale(-1, 1);
    // legs: baggy şalvar trousers in blue, pointed red slippers
    const sw = walk < 1 && Math.floor(ts * 4.5) % 2 ? 1 : -1;
    piece(g, sm([[-44, -200], [44, -200], [54, -60], [30 * sw + 20, -10], [-10, -40], [-30 * sw - 20, -10], [-54, -60]]), BLU, (q) => K.dots(q, -40, -190, 40, -70, 16, 3), 4);
    piece(g, poly([[30 * sw - 10, -20], [30 * sw + 56, -14], [30 * sw + 66, -24], [30 * sw + 40, 2], [30 * sw - 10, 4]]), RED, null, 3);
    piece(g, poly([[-30 * sw - 40, -20], [-30 * sw + 26, -14], [-30 * sw + 36, -24], [-30 * sw + 10, 2], [-30 * sw - 40, 4]]), RED, null, 3);
    // torso on the waist rivet
    g.save(); g.translate(0, -190); g.rotate(lean);
    piece(g, sm([[-54, 0], [-60, -150], [-20, -200], [40, -196], [62, -130], [56, 0]]), MUS, (q) => { K.flowers(q, -50, -180, 50, -20, 42, 6); q.fillRect(-6, -190, 14, 180); }, 6);
    g.strokeStyle = EDGE; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-6, -190); g.lineTo(-6, -10); g.moveTo(8, -190); g.lineTo(8, -10); g.stroke();
    // head on the neck rivet: turns a little when he talks
    const talk = lt > 2.8, nod = talk ? 0.06 * Math.sin(ts * 14) : 0;
    g.save(); g.translate(6, -196); g.rotate(nod);
    const head = sm([[-48, -10], [-60, -70], [-40, -128], [10, -140], [46, -110], [58, -70], [96, -60], [100, -40], [62, -30], [50, 0]]);
    piece(g, head, '#efd2a8', (q) => { q.beginPath(); q.ellipse(10, -80, 26, 22, 0, 0, 7); q.fill(); K.dots(q, -40, -120, 20, -40, 14, 2.6); }, 5);
    g.strokeStyle = EDGE; g.lineWidth = 2.4; g.beginPath(); g.ellipse(10, -80, 26, 22, 0, 0, 7); g.stroke();
    g.fillStyle = EDGE; g.beginPath(); g.arc(22, -80, 8, 0, 7); g.fill();                          // the big eye
    g.beginPath(); g.moveTo(-14, -112); g.quadraticCurveTo(10, -124, 40, -108); g.lineWidth = 6; g.stroke();   // brow
    piece(g, sm([[34, -34], [96, -30], [118, -12], [80, -18], [40, -18]]), '#1d0f08', null, 2);         // the mustache, swept out
    g.lineWidth = 3; [[-8, -138, -30, -176], [4, -140, 6, -184], [16, -138, 34, -176]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c2 - 8, d + 18, c2, d); g.stroke(); }); // the tuft
    g.restore();
    // the tea arm: upper arm and forearm one piece on the shoulder rivet, the glass tied to the hand
    const lift = talk ? -0.28 - 0.1 * Math.sin(ts * 6) : -0.3 + (walk < 1 ? 0.3 * Math.sin(ts * 9) : 0);
    g.save(); g.translate(20, -170); g.rotate(lift);
    piece(g, sm([[-14, -10], [120, -14], [130, 8], [-8, 16]]), MUS, (q) => K.dots(q, 0, -6, 110, 10, 14, 2.6), 4);
    piece(g, (() => { const p = new Path2D(); p.ellipse(138, 0, 16, 13, 0, 0, 7); return p; })(), '#efd2a8', null, 3);
    piece(g, poly([[128, -14], [150, -14], [146, -36], [152, -58], [126, -58], [132, -36]]), '#c43a26', (q) => q.fillRect(130, -56, 18, 6), 2);
    g.restore();
    g.restore(); g.restore();
    stamp(c, L, 8, 5);
    rodDot(c, x + 4, y - 300);
    return { x, y };
  }

  return {
    draw(c, lt, t) {
      screen(c, t);
      stamp(c, city(), 6, 4);
      ship(c, t);
      const u = ufuk(c, t, lt);
      // his line, carved into a small leather banner that drops in on a rod
      if (lt > 2.8) {
        const d = clamp((lt - 2.8) / 0.4), L = P.scratch('kgBan'), g = L.getContext('2d'); g.reset();
        const bx = u.x - 360, by = 120 + (1 - d) * -200;
        piece(g, poly([[bx, by], [bx + 420, by], [bx + 440, by + 50], [bx + 420, by + 100], [bx, by + 100], [bx - 20, by + 50]]), '#e8cf9a', (q) => K.dots(q, bx + 10, by + 10, bx + 410, by + 20, 14, 2.6), 4);
        g.fillStyle = EDGE; g.font = '46px "Cinzel-700"'; g.textAlign = 'center'; g.fillText('BEN OLSAM...', bx + 210, by + 66);
        stamp(c, L, 6, 4); rodDot(c, bx + 210, by + 50);
      }
      // the screen's frame: wood, with an inscription band at the bottom
      c.drawImage(P.cached('kg_frame', W, H, (g) => {
        g.fillStyle = '#2a140a'; g.beginPath(); g.rect(0, 0, W, H); g.rect(40, 34, W - 80, H - 150); g.fill('evenodd');
        g.strokeStyle = '#a8742e'; g.lineWidth = 3; g.strokeRect(46, 40, W - 92, H - 162);
        const vg = g.createRadialGradient(960, 500, 450, 960, 520, 1100); vg.addColorStop(0, 'rgba(40,15,0,0)'); vg.addColorStop(1, 'rgba(40,15,0,.5)'); g.fillStyle = vg; g.fillRect(40, 34, W - 80, H - 150);
        g.fillStyle = '#c9963e'; g.font = '50px "Cinzel-700"'; g.textAlign = 'center'; g.fillText('SIRADAN ADAM', W / 2, H - 52);
        g.font = '28px "Cinzel-400"'; g.fillStyle = '#a8742e'; g.fillText('1453', 300, H - 56); g.fillText('KARAGOZ PERDESI', W - 330, H - 56);
        g.strokeStyle = '#a8742e'; g.lineWidth = 2; g.beginPath(); g.moveTo(460, H - 68); g.lineTo(700, H - 68); g.moveTo(1220, H - 68); g.lineTo(1460, H - 68); g.stroke();
      }), 0, 0);
    },
  };
})();
