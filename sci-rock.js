/* =========================================================
   과학 탑 5학년 1학기 「지층과 화석」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-1 지도서(2022 개정) 1단원(116~179쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 지질 시대와 습곡·단층이 생기는 까닭은 지도서대로 다루지 않음.
   s5111 [6과01-01] 지층의 특징 (2차시)
   s5112 [6과01-01] 지층이 만들어지는 과정 (3~4차시)
   s5113 [6과01-02] 퇴적암 (5~6차시)
   s5114 [6과01-03] 화석이 만들어지는 과정 (7~8차시)
   s5115 [6과01-03] 화석으로 알 수 있는 것 (9~11차시)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0;
  const nid = () => 'rk' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const desk = (y = 440) => `<path d="M0 ${y} H800 V500 H0Z" fill="#d8b98f"/><path d="M0 ${y} H800" stroke="#a9855a" stroke-width="6"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 34) => chip(400, 484, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${day()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (((Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1 + 1) % 1) * m;
  const arrow = (x1, y1, x2, y2, c = '#e8590c', w = 12) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, hx = x2 - ux * w * 1.8, hy = y2 - uy * w * 1.8; return `<path d="M${f(x1)} ${f(y1)} L${f(hx)} ${f(hy)}" stroke="${c}" stroke-width="${w}" ${RJ}/><path d="M${f(x2)} ${f(y2)} L${f(hx - uy * w * 1.3)} ${f(hy + ux * w * 1.3)} L${f(hx + uy * w * 1.3)} ${f(hy - ux * w * 1.3)}Z" fill="${c}" stroke="${c}" stroke-width="4" ${RJ}/>`; };
  const sun = (x, y, r = 40) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fcc419"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${-r - 13} v-18" transform="rotate(${i * 45})" stroke="#f59f00" stroke-width="8" ${RJ}/>`).join('')}</g>`;
  const dots = (n, x, y, w, h, r0, r1, col, seed = 0) => Array.from({ length: n }, (_, i) => `<circle cx="${f(x + rnd(i * 2 + seed, w))}" cy="${f(y + rnd(i * 2 + 1 + seed, h))}" r="${f(r0 + rnd(i + seed * 3 + 5, r1 - r0))}" fill="${col}"/>`).join('');

  /* ---------- 지층 절벽 ---------- */
  const LAYERS = [[52, '#d8b48c', '#b98f66'], [30, '#8f7162', '#6f5448'], [68, '#e8c97a', '#c9a452'], [34, '#a9908a', '#866d68'], [58, '#cda27c', '#a97d57'], [24, '#75564a', '#573d33'], [120, '#e3c7a0', '#bf9f74']];
  const CLIFF = 'M44 118 C110 96 170 108 236 92 C320 80 388 104 470 88 C560 76 640 104 700 92 C730 96 748 108 756 118 L770 440 H30Z';
  // kind: flat / fold / fault
  function strata(kind, hi = -1) {
    const off = x => kind === 'fold' ? 40 * Math.sin((x - 90) / 92) : 0;
    const band = (k, dy, x0, x1) => {
      let top = 100; for (let i = 0; i < k; i++) top += LAYERS[i][0];
      const h = LAYERS[k][0], xs = []; for (let x = x0; x <= x1; x += 20) xs.push(x); if (xs[xs.length - 1] < x1) xs.push(x1);
      const up = xs.map(x => `${x} ${f(k === 0 ? -20 : top + off(x) + dy)}`), dn = xs.slice().reverse().map(x => `${x} ${f(k === LAYERS.length - 1 ? 560 : top + h + off(x) + dy)}`);
      const d = `M${up.join(' L')} L${dn.join(' L')}Z`;
      const speck = Array.from({ length: Math.round(h * (x1 - x0) / 900) }, (_, i) => { const x = x0 + rnd(i * 3 + k * 97, x1 - x0); return `<ellipse cx="${f(x)}" cy="${f(top + 5 + rnd(i * 5 + k * 41, Math.max(4, h - 10)) + off(x) + dy)}" rx="${f(2.5 + rnd(i + k, 3.5))}" ry="${f(2 + rnd(i * 2 + k, 2))}" fill="${LAYERS[k][2]}"/>`; }).join('');
      return `<path d="${d}" fill="${LAYERS[k][1]}" stroke="#5b4034" stroke-width="3" ${RJ}/>${speck}${hi === k ? `<path d="${d}" fill="none" stroke="#e8590c" stroke-width="8" ${RJ}/>` : ''}`;
    };
    const cid = nid(), all = (dy, x0, x1) => LAYERS.map((_, k) => band(k, dy, x0, x1)).join('');
    let inner;
    if (kind === 'fault') {
      const a = nid(), b = nid();
      inner = `<clipPath id="${a}"><path d="M0 0 H450 L352 500 H0Z"/></clipPath><clipPath id="${b}"><path d="M450 0 H800 V500 H352Z"/></clipPath><g clip-path="url(#${a})">${all(0, 30, 460)}</g><g clip-path="url(#${b})">${all(48, 340, 780)}</g><path d="M432 92 L364 440" stroke="#2f1f18" stroke-width="7" ${RJ}/>`;
    } else inner = all(0, 30, 780);
    return `<clipPath id="${cid}"><path d="${CLIFF}"/></clipPath><g clip-path="url(#${cid})">${inner}</g><path d="${CLIFF}" fill="none" stroke="#5b4034" stroke-width="5" ${RJ}/><path d="M44 118 C110 96 170 108 236 92 C320 80 388 104 470 88 C560 76 640 104 700 92 C730 96 748 108 756 118" fill="none" stroke="#5a9e4b" stroke-width="14" ${RJ}/>${[110, 250, 610, 690].map((x, i) => `<g transform="translate(${x} ${[100, 88, 88, 92][i]})"><path d="M0 0 v-18" stroke="#7a5230" stroke-width="6"/><circle cy="-30" r="18" fill="#4c9a44"/><circle cx="-12" cy="-20" r="12" fill="#5aab4f"/><circle cx="12" cy="-22" r="12" fill="#5aab4f"/></g>`).join('')}`;
  }
  const sea = `<path d="M0 440 q50 -12 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#69a7d6"/><path d="M40 466 q25 -8 50 0 M250 476 q25 -8 50 0 M520 464 q25 -8 50 0 M690 478 q25 -8 50 0" fill="none" stroke="#fff" stroke-width="4" ${RJ}/>`;
  const cliffScene = (kind, extra = '', hi = -1) => svg(`${day('#e5f4ff')}${strata(kind, hi)}${sea}${extra}`, '층이 있는 바닷가 절벽');
  const loupe = (x, y, r = 56) => `<g ${RJ}><path d="M${x + r * .7} ${y + r * .7} l48 48" stroke="#495057" stroke-width="20"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".18" stroke="#343a40" stroke-width="10"/><path d="M${x - r * .6} ${y - r * .2} q10 -${r * .4} ${r * .5} -${r * .45}" fill="none" stroke="#fff" stroke-width="7"/></g>`;
  // 줄무늬 없는 바위산(한 덩어리 암석)
  const boulder = () => svg(`${day('#e5f4ff')}<path d="M80 440 C90 320 130 250 160 170 C178 120 214 118 232 176 C246 206 258 196 270 150 C288 86 330 80 352 140 C366 184 384 186 396 140 C414 70 468 66 488 138 C500 182 516 190 532 150 C552 100 592 104 608 160 C634 250 708 300 724 440Z" fill="#cfc8bd" stroke="#6f675c" stroke-width="7" ${RJ}/><path d="M196 190 L180 300 L196 388 M320 130 L334 260 L306 420 M438 120 L430 210 L458 330 M566 140 L578 250 L622 420 M392 260 L380 380" fill="none" stroke="#8b8275" stroke-width="5" ${RJ}/>${dots(150, 180, 250, 450, 180, 2, 4, '#9a9184', 7)}<path d="M0 440 H800 V500 H0Z" fill="#8fbf72"/>`, '층 없이 한 덩어리로 된 바위산');

  /* =========================================================
     s5111 지층의 특징 [6과01-01]
     ========================================================= */
  if (has('s5111')) {
    function look(k, p) {
      const t = ease(seg(p, .1, .8)), end = p >= .9;
      let extra = '';
      if (p > 0 && !end) extra = loupe(lerp(180, 420, t), lerp(160, 340, t));
      if (end) {
        if (k === 'flat') extra = done_('층마다 두께와 색깔이 달라요', 36);
        if (k === 'fold') extra = done_('휘어져 있어도 층이 나뉘어 있어요', 36);
        if (k === 'fault') extra = `${done_('어긋났지만 층의 색 순서는 같아요', 36)}${arrow(196, 268, 300, 268, '#e8590c', 9)}${arrow(640, 316, 536, 316, '#e8590c', 9)}`;
      }
      return cliffScene(k, extra, end ? 2 : -1);
    }
    const hookArt = () => cliffScene('flat');
    const FIRST = ['누가 색칠해서 생겼어요', '여러 층이 쌓여서 생겼어요', '원래 한 덩어리 바위라서요', '아직 잘 모르겠어요'];
    const LW = ['줄무늬를 보니까', '층이 따로 쌓였을 것 같아서', '바위는 다 비슷하니까', G];
    const LOOK = [
      { k: 'flat', btn: '🔍 가 절벽', q: '가까이에서 보면 층마다 <em>두께와 색깔</em>은?', picks: [['S', '모두 같아요'], ['D', '서로 달라요']], whys: LW, go: '🔍 가까이 보기', ans: ['D'], ms: 3600, play: p => look('flat', p), result: { name: '수평인 지층', what: '두께·색깔이 다른 층', note: '층이 거의 반듯하게 누워 있어요' } },
      { k: 'fold', btn: '🔍 나 절벽', q: '<em>구불구불한</em> 이 절벽도 층으로 나뉘어 있을까?', picks: [['Y', '층이 나뉘어 있어요'], ['N', '층이 없어요']], whys: LW, go: '🔍 가까이 보기', ans: ['Y'], ms: 3600, play: p => look('fold', p), result: { name: '휘어진 지층', what: '층이 구부러져 있어요', note: '휘어도 층과 줄무늬가 있어요' } },
      { k: 'fault', btn: '🔍 다 절벽', q: '가운데 <em>금</em>의 왼쪽과 오른쪽, 층의 색 순서는?', picks: [['S', '같은 순서예요'], ['D', '전혀 달라요']], whys: LW, go: '🔍 가까이 보기', ans: ['S'], ms: 3600, play: p => look('fault', p), result: { name: '끊어진 지층', what: '층이 끊겨 어긋나 있어요', note: '양쪽의 색 순서가 같아요' } },
    ];
    const card = i => i === 0 ? cliffScene('flat') : i === 1 ? look('flat', 1) : i === 2 ? cliffScene('flat', chip(400, 482, '가로로 줄줄이 줄무늬', 36)) : svg(`${day('#e5f4ff')}${[['flat', 0], ['fold', 1], ['fault', 2]].map(([k, i2]) => `<g transform="translate(${8 + i2 * 264} 130) scale(.33)"><rect width="800" height="500" rx="28" fill="#cfe9ff"/>${strata(k)}${sea}</g>`).join('')}${chip(140, 350, '수평', 36)}${chip(404, 350, '휘어진', 36)}${chip(668, 350, '끊어진', 36)}`, '수평인 지층, 휘어진 지층, 끊어진 지층');
    const Q_MYTH = [
      { q: '친구가 말해요. “지층은 모두 <em>반듯하게 누워</em> 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['나 절벽과 다 절벽을 떠올려요.'], why: '맞아요! <em>휘어지거나 끊어진</em> 지층도 있어요.', art: s => s ? cliffScene('fold') : talk('“지층은 모두', '반듯해.”') },
      { q: '친구가 말해요. “이렇게 <em>한 덩어리</em>로 된 바위산도 지층이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['층과 줄무늬가 보이나요?'], why: '맞아요! 여러 <em>층으로 쌓인 것</em>이 보이지 않으면 지층이 아니에요.', art: () => boulder() },
    ];
    const Q_PRAC = [
      { q: '<em>지층</em>의 특징으로 알맞은 것은?', opts: ['층마다 두께와 색깔이 달라요', '층이 하나뿐이에요', '모든 층의 두께가 똑같아요'], ans: '층마다 두께와 색깔이 달라요', hints: ['가까이 본 절벽을 떠올려요.'], why: '맞아요! 그래서 <em>줄무늬</em>가 보여요.', art: s => s ? look('flat', 1) : hookArt() },
      { q: '이 절벽은 어떤 지층일까요?', opts: ['휘어진 지층', '끊어진 지층', '수평인 지층'], ans: '휘어진 지층', hints: ['층의 모양이 구불구불해요.'], why: '맞아요! 층이 <em>휘어져</em> 있어요.', art: () => cliffScene('fold') },
      { q: '이 절벽은 어떤 지층일까요?', opts: ['끊어진 지층', '휘어진 지층', '수평인 지층'], ans: '끊어진 지층', hints: ['가운데 금 양쪽의 층이 어떻게 되었나요?'], why: '맞아요! 층이 <em>끊어져</em> 어긋나 있어요.', art: () => cliffScene('fault') },
    ];
    window.SROOM.add({
      id: 's5111', labStep: 2, reviewLabel: '🔍 절벽 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 바닷가 절벽에 <em>줄무늬</em>가 있어요. 책을 쌓아 놓은 것 같아요!`, sub: '가까이 가서 살펴볼까요?' }),
        S_.first({ art: hookArt, q: '절벽의 <em>줄무늬</em>는 왜 생겼을까?', opts: FIRST }),
        S_.trials({ key: 'look', cols: 'c3', head: '<em>세 절벽</em>을 돋보기로 살펴봐요.', art: k => cliffScene(k || 'flat'), thumb: k => thumbOf(look(k, 1)), cases: LOOK, after: conclude('지층은 두께와 색깔이 다른 여러 층이에요. 그래서 줄무늬가 보여요. 모양은 수평, 휘어진 것, 끊어진 것처럼 여러 가지예요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['이렇게 <em>층층이 쌓여</em> 층을 이룬 것을 <em>지층</em>이라고 해요.', '지층은 층마다 <em>두께</em>와 <em>색깔</em>이 달라요.', '그래서 지층에는 <em>줄무늬</em>가 보여요.', '지층은 <em>수평</em>인 것, <em>휘어진</em> 것, <em>끊어진</em> 것처럼 모양이 여러 가지예요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>지층</em>은 어떻게 생겼는지 특징을 말해 봐요.', wonders: ['지층은 어떻게 만들어질까?', '우리 동네에도 지층이 있을까?', '휘어진 지층은 왜 생겼을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 지층의 특징을 찾았어요!`,
      qNames: { m0: '지층의 모양', m1: '한 덩어리 바위', p0: '지층의 특징', p1: '휘어진 지층', p2: '끊어진 지층' },
      preds: predsOf([['look', LOOK]]),
      talk: ['시루떡이나 샌드위치를 잘라 옆면을 같이 볼까? 지층과 닮은 점, 다른 점은?', '“길을 가다 줄무늬가 있는 바위를 본 적 있어?”'],
      limits: ['절벽 그림은 층이 잘 보이게 단순하게 그렸어요. 실제 지층은 색 차이가 흐린 곳도 많아요.', '끊어진 지층의 어긋난 크기는 보기 쉽게 정한 거예요.'],
    });
  }

  /* =========================================================
     s5112 지층이 만들어지는 과정 [6과01-01]
     ========================================================= */
  const SED = { G: { n: '자갈', col: '#b7b2a8', edge: '#7d776c' }, S: { n: '모래', col: '#edcf82', edge: '#c9a452' }, M: { n: '진흙', col: '#96745f', edge: '#6e503f' } };
  // 퇴적물 한 층: (x0~x1, y~y+h)
  const sedFill = (k, pts, x0, y, w, h, seed = 0) => {
    const id = nid();
    const tex = k === 'G' ? Array.from({ length: Math.round(w * h / 420) }, (_, i) => `<ellipse cx="${f(x0 + rnd(i * 2 + seed, w))}" cy="${f(y + 6 + rnd(i * 2 + 1 + seed, h - 10))}" rx="${f(8 + rnd(i + seed, 6))}" ry="${f(6 + rnd(i * 3 + seed, 4))}" fill="#d6d1c7" stroke="#7d776c" stroke-width="2"/>`).join('') : k === 'S' ? dots(Math.round(w * h / 130), x0, y, w, h, 2, 3.5, SED.S.edge, seed) : dots(Math.round(w * h / 420), x0, y, w, h, 1, 2, SED.M.edge, seed);
    return `<clipPath id="${id}"><path d="${pts}"/></clipPath><path d="${pts}" fill="${SED[k].col}" stroke="${SED[k].edge}" stroke-width="3" ${RJ}/><g clip-path="url(#${id})">${tex}</g>`;
  };
  const beakerMini = (cx, y, k) => `<g ${RJ}>${sedFill(k, `M${cx - 34} ${y + 30} H${cx + 34} V${y + 66} Q${cx + 34} ${y + 76} ${cx + 24} ${y + 76} H${cx - 24} Q${cx - 34} ${y + 76} ${cx - 34} ${y + 66}Z`, cx - 34, y + 30, 68, 46, 3)}<path d="M${cx - 40} ${y} Q${cx - 34} ${y + 2} ${cx - 34} ${y + 10} V${y + 66} Q${cx - 34} ${y + 76} ${cx - 24} ${y + 76} H${cx + 24} Q${cx + 34} ${y + 76} ${cx + 34} ${y + 66} V${y}" fill="none" stroke="#4a8cb8" stroke-width="4"/></g>`;
  const slopeX = y => 70 + (y - 190) * 1.04; // 경사면의 x
  // order: ['G','S','M'] 흘려 보낸 순서. n: 쌓인 층 수(소수면 쌓이는 중)
  function tank(order, n, opt = {}) {
    const water = `<path d="M${f(slopeX(246))} 246 H724 V440 H${f(slopeX(440))}Z" fill="#cdeaff" fill-opacity=".85"/><path d="M${f(slopeX(246))} 246 H724" stroke="#4a9fd8" stroke-width="5"/>`;
    const layers = order.map((k, i) => {
      const t = clamp(n - i); if (t <= 0) return '';
      const yb = 440 - i * 44, yt = yb - 44 * Math.min(1, t * 1.6), x1 = lerp(slopeX(yb) + 70, 722, ease(t));
      return sedFill(k, `M${f(slopeX(yb))} ${yb} L${f(slopeX(yt))} ${f(yt)} H${f(x1)} ${t < 1 ? `Q${f(x1 + 26)} ${f(yt + 6)} ${f(x1 + 34)} ${yb}` : `V${yb}`}Z`, slopeX(yt), yt, 724 - slopeX(yt), yb - yt, i * 50);
    }).join('');
    const cur = n < order.length && n > 0 ? Math.floor(n) : -1;
    const flow = cur >= 0 ? Array.from({ length: 22 }, (_, j) => { const u = ((n - cur) * 5 + j / 22) % 1, y = lerp(186, 420 - cur * 44, u), x = slopeX(y) + 16 + rnd(j, 18); const k = order[cur]; return k === 'G' ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="7" fill="${SED.G.col}" stroke="${SED.G.edge}" stroke-width="2"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${k === 'S' ? 5 : 4}" fill="${SED[k].col}" stroke="${SED[k].edge}" stroke-width="1.5"/>`; }).join('') : '';
    const stream = opt.water ? `<path d="M${f(slopeX(180) + 8)} 180 L${f(slopeX(244) + 10)} 244" stroke="#4dabf7" stroke-width="12" opacity=".75" ${RJ}/>` : '';
    return `<path d="M${f(slopeX(178))} 178 L${f(slopeX(440))} 440 H74Z" fill="#c9975f" stroke="#8a5f34" stroke-width="5" ${RJ}/>${water}${layers}${stream}${flow}<path d="M70 150 V440 Q70 446 78 446 H722 Q730 446 730 440 V150" fill="none" stroke="#4a8cb8" stroke-width="7" ${RJ}/>`;
  }
  if (has('s5112')) {
    const ORD = { a: ['G', 'S', 'M'], b: ['M', 'G', 'S'] };
    const bks = ord => ord.map((k, i) => `${beakerMini(360 + i * 140, 34, k)}${chip(360 + i * 140, 142, `${'①②③'[i]} ${SED[k].n}`, 30)}${i < 2 ? arrow(410 + i * 140, 76, 448 + i * 140, 76, '#868e96', 7) : ''}`).join('');
    function pour(k, p) {
      const o = ORD[k], n = seg(p, .08, .92) * 3, end = p >= 1;
      return svg(`${day()}${desk(446)}${tank(o, n, { water: p > 0 && !end })}${bks(o)}${end ? o.map((s, i) => chip(660, 427 - i * 44, SED[s].n, 30)).join('') + done_('먼저 보낸 것이 아래에 쌓였어요') : ''}`, `${o.map(s => SED[s].n).join(', ')} 순서로 흘려 보낸 수조`);
    }
    const hookArt = () => svg(`${day()}${desk(446)}${tank(['G', 'S', 'M'], 0, { water: true })}${['G', 'S', 'M'].map((k, i) => beakerMini(360 + i * 140, 40, k) + chip(360 + i * 140, 150, SED[k].n, 32)).join('')}`, '경사면이 있는 수조와 자갈, 모래, 진흙이 든 비커');
    const FIRST = ['먼저 흘려 보낸 것', '나중에 흘려 보낸 것', '가장 무거운 것', '아직 잘 모르겠어요'];
    const PW = ['먼저 들어간 것이 밑에 깔려서', '무거운 것이 가라앉아서', '물이 섞어 버려서', G];
    const PICK = [['G', '자갈'], ['S', '모래'], ['M', '진흙']];
    const POUR = [
      { k: 'a', btn: '① 자갈 → 모래 → 진흙', q: '<em>자갈 → 모래 → 진흙</em> 순서로 흘려 보내면, 맨 <em>아래층</em>은?', picks: PICK, whys: PW, go: '💧 흘려 보내기', ans: ['G'], ms: 6000, play: p => pour('a', p), result: { name: '자갈 → 모래 → 진흙', what: '맨 아래는 자갈', note: '아래부터 자갈, 모래, 진흙' } },
      { k: 'b', btn: '② 진흙 → 자갈 → 모래', q: '이번엔 <em>진흙 → 자갈 → 모래</em>! 맨 <em>아래층</em>은?', picks: PICK, whys: PW, go: '💧 흘려 보내기', ans: ['M'], ms: 6000, play: p => pour('b', p), result: { name: '진흙 → 자갈 → 모래', what: '맨 아래는 진흙', note: '무거운 자갈이 아니라 먼저 보낸 진흙' } },
    ];
    // 실제 자연에서 지층이 만들어지는 네 장면
    const real = i => {
      if (i === 3) return cliffScene('flat', chip(400, 482, '땅 위로 드러나 깎인 뒤', 36));
      const bed = 440, rows = i === 0 ? ['G'] : i === 1 ? ['G', 'M', 'S', 'M'] : ['G', 'M', 'S', 'M', 'G', 'S', 'M'];
      const h = i === 0 ? 46 : i === 1 ? 36 : 28;
      const lay = rows.map((k, j) => sedFill(k, `M150 ${bed - j * h} V${bed - (j + 1) * h} Q450 ${bed - (j + 1) * h - 10} 800 ${bed - (j + 1) * h} V${bed - j * h}Z`, 150, bed - (j + 1) * h - 10, 650, h + 10, j * 31)).join('');
      return svg(`${day('#e5f4ff')}<path d="M150 ${i === 2 ? 200 : 210} H800 V440 H150Z" fill="#a9d8f5"/>${lay}<path d="M0 150 C70 170 120 190 150 212 V500 H0Z" fill="#8fbf72" stroke="#5a8a46" stroke-width="5"/><path d="M0 170 C60 180 110 196 166 214" fill="none" stroke="#4dabf7" stroke-width="16" ${RJ}/><path d="M150 440 H800 V500 H150Z" fill="#8d7b68"/>${i === 0 ? dots(36, 160, 224, 200, 120, 3, 7, '#8a6a45', 3) + arrow(176, 190, 300, 270, '#1c7ed6', 9) + chip(520, 90, '흐르는 물이 날라 와 쌓여요', 38) : ''}${i === 1 ? [320, 480, 640].map(x => arrow(x, 214, x, 280)).join('') + chip(470, 90, '위에 더 쌓이며 아래를 눌러요', 38) : ''}${i === 2 ? chip(470, 90, '아주 오랜 시간 되풀이', 40) + `<g transform="translate(700 160)"><circle r="42" fill="#fff" stroke="#495057" stroke-width="7"/><path d="M0 0 V-28 M0 0 H20" stroke="#495057" stroke-width="7" ${RJ}/></g>` : ''}`, ['흐르는 물이 퇴적물을 날라 와 쌓임', '계속 쌓이며 아래가 눌림', '오랜 시간 뒤 단단한 지층'][i]);
    };
    const abc = () => svg(`${day('#e5f4ff')}${strata('flat')}${sea}${[['가', 126], ['나', 236], ['다', 356]].map(([t, y]) => `<circle cx="400" cy="${y}" r="30" fill="#fff" stroke="#1d3b57" stroke-width="5"/>${chip(400, y + 13, t, 36)}`).join('')}`, '지층의 위, 가운데, 아래에 가, 나, 다 표시');
    const books = () => svg(`${day()}${desk(440)}${[[140, 56, '#4dabf7'], [120, 30, '#ff8787'], [150, 44, '#ffd43b'], [130, 26, '#69db7c'], [144, 50, '#b197fc']].reduce((a, [w, h, c]) => { a.y -= h; a.s += `<rect x="${230 - w}" y="${a.y}" width="${w * 2}" height="${h}" rx="6" fill="${c}" stroke="#495057" stroke-width="4"/><rect x="${230 - w + 12}" y="${a.y + 6}" width="${w * 2 - 24}" height="${h - 12}" fill="#fff" opacity=".55"/>`; return a; }, { y: 440, s: '' }).s}<g transform="translate(430 110) scale(.44)">${strata('flat')}</g>${chip(230, 190, '책 쌓기', 38)}${chip(606, 370, '실제 지층', 38)}`, '책을 쌓은 모형과 실제 지층');
    const Q_MYTH = [
      { q: '친구가 말해요. “지층은 <em>하루 만에</em> 뚝딱 만들어져.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['쌓이고 눌리는 일이 얼마나 되풀이될까요?'], why: '맞아요! <em>아주 오랜 시간</em> 쌓이고 눌려야 해요.', art: s => s ? real(2) : talk('“지층은 하루면', '다 만들어져.”') },
      { q: '친구가 말해요. “맨 <em>위층</em>이 가장 먼저 쌓인 거야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['수조에서 먼저 보낸 것은 어디에 있었나요?'], why: '맞아요! <em>아래층</em>이 먼저 쌓였어요.', art: s => s ? pour('a', 1) : talk('“위층이 가장', '먼저 쌓였어.”') },
    ];
    const Q_PRAC = [
      { q: '지층의 <em>가, 나, 다</em> 가운데 가장 <em>먼저</em> 쌓인 것은?', opts: ['다', '나', '가'], ans: '다', hints: ['아래에 있는 층을 찾아요.'], why: '맞아요! 맨 <em>아래</em>의 다가 먼저 쌓였어요.', art: () => abc() },
      { q: '지층이 만들어지는 순서로 알맞은 것은?', opts: ['실려 와 쌓임 → 눌림 → 단단해짐', '단단해짐 → 실려 와 쌓임 → 눌림', '눌림 → 단단해짐 → 실려 와 쌓임'], ans: '실려 와 쌓임 → 눌림 → 단단해짐', hints: ['먼저 쌓여야 눌릴 수 있어요.'], why: '맞아요! 쌓이고, 눌리고, <em>오랜 시간</em> 뒤 단단해져요.', art: s => s ? real(2) : note(['지층이 만들어지는 순서는?']) },
      { q: '층마다 <em>색깔</em>이 다른 까닭은?', opts: ['쌓인 것의 종류가 달라서', '사람이 칠해서', '햇빛이 다르게 비춰서'], ans: '쌓인 것의 종류가 달라서', hints: ['수조의 층은 왜 색이 달랐나요?'], why: '맞아요! <em>자갈·모래·진흙</em>처럼 쌓인 것이 달라요.', art: s => s ? pour('b', 1) : hookArt() },
      { q: '책을 쌓은 모형이 실제 지층과 <em>다른 점</em>은?', opts: ['만드는 데 걸리는 시간', '층이 여러 개인 것', '옆에서 줄무늬가 보이는 것'], ans: '만드는 데 걸리는 시간', hints: ['책은 금방 쌓을 수 있어요.'], why: '맞아요! 실제 지층은 <em>아주 오래</em> 걸리고 크기도 훨씬 커요.', art: () => books() },
    ];
    window.SROOM.add({
      id: 's5112', labStep: 2, reviewLabel: '🔍 수조 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>흐르는 물</em>에 자갈·모래·진흙을 흘려 보내면 어떻게 쌓일까?`, sub: '수조로 작은 지층을 만들어 봐요!' }),
        S_.first({ art: hookArt, q: '수조의 맨 <em>아래층</em>에는 무엇이 있을까?', opts: FIRST }),
        S_.trials({ key: 'pour', head: '<em>순서</em>를 바꿔 가며 흘려 보내요.', art: k => k ? pour(k, 0) : hookArt(), thumb: k => thumbOf(pour(k, 1)), cases: POUR, after: conclude('물에 실려 온 것은 먼저 온 것부터 아래에 쌓여요. 그래서 아래층이 먼저 만들어진 층이에요.') }),
        S_.concept({ head: '자연에서는 어떻게 될까요? 카드를 눌러요.', cards: ['자갈, 모래, 진흙 같은 <em>퇴적물</em>이 <em>흐르는 물</em>에 실려 와 쌓여요.', '그 위에 계속 쌓이면서 먼저 쌓인 것이 <em>눌려요</em>.', '<em>오랜 시간</em> 되풀이되면 단단한 <em>지층</em>이 돼요.', '땅 위로 드러나 깎이면 <em>줄무늬</em>가 보여요. <em>아래층</em>이 먼저 쌓인 거예요.'], art: real }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>지층이 만들어지는 과정</em>을 순서대로 말해 봐요.', wonders: ['물이 아니라 바람이 쌓으면?', '지층 하나가 생기는 데 몇 년?', '바닷속에도 지층이 생길까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 지층이 쌓이는 비밀을 알아냈어요!`,
      qNames: { m0: '걸리는 시간', m1: '먼저 쌓인 층', p0: '가나다 층', p1: '만들어지는 순서', p2: '층의 색깔', p3: '모형과 실제' },
      preds: predsOf([['pour', POUR]]),
      talk: ['투명한 컵에 색이 다른 흙이나 곡물을 차례로 넣고 “어느 것을 먼저 넣었을까?” 맞혀 볼까?', '“왜 아래층이 먼저라고 생각해?”'],
      limits: ['실제 수조에서는 진흙이 천천히 가라앉아 층의 경계가 흐릿할 수 있어요.', '땅이 크게 휘거나 뒤집힌 곳은 아래층이 꼭 먼저라고 할 수 없어요.', '실제 지층은 훨씬 크고, 만들어지는 데 아주 오래 걸려요.'],
    });
  }

  /* =========================================================
     s5113 퇴적암 [6과01-02]
     ========================================================= */
  if (has('s5113')) {
    const ROCK = { ga: { n: '사암', col: '#d9b77e', edge: '#9a7a47' }, na: { n: '역암', col: '#b9a58c', edge: '#75644f' }, da: { n: '이암', col: '#9b8b82', edge: '#6a5b53' } };
    const LUMP = 'M-118 26 C-132 -30 -86 -84 -30 -80 C6 -108 82 -92 96 -52 C136 -36 134 30 100 52 C78 90 6 88 -30 74 C-74 90 -110 66 -118 26Z';
    const pebble = (x, y, r, i) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * (.68 + rnd(i, .24)))}" transform="rotate(${f(rnd(i * 3, 180))} ${f(x)} ${f(y)})" fill="${['#e2ddd2', '#8e8578', '#b98d6a', '#6f7a80', '#d0c3a8'][i % 5]}" stroke="#5f564a" stroke-width="2.5"/>`;
    // 돌 표본 (cx, cy, 배율)
    const lump = (k, cx, cy, s = 1) => {
      const id = nid(), R = ROCK[k];
      const tex = k === 'na' ? dots(150, -130, -100, 260, 190, 2, 4.5, '#8c7a62', 11) + [[-72, -20, 26], [-18, -48, 20], [40, -30, 30], [78, 24, 18], [6, 30, 24], [-58, 40, 17], [46, 48, 14], [-6, -6, 12]].map(([x, y, r], i) => pebble(x, y, r, i)).join('') : k === 'ga' ? dots(420, -130, -100, 260, 190, 2.2, 3.6, '#b9955c', 21) + dots(150, -130, -100, 260, 190, 2, 3, '#f0dcb0', 33) : dots(220, -130, -100, 260, 190, .7, 1.4, '#7c6c63', 41) + '<path d="M-100 -20 C-40 -30 30 -8 110 -22 M-104 30 C-40 20 40 40 100 28" fill="none" stroke="#85756c" stroke-width="3"/>';
      return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cy="84" rx="126" ry="14" fill="#000" opacity=".12"/><clipPath id="${id}"><path d="${LUMP}"/></clipPath><path d="${LUMP}" fill="${R.col}"/><g clip-path="url(#${id})">${tex}<path d="M-130 30 C-60 100 60 100 140 30 V110 H-130Z" fill="#000" opacity=".12"/></g><path d="${LUMP}" fill="none" stroke="${R.edge}" stroke-width="5" ${RJ}/></g>`;
    };
    // 현미경으로 본 모습 (모두 같은 배율)
    const grain = (x, y, r, fill, i) => { const pts = Array.from({ length: 7 }, (_, j) => { const a = j / 7 * Math.PI * 2, q = r * (.82 + rnd(i * 7 + j, .34)); return `${f(x + Math.cos(a) * q)} ${f(y + Math.sin(a) * q)}`; }); return `<path d="M${pts.join(' L')}Z" fill="${fill}" stroke="#6b5a45" stroke-width="2.5" ${RJ}/>`; };
    const inside = (k, cx, cy, r) => {
      const R = ROCK[k], cols = ['#f0dcb0', '#c9a566', '#e3c58c', '#a98a58', '#f6ead0'];
      const fill = (n, r0, r1, seed) => Array.from({ length: n }, (_, i) => { const a = rnd(i * 2 + seed, 6.283), q = Math.sqrt(rnd(i * 2 + 1 + seed, 1)) * r; return grain(cx + Math.cos(a) * q, cy + Math.sin(a) * q, r0 + rnd(i + seed, r1 - r0), cols[(i + seed) % 5], i + seed); }).join('');
      const body = k === 'da' ? dots(900, cx - r, cy - r, r * 2, r * 2, 1.2, 2.6, '#6a5b53', 5) + dots(300, cx - r, cy - r, r * 2, r * 2, 1, 2, '#c3b6ae', 9) : k === 'ga' ? fill(330, 11, 17, 2) : fill(150, 10, 16, 4) + dots(250, cx - r, cy - r, r * 2, r * 2, 1.5, 3, '#8c7a62', 8) + [[-60, -54, 56], [70, -10, 62], [-34, 70, 46], [-112, 30, 30], [42, -108, 34], [76, 92, 28]].map(([x, y, pr], i) => pebble(cx + x, cy + y, pr, i)).join('');
      return body;
    };
    const lens = (k, cx, cy, r) => { const id = nid(); return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="${ROCK[k].col}"/><g clip-path="url(#${id})">${inside(k, cx, cy, r)}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#343a40" stroke-width="14"/>`; };
    const scope = x => `<g ${RJ}><path d="M${x - 70} 436 H${x + 70}" stroke="#495057" stroke-width="22"/><path d="M${x + 40} 430 C${x + 76} 330 ${x + 60} 190 ${x - 4} 150" fill="none" stroke="#868e96" stroke-width="26"/><g transform="translate(${x - 14} 170) rotate(24)"><rect x="-26" y="-86" width="52" height="150" rx="14" fill="#495057" stroke="#212529" stroke-width="5"/><rect x="-18" y="62" width="36" height="28" rx="6" fill="#adb5bd" stroke="#212529" stroke-width="4"/></g></g>`;
    function micro(k, p) {
      const t = ease(seg(p, .15, .85)), end = p >= 1, R = ROCK[k], nm = { ga: '가', na: '나', da: '다' }[k];
      const sandRef = `<rect x="34" y="34" width="190" height="90" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${grain(78, 79, 16, '#e3c58c', 3)}${chip(160, 92, '모래 한 알', 26)}`;
      if (p <= 0) return svg(`${day()}${desk(440)}${lump(k, 270, 340, 1.15)}${scope(600)}${chip(270, 120, `돌 ${nm}`, 46)}`, `돌 ${nm} 표본과 디지털 현미경`);
      const rr = lerp(60, 200, t);
      return svg(`${day('#e9ecef')}${lump(k, 140, 330, .8)}<path d="M180 300 L${f(520 - rr * .9)} ${f(250 + rr * .4)} M180 300 L${f(520 - rr * .9)} ${f(250 - rr * .4)}" stroke="#495057" stroke-width="3" stroke-dasharray="8 8" opacity=".6"/>${lens(k, 520, 248, rr)}${sandRef}${chip(140, 444, `돌 ${nm}`, 38)}${end ? chip(140, 190, R.n, 52, '#047857') : ''}${end ? done_(k === 'da' ? '모래보다 아주 작은 알갱이' : k === 'ga' ? '주로 모래 크기의 알갱이' : '자갈·모래·진흙이 섞여 있음', 32) : ''}`, `돌 ${nm}를 현미경으로 본 모습`);
    }
    const castle = () => `<g ${RJ} fill="#edcf82" stroke="#b9904a" stroke-width="5"><path d="M80 420 V300 H100 V276 H124 V300 H146 V276 H170 V300 H190 V240 H208 V218 H230 V240 H250 V300 H272 V276 H296 V300 H316 V276 H340 V300 H360 V420Z"/><path d="M196 420 V372 Q220 342 244 372 V420Z" fill="#b9904a"/>${[[60, 424, 22], [96, 432, 14], [368, 426, 24], [396, 434, 12], [44, 436, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="none"/>`).join('')}</g>${dots(120, 84, 300, 270, 116, 2, 3, '#c9a452', 51)}<path d="M330 300 q18 26 8 50 q-6 22 14 42" fill="none" stroke="#b9904a" stroke-width="5" stroke-dasharray="3 12" ${RJ}/>`;
    const hookArt = () => svg(`${day('#e5f4ff')}<path d="M0 420 H800 V500 H0Z" fill="#f3dfa8"/>${castle()}<g transform="translate(430 150) scale(.42 .64)">${strata('flat')}</g>${chip(210, 130, '모래성', 40)}${chip(600, 130, '지층의 바위', 40)}`, '모래성과 단단한 지층 바위');
    const FIRST = ['아주 작은 알갱이들이 뭉쳐 있어요', '알갱이 없는 매끈한 한 덩어리예요', '얼음처럼 물이 굳은 거예요', '아직 잘 모르겠어요'];
    const RW = ['겉모습을 보니까', '손으로 만지면 까끌할 것 같아서', '색깔을 보니까', G];
    const SIZE = [['L', '모래보다 큰 것도 섞여 있어요'], ['M', '주로 모래만 해요'], ['S', '모래보다 아주 작아요']];
    const MICRO = [
      { k: 'ga', btn: '🪨 돌 가', q: '돌 <em>가</em>를 현미경으로 보면 알갱이의 크기는?', picks: SIZE, whys: RW, go: '🔬 현미경으로 보기', ans: ['M'], ms: 3600, play: p => micro('ga', p), result: { name: '돌 가 = 사암', what: '주로 모래 크기', note: '진흙보다 큰 모래 알갱이' } },
      { k: 'na', btn: '🪨 돌 나', q: '돌 <em>나</em>를 현미경으로 보면 알갱이의 크기는?', picks: SIZE, whys: RW, go: '🔬 현미경으로 보기', ans: ['L'], ms: 3600, play: p => micro('na', p), result: { name: '돌 나 = 역암', what: '큰 자갈이 섞여 있어요', note: '자갈·모래·진흙이 함께' } },
      { k: 'da', btn: '🪨 돌 다', q: '돌 <em>다</em>를 현미경으로 보면 알갱이의 크기는?', picks: SIZE, whys: RW, go: '🔬 현미경으로 보기', ans: ['S'], ms: 3600, play: p => micro('da', p), result: { name: '돌 다 = 이암', what: '모래보다 아주 작아요', note: '진흙처럼 고운 알갱이' } },
    ];
    const three = () => svg(`${day()}${desk(440)}${lump('da', 140, 336, .78)}${lump('ga', 400, 336, .78)}${lump('na', 660, 336, .78)}${chip(140, 190, '이암', 44)}${chip(400, 190, '사암', 44)}${chip(660, 190, '역암', 44)}${arrow(200, 100, 600, 100, '#1c7ed6', 9)}${chip(400, 76, '알갱이가 커져요', 34)}`, '이암, 사암, 역암의 순서');
    const card = i => i === 0 ? svg(`${day('#e5f4ff')}${strata('flat')}${sea}`, '지층') : i === 1 ? micro('da', 1) : i === 2 ? micro('ga', 1) : i === 3 ? micro('na', 1) : three();
    const Q_MYTH = [
      { q: '친구가 말해요. “모래가 쌓이면 <em>바로</em> 사암이 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['바닷가에 쌓인 모래는 돌처럼 단단한가요?'], why: '맞아요! <em>오랜 시간</em> 눌리고 알갱이끼리 붙어 굳어야 해요.', art: s => s ? micro('ga', 1) : talk('“모래가 쌓이면', '바로 바위야.”') },
      { q: '친구가 말해요. “이암·사암·역암은 <em>색깔</em>로 나눠.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['현미경으로 무엇의 크기를 봤나요?'], why: '맞아요! <em>알갱이의 크기</em>로 나눠요.', art: s => s ? three() : talk('“색깔을 보면', '이름을 알 수 있어.”') },
    ];
    const Q_PRAC = [
      { q: '<em>갯벌의 고운 흙</em>이 굳어 암석이 되면?', opts: ['이암', '사암', '역암'], ans: '이암', keepOrder: true, cls: 'c3', hints: ['갯벌 흙은 알갱이가 아주 작아요.'], why: '맞아요! 아주 고운 알갱이가 굳으면 <em>이암</em>이에요.', art: s => s ? micro('da', 1) : note(['갯벌의 아주 고운 흙']) },
      { q: '이 암석의 이름은?', opts: ['이암', '사암', '역암'], ans: '역암', keepOrder: true, cls: 'c3', hints: ['큰 자갈이 보여요.'], why: '맞아요! 자갈이 섞인 것은 <em>역암</em>이에요.', art: () => svg(`${day()}${desk(440)}${lump('na', 400, 290, 1.9)}`, '큰 알갱이가 박힌 돌') },
      { q: '그냥 <em>모래</em>와 <em>사암</em>의 다른 점은?', opts: ['사암은 단단하게 굳어 있어요', '사암에는 알갱이가 없어요', '모래가 훨씬 단단해요'], ans: '사암은 단단하게 굳어 있어요', hints: ['모래는 손에서 흘러내려요.'], why: '맞아요! 퇴적물이 <em>굳어서</em> 된 암석이 퇴적암이에요.', art: s => s ? micro('ga', 1) : hookArt() },
    ];
    window.SROOM.add({
      id: 's5113', labStep: 2, reviewLabel: '🔍 현미경 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 모래성은 쉽게 무너지는데 <em>지층의 바위</em>는 단단해요. 무엇으로 되어 있을까?`, sub: '현미경으로 들여다봐요!' }),
        S_.first({ art: hookArt, q: '지층의 바위를 아주 <em>크게</em> 보면?', opts: FIRST }),
        S_.trials({ key: 'micro', cols: 'c3', head: '<em>세 가지 돌</em>을 같은 배율로 살펴봐요.', art: k => micro(k || 'ga', 0), thumb: k => thumbOf(micro(k, 1)), cases: MICRO, after: done => { api.ask('sort', { q: '알갱이가 <em>큰 것부터</em> 차례로 놓으면?', opts: ['역암 → 사암 → 이암', '이암 → 사암 → 역암', '사암 → 이암 → 역암'], ans: '역암 → 사암 → 이암', hints: ['자갈, 모래, 진흙 가운데 가장 큰 것은?'], why: '맞아요! 자갈이 섞인 <em>역암</em>, 모래의 <em>사암</em>, 진흙의 <em>이암</em>이에요.' }, () => done()); } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['쌓인 퇴적물이 <em>오랜 시간</em> 눌리고 붙어 굳은 암석이 <em>퇴적암</em>이에요. 지층은 주로 퇴적암이에요.', '<em>이암</em>: 진흙처럼 아주 작은 알갱이로 되어 있어요.', '<em>사암</em>: 주로 모래 알갱이로 되어 있어요.', '<em>역암</em>: 자갈, 모래, 진흙이 섞여 있어요.', '퇴적암은 <em>알갱이의 크기</em>로 나눠요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>모래</em>가 <em>사암</em>이 되기까지 무슨 일이 일어날까?', wonders: ['알갱이는 무엇이 붙여 줄까?', '퇴적암이 아닌 돌도 있을까?', '우리 주변의 돌은 무슨 돌일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 퇴적암을 알갱이 크기로 나눴어요!`,
      qNames: { sort: '알갱이 크기 순서', m0: '바로 암석?', m1: '나누는 기준', p0: '갯벌 흙', p1: '역암', p2: '모래와 사암' },
      preds: predsOf([['micro', MICRO]]),
      talk: ['밖에서 주운 돌을 돋보기로 보고 “알갱이가 보여? 모래보다 클까?” 이야기해 볼까?', '“왜 모래성은 무너지고 사암은 안 무너질까?”'],
      limits: ['현미경 그림은 알갱이 크기 차이를 보기 쉽게 그린 것이에요.', '실제 퇴적암은 색깔이 여러 가지라 색만으로는 이름을 정할 수 없어요.', '셰일처럼 진흙이 굳은 다른 암석도 있어요. 여기서는 이암·사암·역암만 다뤄요.'],
    });
  }

  /* ---------- 생물·화석 그림 ---------- */
  // 살아 있던 물고기 (왼쪽을 봄)
  const fishBody = (x, y, s = 1, o = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" opacity="${f(o)}" ${RJ}><path d="M-110 0 C-86 -46 -20 -60 40 -34 C58 -26 72 -16 80 -10 L124 -40 C118 -14 118 14 124 40 L80 10 C72 16 58 26 40 34 C-20 60 -86 46 -110 0Z" fill="#8fb8cf" stroke="#3f6b84" stroke-width="5"/><path d="M-24 -48 C-6 -74 24 -74 34 -38 M-10 46 C4 66 26 64 30 38" fill="#79a7c2" stroke="#3f6b84" stroke-width="4"/><circle cx="-76" cy="-8" r="9" fill="#fff" stroke="#3f6b84" stroke-width="3"/><circle cx="-77" cy="-8" r="4" fill="#1f2937"/><path d="M-52 -30 C-38 -10 -38 10 -52 30" fill="none" stroke="#3f6b84" stroke-width="4"/></g>`;
  // 물고기 뼈 (화석)
  const fishBone = (x, y, s = 1, col = '#5a4332') => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" fill="none" stroke="${col}" stroke-width="7" ${RJ}><path d="M-110 0 C-100 -36 -64 -40 -52 -26 C-44 -10 -44 10 -52 26 C-64 40 -100 36 -110 0Z"/><circle cx="-82" cy="-9" r="7" fill="${col}"/><path d="M-106 8 L-66 12"/><path d="M-52 0 H86"/>${[-36, -16, 4, 24, 44, 62].map((dx, i) => { const h = 34 - i * 4; return `<path d="M${dx} 0 q10 ${-h * .5} 18 ${-h} M${dx} 0 q10 ${h * .5} 18 ${h}" stroke-width="5"/>`; }).join('')}<path d="M86 0 L120 -34 M86 0 L124 -12 M86 0 L124 12 M86 0 L120 34" stroke-width="5"/></g>`;
  const slab = (x, y, w, h) => `<path d="M${x + 24} ${y} L${x + w - 40} ${y + 6} L${x + w} ${y + 40} L${x + w - 8} ${y + h - 26} L${x + w - 46} ${y + h} L${x + 34} ${y + h - 8} L${x} ${y + h - 44} L${x + 6} ${y + 30}Z" fill="#c9b08c" stroke="#86694a" stroke-width="6" ${RJ}/>${dots(160, x + 16, y + 16, w - 32, h - 32, 1.2, 3, '#a88c66', 61)}`;
  const shellShape = 'M0 62 L-34 62 L-26 46 C-78 24 -92 -22 -66 -52 C-44 -80 44 -80 66 -52 C92 -22 78 24 26 46 L34 62Z';
  const shellRibs = c => `${[-58, -38, -19, 0, 19, 38, 58].map(x => `<path d="M0 46 Q${x * .6} 0 ${x} ${-66 + Math.abs(x) * .28}" fill="none" stroke="${c}" stroke-width="5" ${RJ}/>`).join('')}`;
  const shell = (x, y, s, fill, edge) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})"><path d="${shellShape}" fill="${fill}" stroke="${edge}" stroke-width="6" ${RJ}/>${shellRibs(edge)}</g>`;

  /* =========================================================
     s5114 화석이 만들어지는 과정 [6과01-03]
     ========================================================= */
  if (has('s5114')) {
    const bedScene = (body, label) => svg(`${day('#e5f4ff')}<path d="M0 90 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#a9d8f5"/><path d="M0 410 C200 396 560 424 800 404 V500 H0Z" fill="#c4a67c" stroke="#8a6a45" stroke-width="4"/>${body}`, label);
    const jelly = (x, y, o = 1, sq = 1) => `<g transform="translate(${x} ${y}) scale(1 ${sq})" opacity="${f(o)}" ${RJ}><path d="M-86 10 C-86 -84 86 -84 86 10 C56 -2 34 18 0 4 C-34 18 -56 -2 -86 10Z" fill="#e5c6f5" fill-opacity=".9" stroke="#9c5fc0" stroke-width="5"/>${[-58, -30, 0, 30, 58].map(d => `<path d="M${d} 10 q-14 24 0 44 q14 22 0 40" fill="none" stroke="#b47fd4" stroke-width="6"/>`).join('')}</g>`;
    const cover = (t, rows = 3) => Array.from({ length: rows }, (_, i) => { const a = clamp(t * rows - i); if (a <= 0) return ''; const y = 404 - i * 46, top = y - 46 * a; return `<path d="M0 ${f(top + 10)} C200 ${f(top - 6)} 560 ${f(top + 22)} 800 ${f(top)} V${y + 6} C560 ${y + 28} 200 ${y} 0 ${y + 14}Z" fill="${['#d8bd8e', '#b29479', '#e1c995'][i % 3]}" stroke="#8a6a45" stroke-width="3"/>`; }).join('');
    const falling = (p, on) => on ? Array.from({ length: 70 }, (_, i) => `<circle cx="${f(rnd(i * 3, 800))}" cy="${f((rnd(i * 5 + 1, 300) + p * 900) % 300 + 100)}" r="${f(2 + rnd(i, 3))}" fill="#8a6a45" opacity=".75"/>`).join('') : '';
    function rot(k, p) {
      const t = seg(p, .15, .8), end = p >= 1, clock = p > .15 && p < 1 ? chip(400, 60, '시간이 흘러요…', 36) : '';
      if (k === 'fast') return bedScene(`${fishBody(400, 372, 1.1, 1 - seg(p, .45, .75))}${p > .45 ? fishBone(400, 372, 1.1) : ''}${cover(ease(t)).replace(/fill="#/g, 'fill-opacity=".62" fill="#')}${falling(p, p > .1 && p < .8)}${clock}${end ? chip(400, 60, '뼈 모양이 층 속에 남았어요', 38, '#047857') : ''}`, '퇴적물이 빨리 덮은 물고기');
      if (k === 'slow') return bedScene(`${fishBody(400, 372, 1.1, 1 - seg(p, .2, .55))}${p > .4 && p < .95 ? fishBone(400, 372, 1.1).replace('<g ', `<g opacity="${f(1 - seg(p, .6, .9))}" `) : ''}${p > .25 && p < .9 ? [[260, 346], [320, 392], [470, 344], [540, 388], [400, 330]].map(([x, y], i) => `<g transform="translate(${f(x + Math.sin(p * 20 + i) * 16)} ${f(y - p * 40)})"><path d="M-9 0 q9 -9 18 0 q-9 9 -18 0z M9 0 l8 -6 v12z" fill="#7a8b99"/></g>`).join('') : ''}${clock}${end ? chip(400, 60, '뼈까지 흩어져 사라졌어요', 38, '#047857') : ''}`, '오랫동안 드러나 있던 물고기');
      return bedScene(`${jelly(400, 356, p < .85 ? 1 - seg(p, .45, .85) * .9 : .1, 1 - seg(p, .2, .7) * .6)}${cover(ease(t)).replace(/fill="#/g, 'fill-opacity=".55" fill="#')}${end ? '<path d="M340 372 C340 340 460 340 460 372 M356 380 l-4 14 M400 382 v16 M444 380 l4 14" fill="none" stroke="#8a6a45" stroke-width="5" stroke-dasharray="7 11" stroke-linecap="round" opacity=".7"/>' : ''}${falling(p, p > .1 && p < .8)}${clock}${end ? chip(400, 60, '흐릿한 흔적만, 남기 어려웠어요', 38, '#047857') : ''}`, '뼈가 없는 해파리');
    }
    const fossilRock = () => svg(`${day()}${desk(440)}${slab(150, 130, 500, 300)}${fishBone(392, 280, 1.7)}`, '물고기 모양이 있는 돌');
    const FIRST = ['누가 돌에 새겼어요', '죽은 물고기 위에 흙이 쌓였어요', '물고기가 돌 속에서 살았어요', '아직 잘 모르겠어요'];
    const DW = ['썩거나 먹힐 것 같아서', '흙이 덮어 주니까', '몸이 단단하거나 물렁해서', G];
    const KEEP = [['K', '모양이 남아요'], ['G', '거의 남지 않아요']];
    const ROT = [
      { k: 'fast', btn: '🐟 빨리 덮임', q: '죽은 물고기 위에 퇴적물이 <em>빨리</em> 쌓이면?', picks: KEEP, whys: DW, go: '⏳ 지켜보기', ans: ['K'], ms: 5000, play: p => rot('fast', p), result: { name: '빨리 덮인 물고기', what: '단단한 뼈 모양이 남음', note: '퇴적물이 감싸 지켜 줘요' } },
      { k: 'slow', btn: '🐟 안 덮임', q: '퇴적물이 <em>오랫동안 안 쌓이면</em>?', picks: KEEP, whys: DW, go: '⏳ 지켜보기', ans: ['G'], ms: 5000, play: p => rot('slow', p), result: { name: '안 덮인 물고기', what: '썩고 먹혀 사라짐', note: '남을 것이 없어져요' } },
      { k: 'soft', btn: '🪼 물렁한 몸', q: '<em>뼈가 없는</em> 해파리가 퇴적물에 덮이면?', picks: KEEP, whys: DW, go: '⏳ 지켜보기', ans: ['G'], ms: 5000, play: p => rot('soft', p), result: { name: '해파리', what: '남기 어려움', note: '단단한 부분이 없어요' } },
    ];
    // 화석 모형 만들기 (위에서 본 페트리접시)
    function model(k, p) {
      const dish = body => `<circle cx="300" cy="260" r="190" fill="#eef4f8" stroke="#4a8cb8" stroke-width="7"/><circle cx="300" cy="260" r="170" fill="#c58b66" stroke="#96603f" stroke-width="4"/>${dots(90, 180, 140, 240, 240, 1.5, 3, '#a8704d', 71)}${body}`;
      const dent = shell(300, 262, 1.5, '#a96f4c', '#7c4c2f');
      if (k === 'press') {
        const down = ease(seg(p, .1, .4)), up = ease(seg(p, .55, .9)), end = p >= 1;
        const sy = lerp(110, 262, down) - up * 200, sx = 300 + up * 290;
        return svg(`${day()}${dish(p >= .4 ? dent : '')}${shell(sx, p < .55 ? sy : lerp(262, 200, up), p > .25 && p < .55 ? 1.42 : 1.5, '#f6e7cf', '#b0895c')}${chip(670, 80, '점토', 34)}${chip(670, 370, '조개껍데기', 34)}${end ? done_('점토에 조개 무늬 자국이 남았어요') : ''}`, '점토에 조개껍데기를 눌렀다 떼기');
      }
      const pourT = ease(seg(p, .08, .5)), lift = ease(seg(p, .65, .95)), end = p >= 1;
      const cast = `<g transform="translate(${f(300 + lift * 320)} 260)">${lift > 0 ? '<circle r="128" fill="#f7a8c4" stroke="#c2557e" stroke-width="5"/>' : ''}${lift > .05 ? shell(0, 2, 1.45, '#fbc4d8', '#c2557e') : ''}</g>`;
      return svg(`${day()}${dish(`${dent}${pourT > 0 && lift <= 0 ? `<circle cx="300" cy="262" r="${f(pourT * 128)}" fill="#f7a8c4" stroke="#c2557e" stroke-width="5"/>` : ''}`)}${lift > 0 ? cast : ''}${p > .08 && p < .5 ? `<g ${RJ}><path d="M420 40 L510 74 L486 150 Q478 166 460 160 L400 138Z" fill="#dff1ff" stroke="#4a8cb8" stroke-width="5"/><path d="M404 130 C360 150 320 190 310 ${f(262 - pourT * 40)}" fill="none" stroke="#f7a8c4" stroke-width="18"/></g>` : ''}${p <= 0 ? `<g ${RJ}><path d="M596 150 H704 L694 232 Q692 242 682 242 H618 Q608 242 606 232Z" fill="#dff1ff" stroke="#4a8cb8" stroke-width="5"/><path d="M605 180 H695 L690 230 Q688 236 680 236 H620 Q612 236 610 230Z" fill="#f7a8c4"/></g>${chip(650, 290, '알지네이트 반죽', 32)}` : ''}${end ? chip(620, 80, '굳은 반죽', 34) + done_('굳은 반죽에 조개 모양이 나타났어요') : ''}`, '자국 위에 알지네이트 반죽을 붓고 굳히기');
    }
    const MW = ['조개가 눌렀으니까', '반죽은 자국을 채우니까', '점토가 다시 펴질 것 같아서', G];
    const MODEL = [
      { k: 'press', btn: '① 조개 누르기', q: '조개껍데기를 점토에 눌렀다 <em>떼면</em>?', picks: [['P', '조개 무늬 자국이 남아요'], ['N', '아무것도 안 남아요']], whys: MW, go: '🫳 눌렀다 떼기', ans: ['P'], ms: 4200, play: p => model('press', p), result: { name: '조개 누르기', what: '점토에 조개 무늬 자국', note: '흔적이 남았어요' } },
      { k: 'pour', btn: '② 반죽 붓기', q: '그 자국 위에 <em>반죽</em>을 부어 굳힌 뒤 떼면?', picks: [['S', '조개 모양이 나와요'], ['F', '민무늬 덩어리가 나와요']], whys: MW, go: '🥣 붓고 굳히기', ans: ['S'], ms: 5000, play: p => model('pour', p), result: { name: '반죽 붓기', what: '조개 모양 화석 모형', note: '반죽이 자국을 채웠어요' } },
    ];
    const real = i => {
      if (i === 0) return fossilRock();
      if (i === 1) return bedScene(`${fishBody(400, 370, 1.1)}${arrow(400, 150, 400, 290, '#1c7ed6')}${chip(400, 60, '가라앉아요', 40)}`, '죽은 물고기가 바닥에 가라앉음');
      if (i === 2) return bedScene(`${fishBone(400, 372, 1.1)}${cover(.55).replace(/fill="#/g, 'fill-opacity=".62" fill="#')}${falling(.3, true)}${chip(400, 60, '퇴적물이 덮어요', 40)}`, '물고기 위에 퇴적물이 쌓임');
      if (i === 3) return bedScene(`${cover(1, 5)}${fishBone(400, 372, 1.1)}${chip(400, 60, '아주 오랜 시간 뒤', 40)}`, '지층 속의 화석');
      return svg(`${day('#e5f4ff')}${strata('flat')}${sea}<g transform="translate(410 300)"><path d="M-110 -46 L104 -52 L124 40 L-100 52Z" fill="#c9b08c" stroke="#e8590c" stroke-width="6" ${RJ}/>${fishBone(0, 0, .78)}</g>${chip(400, 482, '깎여서 화석이 드러나요', 36)}`, '지층이 깎여 드러난 화석');
    };
    const footprint = (x, y, s, rot_, col = '#6e503f') => `<g transform="translate(${x} ${y}) rotate(${rot_}) scale(${s})"><path d="M-10 40 C-22 26 -26 10 -22 0 L-44 -34 C-46 -46 -34 -46 -28 -40 L-10 -16 L-8 -60 C-6 -74 8 -74 9 -60 L11 -16 L28 -40 C34 -46 46 -44 42 -32 L22 0 C28 12 22 28 10 40 C4 46 -4 46 -10 40Z" fill="${col}"/></g>`;
    const concrete = () => svg(`${day()}<path d="M40 120 H760 L790 440 H10Z" fill="#c9ccd1" stroke="#868e96" stroke-width="6" ${RJ}/>${dots(200, 40, 130, 720, 300, 1.5, 3, '#a4a9b0', 81)}${[[180, 340], [300, 300], [430, 330], [560, 280]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(62)" fill="#8d939b"><ellipse cy="12" rx="20" ry="17"/>${[[-22, -10], [-8, -24], [10, -24], [24, -10]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="10"/>`).join('')}</g>`).join('')}${chip(400, 80, '어제 굳은 콘크리트 길', 38)}`, '콘크리트에 남은 개 발자국');
    const Q_MYTH = [
      { q: '친구가 말해요. “어제 먹고 남긴 <em>생선 뼈</em>도 화석이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['화석은 언제 살았던 생물일까요? 어디에 남아 있나요?'], why: '맞아요! 화석은 <em>옛날</em> 생물의 몸체나 흔적이 <em>지층</em> 속에 남은 것이에요.', art: s => s ? fossilRock() : talk('“뼈는 모두', '화석이야.”') },
      { q: '친구가 말해요. “<em>발자국</em>은 몸이 아니라서 화석이 아니야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['화석에는 몸체 말고 또 무엇이 있나요?'], why: '맞아요! 옛날 생물의 <em>흔적</em>도 화석이에요.', art: () => svg(`${day()}${slab(120, 100, 560, 340)}${footprint(270, 320, 1.3, 20)}${footprint(400, 230, 1.3, 44)}${footprint(540, 170, 1.3, 24)}`, '돌에 남은 공룡 발자국') },
    ];
    const Q_PRAC = [
      { q: '<em>화석 모형</em>에서 반죽을 붓는 것은 실제의 무엇과 같을까?', opts: ['퇴적물이 쌓이는 것', '생물이 헤엄치는 것', '지층이 깎이는 것'], ans: '퇴적물이 쌓이는 것', hints: ['죽은 생물 위로 무엇이 덮였나요?'], why: '맞아요! 반죽은 <em>퇴적물</em>, 조개는 죽은 생물이에요.', art: s => model('pour', s ? 1 : .4) },
      { q: '화석이 <em>잘 만들어지는</em> 경우는?', opts: ['단단한 부분이 있고 빨리 덮일 때', '물렁하고 드러나 있을 때', '햇볕에 바싹 마를 때'], ans: '단단한 부분이 있고 빨리 덮일 때', hints: ['세 가지 실험 가운데 남은 것은?'], why: '맞아요! <em>빨리 덮이고 단단한 부분</em>이 있으면 남기 쉬워요.', art: s => s ? rot('fast', 1) : note(['어떤 때 화석이 될까?']) },
      { q: '어제 굳은 콘크리트에 남은 개 발자국은 <em>화석</em>일까?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['옛날 생물의 흔적이 지층 속에 남은 건가요?'], why: '맞아요! <em>옛날</em>에 살던 생물의 흔적이 아니라서 화석이 아니에요.', art: () => concrete() },
    ];
    window.SROOM.add({
      id: 's5114', labStep: 2, reviewLabel: '🔍 물고기 실험 다시 보기',
      steps: [
        S_.hook({ art: fossilRock, text: () => `${S.name}, 단단한 돌에 <em>물고기 모양</em>이 있어요! 어떻게 돌 속에 들어갔을까?`, sub: '옛날로 돌아가 지켜봐요!' }),
        S_.first({ art: fossilRock, q: '돌 속 <em>물고기 모양</em>은 어떻게 생겼을까?', opts: FIRST }),
        S_.trials({ key: 'rot', cols: 'c3', head: '죽은 뒤 <em>어떻게 되는지</em> 견주어 봐요.', art: k => k === 'soft' ? rot('soft', 0) : rot(k || 'fast', 0), thumb: k => thumbOf(rot(k, 1)), cases: ROT, after: conclude('죽은 생물 위로 퇴적물이 빨리 쌓이고, 뼈나 껍데기처럼 단단한 부분이 있으면 화석이 되기 쉬워요.') }),
        S_.trials({ key: 'model', head: '<em>조개 화석 모형</em>을 만들어 봐요.', art: k => k ? model(k, 0) : model('press', 0), thumb: k => thumbOf(model(k, 1)), cases: MODEL, after: conclude('조개는 죽은 생물, 반죽은 퇴적물과 같아요. 모형은 금방 굳지만 진짜 화석은 아주 오래 걸려요.') }),
        S_.concept({ head: '화석이 되는 길을 따라가요. 카드를 눌러요.', cards: ['<em>화석</em>은 옛날에 살았던 생물의 <em>몸체</em>나 <em>흔적</em>이 암석이나 지층 속에 남은 것이에요.', '① 죽은 생물이 호수나 바다 밑에 <em>가라앉아요</em>.', '② 그 위로 <em>퇴적물</em>이 빠르게, 계속 쌓여요.', '③ <em>오랜 시간</em> 뒤 지층이 되고, 속의 생물은 <em>화석</em>이 돼요.', '④ 지층이 드러나 깎이면 화석이 <em>보여요</em>.'], art: real }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: fossilRock, opts: FIRST, q: '<em>물고기 화석</em>이 만들어지기까지를 순서대로 말해 봐요.', wonders: ['곤충도 화석이 될까?', '나뭇잎 화석은 어떻게 생길까?', '화석은 어디에서 찾을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 화석이 만들어지는 길을 알아냈어요!`,
      qNames: { m0: '생선 뼈', m1: '발자국 화석', p0: '모형과 실제', p1: '잘 남는 조건', p2: '콘크리트 발자국' },
      preds: predsOf([['rot', ROT], ['model', MODEL]]),
      talk: ['지점토에 잎이나 조개껍데기를 눌러 자국을 만들어 볼까?', '“발자국만 보고 그 주인을 알 수 있을까?”'],
      limits: ['화석이 만들어지는 데는 아주 오랜 시간이 걸려요. 그림은 아주 빠르게 보여 줘요.', '물렁한 생물도 드물게 화석이 되기도 해요. 남기 어렵다는 뜻이에요.', '얼음이나 호박(굳은 나무진) 속에 남는 것처럼 다른 방법도 있어요.'],
    });
  }

  /* =========================================================
     s5115 화석으로 알 수 있는 것 [6과01-03]
     ========================================================= */
  if (has('s5115')) {
    // 두 발로 걷는 공룡 (왼쪽을 봄). (x, y)는 발바닥
    const dino = (x, y, s = 1, step = 0, jaw = 0) => {
      // 다리: 넓적다리 → 앞으로 굽은 무릎 → 뒤로 꺾인 발목 → 발가락
      const leg = (dx, ph, col) => { const a = Math.sin(step + ph) * 16, seg_ = (d, wd) => `<path d="${d}" fill="none" stroke="#3f6330" stroke-width="${wd + 9}"/>`, in_ = (d, wd) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}"/>`, P = [[`M${dx + 10} -98 L${dx - 14} -62`, 30], [`M${dx - 14} -62 L${dx + 12} -32`, 17], [`M${dx + 12} -32 L${dx + 2} -8`, 12], [`M${dx + 2} -8 L${dx - 24} -5 M${dx + 2} -8 L${dx - 14} 1`, 7]]; return `<g transform="rotate(${f(a)} ${dx + 10} -98)">${P.map(([d, wd]) => seg_(d, wd)).join('')}${P.map(([d, wd]) => in_(d, wd)).join('')}</g>`; };
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}>${leg(26, Math.PI, '#4f7a3a')}<path d="M-96 -150 C-84 -168 -52 -160 -40 -138 C-4 -152 46 -144 76 -122 C120 -112 164 -112 214 -138 C176 -96 122 -76 78 -78 C56 -62 18 -58 -10 -70 C-34 -76 -46 -92 -52 -112 C-66 -114 -74 -118 -82 -124Z" fill="#7fae54" stroke="#3f6330" stroke-width="5"/><path d="M-78 -168 C-108 -180 -142 -170 -150 -148 L-152 -138 L-112 -${136 - jaw} L-146 -${126 - jaw * 1.6} C-132 -${108 - jaw * 1.6} -100 -112 -84 -122 C-66 -132 -62 -156 -78 -168Z" fill="#7fae54" stroke="#3f6330" stroke-width="5"/><path d="M-146 -138 l6 9 l6 -9 l7 9 l6 -9 l6 8" fill="none" stroke="#fff" stroke-width="4"/><circle cx="-100" cy="-156" r="7" fill="#fff" stroke="#3f6330" stroke-width="3"/><circle cx="-101" cy="-156" r="3" fill="#1f2937"/><path d="M-34 -100 q-22 6 -26 24 l-10 6 M-60 -76 l4 10" fill="none" stroke="#5d8c43" stroke-width="10"/>${leg(8, 0, '#6b9a48')}</g>`;
    };
    const skull = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#e8dcc0" stroke="#6e5a3c" stroke-width="5" ${RJ}><path d="M-150 -10 C-140 -52 -86 -70 -30 -72 C20 -92 100 -84 126 -46 C150 -20 140 14 112 24 L86 6 L40 14 L-130 18 C-148 14 -154 2 -150 -10Z"/><path d="M-124 17 l8 34 l12 -34 l12 40 l14 -40 l12 36 l14 -37 l12 30 l13 -31 l10 24 l12 -24" fill="#fff"/><path d="M-128 58 C-80 92 30 92 96 56 C120 44 132 30 124 24 L86 40 L-112 56Z"/><path d="M-106 56 l9 -28 l12 28 l13 -30 l12 30 l13 -26 l12 26 l11 -20 l10 19" fill="#fff"/><ellipse cx="62" cy="-42" rx="26" ry="22" fill="#6e5a3c"/><ellipse cx="4" cy="-34" rx="30" ry="18" fill="#a8906a"/><ellipse cx="-106" cy="-30" rx="14" ry="8" fill="#a8906a"/></g>`;
    const print = (x, y, s, rot_) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot_}) scale(${s})"><path d="M-10 40 C-22 26 -26 10 -22 0 L-44 -34 C-46 -46 -34 -46 -28 -40 L-10 -16 L-8 -60 C-6 -74 8 -74 9 -60 L11 -16 L28 -40 C34 -46 46 -44 42 -32 L22 0 C28 12 22 28 10 40 C4 46 -4 46 -10 40Z" fill="#7a5a40" stroke="#5a3f2a" stroke-width="3"/></g>`;
    const trail = [[690, 396, -96], [570, 348, -84], [450, 396, -96], [330, 348, -84], [210, 396, -96], [96, 348, -84]];
    const egg = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="38" ry="50" fill="#efe3c8" stroke="#8a6f4a" stroke-width="5"/><path d="M-14 -30 l10 12 l-6 10 M10 18 l12 6" fill="none" stroke="#a8906a" stroke-width="3" ${RJ}/></g>`;
    const EGGS = [[-92, -10, -18], [-30, -26, 8], [34, -18, -6], [94, -2, 20], [-56, 40, 14], [8, 36, -10], [66, 44, 6]];
    const ground = `<path d="M0 420 C200 408 560 432 800 414 V500 H0Z" fill="#b89a6e"/>`;
    function dig(k, p) {
      const t = ease(seg(p, .15, .85)), on = p > 0, end = p >= 1;
      if (k === 'skull') return svg(`${day(on ? '#eef7e6' : '#eef7ff')}${on ? '' : slab(130, 100, 540, 340)}${on ? ground + `<g opacity="${f(t)}">${dino(440, 424, 1.55, 0, 18)}</g><g transform="translate(${f(lerp(150, 90, t))} 420)" opacity="${f(t)}" ${RJ}><path d="M-44 -20 C-20 -44 30 -42 46 -22 C70 -18 86 -30 96 -40 C90 -14 66 -4 44 -6 C20 2 -20 2 -36 -6 C-52 -4 -62 -12 -60 -20 C-58 -28 -52 -26 -44 -20Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/><path d="M-26 -6 l-10 14 M20 -4 l10 12" stroke="#8a5a2b" stroke-width="7"/></g>` : ''}${skull(lerp(400, 130, t), lerp(270, 120, t), lerp(1.55, .6, t))}${end ? done_('날카로운 이빨 → 다른 동물을 잡아먹었어요', 32) : ''}`, '날카로운 이빨이 있는 공룡 머리뼈 화석');
      if (k === 'step') return svg(`${day('#eef7ff')}<path d="M20 250 H780 V440 H20Z" fill="#c9b08c" stroke="#86694a" stroke-width="6"/>${dots(160, 30, 260, 740, 170, 1.5, 3, '#a88c66', 91)}${trail.map(([x, y, r]) => print(x, y, .7, r)).join('')}${on ? `<g opacity="${f(seg(p, .05, .2))}">${dino(lerp(660, 200, t), 330, 1.1, end ? 0 : t * 26)}</g>` : ''}${end ? done_('줄지은 발자국 → 걸어서 이동했어요', 32) : ''}`, '줄지어 이어진 공룡 발자국 화석');
      return svg(`${day('#eef7ff')}${ground}<ellipse cx="400" cy="372" rx="220" ry="80" fill="#9c7a52" stroke="#6e5232" stroke-width="6"/><ellipse cx="400" cy="362" rx="180" ry="56" fill="#c9ab7c"/>${EGGS.map(([x, y, r], i) => { const h = end ? 1 : seg(p, .2 + i * .08, .35 + i * .08); return egg(400 + x, 330 + y, r) + (on && (i === 1 || i === 2 || i === 5) && h > .5 ? `<g transform="translate(${400 + x} ${330 + y - 44})" ${RJ}><path d="M-34 8 l12 -14 l10 14 l12 -16 l12 16 l10 -14 l12 14" fill="none" stroke="#8a6f4a" stroke-width="5"/><path d="M-20 6 C-28 -34 0 -52 20 -34 L40 -28 L22 -16 C22 -4 18 4 14 8Z" fill="#8fbf62" stroke="#3f6330" stroke-width="4"/><circle cx="4" cy="-30" r="5" fill="#1f2937"/></g>` : ''); }).join('')}${end ? done_('모여 있는 알 → 알을 낳았어요', 32) : ''}`, '여러 개가 모여 있는 둥근 화석');
    }
    // 고사리 잎 (밑동 x,y)
    const frond = (x, y, s, col, edge, rot_ = 0) => `<g transform="translate(${x} ${y}) rotate(${rot_}) scale(${s})" ${RJ}><path d="M0 0 Q14 -130 0 -250" fill="none" stroke="${edge}" stroke-width="7"/>${Array.from({ length: 9 }, (_, i) => { const yy = -30 - i * 24, xx = 14 * Math.sin((i + 1) / 10 * Math.PI) * .8, L = 78 - i * 6.6; return [-1, 1].map(d => `<path d="M${f(xx)} ${yy} Q${f(xx + d * L * .5)} ${yy - 24} ${f(xx + d * L)} ${yy - 14} Q${f(xx + d * L * .55)} ${yy + 4} ${f(xx)} ${yy}Z" fill="${col}" stroke="${edge}" stroke-width="3"/>`).join(''); }).join('')}<path d="M0 -240 q-8 -16 0 -26 q10 10 0 26" fill="${col}" stroke="${edge}" stroke-width="3"/></g>`;
    const coral = (x, y, s, col, edge) => { const br = 'M0 0 C-4 -40 -8 -60 -6 -90 M-4 -46 C-30 -58 -48 -82 -50 -128 M-34 -80 C-54 -84 -70 -100 -76 -116 M-6 -90 C-22 -118 -16 -140 -18 -162 M-4 -62 C24 -76 40 -100 40 -146 M32 -102 C52 -108 68 -124 72 -142 M-6 -112 C8 -128 14 -146 14 -176'; return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" ${RJ}><path d="${br}" stroke="${edge}" stroke-width="28"/><path d="${br}" stroke="${col}" stroke-width="19"/>${[[-50, -128], [-76, -116], [-18, -162], [40, -146], [72, -142], [14, -176]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#fff" opacity=".7"/>`).join('')}</g>`; };
    const fossilOf = (k, cx) => `${slab(cx - 160, 90, 320, 340)}${k === 'fern' ? frond(cx - 6, 396, 1.02, '#8a6e52', '#5a4332', 6) : coral(cx, 388, 1.45, '#8a6e52', '#5a4332')}`;
    const habitat = k => k === 'fern' ? `<rect x="-190" y="-170" width="380" height="340" rx="24" fill="#d8f0e4"/>${sun(130, -116, 26)}<path d="M-190 100 C-90 80 80 116 190 90 V146 Q190 170 166 170 H-166 Q-190 170 -190 146Z" fill="#6b4f34"/>${frond(-90, 116, .8, '#51a851', '#2f6f35', -26)}${frond(80, 112, .86, '#5cb85c', '#2f6f35', 24)}${frond(-4, 124, .98, '#69c06a', '#2f6f35', 2)}${[[-140, -90], [-60, -130], [50, -90], [140, -30], [-150, 10]].map(([a, b]) => `<path d="M${a} ${b} q-9 14 0 20 q9 -6 0 -20z" fill="#4dabf7"/>`).join('')}` : `<rect x="-190" y="-170" width="380" height="340" rx="24" fill="#7fd0ea"/><path d="M-190 -112 q48 -18 95 0 t95 0 t95 0 t95 0" fill="none" stroke="#fff" stroke-width="7" ${RJ}/>${sun(130, -138, 20)}<path d="M-100 -112 L-150 70 M0 -112 L-20 90 M90 -112 L130 70" stroke="#fff" stroke-width="16" opacity=".25"/><path d="M-190 116 C-90 96 80 134 190 104 V146 Q190 170 166 170 H-166 Q-190 170 -190 146Z" fill="#f3dfa8"/>${coral(-90, 120, .8, '#ff8787', '#c92a2a')}${coral(60, 128, 1.05, '#ffa94d', '#d9480f')}${[[-40, -40], [110, -10], [-130, -70]].map(([a, b]) => `<g transform="translate(${a} ${b})"><path d="M-22 0 C-10 -16 14 -14 22 0 C14 14 -10 16 -22 0Z M22 0 l16 -11 v22z" fill="#ffd43b" stroke="#a67c00" stroke-width="3"/><circle cx="-10" cy="-3" r="3" fill="#1f2937"/></g>`).join('')}`;
    function env(k, p) {
      const t = ease(seg(p, .15, .85)), on = p > 0, end = p >= 1, name = k === 'fern' ? '고사리' : '산호';
      return svg(`${day()}${fossilOf(k, on ? lerp(400, 190, t) : 400)}${on ? `<g transform="translate(${f(lerp(900, 595, t))} 260)">${habitat(k)}</g>${chip(f(lerp(900, 595, t)), 66, `오늘날의 ${name}`, 34)}` : ''}${chip(on ? lerp(400, 190, t) : 400, 66, `${name} 화석`, 34)}${end ? done_(k === 'fern' ? '옛날에도 따뜻하고 습한 육지였을 거예요' : '옛날에는 따뜻하고 얕은 바다였을 거예요', 32) : ''}`, `${name} 화석과 오늘날의 ${name}`);
    }
    const summit = () => svg(`${day('#d9ecfb')}${sun(690, 90, 34)}<path d="M20 470 L220 210 L292 268 L392 112 L478 232 L546 190 L790 470Z" fill="#8a9b6c" stroke="#56683f" stroke-width="6" ${RJ}/><path d="M344 186 L392 112 L442 182 L418 172 L398 196 L374 174Z" fill="#fff" stroke="#b9d6ec" stroke-width="4" ${RJ}/><path d="M410 140 L530 120" stroke="#495057" stroke-width="5" stroke-dasharray="8 8"/><circle cx="410" cy="140" r="12" fill="none" stroke="#e8590c" stroke-width="6"/><g transform="translate(612 196)"><circle r="104" fill="#c9b08c" stroke="#e8590c" stroke-width="8"/>${coral(0, 76, .82, '#8a6e52', '#5a4332')}</g><path d="M0 470 H800 V500 H0Z" fill="#6f8a55"/>${chip(160, 90, '높은 산꼭대기', 40)}`, '산꼭대기에서 나온 산호 화석');
    const FIRST = ['옛날에 그곳이 바다였어요', '누가 가져다 놓았어요', '산에서도 산호가 살아요', '아직 잘 모르겠어요'];
    const KW = ['화석의 생김새를 보고', '지금 동물을 떠올려 보고', '책에서 본 것 같아서', G];
    const DIG = [
      { k: 'skull', btn: '🦷 머리뼈', q: '<em>뾰족하고 날카로운 이빨</em>! 이 공룡은 무엇을 먹었을까?', picks: [['M', '다른 동물'], ['P', '풀과 나뭇잎']], whys: KW, go: '🔎 추리하기', ans: ['M'], ms: 4200, play: p => dig('skull', p), result: { name: '머리뼈 화석', what: '다른 동물을 잡아먹음', note: '날카로운 이빨로 추리' } },
      { k: 'step', btn: '🐾 발자국', q: '<em>줄지어</em> 이어진 발자국! 무엇을 알 수 있을까?', picks: [['W', '걸어서 이동했어요'], ['S', '한자리에만 있었어요']], whys: KW, go: '🔎 추리하기', ans: ['W'], ms: 4600, play: p => dig('step', p), result: { name: '발자국 화석', what: '걸어서 이동함', note: '이어진 발자국으로 추리' } },
      { k: 'egg', btn: '🥚 둥근 것', q: '둥근 것이 <em>여러 개 모인</em> 화석! 무엇을 알 수 있을까?', picks: [['E', '알을 낳았어요'], ['B', '새끼를 바로 낳았어요']], whys: KW, go: '🔎 추리하기', ans: ['E'], ms: 4200, play: p => dig('egg', p), result: { name: '알 화석', what: '알을 낳음', note: '모여 있는 알로 추리' } },
    ];
    const EW = ['지금 그 생물이 사는 곳을 떠올려서', '화석이 그곳에서 나와서', '모양이 그럴듯해서', G];
    const ENV = [
      { k: 'fern', btn: '🌿 고사리 화석', q: '<em>고사리</em> 화석이 나온 곳은 옛날에 어떤 곳이었을까?', picks: [['L', '따뜻하고 습한 육지'], ['I', '얼음으로 덮인 바다'], ['D', '비가 없는 모래사막']], whys: EW, go: '🔎 견주어 보기', ans: ['L'], ms: 4200, play: p => env('fern', p), result: { name: '고사리 화석', what: '따뜻하고 습한 육지', note: '오늘날 고사리가 잘 자라는 곳과 견줌' } },
      { k: 'coral', btn: '🪸 산호 화석', q: '<em>산호</em> 화석이 나온 곳은 옛날에 어떤 곳이었을까?', picks: [['S', '따뜻하고 얕은 바다'], ['F', '육지의 숲'], ['D', '비가 없는 모래사막']], whys: EW, go: '🔎 견주어 보기', ans: ['S'], ms: 4200, play: p => env('coral', p), result: { name: '산호 화석', what: '따뜻하고 얕은 바다', note: '오늘날 산호가 사는 곳과 견줌' } },
    ];
    const keepSafe = () => svg(`${day('#f4f0e8')}<rect x="150" y="90" width="500" height="290" rx="16" fill="#e7f5ff" fill-opacity=".8" stroke="#4a8cb8" stroke-width="7"/>${slab(230, 140, 340, 210)}${fishBone(398, 244, 1.1)}<path d="M180 110 L250 110 L190 200Z" fill="#fff" opacity=".6"/><rect x="180" y="380" width="440" height="70" rx="8" fill="#a9855a" stroke="#74552f" stroke-width="5"/>${chip(400, 58, '박물관에서 지켜요', 40)}`, '유리 진열장에 보존한 화석');
    const card = i => i === 0 ? dig('skull', 1) : i === 1 ? dig('step', 1) : i === 2 ? env('coral', 1) : keepSafe();
    const Q_MYTH = [
      { q: '친구가 말해요. “화석으로는 <em>생김새</em>밖에 알 수 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['발자국과 알 화석으로 무엇을 알았나요?'], why: '맞아요! <em>생활 모습</em>과 살던 <em>환경</em>도 추리할 수 있어요.', art: s => s ? dig('step', 1) : talk('“화석은 생김새만', '알려 줘.”') },
      { q: '친구가 말해요. “산에서 산호 화석이 나왔으니 산호는 <em>산에서</em> 살았어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['오늘날 산호는 어디에서 사나요?'], why: '맞아요! 그곳이 옛날에는 <em>바다</em>였고, 오랜 시간 뒤 땅 위로 올라온 거예요.', art: s => s ? env('coral', 1) : summit() },
    ];
    const Q_PRAC = [
      { q: '<em>따뜻하고 얕은 바다</em>였다는 것을 알려 주는 화석은?', opts: ['산호 화석', '고사리 화석', '공룡 알 화석'], ans: '산호 화석', hints: ['바다에서 사는 것은?'], why: '맞아요! <em>산호</em>는 따뜻하고 얕은 바다에서 살아요.', art: s => s ? env('coral', 1) : note(['따뜻하고 얕은 바다']) },
      { q: '옛날 환경을 추리할 때 <em>무엇과 견줄까</em>?', opts: ['오늘날 비슷한 생물이 사는 곳', '화석의 무게', '화석을 찾은 사람의 집'], ans: '오늘날 비슷한 생물이 사는 곳', hints: ['고사리 화석 때 무엇을 봤나요?'], why: '맞아요! <em>오늘날 생물</em>과 견주어 추리해요.', art: s => s ? env('fern', 1) : note(['옛날에는 어떤 곳?']) },
      { q: '화석을 <em>잘 보존</em>해야 하는 까닭은?', opts: ['망가지면 다시 만들 수 없어서', '금방 다시 생겨서', '무거워서'], ans: '망가지면 다시 만들 수 없어서', hints: ['화석이 만들어지는 데 걸리는 시간은?'], why: '맞아요! 화석은 <em>옛날을 알려 주는</em> 하나뿐인 자료예요.', art: () => keepSafe() },
      { q: '<em>화석의 가치를 알리는 안내문</em>에 넣기 알맞지 <em>않은</em> 말은?', opts: ['예쁜 화석은 깨서 가져가요', '화석으로 옛 생물을 알 수 있어요', '화석을 발견하면 건드리지 말고 알려요'], ans: '예쁜 화석은 깨서 가져가요', hints: ['화석을 지키는 말일까요?'], why: '맞아요! 화석은 <em>함부로 캐거나 깨지 않아요</em>.', art: () => keepSafe() },
    ];
    window.SROOM.add({
      id: 's5115', labStep: 2, reviewLabel: '🔍 공룡 화석 다시 보기',
      steps: [
        S_.hook({ art: summit, text: () => `${S.name}, 높은 <em>산꼭대기</em> 바위에서 <em>산호 화석</em>이 나왔대요. 왜 여기에?`, sub: '화석 탐정이 되어 봐요!' }),
        S_.first({ art: summit, q: '산꼭대기의 <em>산호 화석</em>, 어떻게 된 걸까?', opts: FIRST }),
        S_.trials({ key: 'dig', cols: 'c3', head: '<em>공룡 화석</em>에서 어떻게 살았는지 추리해요.', art: k => dig(k || 'skull', 0), thumb: k => thumbOf(dig(k, 1)), cases: DIG, after: conclude('이빨, 발자국, 알 화석으로 공룡의 생김새와 생활 모습을 추리할 수 있어요.') }),
        S_.trials({ key: 'env', head: '<em>옛날의 환경</em>도 알 수 있을까요?', art: k => env(k || 'fern', 0), thumb: k => thumbOf(env(k, 1)), cases: ENV, after: conclude('화석의 생물과 닮은 오늘날 생물이 사는 곳을 견주면 옛날 환경을 추리할 수 있어요.') }),
        S_.concept({ head: '화석이 알려 주는 것! 카드를 눌러요.', cards: ['화석으로 옛날 생물의 <em>생김새</em>를 알 수 있어요.', '이빨, 발자국, 알 화석으로 <em>생활 모습</em>을 추리해요.', '오늘날 생물이 사는 곳과 견주어 옛날 <em>환경</em>을 추리해요.', '화석은 만들어지는 데 <em>아주 오래</em> 걸려요. 그래서 <em>잘 보존</em>해야 해요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: summit, opts: FIRST, q: '<em>산꼭대기의 산호 화석</em>이 알려 주는 것을 말해 봐요.', wonders: ['공룡의 피부색도 알 수 있을까?', '우리나라 어디에서 공룡 화석이 나올까?', '바다였던 땅이 어떻게 올라왔을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 화석 탐정 성공!`,
      qNames: { m0: '알 수 있는 것', m1: '산의 산호 화석', p0: '바다 화석', p1: '견주는 대상', p2: '보존 까닭', p3: '안내문' },
      preds: predsOf([['dig', DIG], ['env', ENV]]),
      talk: ['박물관이나 책에서 화석 사진을 보고 “어떻게 살았을 것 같아? 왜?” 물어봐 주세요.', '우리나라에도 공룡 발자국 화석이 있는 곳(경남 고성, 전남 해남 등)을 지도에서 찾아볼까?'],
      limits: ['공룡의 색깔과 생김새는 뼈를 바탕으로 상상해 그린 것이에요.', '산호 가운데에는 깊고 차가운 바다에 사는 것도 있어요. 여기서는 따뜻하고 얕은 바다의 산호를 말해요.', '고사리는 여러 환경에서 살아요. 잘 자라는 곳을 견주어 추리한 거예요.'],
    });
  }
})();
