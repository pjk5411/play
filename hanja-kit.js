/* =========================================================
   한자 이야기 — 그림 조각 모음 (6급Ⅱ·6급에서 함께 씀)
   ========================================================= */
(function () {
  'use strict';
  const A = window.HJART; if (!A || !A.person) return;
  const { P, G_, rod, shadow, leaf, head, stand, kneel, C, sky, ground, sun, moon, flame, drop, person, kid, roof, bird, E, L } = A;
  const W = '#8a5a30', WD = '#7a4c24', SK = '#f6cfa6', SD = '#c4875c', GR = '#4c9a35', INK = '#3a2314';
  const R = (x, y, w, h, f, s = '', sw = 7, r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}/>`;
  const night = () => sky('url(#gNight)');
  const base = () => shadow(512, 930, 420);
  const BLUE = { robe: '#3a86ff', dark: '#1f5bc0' }, GREEN = { robe: '#8a9a4a', dark: '#66742f' }, NAVY = { robe: '#4a7bb7', dark: '#34598a' }, PINK = { robe: '#c8517a', dark: '#9c3a5c' };
  const mom = (x, y, s, f) => person(x, y, s, PINK, f);
  const dad = (x, y, s, f) => person(x, y, s, NAVY, f);
  const grandpa = (x, y, s, f) => person(x, y, s, { robe: '#7a8799', dark: '#566274', long: true, hair: '#e9e9ee' }, f);
  const arrow = (x1, y1, x2, y2, c = '#e8590c', w = 30) => { const a = Math.atan2(y2 - y1, x2 - x1), k = w * 2.2, p = d => `${Math.round(x2 - Math.cos(a + d) * k)} ${Math.round(y2 - Math.sin(a + d) * k)}`; return L(`M${x1} ${y1}L${x2} ${y2}M${p(.55)}L${x2} ${y2}L${p(-.55)}`, c, w); };
  const hills = () => sky() + P('M30 660C190 500 330 540 450 660C590 490 800 490 994 660L994 924C994 963 963 994 924 994L100 994C61 994 30 963 30 924Z', 'url(#gHill)', '#3f7f2c', 8);
  const sprout = (x, y, s) => G_(x, y, s, L('M0 0V-110', GR, 20) + leaf(-2, -100, 1.3, -150) + leaf(2, -104, 1.3, -30));
  const bloom = (x, y, s) => G_(x, y, s, A.flower());
  const fish = (x, y, s) => G_(x, y, s, A.fish());
  const tree = (x, y, s, top = 'url(#gLeaf)') => G_(x, y, s, L('M0 0C-6 -90 4 -170 0 -240M0 -130L-70 -200M0 -170L70 -230', W, 38) + [[0, -300, 120], [-105, -235, 90], [105, -255, 90], [-45, -360, 80], [60, -355, 80]].map(([a, b, r]) => C(a, b, r, top)).join(''));
  const house = (x, y, s, f = '#f3e2bd') => G_(x, y, s, R(-150, -200, 300, 200, f, '#9a7436') + P('M-190 -190L0 -340L190 -190Z', '#56616e', '#333c46', 9) + R(-40, -110, 80, 110, W, '#5e3a1a'));
  const gate = () => L('M190 80V940M834 80V940', WD, 50) + R(210, 110, 230, 420, 'url(#gWood)', WD, 9) + R(584, 110, 230, 420, 'url(#gWood)', WD, 9);
  const mouth = (x, y, s = 1) => G_(x, y, s, E(0, 0, 150, 105, '#f08a7a', '#a3483c', 11) + E(0, 12, 102, 62, '#8c2b2b') + P('M-80 -30C-40 -52 40 -52 80 -30L68 -8C30 -22 -30 -22 -68 -8Z', '#fff'));
  const sound = (x, y, s = 1, c = '#8b5cf6') => G_(x, y, s, L('M0 -60q40 60 0 120M60 -100q70 100 0 200M120 -140q100 140 0 280', c, 22));
  const eye = (x, y, s = 1) => G_(x, y, s, P('M-200 0C-90 -140 90 -140 200 0C90 140 -90 140 -200 0Z', '#fffdf6', INK, 16) + C(0, 0, 84, '#6d4a2c') + C(0, 0, 40, '#1d1108') + C(-24, -24, 18, '#fff') + L('M-190 -110C-90 -200 90 -200 190 -110', INK, 20));
  const ear = (x, y, s = 1) => G_(x, y, s, P('M-10 -170C90 -180 130 -90 110 -10C96 50 40 70 40 120C40 190 -60 200 -80 130C-90 90 -60 80 -70 50C-130 -40 -110 -160 -10 -170Z', SK, SD, 11) + L('M-40 -90C20 -130 80 -80 60 -20C45 20 0 20 0 60M-20 -40q40 10 20 50', SD, 13));
  const heart = (x, y, s) => G_(x, y, s, P('M0 -90C60 -190 250 -150 230 10C210 150 60 220 0 270C-60 220 -210 150 -230 10C-250 -150 -60 -190 0 -90Z', '#f08a7a', '#a3483c', 14));
  const paper = (x, y, w, h) => R(x, y, w, h, '#fffdf6', W, 10);
  const lines = (x, y, w, n, gap = 90, c = '#9a8a6a') => L(Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${w}`).join(''), c, 20);
  const book = (x, y, s) => G_(x, y, s, P('M0 -120C-70 -160 -170 -160 -230 -125V130C-170 100 -70 100 0 140C70 100 170 100 230 130V-125C170 -160 70 -160 0 -120Z', '#fffdf6', W, 10) + L('M0 -120V140M-190 -60C-140 -80 -80 -76 -40 -56M-190 0C-140 -20 -80 -16 -40 4M40 -56C80 -76 140 -80 190 -60M40 4C80 -16 140 -20 190 0', '#9a8a6a', 9));
  const brush = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${R(-20, -300, 40, 240, '#c9955f', WD, 7, 12) + R(-28, -76, 56, 40, '#56616e', '#333c46', 6, 8) + P('M-28 -36C-44 20 -10 60 0 100C10 60 44 20 28 -36Z', INK)}</g>`;
  const clock = (x, y, r) => C(x, y, r, '#fff', '#3a86ff', r * .13) + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => C(x + Math.sin(a * Math.PI / 180) * r * .76, y - Math.cos(a * Math.PI / 180) * r * .76, r * .035, '#2b2d42')).join('') + L(`M${x} ${y}V${y - r * .6}M${x} ${y}L${x + r * .4} ${y + r * .15}`, '#2b2d42', r * .07) + C(x, y, r * .07, '#e8590c');
  const bowl = (x, y, s, f = '#5b8fd6', d = '#2c5080') => G_(x, y, s, E(0, -30, 150, 44, '#dff1ff', d, 8) + P('M-170 -30C-160 90 -90 130 0 130C90 130 160 90 170 -30C110 20 -110 20 -170 -30Z', f, d, 9));
  const pot = (x, y, s) => G_(x, y, s, P('M-130 -40C-130 70 -80 110 0 110C80 110 130 70 130 -40Z', '#a9713d', WD, 9) + E(0, -44, 138, 34, '#d9a86c', WD, 8));
  const ball = (x, y, r, c = '#e2445c') => C(x, y, r, c, '#8a2030', 7) + L(`M${x - r * .6} ${y - r * .25}Q${x} ${y - r * .75} ${x + r * .5} ${y - r * .4}`, '#fff', r * .16);
  const jade = (x, y, s, f = '#7fd1b9') => G_(x, y, s, C(0, 0, 110, f, '#2a8a72', 11) + C(0, 0, 36, '#fff', '#2a8a72', 9) + L('M-76 -30q20 -50 70 -62', '#fff', 16));
  const spark = (x, y, r, f = '#ffd43b') => P('M' + Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 4, q = i % 2 ? r * .34 : r; return `${Math.round(x + Math.cos(a) * q)} ${Math.round(y + Math.sin(a) * q)}`; }).join('L') + 'Z', f, '#e8a020', 5);
  const cloud = (x, y, s, f = '#c9d3e6') => G_(x, y, s, P('M-200 50C-260 40 -250 -60 -170 -60C-160 -140 -40 -160 10 -100C60 -160 190 -130 180 -40C260 -40 260 60 180 60H-190Z', f, '#7f8aa6', 9));
  const flag = (x, y, s, f = '#e2445c') => G_(x, y, s, L('M0 0V-420', W, 26) + P('M10 -420C90 -450 140 -380 230 -400V-270C150 -250 90 -320 10 -290Z', f, '#9c1f33', 9));
  const steam = (x, y, s = 1, c = '#9fc8ee') => G_(x, y, s, L('M-90 0C-130 -60 -50 -90 -90 -160M0 20C-40 -50 40 -90 0 -180M90 0C50 -60 130 -90 90 -160', c, 24));
  const waves = (y = 520) => P(`M30 ${y}C200 ${y - 60} 330 ${y + 60} 520 ${y}C700 ${y - 60} 850 ${y + 60} 994 ${y}L994 924C994 963 963 994 924 994L100 994C61 994 30 963 30 924Z`, 'url(#gWater)') + L(`M150 ${y + 110}q50 -36 100 0t100 0M600 ${y + 170}q50 -36 100 0t100 0`, '#fff', 14);
  const footprint = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-40 -20C-50 -90 40 -100 50 -30C58 20 30 50 34 100C36 150 -36 154 -40 100C-42 60 -32 30 -40 -20Z', '#8a5730')}${[-32, -8, 16, 38].map((v, i) => C(v, -100 + i * 6, 15 - i, '#8a5730')).join('')}</g>`;
  const rice = (x, y) => [[-80, 10], [0, -20], [80, 10], [-40, 50], [44, 50]].map(([a, b]) => E(x + a, y + b, 26, 40, '#fffdf2', '#c9bd8f', 6)).join('');
  window.HJKIT = { P, G_, rod, shadow, leaf, head, stand, kneel, C, sky, ground, sun, moon, flame, drop, person, kid, roof, bird, E, L,
    W, WD, SK, SD, GR, INK, R, night, base, BLUE, GREEN, NAVY, PINK, mom, dad, grandpa, arrow, hills, sprout, bloom, fish, tree, house, gate, mouth, sound, eye, ear, heart, paper, lines, book, brush, clock, bowl, pot, ball, jade, spark, cloud, flag, steam, waves, footprint, rice,
    palm: (...a) => A.palm(...a), hand: (...a) => A.hand(...a) };
})();
