// sheets_ep01.js: model sheets for the cast (render with --loop=<name> --stills=0 or --sheet).
(() => {
  const paperBg = () => { boilSeed('sheetbg'); paint(rectPts(-40, -40, W + 80, H + 80), { wash: '#F3EBDC', ink: null }); };

  // Ufuk: turnaround (front, q, side, back) + held prop
  LOOPS.ufukViews = t => {
    paperBg();
    const u = 26, y = 900;
    human(260, y, u, { ...feel('neutral', t), view: 'front', boilKey: 'v1', holdR: (u, sw) => teaGlass(0, -.3 * u, u * .55, { saucer: false }) });
    human(720, y, u, { ...feel('neutral', t), view: 'q', boilKey: 'v2' });
    human(1170, y, u, { ...feel('neutral', t), view: 'side', boilKey: 'v3' });
    human(1640, y, u, { ...feel('neutral', t), view: 'back', boilKey: 'v4' });
  };
  LOOPS.ufukViews.len = 2;

  // Ufuk: expressions, close (heads and shoulders)
  const EX = ['neutral', 'smug', 'happy', 'surprised', 'scared', 'angry', 'sad', 'proud', 'ko', 'nervous', 'relieved', 'determined'];
  LOOPS.ufukFaces = t => {
    paperBg();
    EX.forEach((e, i) => {
      const col = i % 6, row = Math.floor(i / 6), x = 175 + col * 315, y = 520 + row * 520;
      human(x, y, 30, { ...feel(e, t + i * .3), boilKey: 'f' + i, aL: -.8, aR: -.8, noShadow: true });
    });
  };
  LOOPS.ufukFaces.len = 2;

  // The cast lineup: Ufuk, Riza with the teapot, the tea glass at scale
  LOOPS.cast = t => {
    paperBg();
    human(520, 930, 30, { ...feel('smug', t), view: 'q', boilKey: 'c1', aR: .9, holdR: (u) => teaGlass(0, -.2 * u, u * .55, { saucer: true }) });
    human(1180, 930, 30, { ...feel('neutral', t), style: 'riza', view: 'q', flip: true, boilKey: 'c2', aR: .6, holdR: (u) => caydanlik(0, .4 * u, u * .45) });
    boilSeed('glassbig'); teaGlass(1650, 820, 70, { saucer: true, level: .85, spoon: true });
  };
  LOOPS.cast.len = 2;
})();
