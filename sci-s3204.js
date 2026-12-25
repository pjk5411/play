/* =========================================================
   과학 탑 3학년 「고체·액체·기체」(s3204) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-02] (2022 개정)
   질문(주스·돌·풍선) → 처음 생각 → 돌 옮기기(아는 것) → 물 옮기기: 모양이 변해요(막히는 장면)
   → 양은? 공기는? → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'sl' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const table = y => `<rect x="0" y="${y}" width="800" height="${500 - y}" fill="#e7cfa8"/><path d="M0 ${y} H800" stroke="#b08d5c" stroke-width="6"/>`;
  /* ---------- 돌 ---------- */
  const stone = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-64 -8 L -52 -56 L -14 -84 L 34 -74 L 66 -40 L 60 -6 L 26 4 L -40 2Z" fill="#9aa3ad" stroke="#4b5563" stroke-width="5"/><path d="M-52 -56 L -16 -46 L -14 -84 M-16 -46 L 30 -40 L 66 -40 M30 -40 L 26 4" fill="none" stroke="#6b7280" stroke-width="4"/><circle cx="-34" cy="-22" r="5" fill="#7c8593"/><circle cx="44" cy="-20" r="4" fill="#7c8593"/></g>`;
  /* ---------- 그릇: 좁고 긴 컵 / 넓은 접시. 바닥 가운데 (0,0) ---------- */
  const TALL = { w: 100, h: 200 }, WIDE = { w: 200, h: 90 };
  const glass = (x, y, g, level = 0, col = '#5ab4e8') => {
    const { w, h } = g, x0 = x - w / 2, x1 = x + w / 2;
    const water = level > .5 ? `<rect x="${f(x0 + 4)}" y="${f(y - level)}" width="${w - 8}" height="${f(level - 3)}" fill="${col}" opacity=".88"/><path d="M${f(x0 + 4)} ${f(y - level)} H ${f(x1 - 4)}" stroke="#1f6f9c" stroke-width="5"/>` : '';
    return `${water}<path d="M${x0} ${y - h} V ${y - 8} Q ${x0} ${y} ${x0 + 8} ${y} H ${x1 - 8} Q ${x1} ${y} ${x1} ${y - 8} V ${y - h}" fill="#e9f7ff" fill-opacity=".22" stroke="#5d9fbd" stroke-width="7" ${RJ}/><path d="M${x0 + 14} ${y - h + 18} V ${y - 20}" stroke="#fff" stroke-width="8" opacity=".65" stroke-linecap="round"/>`;
  };
  // 물의 부피를 같게: 좁은 컵 100×150 = 15000, 넓은 접시 200 → 높이 75
  const H0 = 150, H1 = H0 * TALL.w / WIDE.w;
  /* 돌 옮기기 */
  function moveStone(p = 0, o = {}) {
    const k = ease(clamp((p - .1) / .75)), x = 180 + (580 - 180) * k, y = 400 - 8 - Math.sin(Math.PI * k) * 200;
    return svg(`${sky('#fff7ea')}${table(400)}${glass(180, 400, { w: 170, h: 120 })}${glass(580, 400, WIDE)}${stone(x, y)}${chip(400, 52, '돌을 다른 그릇으로 옮기기', 36)}${p >= 1 ? chip(400, 462, '돌의 모양은 그대로예요', 36, '#047857') : ''}`, p >= 1 ? '돌을 접시에 옮겨도 모양이 같아요' : '돌과 그릇 두 개', o.cls || '');
  }
  /* 기울인 그릇: 물의 겉면은 언제나 수평. lip = 따르는 쪽 가장자리, dir = 1(오른쪽) / -1(왼쪽), deg = 기울인 각도 */
  const corners = (g, L, dir, deg) => {
    const a = dir * deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const at = (dx, dy) => { const x = dx - dir * g.w / 2, y = dy + g.h; return [L[0] + x * c - y * s, L[1] + x * s + y * c]; };
    return { at, inner: [at(-g.w / 2 + 4, -g.h), at(g.w / 2 - 4, -g.h), at(g.w / 2 - 4, -3), at(-g.w / 2 + 4, -3)] };
  };
  const below = (poly, Y) => { const out = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if (a[1] >= Y) out.push(a); if ((a[1] - Y) * (b[1] - Y) < 0) { const t = (Y - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, Y]); } }); return out; };
  const area = poly => Math.abs(poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  const solve = (lo, hi, big) => { for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (big(m)) lo = m; else hi = m; } return (lo + hi) / 2; };
  // 가장자리에서 흘러넘치기 시작하는 각도
  const pourDeg = (g, L, dir, A) => solve(0, 65, d => area(below(corners(g, L, dir, d).inner, L[1])) > A);
  function tilted(g, L, dir, deg, A) {
    const { at, inner } = corners(g, L, dir, deg);
    let water = '';
    if (A > 80) {
      const ys = inner.map(q => q[1]), Y = solve(Math.min(...ys), Math.max(...ys), y => area(below(inner, y)) > A), poly = below(inner, Y);
      const top = poly.filter(q => Math.abs(q[1] - Y) < .5).map(q => q[0]);
      water = `<path d="M${poly.map(q => `${f(q[0])} ${f(q[1])}`).join('L')}Z" fill="#5ab4e8" opacity=".88"/><path d="M${f(Math.min(...top))} ${f(Y)} H ${f(Math.max(...top))}" stroke="#1f6f9c" stroke-width="5"/>`;
    }
    const P = (dx, dy) => at(dx, dy).map(f).join(' '), w = g.w / 2;
    return `${water}<path d="M${P(-w, -g.h)} L ${P(-w, -8)} Q ${P(-w, 0)} ${P(-w + 8, 0)} L ${P(w - 8, 0)} Q ${P(w, 0)} ${P(w, -8)} L ${P(w, -g.h)}" fill="#e9f7ff" fill-opacity=".22" stroke="#5d9fbd" stroke-width="7" ${RJ}/>`;
  }
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  /* 옮겨 붓기: from 그릇(바닥 가운데 x=fx)의 물을 to 그릇에 */
  function transfer(from, fx, dir, lipAt, amount, p) {
    const home = [fx + dir * from.w / 2, 400 - from.h];
    const up = ease(clamp(p / .15)), down = ease(clamp((p - .86) / .14)), k = clamp((p - .15) / .7);
    const A = amount * (1 - k), flow = p > .15 && k < 1;
    const L = p < .86 ? mix(home, lipAt, up) : mix(lipAt, home, down);
    const full = pourDeg(from, lipAt, dir, amount);
    const deg = p <= .15 ? full * up : p < .86 ? pourDeg(from, lipAt, dir, Math.max(A, 1)) : 65 * (1 - down);
    return { k, flow, cup: tilted(from, L, dir, deg, p < .86 ? A : 0) };
  }
  const WATER = (TALL.w - 8) * (H0 - 3);
  /* 물 옮기기: 좁은 컵 → 넓은 접시 */
  function pourWater(p = 0, o = {}) {
    const lip = [505, 252], t = transfer(TALL, 180, 1, lip, WATER, p), right = p <= .15 ? 0 : H1 * t.k;
    const stream = t.flow ? `<path d="M ${lip[0]} ${lip[1]} Q ${lip[0] + 34} ${lip[1] + 8} ${lip[0] + 38} ${f(395 - right)}" fill="none" stroke="#5ab4e8" stroke-width="13" stroke-linecap="round"/>` : '';
    return svg(`${sky('#fff7ea')}${table(400)}${glass(580, 400, WIDE, right)}${stream}${t.cup}${chip(400, 52, '물을 넓은 접시에 옮기기', 36)}${p >= 1 ? chip(400, 462, '물의 모양이 접시 모양이 되었어요', 36, '#0b63c5') : ''}`, p >= 1 ? '물이 넓고 낮은 모양이 되었어요' : '좁은 컵의 물과 넓은 접시', o.cls || '');
  }
  /* 다시 좁은 컵에 옮겨 높이 견주기 */
  function backWater(p = 0, o = {}) {
    const lip = [196, 188], t = transfer(WIDE, 580, -1, lip, (WIDE.w - 8) * (H1 - 3), p), left = p <= .15 ? 0 : H0 * t.k;
    const mark = `<path d="M ${180 - 68} ${400 - H0} H ${180 + 68}" stroke="#e5484d" stroke-width="5" stroke-dasharray="12 9"/>` + chip(62, 240, '처음', 30, '#b91c1c') + chip(62, 276, '높이', 30, '#b91c1c');
    const stream = t.flow ? `<path d="M ${lip[0]} ${lip[1]} Q 180 ${lip[1] + 6} 178 ${lip[1] + 40} L 178 ${f(396 - left)}" fill="none" stroke="#5ab4e8" stroke-width="13" stroke-linecap="round"/>` : '';
    return svg(`${sky('#fff7ea')}${table(400)}${glass(180, 400, TALL, left)}${stream}${t.cup}${mark}${chip(570, 60, '원래 컵에 다시 옮기기', 36)}${p >= 1 ? chip(400, 462, '물 높이가 처음과 같아요', 36, '#047857') : ''}`, p >= 1 ? '원래 컵에 부으니 처음 표시와 같은 높이예요' : '처음 높이를 표시한 컵과 접시의 물', o.cls || '');
  }
  /* 공기: 풍선에 넣은 공기의 모양 */
  function balloon(kind, p = 0, o = {}) {
    const k = ease(clamp((p - .1) / .8)), s = .2 + .8 * k;
    const pump = `<g transform="translate(130 400)" ${RJ}><path d="M-10 -200 V -250 M-50 -250 H 30" stroke="#4b5563" stroke-width="12" transform="translate(0 ${f(p < 1 ? Math.abs(Math.sin(p * 14)) * 34 : 0)})"/><rect x="-42" y="-200" width="64" height="196" rx="12" fill="#f2b84b" stroke="#8a5a12" stroke-width="5"/><rect x="-60" y="-8" width="100" height="14" rx="7" fill="#4b5563"/><path d="M22 -30 C 90 -20 130 -40 190 -40" fill="none" stroke="#4b5563" stroke-width="9"/></g>`;
    const round = `M0 0 C -40 -20 -118 -70 -118 -150 C -118 -222 -66 -262 0 -262 C 66 -262 118 -222 118 -150 C 118 -70 40 -20 0 0Z`;
    const long = `M0 0 C -26 -10 -50 -30 -50 -70 L -50 -270 C -50 -310 -26 -322 0 -322 C 26 -322 50 -310 50 -270 L 50 -70 C 50 -30 26 -10 0 0Z`;
    const body = `<g transform="translate(470 ${360}) scale(${f(s)})"><path d="${kind === 'round' ? round : long}" fill="${kind === 'round' ? '#f26b7a' : '#8b7cf0'}" stroke="${kind === 'round' ? '#a32b3c' : '#4a3da8'}" stroke-width="${f(6 / s)}" ${RJ}/><path d="M-30 -230 C -54 -210 -62 -184 -62 -160" fill="none" stroke="#fff" stroke-width="${f(12 / s)}" opacity=".6" ${RJ} transform="${kind === 'round' ? '' : 'translate(18 -40)'}"/></g><path d="M470 ${360} l -14 22 h 28Z" fill="${kind === 'round' ? '#a32b3c' : '#4a3da8'}"/><path d="M320 360 C 370 366 420 390 470 378" fill="none" stroke="#4b5563" stroke-width="9" stroke-linecap="round"/>`;
    const air = k > .2 ? Array.from({ length: 9 }, (_, i) => `<circle cx="${f(470 + ((i % 3) - 1) * (kind === 'round' ? 56 : 24) * s)}" cy="${f(360 - (60 + Math.floor(i / 3) * (kind === 'round' ? 70 : 90)) * s)}" r="7" fill="#fff" opacity=".85"/>`).join('') : '';
    const name = kind === 'round' ? '둥근 풍선' : '긴 풍선';
    return svg(`${sky('#eef6ff')}${table(400)}${pump}${body}${air}${chip(250, 56, `${name}에 공기 넣기`, 36)}${p >= 1 ? chip(400, 462, '공기가 풍선 모양대로 가득 찼어요', 36, '#4c1d95') : ''}`, p >= 1 ? `${name} 안에 공기가 가득 찼어요` : `${name}와 공기 펌프`, o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const juice = (x, y) => glass(x, y, { w: 120, h: 170 }, 120, '#ffa53d');
  const loon = (x, y, c = '#f26b7a', d = '#a32b3c') => `<g transform="translate(${x} ${y})"><path d="M0 0 C -30 -14 -82 -52 -82 -108 C -82 -158 -46 -186 0 -186 C 46 -186 82 -158 82 -108 C 82 -52 30 -14 0 0Z" fill="${c}" stroke="${d}" stroke-width="5"/><path d="M-22 -162 C -40 -148 -46 -130 -46 -112" fill="none" stroke="#fff" stroke-width="10" opacity=".6" stroke-linecap="round"/><path d="M0 0 q -12 26 6 46" fill="none" stroke="#6b7280" stroke-width="4"/></g>`;
  const three = (tags, o = {}) => svg(`${sky()}${[0, 1, 2].map(i => panel(14 + i * 262, 40, 248, 420)).join('')}${stone(138, 320, 1.3)}${juice(400, 320)}${loon(662, 270)}${tags ? chip(138, 400, '돌', 36) + chip(400, 400, '주스', 36) + chip(662, 400, '풍선 속 공기', 34) : ''}`, '돌, 주스, 풍선 속 공기', o.cls || '');
  const hookArt = () => three(true);
  const shapes = title => svg(`${sky('#fff7ea')}${table(400)}${glass(130, 400, TALL, H0)}${glass(400, 400, { w: 170, h: 140 }, H0 * 100 / 170)}${glass(650, 400, { w: 240, h: 90 }, H0 * 100 / 240)}${chip(400, 56, title, 36)}`, '모양이 다른 그릇에 담은 같은 양의 물');
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “풍선 속에는 <em>아무것도 없어</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['공기를 넣으면 풍선이 어떻게 되었나요?', '눈에 안 보인다고 없는 걸까요?'], why: '맞아요! 눈에 안 보여도 <em>공기</em>가 있어서 풍선이 부풀어요. 공기는 <em>기체</em>예요.', art: s => s ? balloon('round', 1) : talk('“풍선 속에는', '아무것도 없어.”') },
    { q: '친구가 말해요. “물은 접시에 옮기면 <em>양이 줄어들어</em>. 낮아졌잖아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['원래 컵에 다시 부었을 때를 떠올려 봐요.', '빨간 표시와 비교하면?'], why: '맞아요! <em>모양</em>은 변해도 <em>양(부피)</em>은 그대로예요. 넓게 퍼져서 낮아 보일 뿐이에요.', art: s => s ? backWater(1) : talk('“낮아졌으니까', '물이 줄었어.”') },
  ];
  const Q_PRAC = [
    { q: '<em>고체</em>는 어느 것일까요?', opts: ['지우개', '우유', '풍선 속 공기'], ans: '지우개', hints: ['그릇을 바꿔도 모양이 그대로인 것을 찾아요.', '손으로 잡을 수 있고 모양이 있어요.'], why: '맞아요! 지우개는 그릇을 바꿔도 모양이 그대로인 <em>고체</em>예요.', art: () => three(false) },
    { q: '주스를 긴 컵에서 둥근 그릇에 부으면?', opts: ['모양은 변하고 양은 그대로예요', '모양도 양도 그대로예요', '모양은 그대로, 양이 늘어요'], ans: '모양은 변하고 양은 그대로예요', hints: ['물 옮기기 실험을 떠올려 봐요.', '액체는 그릇 모양이 돼요.'], why: '맞아요! 주스는 <em>액체</em>예요. 모양은 그릇을 따라 변해도 양은 그대로예요.', art: s => s ? shapes('모양은 달라도 같은 양') : svg(`${sky('#fff7ea')}${table(400)}${juice(280, 400)}${glass(560, 400, { w: 200, h: 110 })}`, '주스가 담긴 컵과 빈 그릇') },
    { q: '그릇 안에서 <em>모양이 변하고, 그릇을 가득 채우는</em> 것은?', opts: ['기체', '고체', '모래 알갱이 하나'], ans: '기체', hints: ['풍선 모양을 따라 어디까지 찼나요?', '눈에 잘 안 보이는 것이에요.'], why: '맞아요! <em>기체</em>는 그릇 모양대로 퍼져서 그릇을 가득 채워요.', art: s => s ? balloon('long', 1) : balloon('long', 0) },
    { q: '연필, 물, 공기 가운데 <em>손으로 잡아 옮겨도 모양이 그대로</em>인 것은?', opts: ['연필', '물', '공기'], ans: '연필', hints: ['손에 들 수 있는 것을 생각해요.', '물은 손가락 사이로 흘러요.'], why: '맞아요! 연필은 <em>고체</em>라서 모양이 그대로예요. 물은 흐르고 공기는 손에 잡히지 않아요.', art: () => svg(`${sky()}${panel(100, 30, 600, 440)}${window.SROOM.matter ? window.SROOM.matter.obj('pencil', 'wood', 260, 400, 1.7) : ''}${juice(560, 380)}`, '연필과 주스') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['모두 그릇에 따라 모양이 변해요', '어떤 것은 모양이 그대로이고 어떤 것은 변해요', '공기는 아무것도 없는 거예요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'st', btn: '🪨 돌 옮기기', q: '<em>돌</em>을 좁은 그릇에서 넓은 접시로 옮기면 돌의 모양은?', picks: [['S', '그대로예요'], ['C', '접시 모양이 돼요']], whys: ['단단해서 모양이 안 변할 것 같아서', '그릇을 따라 변할 것 같아서', '무거우니까', '그냥 그럴 것 같아서'], go: '🤏 옮기기', ans: ['S'], ms: 2600, play: p => moveStone(p), result: { name: '돌 옮기기', what: '모양이 그대로예요', note: '단단한 물건은 그대로' } },
  ];
  const HARD = [
    { k: 'pw', btn: '💧 물 옮기기', q: '<em>물</em>을 좁은 컵에서 넓은 접시로 옮기면 물의 모양은?', picks: [['S', '컵 모양 그대로예요'], ['C', '접시 모양이 돼요']], whys: ['돌처럼 그대로일 것 같아서', '흘러서 접시에 퍼질 것 같아서', '컵에 담겼던 거니까', '그냥 그럴 것 같아서'], go: '💧 붓기', ans: ['C'], ms: 3200, play: p => pourWater(p), result: { name: '물 옮기기', what: '접시 모양이 되었어요', note: '돌과 달라요' } },
  ];
  const AMOUNT = [
    { k: 'bw', btn: '🔁 원래 컵에 다시', q: '접시의 물은 <em>낮아졌어요</em>. 원래 컵에 다시 옮기면 처음 표시(빨간 선)보다?', picks: [['L', '낮아요'], ['S', '같아요'], ['H', '높아요']], whys: ['퍼지면서 줄어든 것 같아서', '옮기기만 했으니까', '접시에서 늘어날 것 같아서', '그냥 그럴 것 같아서'], go: '🔁 다시 붓기', ans: ['S'], ms: 3200, play: p => backWater(p), result: { name: '다시 옮기기', what: '처음 높이와 같아요', note: '물의 양은 그대로' } },
    { k: 'ar', btn: '🎈 둥근 풍선', q: '둥근 풍선에 <em>공기</em>를 넣으면 공기는 어떤 모양이 될까요?', picks: [['R', '둥근 모양'], ['N', '모양이 없어요']], whys: ['풍선이 둥글게 부풀어서', '공기는 안 보여서', '바람이 빠지니까', '그냥 그럴 것 같아서'], go: '💨 공기 넣기', ans: ['R'], ms: 3000, play: p => balloon('round', p), result: { name: '둥근 풍선', what: '둥근 모양으로 가득', note: '풍선 끝까지 찼어요' } },
    { k: 'al', btn: '🎈 긴 풍선', q: '긴 풍선에 넣으면?', picks: [['R', '둥근 모양 그대로'], ['L', '긴 모양']], whys: ['그릇 모양을 따라갈 것 같아서', '공기는 항상 둥글 것 같아서', '긴 풍선이라서', '그냥 그럴 것 같아서'], go: '💨 공기 넣기', ans: ['L'], ms: 3000, play: p => balloon('long', p), result: { name: '긴 풍선', what: '긴 모양으로 가득', note: '풍선 모양을 따라가요' } },
  ];
  const THUMB = { st: () => moveStone(1, { cls: 'thumb' }), pw: () => pourWater(1, { cls: 'thumb' }), bw: () => backWater(1, { cls: 'thumb' }), ar: () => balloon('round', 1, { cls: 'thumb' }), al: () => balloon('long', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', AMOUNT]];

  window.SROOM.add({
    id: 's3204',
    labStep: 4,
    reviewLabel: '🔍 물의 양과 풍선 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, <em>돌</em>, <em>주스</em>, 풍선 속 <em>공기</em>! 다른 그릇에 옮기면 어떻게 될까?`, sub: '모양과 양이 어떻게 되는지 직접 옮겨 봐요!' }),
      S_.first({ art: hookArt, q: '돌, 주스, 공기를 다른 그릇에 옮기면 어떻게 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '먼저 <em>돌</em>! 늘 보던 물건이에요.',
        art: () => moveStone(0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('돌은 어느 그릇에 담아도 모양이 그대로였어요. 그럼 다른 것도 모두 그럴까요?'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '이번에는 <em>물</em>이에요. 돌처럼 될까요?',
        art: () => pourWater(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '양과 공기도 알아보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '돌과 물을 견주면 <em>다른 점</em>은?', opts: ['물은 모양이 그릇에 따라 변해요', '물은 아무 모양도 안 변해요', '돌은 그릇 모양이 돼요'], ans: '물은 모양이 그릇에 따라 변해요', hints: ['돌은 옮겨도 모양이 같았어요.', '접시에 옮긴 물은 어떤 모양이었나요?'], why: '맞아요! <em>모양</em>만 보면 돌은 그대로, 물은 그릇을 따라가요. 그럼 <em>양</em>도 변했을까요?' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '물의 <em>양</em>과 <em>공기</em>를 알아봐요. 세 가지를 모두 해 봐요.',
        art: () => backWater(0), thumb: k => THUMB[k](), cases: AMOUNT,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('gas', { q: '물과 공기의 <em>같은 점</em>과 <em>다른 점</em>으로 알맞은 것은?', opts: ['둘 다 모양이 변하고, 공기는 그릇을 가득 채워요', '둘 다 모양이 그대로예요', '공기는 그릇 모양이 안 돼요'], ans: '둘 다 모양이 변하고, 공기는 그릇을 가득 채워요', hints: ['풍선 안의 공기는 어디까지 있었나요?', '물은 아래에 고였어요.'], why: '맞아요! 액체는 그릇 모양이 되면서 아래에 고이고, <em>기체</em>는 그릇 안을 <em>가득</em> 채워요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>고체</em>는 담는 그릇이 달라져도 <em>모양과 양</em>이 일정해요. 돌, 지우개, 연필이 고체예요.',
          '<em>액체</em>는 그릇에 따라 <em>모양</em>은 변해도 <em>양</em>은 일정해요. 물, 주스, 우유가 액체예요.',
          '<em>기체</em>는 그릇에 따라 모양이 변하고, 그릇 안을 <em>가득 채워요</em>. 공기는 기체예요.',
          '<em>모래</em>는 그릇 모양처럼 보여도, <em>알갱이 하나하나는 모양이 그대로</em>인 고체예요.',
        ],
        art: i => [moveStone(1), shapes('액체: 모양은 변해요'), balloon('round', 1), svg(`${sky('#fff7ea')}${table(400)}${glass(250, 400, TALL)}<path d="M204 397 L 204 290 Q 250 262 296 290 L 296 397Z" fill="#e3bd78" stroke="#a67c3d" stroke-width="4" ${RJ}/><g transform="translate(560 270)"><circle r="120" fill="#fff" stroke="#374151" stroke-width="10"/><path d="M-70 -20 L -30 -60 L 10 -40 L 0 6 L -48 10Z M 20 -12 L 66 -30 L 80 14 L 40 40Z M -40 26 L 6 30 L 18 76 L -30 82 L -54 58Z" fill="#e3bd78" stroke="#a67c3d" stroke-width="5" ${RJ}/></g><path d="M646 356 L 712 424" stroke="#374151" stroke-width="18" stroke-linecap="round"/>${chip(400, 56, '모래 알갱이를 크게 보면', 36)}`, '모래를 담은 컵과 돋보기로 본 알갱이')][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '돌, 주스, 풍선 속 공기를 <em>모양</em>과 <em>양</em>으로 견주어 <em>내 말로</em> 설명해 봐요.',
        wonders: ['젤리는 고체일까 액체일까?', '물이 얼면 어떻게 될까?', '우리 방 안 공기는 어떤 모양일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 고체·액체·기체를 직접 견줘 봤어요!`,
    qNames: { tq: '돌과 물의 다른 점', gas: '액체와 기체', m0: '풍선 속은 비었다?', m1: '낮으면 줄었다?', p0: '고체 고르기', p1: '주스 옮기기', p2: '가득 채우는 것', p3: '모양이 그대로' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '부엌에서 같은 양의 물을 모양이 다른 그릇에 옮겨 보기', '“치약이나 꿀은 어느 쪽일까?” 정답 없이 이야기하기'],
    limits: ['물을 옮길 때는 그릇에 조금 묻어 남아서 실제로는 아주 조금 줄어 보여요. 그림은 남김없이 옮긴 것으로 그렸어요.', '공기는 눈에 보이지 않아서, 풍선 안의 흰 점은 공기가 있는 곳을 표시한 것이에요. 실제 알갱이 모습이 아니에요.', '풍선 속 공기는 눌려서 바깥 공기보다 조금 더 빽빽해요. 3학년에서는 다루지 않아요.'],
  });
  window.SROOM._art3204 = { hookArt, moveStone, pourWater, backWater, balloon, shapes, three };
})();
