/* =========================================================
   과학 탑 새 방식 방에서 함께 쓰는 식물 그림 (jaeverse 과학 박재국)
   잎: 벚나무·감나무·단풍나무·목련·소나무·강아지풀·깻잎·난초
   window.SROOM.plants = { NAME, at(k, x, y, sc, color), zoom(k, x, y, r, color), edge }
   잎 하나는 (0,0)을 가운데로 세로 약 200 크기
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const NAME = { cherry: '벚나무', persimmon: '감나무', maple: '단풍나무', magnolia: '목련', pine: '소나무', foxtail: '강아지풀', perilla: '깻잎', orchid: '난초' };
  const TONE = { green: ['#66bb4f', '#2f7d32', '#1b5e20'], red: ['#ef6a48', '#c62f21', '#8e1c14'], orange: ['#ffad42', '#e2661b', '#9c4310'], yellow: ['#ffd95a', '#e8a21c', '#9a6a0c'], dry: ['#e0c474', '#b8903c', '#7c5f22'], dark: ['#4f9e48', '#23602a', '#123f18'] };
  const f = n => Math.round(n * 10) / 10;
  const poly = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L') + 'Z';
  let uid = 0;

  /* ---------- 넓적한 잎 (잎맥이 깃 모양) ---------- */
  // half(t): 밑동(t=0)에서 끝(t=1)까지 반너비. teeth: 톱니 수, amp: 톱니 깊이
  function broadPts(o) {
    const N = 220, side = s => {
      const out = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N; let w = o.half(t);
        if (o.teeth && t > .08 && t < .93) { const q = (t * o.teeth) % 1; w += o.amp * (q < .72 ? q / .72 : (1 - q) / .28) - o.amp * .45; }
        out.push([s * Math.max(0, w), o.base + (o.tip - o.base) * t]);
      }
      return out;
    };
    return side(1).concat(side(-1).reverse());
  }
  const bump = (t, peak, W, p = 1) => { const u = t < peak ? t / peak * .5 : .5 + (t - peak) / (1 - peak) * .5; return W * Math.pow(Math.max(0, Math.sin(Math.PI * u)), p); };
  const BROAD = {
    cherry: { base: 70, tip: -96, teeth: 17, amp: 5.5, half: t => bump(t, .45, 50, .85) * (t > .82 ? 1 - (t - .82) * 3 : 1) },
    persimmon: { base: 72, tip: -90, half: t => bump(t, .46, 60, .7) },
    magnolia: { base: 74, tip: -92, half: t => bump(t, .66, 54, .8) * (t > .93 ? 1 - (t - .93) * 8 : 1) + (t > .93 ? (1 - t) * 40 : 0) },
    perilla: { base: 64, tip: -92, teeth: 11, amp: 9, half: t => bump(t, .36, 66, .7) * (t > .84 ? 1 - (t - .84) * 3.2 : 1) },
  };
  function broad(k, col) {
    const o = BROAD[k], [c1, c2, c3] = TONE[col], g = 'pl' + (++uid), L = o.tip - o.base;
    const veins = [.14, .28, .42, .56, .7].map(t => {
      const y = o.base + L * t, t2 = Math.min(.95, t + .17), y2 = o.base + L * t2;
      return [1, -1].map(s => `M0 ${f(y)} Q ${f(s * o.half(t2) * .42)} ${f(y - 6)} ${f(s * o.half(t2) * .84)} ${f(y2 + 2)}`).join(' ');
    }).join(' ');
    return `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <path d="M0 ${o.base - 2} C 1 ${o.base + 12} -2 ${o.base + 20} -7 ${o.base + 28}" fill="none" stroke="${c3}" stroke-width="6" stroke-linecap="round"/>
      <path d="${poly(broadPts(o))}" fill="url(#${g})" stroke="${c3}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M0 ${o.base} Q 2 ${f(o.base + L * .5)} 0 ${f(o.tip + 10)} ${veins}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`;
  }

  /* ---------- 단풍나무 잎 (손바닥 모양, 톱니) ---------- */
  const MC = [0, 34];
  const LOBES = [[-128, 52], [-84, 80], [-41, 104], [0, 122], [41, 104], [84, 80], [128, 52]];
  function maplePts() {
    const P = (a, r) => [MC[0] + r * Math.sin(a * Math.PI / 180), MC[1] - r * Math.cos(a * Math.PI / 180)];
    const sin = [[-150, 16], [-106, 30], [-62, 40], [-20, 46], [20, 46], [62, 40], [106, 30], [150, 16]];
    const out = [MC.slice()];
    LOBES.forEach(([a, L], i) => {
      const s0 = P(...sin[i]), s1 = P(...sin[i + 1]), tip = P(a, L);
      const side = (from, to, sgn) => {
        const n = 36, dx = to[0] - from[0], dy = to[1] - from[1], len = Math.hypot(dx, dy) || 1;
        for (let j = 0; j <= n; j++) {
          const t = j / n, u = sgn > 0 ? t : 1 - t, belly = Math.sin(Math.PI * u) * L * .085;
          const q = (u * 5) % 1, tooth = u > .2 && u < .9 ? (q < .7 ? q / .7 : (1 - q) / .3) * 5.5 - 2 : 0;
          const off = belly + tooth;
          out.push([from[0] + dx * t + (dy / len) * off, from[1] + dy * t - (dx / len) * off]);
        }
      };
      side(s0, tip, 1); side(tip, s1, -1);
    });
    return out;
  }
  function maple(col) {
    const [c1, c2, c3] = TONE[col], g = 'pl' + (++uid);
    const veins = LOBES.map(([a, L]) => `M${MC[0]} ${MC[1]} L ${f(MC[0] + L * .86 * Math.sin(a * Math.PI / 180))} ${f(MC[1] - L * .86 * Math.cos(a * Math.PI / 180))}`).join(' ');
    return `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <path d="M0 40 C 1 62 -3 80 -10 94" fill="none" stroke="${c3}" stroke-width="5" stroke-linecap="round"/>
      <path d="${poly(maplePts())}" fill="url(#${g})" stroke="${c3}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${veins}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>`;
  }

  /* ---------- 가늘고 긴 잎 ---------- */
  function pine(col) {
    const [c1, c2] = TONE[col === 'green' ? 'dark' : col];
    const needle = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
    return `${needle('M-4 62 C -16 10 -28 -40 -36 -96', c2)}${needle('M4 62 C 10 8 24 -44 40 -94', c1)}
      <path d="M-4 58 C -16 10 -28 -40 -36 -93 M4 58 C 10 8 24 -44 39 -91" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-9 56 C -11 72 -8 88 0 94 C 8 88 11 72 9 56 C 3 60 -3 60 -9 56Z" fill="#9a6b43" stroke="#6b4527" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-8 68 Q0 73 8 68 M-7 80 Q0 85 7 80" fill="none" stroke="#6b4527" stroke-width="2"/>`;
  }
  function blade(d, veins, col) {
    const [c1, c2, c3] = TONE[col], g = 'pl' + (++uid);
    return `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <path d="${d}" fill="url(#${g})" stroke="${c3}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${veins}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  const foxtail = col => blade('M-6 96 C -18 50 -18 0 -6 -38 C 4 -70 24 -92 52 -100 C 36 -80 22 -58 16 -28 C 8 8 8 50 6 96 Z', 'M0 92 C -4 40 -4 -6 6 -40 C 14 -66 28 -84 46 -96 M-5 80 C -11 40 -11 2 -2 -34 M4 78 C 3 40 3 4 11 -30', col);
  const orchid = col => blade('M-8 96 C -22 30 -20 -40 4 -74 C 22 -100 56 -96 74 -70 C 50 -82 30 -78 18 -58 C 0 -28 2 36 8 96 Z', 'M0 92 C -8 30 -8 -30 10 -62 C 24 -86 48 -88 68 -74', col);

  const EDGE = { cherry: [46, -4], persimmon: [57, -4], maple: [34, -37], magnolia: [50, -32], perilla: [58, 10] };
  const draw = (k, col) => BROAD[k] ? broad(k, col) : k === 'maple' ? maple(col) : k === 'pine' ? pine(col) : k === 'foxtail' ? foxtail(col) : orchid(col);
  const at = (k, x, y, sc = 1, col = 'green') => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${draw(k, col)}</g>`;
  // 돋보기: (x,y)에 반지름 r 로 잎 가장자리를 크게
  function zoom(k, x, y, r, col = 'green', z = 3.2) {
    const id = 'pz' + (++uid), [px, py] = EDGE[k];
    return `<path d="M${f(x + r * .7)} ${f(y + r * .7)} l ${f(r * .42)} ${f(r * .42)}" stroke="#8a6a4a" stroke-width="${f(r * .22)}" stroke-linecap="round"/>
      <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf5"/>
      <g clip-path="url(#${id})"><g transform="translate(${x} ${y}) scale(${z}) translate(${-px} ${-py})">${draw(k, col)}</g></g>
      <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3b82a6" stroke-width="7"/>`;
  }
  window.SROOM.plants = { NAME, at, zoom, edge: EDGE };
})();
