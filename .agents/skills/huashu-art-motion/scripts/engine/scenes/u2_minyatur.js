// SIRADAN ADAM · style sample 6: PERSIAN MINIATURE. The Silk Road, 1271: a caravan crosses a
// tapestry landscape below a cut-open caravanserai. No vanishing point: the ground stands up like a
// hanging carpet, distance is height, not size; every inch patterned; gold sky, lapis, vermilion,
// peacock teal; a text block let into the page. Ufuk rides the last camel BACKWARDS, mustard robe,
// bald head with the tuft poking out of a too-small turban, tea in hand, explaining the route.
// Recipe after 51_persian_miniature: paper -> gold/lapis borders -> text blocks -> architecture
// with tiles -> stacked ground -> trees -> moving caravan, flags, birds, water.
SCENES['u2_minyatur'] = (() => {
  const W = 1920, H = 1080, { clamp, lerp, rng } = U, P = PAINT, TAU = Math.PI * 2;
  const C = { paper: '#dcc38c', lapis: '#1f4f8f', lapis2: '#2f6fb0', red: '#b7372b', teal: '#2a8a7a', gold: '#d6a93c', rose: '#d98a7a', brick: '#c0643f', cream: '#efe0b4', green: '#6f9a4a', dgreen: '#3f6e3a', ink: '#2b2118', mus: '#d9a23a', sand: '#e3c48a', mauve: '#b58aa8', skin: '#efcfa6' };
  const poly = (pts) => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
  const fillPoly = (g, pts, col, o = {}) => { g.fillStyle = col; g.fill(poly(pts)); if (o.line !== false) { g.strokeStyle = o.line || C.ink; g.lineWidth = o.lw || 2.4; g.stroke(poly(pts)); } };
  function tiles(g, x, y, w, h, size, a, b, c2) {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = a; g.fillRect(x, y, w, h);
    for (let j = 0; j * size < h + size; j++) for (let i = 0; i * size < w + size; i++) {
      const cx = x + i * size + size / 2, cy = y + j * size + size / 2, k = (i + j) % 2;
      g.fillStyle = k ? b : c2; g.beginPath(); for (let q = 0; q < 8; q++) { const ang = q / 8 * TAU + Math.PI / 8, rr = q % 2 ? size * 0.2 : size * 0.38; g.lineTo(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr); } g.closePath(); g.fill();
    }
    g.restore();
  }
  function textBlock(g, x, y, w, h, seed) {   // calligraphy: joined strokes standing in for script, read right to left
    fillPoly(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#efe3bd', { lw: 3, line: C.gold });
    const r = rng(seed); g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = 2.4;
    for (let row = 0; row < Math.floor(h / 34); row++) { const yy = y + 28 + row * 34; let xx = x + w - 20; g.beginPath(); g.moveTo(xx, yy); while (xx > x + 24) { const st = 8 + r() * 18; xx -= st; g.quadraticCurveTo(xx + st / 2, yy - 8 - r() * 10, xx, yy + (r() - .5) * 6); if (r() < 0.12) { g.moveTo(xx - 10, yy); xx -= 10; } } g.stroke(); }
  }
  let layer;
  function build() {
    layer = P.canvas(); const g = layer.getContext('2d');
    // borders: lapis band, gold rules, dotted gold flowers
    g.fillStyle = C.lapis; g.fillRect(0, 0, W, H); g.fillStyle = C.gold; g.fillRect(22, 22, W - 44, H - 44); g.fillStyle = C.paper; g.fillRect(30, 30, W - 60, H - 60);
    g.fillStyle = C.lapis; g.fillRect(44, 44, W - 88, H - 88); g.fillStyle = C.gold; g.fillRect(52, 52, W - 104, H - 104); g.fillStyle = C.paper; g.fillRect(58, 58, W - 116, H - 116);
    g.fillStyle = 'rgba(214,169,60,.9)'; for (let x = 70; x < W - 70; x += 38) [34, H - 34].forEach(y => { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }); for (let y = 70; y < H - 70; y += 38) [34, W - 34].forEach(x => { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); });
    g.save(); g.beginPath(); g.rect(58, 58, W - 116, H - 116); g.clip();
    // the gold sky
    g.fillStyle = C.gold; g.fillRect(58, 58, W - 116, 380);
    // mountains stacked up: rounded spongy rocks in mauve, teal and sand, edged with darker lines
    const rocks = [[60, 440, 360, 'mauve'], [300, 400, 300, 'teal'], [520, 430, 340, 'sand'], [1460, 420, 320, 'mauve'], [1680, 390, 300, 'teal']];
    rocks.forEach(([x, y, w, col], i) => { const rr = rng(40 + i), pts = []; for (let k = 0; k <= 14; k++) { const u = k / 14; pts.push([x + u * w, y - Math.sin(u * Math.PI) * (160 + rr() * 60) + (rr() - 0.5) * 30]); } pts.push([x + w, 520], [x, 520]);
      fillPoly(g, pts, C[col], { lw: 3 }); g.strokeStyle = 'rgba(43,33,24,.35)'; g.lineWidth = 2; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(x + w * (0.2 + 0.12 * k), y - 40 - (k % 3) * 30, 18 + (k % 2) * 10, Math.PI, TAU); g.stroke(); } });
    // the caravanserai, cut open: brick wall, a tiled iwan arch, a dome, travellers' rooms
    fillPoly(g, [[820, 110], [1440, 110], [1440, 520], [820, 520]], C.brick, { lw: 3 });
    for (let y = 130; y < 510; y += 24) { g.strokeStyle = 'rgba(80,30,20,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(820, y); g.lineTo(1440, y); g.stroke(); for (let x = 820 + ((y / 24) % 2) * 18; x < 1440; x += 36) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 24); g.stroke(); } }
    tiles(g, 820, 110, 620, 60, 30, C.lapis, C.cream, C.teal);
    const dome = new Path2D(); dome.moveTo(1010, 110); dome.quadraticCurveTo(1010, -10, 1130, -20); dome.quadraticCurveTo(1250, -10, 1250, 110); dome.closePath(); g.fillStyle = C.teal; g.fill(dome); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(dome);
    tiles(g, 1020, 60, 220, 46, 23, C.teal, C.gold, C.lapis2);
    const arch = new Path2D(); arch.moveTo(980, 520); arch.lineTo(980, 290); arch.quadraticCurveTo(980, 200, 1130, 200); arch.quadraticCurveTo(1280, 200, 1280, 290); arch.lineTo(1280, 520); arch.closePath();
    g.fillStyle = C.gold; g.fill(arch); g.save(); g.clip(arch); tiles(g, 994, 214, 272, 306, 34, '#e7d6a6', C.lapis2, C.red); fillPoly(g, [[980, 440], [1280, 440], [1280, 520], [980, 520]], C.red, { lw: 2 });
    for (let x = 996; x < 1280; x += 34) { g.fillStyle = C.gold; g.beginPath(); g.moveTo(x, 480); g.lineTo(x + 12, 466); g.lineTo(x + 24, 480); g.lineTo(x + 12, 494); g.fill(); } g.restore(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(arch);
    [[850, 220], [1310, 220], [850, 360], [1310, 360]].forEach(([x, y]) => fillPoly(g, [[x, y + 100], [x, y + 40], [x + 20, y], [x + 80, y], [x + 100, y + 40], [x + 100, y + 100]], C.lapis, { lw: 3, line: C.gold }));
    g.restore();
    textBlock(g, 110, 96, 560, 150, 7); textBlock(g, 1490, 96, 340, 120, 9);
    // the ground: a green carpet that stands up, flowers dotted all over, a sand road across it
    g.save(); g.beginPath(); g.rect(58, 520, W - 116, H - 578); g.clip();
    g.fillStyle = C.green; g.fillRect(58, 520, W - 116, H - 578);
    const r = rng(11); for (let i = 0; i < 1500; i++) { const x = 70 + r() * (W - 140), y = 530 + r() * (H - 600), k = r(); g.fillStyle = k < 0.5 ? '#86b05a' : k < 0.8 ? '#4d7c3a' : (r() < 0.5 ? '#f0e6c8' : C.rose); g.beginPath(); g.ellipse(x, y, 3 + r() * 5, 2 + r() * 3, r(), 0, TAU); g.fill(); }
    g.fillStyle = C.sand; g.beginPath(); g.moveTo(58, 780); g.bezierCurveTo(600, 740, 1200, 820, W - 58, 770); g.lineTo(W - 58, 900); g.bezierCurveTo(1200, 940, 600, 870, 58, 910); g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke();
    for (let i = 0; i < 260; i++) { const x = 70 + r() * (W - 140), y = 800 + r() * 90; g.fillStyle = 'rgba(160,110,60,.35)'; g.beginPath(); g.arc(x, y, 2 + r() * 2, 0, TAU); g.fill(); }
    // a stream down the hill to a small tiled pool on the right
    g.strokeStyle = C.ink; g.lineWidth = 34; g.beginPath(); g.moveTo(1500, 520); g.bezierCurveTo(1560, 600, 1480, 660, 1620, 700); g.stroke(); g.strokeStyle = C.teal; g.lineWidth = 26; g.stroke();
    fillPoly(g, [[1560, 690], [1720, 690], [1760, 730], [1720, 770], [1560, 770], [1520, 730]], C.gold, { lw: 3 }); fillPoly(g, [[1572, 700], [1708, 700], [1740, 730], [1708, 760], [1572, 760], [1540, 730]], '#2c7e8a', { lw: 2, line: C.gold });
    g.restore();
    // trees: straight trunks, round leaf masses, blossom dots; one rises over the border
    const tree = (x, y, hgt, seed, bloom) => { g.fillStyle = '#7a4a2a'; g.fillRect(x - 10, y - hgt, 20, hgt); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.strokeRect(x - 10, y - hgt, 20, hgt);
      const rr = rng(seed); for (let k = 0; k < 8; k++) { const a = rr() * TAU, d = rr() * 60, cx2 = x + Math.cos(a) * d, cy2 = y - hgt - 24 + Math.sin(a) * d * 0.7; g.fillStyle = k % 2 ? C.dgreen : '#4f8a3f'; g.beginPath(); g.ellipse(cx2, cy2, 52, 40, 0, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); }
      for (let k = 0; k < 34; k++) { const a = rr() * TAU, d = rr() * 90; g.fillStyle = bloom; g.beginPath(); g.arc(x + Math.cos(a) * d, y - hgt - 24 + Math.sin(a) * d * 0.6, 5, 0, TAU); g.fill(); } };
    tree(150, 760, 200, 31, '#f4d3d0'); tree(1820, 700, 180, 32, '#f4e6a0'); tree(760, 600, 110, 33, '#f4d3d0');
  }

  // a camel walking: body, hump, long neck, four legs in a slow amble (pairs on the same side swing together)
  function camel(c, x, y, s, t, ph, col, rider) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = C.ink; c.lineWidth = 2.6;
    const a = Math.sin(t * 4 + ph), bob = Math.abs(a) * 3;
    [[-40, a], [-20, -a], [40, a], [60, -a]].forEach(([lx, sw], i) => { c.strokeStyle = C.ink; c.lineWidth = 15; c.beginPath(); c.moveTo(lx, -60); c.lineTo(lx + sw * 14, -28); c.lineTo(lx + sw * 8, 0); c.stroke(); c.strokeStyle = i % 2 ? '#a06a3a' : col; c.lineWidth = 10; c.stroke(); });
    c.fillStyle = col; c.beginPath(); c.moveTo(-70, -70 - bob); c.quadraticCurveTo(-60, -120 - bob, -10, -112 - bob); c.quadraticCurveTo(10, -160 - bob, 40, -112 - bob); c.quadraticCurveTo(80, -110 - bob, 84, -80 - bob); c.quadraticCurveTo(80, -50 - bob, 30, -52 - bob); c.lineTo(-50, -52 - bob); c.quadraticCurveTo(-78, -54 - bob, -70, -70 - bob); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(78, -96 - bob); c.quadraticCurveTo(120, -110 - bob, 118, -150 - bob); c.lineTo(140, -158 - bob); c.quadraticCurveTo(150, -146 - bob, 130, -138 - bob); c.quadraticCurveTo(126, -96 - bob, 84, -74 - bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(128, -150 - bob, 2.5, 0, TAU); c.fill();
    // saddle cloth: red with a gold border and tassels
    c.fillStyle = C.red; c.beginPath(); c.moveTo(-34, -112 - bob); c.lineTo(56, -112 - bob); c.lineTo(50, -72 - bob); c.lineTo(-28, -72 - bob); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = C.gold; c.lineWidth = 4; c.beginPath(); c.moveTo(-28, -76 - bob); c.lineTo(50, -76 - bob); c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 2.6;
    for (let k = 0; k < 6; k++) { c.fillStyle = C.gold; c.beginPath(); c.arc(-24 + k * 14, -66 - bob + Math.sin(t * 6 + k) * 2, 3.5, 0, TAU); c.fill(); }
    if (rider) rider(c, bob);
    c.restore();
  }
  // a Safavid-style rider: small head, tall turban, robe; or Ufuk, sitting backwards
  function rider(col, turban) { return (c, bob) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(-6, -112 - bob); c.quadraticCurveTo(-20, -160 - bob, 4, -186 - bob); c.lineTo(22, -186 - bob); c.quadraticCurveTo(34, -150 - bob, 26, -112 - bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = C.skin; c.beginPath(); c.arc(16, -198 - bob, 11, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = turban; c.beginPath(); c.ellipse(14, -214 - bob, 14, 9, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = C.red; c.fillRect(11, -236 - bob, 5, 16); c.strokeRect(11, -236 - bob, 5, 16);
  }; }
  function ufukRider(t) { return (c, bob) => {
    // seated backwards: he faces left, the camel faces right
    c.save(); c.translate(10, -112 - bob); c.scale(-1, 1);
    c.fillStyle = C.mus; c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(-30, -50, -14, -78); c.lineTo(18, -78); c.quadraticCurveTo(32, -40, 26, 0); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle = 'rgba(244,224,160,.85)'; for (let k = 0; k < 10; k++) { c.beginPath(); c.arc(-14 + (k % 3) * 14, -66 + Math.floor(k / 3) * 18, 3, 0, TAU); c.fill(); } c.restore();
    c.fillStyle = '#f4ecd8'; c.fillRect(-3, -78, 8, 60); c.strokeRect(-3, -78, 8, 60);
    // the tea arm, gesturing at the road behind
    const g = Math.sin(t * 5) * 0.25;
    c.save(); c.translate(10, -66); c.rotate(-0.5 + g); c.strokeStyle = C.mus; c.lineWidth = 11; c.beginPath(); c.moveTo(0, 0); c.lineTo(40, 0); c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 2.2;
    c.fillStyle = 'rgba(255,240,220,.9)'; c.beginPath(); c.moveTo(42, -16); c.lineTo(56, -16); c.lineTo(53, 4); c.lineTo(45, 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = C.red; c.fillRect(46, -10, 7, 13); c.restore();
    // head: bald, big nose, black mustache, the tuft through a small turban
    c.fillStyle = C.skin; c.beginPath(); c.arc(2, -94, 15, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(16, -92, 7, 6, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.ellipse(6, -82, 12, 3.6, 0.1, 0, TAU); c.fill(); c.beginPath(); c.arc(6, -98, 2, 0, TAU); c.fill();
    c.fillStyle = '#f4ecd8'; c.beginPath(); c.ellipse(0, -108, 13, 6, 0, 0, TAU); c.fill(); c.stroke();
    c.strokeStyle = C.ink; c.lineWidth = 2; [[-2, -114, -10, -128], [2, -114, 4, -130], [6, -114, 14, -127]].forEach(([a, b, x2, y2]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(x2 - 4, y2 + 6, x2, y2); c.stroke(); });
    c.restore();
  }; }

  return {
    draw(c, lt, t) {
      if (!layer) build();
      c.drawImage(layer, 0, 0);
      // clouds: Chinese-style scrolling ribbons drifting across the gold
      c.save(); c.beginPath(); c.rect(58, 58, W - 116, 380); c.clip();
      [[500, 140, 0], [1500, 300, 1.7], [760, 330, 3.1]].forEach(([x0, y, ph]) => { const x = x0 + ((lt * 30 + ph * 100) % 400) - 200; c.fillStyle = '#f4ecd8'; c.strokeStyle = C.lapis; c.lineWidth = 2.6;
        c.beginPath(); for (let k = 0; k < 4; k++) c.arc(x + k * 34, y + Math.sin(k + ph) * 6, 22, Math.PI, 0); c.lineTo(x + 3 * 34 + 22, y + 10); c.quadraticCurveTo(x + 50, y + 26, x - 22, y + 10); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.arc(x - 34, y + 4, 10, 0, Math.PI * 1.5); c.stroke(); });
      // birds over the mountains, flapping
      for (let i = 0; i < 4; i++) { const bx = 300 + i * 90 + lt * 60, by = 210 + Math.sin(lt * 2 + i) * 14 + i * 12, f = Math.sin(lt * 14 + i) * 8; c.strokeStyle = C.ink; c.lineWidth = 2.6; c.beginPath(); c.moveTo(bx - 14, by - f); c.quadraticCurveTo(bx - 6, by - 6, bx, by); c.quadraticCurveTo(bx + 6, by - 6, bx + 14, by - f); c.stroke(); }
      c.restore();
      // a pennant on the caravanserai
      // the caravan along the road, moving right; Ufuk on the last camel, backwards
      const base = 220 + lt * 70;
      camel(c, base + 760, 850, 0.95, lt, 0.0, '#c9965a', rider(C.lapis, '#f4ecd8'));
      camel(c, base + 470, 862, 0.95, lt, 1.3, '#b9874e', rider(C.red, C.cream));
      camel(c, base + 150, 930, 1.35, lt, 2.4, '#d3a46a', ufukRider(lt));
      // the guide on foot in front with a staff
      { const gx = base + 990, gy = 846, s = Math.sin(lt * 4); c.save(); c.translate(gx, gy); c.lineCap = 'round'; c.strokeStyle = C.ink; c.lineWidth = 2.6;
        c.fillStyle = C.teal; c.beginPath(); c.moveTo(-14, -120); c.lineTo(14, -120); c.lineTo(26 + s * 4, -10); c.lineTo(-26 + s * 4, -10); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = C.red; [[-10 + s * 8], [10 - s * 8]].forEach(([dx]) => { c.beginPath(); c.ellipse(dx, -6, 12, 5, 0, 0, TAU); c.fill(); c.stroke(); });
        c.fillStyle = C.skin; c.beginPath(); c.arc(0, -132, 11, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#f4ecd8'; c.beginPath(); c.ellipse(0, -146, 14, 9, 0, 0, TAU); c.fill(); c.stroke();
        c.strokeStyle = '#7a4a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(24, -110); c.lineTo(34 + s * 6, 0); c.stroke(); c.restore(); }
      // Ufuk's line, written into a small gold-ruled cartouche by the hand of the scribe
      if (lt > 1.6) {
        const k = clamp((lt - 1.6) / 0.5), x = base - 60, y = 500;
        c.save(); c.globalAlpha = k; fillPoly(c, [[x, y], [x + 300, y], [x + 300, y + 64], [x, y + 64]], '#efe3bd', { lw: 3, line: C.gold });
        c.fillStyle = C.ink; c.font = 'italic 32px "PlayfairDisplay-700i"'; c.textAlign = 'center'; c.fillText('Ben olsam...', x + 150, y + 43);
        c.fillStyle = C.ink; c.beginPath(); c.moveTo(x + 110, y + 64); c.lineTo(x + 140, y + 64); c.lineTo(x + 150, y + 96); c.closePath(); c.fill(); c.restore();
      }
      // the title in the lower border band
      c.save(); c.fillStyle = C.lapis; c.fillRect(700, H - 66, 520, 52); c.strokeStyle = C.gold; c.lineWidth = 3; c.strokeRect(700, H - 66, 520, 52);
      c.fillStyle = C.gold; c.font = '34px "Cinzel-700"'; c.textAlign = 'center'; c.fillText('SIRADAN ADAM · 1271', 960, H - 28); c.restore();
      // a thin multiply of paper fibre over everything
      c.save(); c.globalCompositeOperation = 'multiply'; c.drawImage(P.cached('mn_paper', W, H, (w) => { w.fillStyle = '#fff'; w.fillRect(0, 0, W, H); w.drawImage(P.grain('mng', 0.05, [120, 90, 50], 0.35), 0, 0); }), 0, 0); c.restore();
    },
  };
})();
