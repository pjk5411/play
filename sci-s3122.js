/* =========================================================
   과학 탑 3학년 「곤충의 몸」(s3122) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과02-01] (2022 개정)
   단원: 동물의 생활 — 곤충의 생김새
   질문(개미와 거미) → 처음 생각 → “다리가 있나요?”로는 안 갈라짐(막힘)
   → 다리 수·몸의 부분 세기 → 개미 몸 살펴보기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { at } = window.SROOM.animals;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'in' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const bg = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;

  /* ---------- 위(또는 아래)에서 본 곤충·거미 (머리가 위쪽) ---------- */
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const PC = { head: '#f59e0b', thorax: '#22c55e', abdomen: '#3b82f6' };
  const limb = (d, col, w = 7, line = '#1f1410') => `<path d="${d}" fill="none" stroke="${line}" stroke-width="${w + 4}" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`;
  const mirror = list => list.concat(list.map(pts => pts.map(([x, y]) => [-x, y])));
  const path = pts => 'M' + pts.map(p => p.join(' ')).join(' L');
  const byTop = list => list.slice().sort((a, b) => (Math.sign(a[0][0]) - Math.sign(b[0][0])) || a[a.length - 1][1] - b[b.length - 1][1]);
  /* 다리: n개까지 빨갛게 칠하고 번호를 붙임 */
  function legs(list, col, n, w) {
    const ordered = byTop(list);
    return ordered.map((pts, i) => limb(path(pts), i < n ? '#ef4444' : col, w)).join('');
  }
  function numbers(list, n) {
    return byTop(list).slice(0, n).map((pts, i) => { const [x, y] = pts[pts.length - 1], x2 = x + Math.sign(x) * 15, y2 = y + 2; return `<circle cx="${x2}" cy="${y2}" r="13" fill="#fff" stroke="#b91c1c" stroke-width="3"/><text x="${x2}" y="${y2 + 6.5}" font-size="19" text-anchor="middle" fill="#b91c1c">${i + 1}</text>`; }).join('');
  }
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#111827"/><circle cx="${x + r * .3}" cy="${y - r * .3}" r="${r * .32}" fill="#fff"/>`;
  /* o.parts = 색칠할 부분 수(0~3), o.n = 번호 붙인 다리 수, o.hl = 눌러 본 부분 */
  const tone = (o, part, base, i) => (o.hl === part || (o.parts || 0) > i) ? PC[part] : base;
  const halo = (on, d, sw = 14) => on ? `<path d="${d}" fill="none" stroke="#fde047" stroke-width="${sw}" opacity=".95" ${RJ}/>` : '';

  const ANT_LEGS = mirror([[[12, -48], [52, -76], [68, -106], [80, -112]], [[15, -30], [66, -36], [90, -12], [102, -8]], [[12, -14], [56, 16], [68, 70], [80, 86]]]);
  const ANT_FEEL = 'M10 -108 L34 -138 L64 -134 M-10 -108 L-34 -138 L-64 -134';
  function antTop(x, y, sc, o = {}) {
    const H = 'M0 -116 C22 -116 30 -100 29 -86 C28 -70 16 -62 0 -62 C-16 -62 -28 -70 -29 -86 C-30 -100 -22 -116 0 -116 Z';
    const T = 'M0 -63 C15 -63 19 -48 17 -36 C16 -20 13 -6 0 -4 C-13 -6 -16 -20 -17 -36 C-19 -48 -15 -63 0 -63 Z';
    const A = 'M0 14 C28 14 38 38 36 60 C34 86 16 108 0 112 C-16 108 -34 86 -36 60 C-38 38 -28 14 0 14 Z';
    return `<g transform="translate(${x} ${y}) scale(${sc})">
      ${halo(o.hl === 'legs', ANT_LEGS.map(path).join(' '), 18)}${halo(o.hl === 'feel', ANT_FEEL, 18)}
      ${legs(ANT_LEGS, o.hl === 'legs' ? '#ef4444' : '#4a2c22', o.n || 0, 7)}
      <path d="${ANT_FEEL}" fill="none" stroke="${o.hl === 'feel' ? '#ef4444' : '#7c4a35'}" stroke-width="4" ${RJ}/><g fill="${o.hl === 'feel' ? '#ef4444' : '#7c4a35'}"><circle cx="64" cy="-134" r="4.5"/><circle cx="-64" cy="-134" r="4.5"/></g>
      ${limb('M0 -6 L0 16', '#4a2c22', 9)}
      ${halo(o.hl === 'head', H)}${halo(o.hl === 'thorax', T)}${halo(o.hl === 'abdomen', A)}
      <path d="M-10 -112 C-16 -124 -4 -128 -2 -118 M10 -112 C16 -124 4 -128 2 -118" fill="none" stroke="#1f1410" stroke-width="5" ${RJ}/>
      <path d="${H}" fill="${tone(o, 'head', '#6b3a2c', 0)}" stroke="#1f1410" stroke-width="4"/>${eye(-20, -92, 7)}${eye(20, -92, 7)}
      <path d="${T}" fill="${tone(o, 'thorax', '#7a4636', 1)}" stroke="#1f1410" stroke-width="4"/>
      <path d="${A}" fill="${tone(o, 'abdomen', '#6b3a2c', 2)}" stroke="#1f1410" stroke-width="4"/>
      <path d="M-30 44 Q0 54 30 44 M-34 66 Q0 78 34 66 M-26 88 Q0 98 26 88" fill="none" stroke="#1f1410" stroke-width="3" opacity=".55"/>
      ${numbers(ANT_LEGS, o.n || 0)}</g>`;
  }

  const SPI_LEGS = mirror([[[14, -56], [42, -102], [52, -134]], [[24, -44], [76, -74], [104, -94]], [[26, -26], [84, -18], [112, 8]], [[20, -12], [68, 28], [82, 94]]]);
  function spiderTop(x, y, sc, o = {}) {
    const C = 'M0 -70 C20 -70 32 -54 31 -36 C30 -16 18 -2 0 -2 C-18 -2 -30 -16 -31 -36 C-32 -54 -20 -70 0 -70 Z';
    const A = 'M0 4 C28 4 44 26 42 50 C40 78 22 96 0 96 C-22 96 -40 78 -42 50 C-44 26 -28 4 0 4 Z';
    const two = o.parts || 0;
    return `<g transform="translate(${x} ${y}) scale(${sc})">
      ${legs(SPI_LEGS, '#57473f', o.n || 0, 7)}
      <path d="M-8 -68 q-6 -10 2 -16 M8 -68 q6 -10 -2 -16" fill="none" stroke="#1f1410" stroke-width="6" ${RJ}/>
      ${limb('M0 -6 L0 8', '#57473f', 9)}
      <path d="${C}" fill="${two > 0 ? '#f59e0b' : '#6d5a4f'}" stroke="#1f1410" stroke-width="4"/>${eye(-9, -58, 5)}${eye(9, -58, 5)}${eye(-18, -50, 3.2)}${eye(18, -50, 3.2)}
      <path d="${A}" fill="${two > 1 ? '#3b82f6' : '#5c4a41'}" stroke="#1f1410" stroke-width="4"/>
      <path d="M-14 26 Q0 40 14 26 M-20 50 Q0 66 20 50" fill="none" stroke="#e7d6c8" stroke-width="5" ${RJ} opacity=".75"/>
      ${numbers(SPI_LEGS, o.n || 0)}</g>`;
  }

  /* 나비: 아래(배 쪽)에서 본 모습 — 다리가 날개 앞에 보임 */
  const BF_LEGS = mirror([[[9, -52], [32, -72], [40, -98]], [[11, -40], [48, -40], [68, -14]], [[9, -28], [34, -2], [44, 34]]]);
  function butterflyUnder(x, y, sc, o = {}) {
    const wing = s => `<g transform="scale(${s} 1)"><path d="M8 -46 C30 -108 96 -130 116 -104 C132 -82 104 -38 14 -30 Z" fill="#fffdf2" stroke="#57534e" stroke-width="4"/><path d="M12 -28 C66 -32 112 -4 100 34 C86 76 32 56 8 -8 Z" fill="#fdf6d8" stroke="#57534e" stroke-width="4"/><path d="M14 -40 L96 -108 M16 -36 L104 -70 M16 -18 L86 26 M12 -12 L48 46" fill="none" stroke="#cfc9b8" stroke-width="2.5"/><circle cx="84" cy="-86" r="9" fill="#57534e"/></g>`;
    const H = 'M0 -88 C12 -88 17 -80 17 -72 C17 -62 9 -56 0 -56 C-9 -56 -17 -62 -17 -72 C-17 -80 -12 -88 0 -88 Z';
    const T = 'M0 -58 C12 -58 15 -46 14 -38 C13 -26 9 -18 0 -18 C-9 -18 -13 -26 -14 -38 C-15 -46 -12 -58 0 -58 Z';
    const A = 'M0 -18 C12 -18 14 -2 13 14 C11 40 7 62 0 70 C-7 62 -11 40 -13 14 C-14 -2 -12 -18 0 -18 Z';
    return `<g transform="translate(${x} ${y}) scale(${sc})">${wing(1)}${wing(-1)}
      ${limb('M-7 -86 L-30 -128 M7 -86 L30 -128', '#44403c', 3.5)}<circle cx="-31" cy="-130" r="6" fill="#1c1917"/><circle cx="31" cy="-130" r="6" fill="#1c1917"/>
      <path d="${H}" fill="${tone(o, 'head', '#57534e', 0)}" stroke="#1c1917" stroke-width="3.5"/>${eye(-12, -76, 6)}${eye(12, -76, 6)}
      <path d="${T}" fill="${tone(o, 'thorax', '#6b6560', 1)}" stroke="#1c1917" stroke-width="3.5"/>
      <path d="${A}" fill="${tone(o, 'abdomen', '#57534e', 2)}" stroke="#1c1917" stroke-width="3.5"/>
      ${legs(BF_LEGS, '#44403c', o.n || 0, 5)}${numbers(BF_LEGS, o.n || 0)}</g>`;
  }

  /* 잠자리: 아래에서 본 모습 */
  const DF_LEGS = mirror([[[10, -62], [34, -84], [30, -108]], [[13, -52], [48, -50], [62, -28]], [[10, -42], [34, -18], [42, 10]]]);
  function dragonflyUnder(x, y, sc, o = {}) {
    const wing = s => `<g transform="scale(${s} 1)" fill="#dbeafe" fill-opacity=".85" stroke="#64748b" stroke-width="3"><path d="M10 -56 C50 -84 130 -100 164 -88 C176 -74 140 -58 12 -46 Z"/><path d="M10 -44 C60 -52 130 -40 156 -16 C154 4 90 -6 10 -34 Z"/></g>`;
    const H = 'M0 -100 C22 -100 30 -90 30 -82 C28 -70 16 -66 0 -66 C-16 -66 -28 -70 -30 -82 C-30 -90 -22 -100 0 -100 Z';
    const T = 'M0 -68 C13 -68 17 -58 16 -48 C15 -36 10 -28 0 -28 C-10 -28 -15 -36 -16 -48 C-17 -58 -13 -68 0 -68 Z';
    const A = 'M0 -28 C10 -28 11 -10 10 20 C9 64 8 100 0 126 C-8 100 -9 64 -10 20 C-11 -10 -10 -28 0 -28 Z';
    return `<g transform="translate(${x} ${y}) scale(${sc})">${wing(1)}${wing(-1)}
      <path d="M-8 -100 l-6 -12 M8 -100 l6 -12" stroke="#1f2937" stroke-width="3" ${RJ}/>
      <path d="${H}" fill="${tone(o, 'head', '#2f6f4f', 0)}" stroke="#14332a" stroke-width="3.5"/>${eye(-19, -84, 10)}${eye(19, -84, 10)}
      <path d="${T}" fill="${tone(o, 'thorax', '#3f8f66', 1)}" stroke="#14332a" stroke-width="3.5"/>
      <path d="${A}" fill="${tone(o, 'abdomen', '#2f6f4f', 2)}" stroke="#14332a" stroke-width="3.5"/>
      <path d="M-10 -4 h20 M-10 20 h20 M-9 46 h18 M-8 72 h16 M-6 96 h12" stroke="#14332a" stroke-width="3" opacity=".7"/>
      ${legs(DF_LEGS, '#1f2937', o.n || 0, 5)}${numbers(DF_LEGS, o.n || 0)}</g>`;
  }

  const legend = (names, k) => names.slice(0, k).map((n, i) => { const y = 74 + i * 58, c = (names.length === 2 ? [PC.head, PC.abdomen] : [PC.head, PC.thorax, PC.abdomen])[i]; return `<rect x="628" y="${y - 30}" width="156" height="46" rx="23" fill="#fff" stroke="${c}" stroke-width="4"/><circle cx="654" cy="${y - 7}" r="12" fill="${c}"/>${chip(722, y + 3, n, 28)}`; }).join('');
  const BUG = {
    ant: { name: '개미', f: antTop, parts: ['머리', '가슴', '배'], legs: 6, y: 262, sc: 1.6 },
    spider: { name: '거미', f: spiderTop, parts: ['머리가슴', '배'], legs: 8, y: 268, sc: 1.6 },
    butterfly: { name: '나비', f: butterflyUnder, parts: ['머리', '가슴', '배'], legs: 6, y: 278, sc: 1.6, view: '아래에서 본 모습' },
    dragonfly: { name: '잠자리', f: dragonflyUnder, parts: ['머리', '가슴', '배'], legs: 6, y: 250, sc: 1.55, view: '아래에서 본 모습' },
  };
  /* p: 0 → 그냥 모습, 앞 절반 다리 세기, 뒤 절반 몸의 부분 색칠 */
  function bugScene(k, p = 0, o = {}) {
    const b = BUG[k], n = Math.floor(clamp((p - .05) / .55) * b.legs + .001), parts = Math.floor(clamp((p - .62) / .3) * b.parts.length + .001);
    return svg(`${bg()}${b.f(380, b.y, b.sc, { n, parts })}${chip(86, 60, b.name, 40)}${b.view ? chip(130, 476, b.view, 28, '#475569') : ''}${legend(b.parts, parts)}${n ? chip(704, 470, `다리 ${n}개`, 36, '#b91c1c') : ''}`, b.name + (p >= 1 ? ` 다리 ${b.legs}개, 몸 ${b.parts.length}부분` : ''), o.cls || '');
  }
  const pair = (o = {}) => svg(`${bg()}${panel(16, 16, 376, 468)}${panel(408, 16, 376, 468)}${antTop(204, 236, 1.3)}${spiderTop(596, 242, 1.3)}${chip(204, 462, '개미', 36)}${chip(596, 462, '거미', 36)}`, '개미와 거미', o.cls || '');
  /* “다리가 있나요?” 기준으로 나누기 */
  function critScene(p = 0, o = {}) {
    const k = Math.floor(clamp((p - .1) / .7) * 3 + .001);
    return svg(`${bg()}${panel(16, 24, 500, 452)}${panel(532, 24, 252, 452)}${chip(266, 76, '다리가 있어요', 36, '#047857')}${chip(658, 76, '다리가 없어요', 34, '#b45309')}
      ${k > 0 ? antTop(146, 272, .92) + chip(146, 440, '개미', 32) : ''}${k > 1 ? spiderTop(384, 278, .92) + chip(384, 440, '거미', 32) : ''}${k > 2 ? at('snail', 650, 300, 1.25) + chip(658, 440, '달팽이', 32) : ''}`, p >= 1 ? '개미와 거미는 다리가 있는 무리, 달팽이는 다리가 없는 무리' : '두 무리', o.cls || '');
  }

  /* ---------- 개미 몸 살펴보기 ---------- */
  const PARTS = [
    ['head', '머리', '눈과 입, <b>더듬이</b>가 있어요.'],
    ['thorax', '가슴', '<b>다리</b>가 모두 여기에 붙어 있어요.'],
    ['abdomen', '배', '마디가 있고, <b>다리는 없어요.</b>'],
    ['legs', '다리', '왼쪽 3개, 오른쪽 3개. <b>3쌍, 6개</b>예요.'],
    ['feel', '더듬이', '머리에 <b>2개</b>. 냄새를 맡고 더듬어 알아봐요.'],
  ];
  const partScene = (hl, o = {}) => svg(`${bg()}${antTop(400, 262, 1.65, { hl })}${hl ? chip(690, 64, PARTS.find(p => p[0] === hl)[1], 40, '#0b63c5') : ''}`, '개미 몸' + (hl ? ': ' + PARTS.find(p => p[0] === hl)[1] : ''), o.cls || '');
  function partLab() {
    const st = api.st, T = st.tr.parts || (st.tr.parts = []);
    api.setArt(partScene(T[T.length - 1]));
    api.add('<div class="srm-say">돋보기로 <em>개미 몸</em>을 살펴봐요. 다섯 곳을 모두 눌러 봐요.</div>');
    const keys = api.add('<div class="srm-opts c3"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    const card = k => { const p = PARTS.find(x => x[0] === k); return api.el(`<div class="srm-res"><div><b>${p[1]}</b>: ${p[2]}</div></div>`); };
    T.forEach(k => out.appendChild(card(k)));
    let asked = false;
    const done = () => {
      if (asked) return; asked = true;
      api.ask('attach', { q: '개미의 <em>다리 6개</em>는 몸의 어느 부분에 붙어 있나요?', opts: ['머리', '가슴', '배'], ans: '가슴', keepOrder: true, cls: 'c3', hints: ['“다리”와 “가슴”을 다시 눌러 살펴봐요.', '머리와 배 사이, 가운데 부분이에요.'], why: '맞아요! 다리 6개는 모두 <em>가슴</em>에 붙어 있어요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    api.next(null, false);
    PARTS.forEach(([k, name]) => {
      const b = api.el(`<button class="srm-opt${T.includes(k) ? ' sel' : ''}">${name}</button>`); keys.appendChild(b);
      b.onclick = () => {
        SFX.pop(); api.setArt(partScene(k)); b.classList.add('sel');
        if (!T.includes(k)) { T.push(k); api.keepState(); const c = card(k); out.appendChild(c); api.reveal(c); api.speak(c.textContent); }
        if (T.length === PARTS.length) done();
      };
    });
    if (T.length === PARTS.length) done();
  }

  /* ---------- 개념·오개념·연습 ---------- */
  function conceptArt(i) {
    if (i === 0) return bugScene('ant', 1);
    if (i === 1) return partScene('feel');
    if (i === 2) return svg(`${bg()}${panel(16, 16, 376, 468)}${panel(408, 16, 376, 468)}${butterflyUnder(204, 252, 1.35)}${antTop(596, 236, 1.3)}${chip(204, 462, '날개 있는 나비', 30)}${chip(596, 462, '날개 없는 일개미', 30)}`, '날개 있는 나비와 날개 없는 일개미');
    return bugScene('spider', 1);
  }
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const antOnly = () => svg(`${bg()}${antTop(400, 262, 1.65)}`, '개미를 위에서 본 모습');
  const trio = () => svg(`${bg()}${panel(8, 70, 258, 360)}${panel(271, 70, 258, 360)}${panel(534, 70, 258, 360)}${at('snail', 130, 310, 1.25)}${antTop(400, 250, .95)}${butterflyUnder(663, 270, .95)}${chip(137, 408, '달팽이', 32)}${chip(400, 408, '개미', 32)}${chip(663, 408, '나비', 32)}`, '달팽이, 개미, 나비');
  const Q_MYTH = [
    { q: '친구가 말해요. “거미는 작고 다리가 많으니까 <em>곤충</em>이야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['거미의 다리를 세었을 때 몇 개였나요?', '거미의 몸은 몇 부분이었나요?'], why: '맞아요! 거미는 <em>다리 8개</em>, 몸이 <em>머리가슴·배 두 부분</em>이라서 곤충이 아니에요.', art: s => s ? bugScene('spider', 1) : talk('“거미는 작고 다리가 많으니까', '곤충이야.”') },
    { q: '친구가 말해요. “<em>날개가 없으면</em> 곤충이 아니야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['우리가 살펴본 개미에게 날개가 있었나요?', '곤충은 몸의 부분과 다리 수를 봐요.'], why: '맞아요! 일개미는 날개가 없지만 <em>머리·가슴·배</em>와 <em>다리 6개</em>가 있는 곤충이에요.', art: s => s ? bugScene('ant', 1) : talk('“날개가 없으면', '곤충이 아니야.”') },
  ];
  const Q_PRAC = [
    { q: '곤충의 몸은 <em>몇 부분</em>으로 나뉘나요?', opts: ['두 부분', '세 부분', '네 부분'], ans: '세 부분', keepOrder: true, cls: 'c3', hints: ['개미 그림에서 잘록한 곳을 찾아봐요.', '머리, 그다음은?'], why: '맞아요! <em>머리·가슴·배</em> 세 부분이에요.', art: s => s ? bugScene('ant', 1) : antOnly() },
    { q: '처음 보는 동물 친구, <em>잠자리</em>예요. 곤충일까요?', opts: ['곤충이에요. 다리 6개, 몸 세 부분이라서', '곤충이 아니에요. 날개가 커서'], ans: '곤충이에요. 다리 6개, 몸 세 부분이라서', hints: ['다리를 한 개씩 세어 봐요.', '몸이 몇 부분인지 살펴봐요.'], why: '맞아요! 처음 보는 동물도 <em>다리 수와 몸의 부분</em>을 보면 알 수 있어요.', art: s => bugScene('dragonfly', s ? 1 : 0) },
    { q: '다음 중 <em>곤충이 아닌</em> 동물은?', opts: ['달팽이', '개미', '나비'], ans: '달팽이', cls: 'c3', hints: ['곤충은 다리가 6개예요.', '다리가 없는 동물을 찾아봐요.'], why: '맞아요! 달팽이는 <em>다리가 없어요</em>. 개미와 나비는 다리 6개인 곤충이에요.', art: () => trio() },
    { q: '새로 발견한 동물이 <em>다리 8개</em>, 몸은 <em>두 부분</em>이에요. 어느 쪽일까요?', opts: ['곤충이 아니에요', '곤충이에요'], ans: '곤충이 아니에요', cls: 'c2', hints: ['곤충의 다리는 몇 개였지요?', '거미를 떠올려 봐요.'], why: '맞아요! 곤충은 <em>다리 6개</em>, 몸이 <em>세 부분</em>이에요. 다리 8개, 두 부분은 거미와 닮았어요.', art: () => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${chip(400, 190, '다리 8개', 72)}${chip(400, 330, '몸 두 부분', 72)}`, '다리 8개, 몸 두 부분') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['작고 다리가 많으니 같은 무리예요', '생김새가 다르니 다른 무리예요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'crit', btn: '🦵 “다리가 있나요?”로 나누기', q: '개미, 거미, 달팽이를 <em>“다리가 있나요?”</em>로 나누면 개미와 거미는 어떻게 될까요?', picks: [['T', '같은 무리에 들어가요'], ['D', '다른 무리에 들어가요']], whys: ['둘 다 다리가 있어서', '생김새가 달라서', '다리 수가 달라서', '그냥 그럴 것 같아서'], go: '🔎 나눠 보기', ans: ['T'], ms: 2200, play: p => critScene(p), result: { name: '“다리가 있나요?”로 나누면', what: '개미와 거미는 같은 무리', note: '이 기준으로는 둘을 가를 수 없어요' } },
  ];
  const PK = [['63', '다리 6개, 몸 세 부분'], ['82', '다리 8개, 몸 두 부분'], ['83', '다리 8개, 몸 세 부분'], ['62', '다리 6개, 몸 두 부분']];
  const WHY = ['전에 본 적이 있어서', '작은 동물은 다리가 많아서', '그림에서 그렇게 보여서', '그냥 그럴 것 같아서'];
  const COUNT = ['ant', 'spider', 'butterfly'].map(k => ({
    k, btn: `${k === 'ant' ? '🐜' : k === 'spider' ? '🕷️' : '🦋'} ${BUG[k].name} 세어 보기`, q: `<em>${BUG[k].name}</em>의 다리는 몇 개이고, 몸은 몇 부분일까요?`, picks: PK, whys: WHY, go: '🔎 세어 보기', ans: [k === 'spider' ? '82' : '63'], ms: 3600, play: p => bugScene(k, p),
    result: { name: BUG[k].name, what: `다리 ${BUG[k].legs}개 · 몸 ${BUG[k].parts.join('·')}`, note: k === 'butterfly' ? '아래(배 쪽)에서 보면 다리가 잘 보여요' : k === 'spider' ? '더듬이가 없어요' : '머리에 더듬이가 있어요' },
  }));
  const THUMB = { crit: () => critScene(1, { cls: 'thumb' }), ant: () => bugScene('ant', 1, { cls: 'thumb' }), spider: () => bugScene('spider', 1, { cls: 'thumb' }), butterfly: () => bugScene('butterfly', 1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3122',
    labStep: 4,
    reviewLabel: '🔍 개미 몸 다시 보기',
    steps: [
      S_.hook({ art: () => pair(), text: () => `${S.name}, 개미와 거미를 만났어요. 둘 다 작고 다리가 많아요. 그럼 둘은 <em>같은 무리</em>일까요?`, sub: '눈으로 살펴보고 세어서 알아내 봐요!' }),
      S_.first({ art: () => pair(), q: '개미와 거미는 같은 무리일까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '지난 방의 <em>기준</em>으로 먼저 나눠 봐요.',
        art: () => critScene(0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '개미와 거미는 둘 다 다리가 있어요. 이 기준만으로는 둘의 다른 점을 알 수 없어요. 더 자세히 살펴봐야 해요!'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '돋보기로 더 자세히! <em>다리 수</em>와 <em>몸의 부분</em>을 세어 봐요. 셋 모두 해 봐요.',
        art: () => pair(), thumb: k => THUMB[k](), cases: COUNT, readyLabel: '개미 몸 자세히 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('diff', { q: '<em>거미</em>가 개미·나비와 다른 점은 무엇인가요?', opts: ['몸의 색깔', '다리 수와 몸의 부분 수', '몸의 크기'], ans: '다리 수와 몸의 부분 수', hints: ['아래에 쌓인 세 결과를 견주어 봐요.', '색이나 크기는 동물마다 달라도 같은 무리일 수 있어요.'], why: '맞아요! 개미와 나비는 <em>다리 6개, 몸 세 부분</em>이고, 거미는 <em>다리 8개, 몸 두 부분</em>이에요.' }, done);
        },
      }),
      partLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '몸이 <em>머리·가슴·배</em> 세 부분이고, <em>다리 6개(3쌍)</em>가 가슴에 붙은 동물을 <em>곤충</em>이라고 해요.',
          '곤충의 머리에는 <em>더듬이</em>가 1쌍(2개) 있어요.',
          '나비처럼 <em>날개</em>가 있는 곤충도 있고, 일개미처럼 날개가 없는 곤충도 있어요.',
          '<em>거미</em>는 몸이 머리가슴·배 두 부분이고 다리가 8개라서 <em>곤충이 아니에요</em>.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => pair(), opts: FIRST, q: '개미와 거미는 왜 <em>다른 무리</em>일까요? <em>내 말로</em> 설명해 봐요.',
        wonders: ['지네는 다리가 아주 많은데 무슨 무리일까?', '곤충도 뼈가 있을까?', '벌레는 모두 곤충일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 다리와 몸의 부분을 세어 곤충을 가려냈어요!`,
    qNames: { diff: '거미의 다른 점', attach: '다리가 붙은 곳', m0: '거미는 곤충?', m1: '날개 없으면 곤충 아님?', p0: '몸의 부분 수', p1: '잠자리는 곤충?', p2: '곤충이 아닌 동물', p3: '다리 8개·두 부분' },
    preds: rec => [['prior', PRIOR], ['conflict', COUNT]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“이 벌레는 곤충일까? 어디를 세어 보면 알 수 있을까?”', '산책하며 만난 작은 동물의 다리를 세어 보기 (만지지 않고 눈으로)'],
    limits: ['그림은 몸의 부분과 다리가 잘 보이게 단순하게 그렸어요. 머리·가슴·배의 색은 구분하려고 칠한 것이고 실제 색이 아니에요.', '거미의 입 옆에 있는 짧은 더듬이다리는 다리로 세지 않아 그리지 않았어요.', '실제 크기 비율과 달라요.'],
  });
  window.SROOM._art3122 = { antTop, spiderTop, butterflyUnder, dragonflyUnder, bugScene, pair, critScene, partScene, trio };
})();
