/* =========================================================
   과학 탑 심화 「뿌리·줄기·잎·꽃」(s3132, 6학년 선행) · 새 방식 (jaeverse 과학 박재국)
   성취기준 없음: 교육과정 밖 도전·심화 방
   질문(물은 어디로) → 처음 생각 → 잎에만 물 주기 / 흙에 물 주기
   → 흙의 물이 꽃까지? 붉은 물 실험(막히는 장면) → 빛 받은 잎·가린 잎, 꽃이 진 자리 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'pp' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const mix = (a, b, k) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',') + ')';
  const drop = (x, y, s = 1, c = '#3b9fd0') => `<path d="M${f(x)} ${f(y - 14 * s)} C ${f(x + 10 * s)} ${f(y)} ${f(x + 11 * s)} ${f(y + 9 * s)} ${f(x)} ${f(y + 10 * s)} C ${f(x - 11 * s)} ${f(y + 9 * s)} ${f(x - 10 * s)} ${f(y)} ${f(x)} ${f(y - 14 * s)}Z" fill="${c}"/>`;

  // 잎 하나 (밑동 0,0, 위로 L). a: 기울기
  const leaf = (x, y, a, L, fill = '#4f9e48', line = '#2d6b27') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 C ${L * .42} ${-L * .18} ${L * .36} ${-L * .74} 0 ${-L} C ${-L * .36} ${-L * .74} ${-L * .42} ${-L * .18} 0 0Z" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -3 Q 3 ${-L * .5} 0 ${-L * .88} M0 ${-L * .3} l ${L * .17} ${-L * .14} M0 ${-L * .3} l ${-L * .17} ${-L * .14} M0 ${-L * .55} l ${L * .14} ${-L * .13} M0 ${-L * .55} l ${-L * .14} ${-L * .13}" fill="none" stroke="#d6efc4" stroke-width="2.4" stroke-linecap="round"/></g>`;
  const petals = (x, y, r, fill, line) => `<g transform="translate(${f(x)} ${f(y)})">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0 0 C ${r * .5} ${-r * .3} ${r * .46} ${-r * .95} 0 ${-r} C ${-r * .46} ${-r * .95} ${-r * .5} ${-r * .3} 0 0Z" fill="${fill}" stroke="${line}" stroke-width="2.6" stroke-linejoin="round"/>`).join('')}<circle r="${f(r * .2)}" fill="#ffcf33" stroke="#d99a06" stroke-width="2"/></g>`;
  // 식물 한 포기: (0,0) = 흙 높이. wilt 0..1
  function plant(wilt = 0, o = {}) {
    const g = mix([79, 158, 72], [172, 156, 78], wilt), line = wilt > .5 ? '#7d6c2c' : '#2d6b27';
    const hx = wilt * 66, hy = -232 + wilt * 112;
    const stem = `M0 0 C -6 -60 ${f(6 + hx * .2)} ${f(-130 + wilt * 20)} ${f(hx)} ${f(hy)}`;
    const d = wilt * 66;
    const roots = o.noRoot ? '' : `<path d="M0 0 C 2 34 -4 60 2 96 M0 22 C -18 32 -28 46 -44 56 M0 44 C 18 54 28 66 40 80 M-2 62 C -14 72 -18 84 -26 92" fill="none" stroke="#e8d5ac" stroke-width="5" stroke-linecap="round"/>`;
    return `${roots}<path d="${stem}" fill="none" stroke="${line}" stroke-width="11" stroke-linecap="round"/><path d="${stem}" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/>
      ${leaf(-2, -54, -62 - d * .9, 88, g, line)}${leaf(1, -82, 60 + d * .9, 92, g, line)}${leaf(2, -136, -48 - d, 78, g, line)}${leaf(5, -162, 46 + d, 76, g, line)}
      ${o.flower === false ? '' : petals(hx, hy, 34 - wilt * 6, o.petal || '#fff', o.petalLine || '#c7a8c0')}`;
  }
  const at = (x, y, sc, body) => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${body}</g>`;
  const potBack = (x, y) => `<path d="M${x - 92} ${y} L ${x + 92} ${y} L ${x + 70} ${y + 126} L ${x - 70} ${y + 126}Z" fill="#8b6844" stroke="#b4643a" stroke-width="10" stroke-linejoin="round"/><path d="M${x - 104} ${y} h208" stroke="#c97a48" stroke-width="18" stroke-linecap="round"/>`;
  const can = (x, y, tilt) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><path d="M-40 -30 h70 l-6 70 h-58Z" fill="#6bb7e8" stroke="#2f7fb3" stroke-width="5" stroke-linejoin="round"/><path d="M28 -14 L 82 -46 L 90 -34 L 30 14" fill="#6bb7e8" stroke="#2f7fb3" stroke-width="5" stroke-linejoin="round"/><path d="M-30 -30 C -30 -62 16 -62 20 -30" fill="none" stroke="#2f7fb3" stroke-width="7"/></g>`;
  /* 화분 두 경우: where = 'leaf' | 'soil' */
  function water(where, p = 0, o = {}) {
    const pour = p > .08 && p < .6, rec = where === 'soil' ? clamp((p - .45) / .45) : 0, wilt = .85 * (1 - rec);
    const x = 430, y = 340;
    let drops = '';
    if (pour) for (let i = 0; i < 6; i++) { const t = (p * 6 + i / 6) % 1; drops += where === 'leaf' ? drop(330 + i * 14 + t * 30, 150 + t * 110, .8) : drop(362 + i * 4, 260 + t * 76, .8); }
    const cover = where === 'leaf' ? `<path d="M${x - 96} ${y - 8} Q ${x} ${y - 30} ${x + 96} ${y - 8}" fill="none" stroke="#dbe4ee" stroke-width="14" stroke-linecap="round"/>` : (p > .5 ? `<path d="M${x - 80} ${y + 18} Q ${x} ${y + 34} ${x + 80} ${y + 18}" fill="none" stroke="#5b4129" stroke-width="22" stroke-linecap="round" opacity=".8"/>` : '');
    const canArt = p > .02 && p < .68 ? can(where === 'leaf' ? 230 : 276, where === 'leaf' ? 148 : 230, 24) : '';
    return svg(`${sky()}${potBack(x, y)}${at(x, y, 1, plant(wilt))}${cover}${canArt}${drops}${chip(400, 50, where === 'leaf' ? '잎에만 물 주기 (흙은 비닐로 덮음)' : '흙에 물 주기', 34)}${p >= 1 ? chip(660, 250, where === 'leaf' ? '그대로 시듦' : '다시 살아남', 34, where === 'leaf' ? '#b45309' : '#047857') : ''}`, p >= 1 ? (where === 'leaf' ? '잎에만 물을 준 화분은 그대로 시들어 있어요' : '흙에 물을 준 화분은 다시 살아났어요') : '시든 화분', o.cls || '');
  }
  /* 붉은 물 실험 */
  const glass = (x, y, redAmt) => `<path d="M${x - 62} ${y} L ${x - 50} ${y + 138} Q ${x - 48} ${y + 150} ${x - 36} ${y + 150} L ${x + 36} ${y + 150} Q ${x + 48} ${y + 150} ${x + 50} ${y + 138} L ${x + 62} ${y}" fill="#fff" fill-opacity=".5" stroke="#64a9cc" stroke-width="6" stroke-linejoin="round"/><path d="M${x - 57} ${y + 54} L ${x - 50} ${y + 134} Q ${x - 48} ${y + 144} ${x - 36} ${y + 144} L ${x + 36} ${y + 144} Q ${x + 48} ${y + 144} ${x + 50} ${y + 134} L ${x + 57} ${y + 54}Z" fill="${redAmt ? '#e2484d' : '#a9ddf2'}" opacity=".8"/>`;
  function dye(p = 0, o = {}) {
    const k = clamp((p - .15) / .75), x = 400, y = 310;
    const stem = `M${x} ${y + 138} C ${x - 6} ${y + 40} ${x + 8} ${y - 60} ${x} ${y - 190}`;
    const up = k <= 0 ? '' : `<path d="${stem}" fill="none" stroke="#c4262e" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(k * 100)} 100"/>`;
    const pk = clamp((k - .6) / .4);
    return svg(`${sky()}${glass(x, y, true)}<path d="${stem}" fill="none" stroke="#2d6b27" stroke-width="15" stroke-linecap="round"/><path d="${stem}" fill="none" stroke="#7ab84e" stroke-width="10" stroke-linecap="round"/>${up}
      ${leaf(x + 2, y - 40, 58, 92)}${leaf(x - 1, y - 90, -56, 84)}${petals(x, y - 196, 74, mix([255, 255, 255], [240, 110, 130], pk), mix([180, 160, 180], [170, 40, 60], pk))}
      ${chip(160, 250, '흰 꽃을', 34)}${chip(160, 296, '붉은 물에', 34, '#b91c1c')}${p >= 1 ? chip(640, 130, '꽃잎이 붉게!', 34, '#b91c1c') : chip(640, 250, '몇 시간 뒤…', 34, '#51708f')}`, p >= 1 ? '붉은 물에 꽂은 꽃의 꽃잎이 붉게 물들었어요' : '붉은 물에 꽂은 흰 꽃', o.cls || '');
  }
  function section(p = 0, o = {}) {
    const open = p > .55, slide = clamp(p / .55);
    const knife = p < .02 || open ? '' : `<g transform="translate(250 ${f(60 + slide * 320)})"><path d="M-150 0 L 90 0 L 112 16 L -150 16Z" fill="#dfe6ee" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/><rect x="112" y="-6" width="90" height="28" rx="12" fill="#c0844a" stroke="#7a4f27" stroke-width="4"/></g>`;
    const stemSide = `<path d="M250 30 L 250 470" stroke="#2d6b27" stroke-width="76" stroke-linecap="round"/><path d="M250 30 L 250 470" stroke="#7ab84e" stroke-width="66" stroke-linecap="round"/>`;
    const face = open ? `<path d="M250 250 L 420 130 M250 250 L 420 370" stroke="#94a3b8" stroke-width="4" stroke-dasharray="12 12"/><circle cx="548" cy="250" r="176" fill="#cfe9b0" stroke="#2d6b27" stroke-width="12"/><circle cx="548" cy="250" r="66" fill="#e8f6d8"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180, cx = 548 + 118 * Math.cos(a), cy = 250 + 118 * Math.sin(a); return `<circle cx="${f(cx)}" cy="${f(cy)}" r="23" fill="#f4fbe8" stroke="#6a9c46" stroke-width="4"/><circle cx="${f(cx)}" cy="${f(cy)}" r="12" fill="#d6333a"/>`; }).join('')}${chip(548, 478, '줄기를 가로로 자른 면', 32)}` : chip(560, 440, '붉은 물에 꽂았던 줄기', 34);
    return svg(`${sky()}${stemSide}${knife}${face}`, open ? '줄기를 자른 면에 붉은 점들이 있어요' : '붉은 물에 꽂았던 줄기', o.cls || '');
  }
  /* 잎의 녹말 확인: lit = 빛 받음 */
  function iodine(lit, p = 0, o = {}) {
    const k = clamp((p - .45) / .45), dp = clamp((p - .1) / .35);
    const col = lit ? mix([238, 236, 214], [52, 46, 104], k) : mix([238, 236, 214], [206, 158, 72], k), ln = lit && k > .5 ? '#1f1a4a' : '#9a9670';
    const before = lit ? `<circle cx="132" cy="150" r="42" fill="#ffc23d"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<path d="M${f(132 + 54 * Math.cos(a))} ${f(150 + 54 * Math.sin(a))} L${f(132 + 70 * Math.cos(a))} ${f(150 + 70 * Math.sin(a))}" stroke="#ffc23d" stroke-width="7" stroke-linecap="round"/>`; }).join('')}${chip(132, 270, '빛 받은 잎', 34)}`
      : `<path d="M86 116 L 186 108 L 180 196 L 92 200Z" fill="#cfd6de" stroke="#7b8794" stroke-width="5" stroke-linejoin="round"/><path d="M92 130 l 84 40 M100 188 l 50 -70 M140 196 l 36 -40" stroke="#eef2f6" stroke-width="4"/>${chip(132, 270, '포일로 가린 잎', 34)}`;
    const dropper = dp > 0 && p < .5 ? `<g transform="translate(470 40)"><path d="M-14 0 h28 v26 h-28Z" fill="#5b4635"/><path d="M-10 26 h20 v60 l-6 26 h-8 l-6 -26Z" fill="#fff" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/><path d="M-7 56 h14 v28 l-5 20 h-4 l-5 -20Z" fill="#b97a1e"/></g>${drop(470, 160 + ((dp * 3) % 1) * 90, 1, '#b97a1e')}` : '';
    return svg(`${sky('#fff9ec')}<ellipse cx="470" cy="330" rx="260" ry="130" fill="#fff" stroke="#c9d3df" stroke-width="7"/>${leaf(300, 330, 90, 340, col, ln)}${before}${dropper}${p >= 1 ? chip(470, 100, lit ? '짙은 보라색으로 변함' : '색이 안 변함 (갈색 약 색)', 34, lit ? '#4c1d95' : '#92600a') : chip(470, 478, '색을 뺀 잎에 아이오딘 용액', 32)}`, p >= 1 ? (lit ? '빛 받은 잎은 보라색으로 변했어요' : '가린 잎은 색이 안 변했어요') : '색을 뺀 잎', o.cls || '');
  }
  /* 꽃이 진 자리 */
  function fruit(p = 0, o = {}) {
    const fade = clamp((p - .15) / .3), grow = clamp((p - .45) / .45);
    const stalk = `<path d="M60 96 C 220 90 320 120 400 190" fill="none" stroke="#4d8a35" stroke-width="16" stroke-linecap="round"/>`;
    const flower = fade < 1 ? `<g opacity="${f(1 - fade)}">${petals(400, 200, 80, '#fff', '#c7a8c0')}</g>` : '';
    const pod = grow <= 0 ? (fade > .5 ? `<path d="M400 190 q 8 20 4 44" stroke="#5f9e3c" stroke-width="14" stroke-linecap="round" fill="none"/>` : '') : (() => { const L = 60 + grow * 200; return `<path d="M398 190 C ${430 + grow * 30} ${200 + L * .2} ${440 + grow * 20} ${190 + L * .7} ${420} ${200 + L} C ${380 - grow * 16} ${190 + L * .75} ${366 - grow * 10} ${200 + L * .25} 398 190Z" fill="#7ab84e" stroke="#3b7a2e" stroke-width="5" stroke-linejoin="round"/>${grow > .5 ? [.3, .52, .74].map(t => `<circle cx="${f(408 + grow * 6)}" cy="${f(190 + L * t)}" r="${f(21 * grow)}" fill="#9ccf6a" stroke="#4d8a35" stroke-width="3"/>`).join('') : ''}`; })();
    return svg(`${sky('#eef8ea')}${stalk}${leaf(200, 98, -50, 110)}${leaf(290, 112, 118, 100)}${pod}${flower}${chip(660, 110, grow >= 1 ? '며칠 더 뒤' : fade >= 1 ? '꽃이 진 뒤' : '강낭콩 꽃', 36)}${grow >= 1 ? chip(640, 320, '꼬투리(열매)와', 34, '#2f6b22') + chip(640, 366, '그 속의 씨', 34, '#2f6b22') : ''}`, grow >= 1 ? '꽃이 진 자리에 꼬투리와 씨가 생겼어요' : '강낭콩 꽃', o.cls || '');
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const soil = (body, label) => svg(`${sky('#dff1ff')}<rect y="330" width="800" height="170" fill="#8b6844"/><path d="M0 330 h800" stroke="#6cae4a" stroke-width="12"/>${at(400, 328, 1.15, plant(0))}${body}`, label);
  const PART = [['뿌리', 240, 410, 392, 400], ['줄기', 580, 290, 404, 268], ['잎', 190, 196, 316, 226], ['꽃', 590, 80, 424, 66]];
  const parts = hi => soil(PART.map(([n, x, y, tx, ty], i) => hi == null || hi === i ? `<path d="M${x + (x < tx ? 56 : -56)} ${y - 10} L ${tx} ${ty}" stroke="#1d3b57" stroke-width="4" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="8" fill="#1d3b57"/>${chip(x, y, n, 40)}` : '').join(''), hi == null ? '뿌리, 줄기, 잎, 꽃이 있는 식물' : `식물의 ${PART[hi][0]}`);
  const whole = () => soil('', '식물 한 포기');
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const vase = () => svg(`${sky()}${glass(400, 310, false)}${at(400, 430, 1.25, plant(0, { noRoot: true }))}`, '꽃병에 꽂은 뿌리 없는 꽃');
  const Q_MYTH = [
    { q: '친구가 말해요. “식물은 <em>흙을 먹고</em> 자라.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['빛 받은 잎에서 무엇이 생겼는지 떠올려 봐요.', '뿌리가 흙에서 빨아들이는 것은 무엇이었나요?'], why: '맞아요! 뿌리는 흙에서 <em>물</em>(그리고 물에 녹은 것)을 빨아들이고, 양분은 <em>잎</em>이 빛을 받아 만들어요.', art: s => s ? iodine(true, 1) : talk('“식물은', '흙을 먹고 자라.”') },
    { q: '친구가 말해요. “<em>줄기</em>는 그냥 서 있기만 해.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['붉은 물 실험에서 줄기를 잘랐을 때를 떠올려 봐요.', '꽃까지 물이 어떻게 갔을까요?'], why: '맞아요! 줄기는 몸을 받치고, 물이 <em>지나가는 길</em>이 돼요.', art: s => s ? section(1) : talk('“줄기는', '그냥 서 있기만 해.”') },
  ];
  const Q_PRAC = [
    { q: '흙 속의 물을 <em>빨아들이는</em> 곳은?', opts: ['뿌리', '잎', '꽃'], ans: '뿌리', hints: ['흙에 물을 준 화분이 살아났어요.', '흙 속에 있는 부분이에요.'], why: '맞아요! <em>뿌리</em>가 물을 빨아들이고, 식물이 쓰러지지 않게 붙잡아 주기도 해요.', art: s => s ? parts(0) : whole() },
    { q: '꽃병의 꽃은 <em>뿌리가 없는데도</em> 며칠 싱싱해요. 물은 어디로 올라갈까요?', opts: ['줄기 속의 길', '줄기 겉', '올라가지 않아요'], ans: '줄기 속의 길', hints: ['붉은 물 실험에서 줄기를 자른 면은 어땠나요?', '붉은 점은 줄기의 어디에 있었나요?'], why: '맞아요! 잘린 줄기로 들어간 물이 <em>줄기 속의 길</em>을 따라 올라가요.', art: s => s ? section(1) : vase() },
    { q: '빛을 받아 <em>양분을 만드는</em> 곳은?', opts: ['잎', '뿌리', '흙'], ans: '잎', hints: ['포일로 가린 것과 빛 받은 것을 견줘 봤어요.', '아이오딘 용액을 떨어뜨린 부분이에요.'], why: '맞아요! <em>잎</em>이 빛을 받아 양분(녹말)을 만들어요.', art: s => s ? parts(2) : whole() },
    { q: '강낭콩 <em>꽃이 지면</em> 그 자리에 무엇이 생길까요?', opts: ['열매와 씨', '새 뿌리', '더 굵은 줄기'], ans: '열매와 씨', hints: ['우리가 먹는 콩은 어디에 들어 있나요?', '꼬투리를 떠올려 봐요.'], why: '맞아요! 꽃이 지면 <em>열매</em>가 자라고 그 속에 <em>씨</em>가 생겨요.', art: s => fruit(s ? 1 : 0) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['잎으로 마셔요', '뿌리로 빨아들여요', '줄기 겉으로 스며들어요', '아직 잘 모르겠어요'];
  const UP = [['Y', '다시 살아나요'], ['N', '그대로 시들어요']];
  const PRIOR = [
    { k: 'leafw', btn: '🍃 잎에만 물 주기', q: '시든 화분의 <em>잎에만</em> 물을 뿌려요. 흙은 젖지 않게 덮었어요. 어떻게 될까요?', picks: UP, whys: ['비는 잎에 먼저 닿으니까', '물은 흙 쪽에서 빨아들이니까', '물만 닿으면 되니까', '그냥 그럴 것 같아서'], go: '🚿 물 주기', ans: ['N'], ms: 3200, play: p => water('leaf', p), result: { name: '잎에만 물 주기', what: '그대로 시들었어요', note: '흙은 말라 있었어요' } },
    { k: 'soilw', btn: '🪴 흙에 물 주기', q: '이번에는 시든 화분의 <em>흙에</em> 물을 줘요. 어떻게 될까요?', picks: UP, whys: ['잎이 안 젖어서 소용없으니까', '뿌리가 흙 속에 있으니까', '흙이 물을 다 먹으니까', '그냥 그럴 것 같아서'], go: '🚿 물 주기', ans: ['Y'], ms: 3200, play: p => water('soil', p), result: { name: '흙에 물 주기', what: '다시 살아났어요', note: '뿌리가 있는 곳에 물을 줬어요' } },
  ];
  const DYE = [
    { k: 'dye', btn: '🔴 흰 꽃을 붉은 물에', q: '흰 꽃의 줄기를 <em>붉은 물</em>에 몇 시간 꽂아 둬요. 꽃잎은 어떻게 될까요?', picks: [['S', '흰색 그대로예요'], ['R', '붉게 물들어요']], whys: ['꽃은 물에서 멀어서', '물이 위로 올라갈 것 같아서', '꽃은 색이 안 변해서', '그냥 그럴 것 같아서'], go: '⏳ 기다려 보기', ans: ['R'], ms: 3600, play: p => dye(p), result: { name: '붉은 물에 꽂은 꽃', what: '꽃잎이 붉게 물들었어요', note: '물이 꽃까지 올라갔어요' } },
    { k: 'sec', btn: '🔪 줄기 잘라 보기', q: '그 <em>줄기를 가로로</em> 자르면 붉은색은 어디에 있을까요?', picks: [['O', '겉에만'], ['D', '속의 점들에'], ['N', '없어요']], whys: ['물이 겉을 타고 올라가서', '속에 물길이 있을 것 같아서', '물은 다 꽃으로 가서', '그냥 그럴 것 같아서'], go: '🔪 잘라 보기', ans: ['D'], ms: 2800, play: p => section(p), result: { name: '줄기 자른 면', what: '속의 점들이 붉었어요', note: '점 하나하나가 물길이에요' } },
  ];
  const LAB = [
    { k: 'lit', btn: '☀️ 빛 받은 잎', q: '<em>빛을 받은 잎</em>에 아이오딘 용액을 떨어뜨려요.<small>녹말이 있으면 짙은 보라색으로 변하는 약이에요.</small>', picks: [['Y', '보라색으로 변해요'], ['N', '안 변해요']], whys: ['빛을 받으면 무언가 생길 것 같아서', '잎은 원래 초록색이라서', '물만 있으면 되니까', '그냥 그럴 것 같아서'], go: '💧 떨어뜨리기', ans: ['Y'], ms: 3000, play: p => iodine(true, p), result: { name: '빛 받은 잎', what: '보라색으로 변했어요', note: '녹말(양분)이 있었어요' } },
    { k: 'dark', btn: '🌑 포일로 가린 잎', q: '알루미늄 포일로 <em>빛을 가렸던 잎</em>에도 떨어뜨려요. 어떻게 될까요?', picks: [['Y', '보라색으로 변해요'], ['N', '안 변해요']], whys: ['같은 식물의 잎이라서', '빛이 없으면 못 만들 것 같아서', '뿌리가 양분을 보내서', '그냥 그럴 것 같아서'], go: '💧 떨어뜨리기', ans: ['N'], ms: 3000, play: p => iodine(false, p), result: { name: '포일로 가린 잎', what: '색이 안 변했어요', note: '녹말이 만들어지지 않았어요' } },
    { k: 'fruit', btn: '🌸 꽃이 진 자리', q: '강낭콩 <em>꽃이 지고</em> 나면 그 자리에 무엇이 생길까요?', picks: [['L', '새 잎'], ['F', '열매(꼬투리)'], ['N', '아무것도']], whys: ['꽃은 예쁘기만 해서', '콩이 꼬투리 속에 있어서', '진 자리에는 잎이 날 것 같아서', '그냥 그럴 것 같아서'], go: '⏳ 기다려 보기', ans: ['F'], ms: 3400, play: p => fruit(p), result: { name: '꽃이 진 자리', what: '열매와 씨가 생겼어요', note: '꽃은 씨를 만드는 곳이에요' } },
  ];
  const THUMB = { leafw: () => water('leaf', 1, { cls: 'thumb' }), soilw: () => water('soil', 1, { cls: 'thumb' }), dye: () => dye(1, { cls: 'thumb' }), sec: () => section(1, { cls: 'thumb' }), lit: () => iodine(true, 1, { cls: 'thumb' }), dark: () => iodine(false, 1, { cls: 'thumb' }), fruit: () => fruit(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', DYE], ['lab', LAB]];

  window.SROOM.add({
    id: 's3132',
    labStep: 4,
    reviewLabel: '🔍 잎과 꽃 실험 다시 보기',
    steps: [
      S_.hook({ art: whole, text: () => `${S.name}, 화분의 식물이 시들었어요! 식물은 입이 없는데 <em>물을 어디로</em> 마실까요? 비가 오면 잎이 먼저 젖는데….`, sub: '물이 가는 길을 따라가 봐요! (6학년에서 배우는 것을 미리 보는 심화 방이에요.)' }),
      S_.first({ art: whole, q: '식물은 물을 <em>어디로</em> 빨아들일까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '시든 화분 두 개예요. 물을 <em>다른 곳</em>에 줘 봐요. 두 가지 모두 해 봐요.',
        art: () => water('leaf', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('잎에만 물을 뿌리면 시든 채였고, 흙에 물을 주면 살아났어요. 물은 주로 흙 속의 뿌리로 들어가요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '그런데 꽃은 흙에서 <em>멀리 위</em>에 있어요. 물이 거기까지 갈까요?',
        art: () => dye(0), thumb: k => THUMB[k](), cases: DYE, readyLabel: '잎과 꽃도 살펴보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '두 실험을 보면, <em>줄기</em>는 어떤 일을 할까요?', opts: ['물이 위로 지나가는 길이 돼요', '물을 모두 먹어 버려요', '흙을 빨아들여요'], ans: '물이 위로 지나가는 길이 돼요', hints: ['꽃잎이 왜 붉어졌을까요?', '자른 면의 붉은 점은 물이 지나간 자리예요.'], why: '맞아요! 붉은 물이 <em>줄기 속의 길</em>을 따라 꽃까지 올라갔어요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', cols: 'c3', head: '물 말고 <em>양분</em>과 <em>씨</em>는 어디에서 생길까요? 세 가지를 모두 해 봐요.',
        art: () => whole(), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('light', { q: '빛 받은 잎과 가린 잎을 견주면 무엇을 알 수 있나요?', opts: ['잎은 빛을 받아야 양분을 만들어요', '잎은 어두워야 양분을 만들어요', '빛과 상관없이 만들어요'], ans: '잎은 빛을 받아야 양분을 만들어요', hints: ['어느 쪽만 보라색이 되었나요?', '두 잎의 다른 점은 빛뿐이었어요.'], why: '맞아요! 빛을 받은 잎에서만 <em>녹말(양분)</em>이 생겼어요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>뿌리</em>는 땅속의 물을 빨아들여요. 또 식물이 쓰러지지 않게 붙잡아 줘요.',
          '<em>줄기</em>는 몸을 받치고, 뿌리에서 올라온 물이 <em>지나가는 길</em>이 돼요.',
          '<em>잎</em>은 빛을 받아 <em>양분</em>을 만들어요.',
          '<em>꽃</em>은 씨를 만들어요. 꽃이 지면 열매가 자라고 그 속에 <em>씨</em>가 생겨요.',
        ],
        art: i => parts(i),
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => parts(null), opts: FIRST, q: '흙에 준 <em>물 한 방울</em>이 꽃까지 가는 길을 <em>내 말로</em> 설명해 봐요. 잎은 무슨 일을 하는지도 말해 줘요.',
        wonders: ['물은 어떻게 위로 올라갈 수 있을까?', '잎에 온 물은 그다음 어디로 갈까?', '당근은 뿌리일까 줄기일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 뿌리·줄기·잎·꽃이 하는 일을 실험으로 알아냈어요!`,
    qNames: { tq: '줄기가 하는 일', light: '빛과 양분', m0: '식물은 흙을 먹는다?', m1: '줄기는 서 있기만?', p0: '물 빨아들이는 곳', p1: '꽃병 속 물길', p2: '양분 만드는 곳', p3: '꽃이 진 자리' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '흰 꽃이나 셀러리를 색소 물에 꽂아 함께 지켜보기', '먹는 채소를 보며 “이건 뿌리, 줄기, 잎, 열매 중 어디일까?”'],
    limits: ['이 방은 6학년 내용을 미리 보는 심화예요.', '잎으로도 물이 아주 조금 들어갈 수 있지만, 식물은 대부분 뿌리로 빨아들여요.', '아이오딘 실험은 잎의 초록색을 먼저 빼야 해요. 뜨거운 알코올을 써서 꼭 어른(선생님)만 해요.', '실험 장면은 알아보기 쉽게 그린 것이고 걸리는 시간은 실제와 달라요.'],
  });
  window.SROOM._art3132 = { water, dye, section, iodine, fruit, parts, whole, vase };
})();
