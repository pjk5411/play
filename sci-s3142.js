/* =========================================================
   과학 탑 3학년 「배추흰나비와 개구리의 한살이」(s3142) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과04-01] (2022 개정)
   질문(배춧잎의 알) → 처음 생각 → 참새 알·나비 알(아는 것과 다름)
   → 애벌레가 어떻게 나비가 될까(막히는 장면) → 개구리 지켜보기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const A = window.SROOM.animals;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'lc' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const at = (x, y, sc, body) => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${body}</g>`;

  /* ---------- 나비의 한살이 그림: (0,0) = 가운데 ---------- */
  const leaf = `<g ${RJ}><path d="M-190 40 C -160 -40 -40 -86 60 -70 C 140 -58 186 -10 190 30 C 130 92 0 110 -80 92 C -130 82 -170 66 -190 40Z" fill="#8fcf63" stroke="#4d8a35" stroke-width="5"/><path d="M-188 40 C -80 34 60 20 184 28 M-100 36 Q -60 -10 -30 -52 M-20 32 Q 30 -10 60 -54 M60 28 Q 104 0 136 -34 M-80 36 Q -44 66 -20 88 M20 30 Q 60 64 86 86" fill="none" stroke="#cdeeb0" stroke-width="5"/></g>`;
  const egg = `<g ${RJ}><path d="M0 -44 C 16 -40 20 -16 20 4 C 20 24 12 34 0 34 C -12 34 -20 24 -20 4 C -20 -16 -16 -40 0 -44Z" fill="#ffe97a" stroke="#c99a0a" stroke-width="4"/><path d="M-10 -30 C -14 -10 -14 14 -10 30 M0 -40 V 33 M10 -30 C 14 -10 14 14 10 30 M-19 -8 Q0 -3 19 -8 M-19 12 Q0 17 19 12" fill="none" stroke="#d9ae22" stroke-width="2"/></g>`;
  const caterpillar = (L = 1) => {
    const body = 'M-92 10 C -60 -8 -30 18 0 6 C 28 -6 52 -10 78 -4';
    return `<g transform="scale(${L})" ${RJ} fill="none"><path d="${body}" stroke="#3f7d2c" stroke-width="46"/><path d="${body}" stroke="#79c04c" stroke-width="38"/>
      <path d="M-70 -15 q -6 18 2 36 M-46 -12 q -6 19 2 36 M-22 -9 q -6 18 2 35 M2 -13 q -4 19 4 36 M26 -22 q -4 19 4 36 M50 -26 q -4 19 4 36" stroke="#4d8f35" stroke-width="3.5"/>
      <path d="M-84 -6 C -50 -22 -30 2 0 -8 C 30 -20 50 -24 76 -20" stroke="#c9ee9e" stroke-width="4"/>
      <path d="M-72 30 v 10 M-48 30 v 10 M-22 32 v 10 M4 28 v 10 M30 20 v 10 M54 16 v 10" stroke="#3f7d2c" stroke-width="9"/>
      <path d="M78 -28 C 108 -32 118 -8 108 8 C 98 22 74 20 70 4 C 66 -12 68 -26 78 -28Z" fill="#8bd05a" stroke="#3f7d2c" stroke-width="4"/><circle cx="96" cy="-10" r="4.5" fill="#1f2937"/><path d="M96 8 q 6 2 10 -3" stroke="#3f7d2c" stroke-width="3"/></g>`;
  };
  const pupa = (clear = 0) => `<g ${RJ}><path d="M-52 -70 C -20 -46 -4 -30 6 -18 M10 30 C -14 52 -34 62 -50 68" fill="none" stroke="#dbe4ee" stroke-width="3"/>
    <path d="M-6 -86 C 16 -66 22 -48 40 -36 C 24 -22 30 8 20 40 C 12 70 -4 88 -10 94 C -20 74 -32 46 -32 12 C -32 -24 -24 -62 -6 -86Z" fill="#a9cf74" stroke="#5b7d35" stroke-width="5"/>
    ${clear ? '<path d="M-24 -10 C -6 -30 16 -22 20 6 C 16 40 -2 62 -14 70 C -26 44 -30 16 -24 -10Z" fill="#fff" opacity=".85"/><path d="M-16 0 Q 2 14 12 4 M-18 24 Q -4 36 10 30" fill="none" stroke="#475569" stroke-width="3"/>' : '<path d="M-20 -20 Q 0 -10 20 -22 M-28 8 Q -4 20 24 6 M-24 36 Q -6 48 18 34 M-18 60 Q -8 68 8 58" fill="none" stroke="#5b7d35" stroke-width="3"/>'}</g>`;
  const butterfly = (s = 1) => A.at('butterfly', 0, 55 * s, s * 1.25);
  const stem = `<path d="M-130 -96 C -60 -74 60 -80 140 -100" fill="none" stroke="#7a5a35" stroke-width="12" stroke-linecap="round"/>`;
  const BF = [['알', () => leaf + at(0, 4, .9, egg)], ['애벌레', () => leaf + at(0, -6, 1, caterpillar(1))], ['번데기', () => stem + at(14, 0, 1, pupa())], ['어른벌레', () => leaf + at(0, -6, .9, butterfly(1))]];

  /* ---------- 개구리의 한살이 그림 ---------- */
  const eggs = `<g ${RJ}><path d="M-110 4 C -130 -30 -84 -58 -52 -44 C -36 -76 30 -74 46 -46 C 86 -62 130 -28 108 6 C 132 40 80 68 44 52 C 26 78 -40 78 -54 50 C -92 68 -134 38 -110 4Z" fill="#e8f6ff" fill-opacity=".85" stroke="#8fb9d6" stroke-width="4"/>${[[-78, -8], [-40, -28], [6, -40], [52, -24], [84, 6], [-58, 30], [-12, 8], [30, 6], [44, 38], [-10, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#a9c9e0" stroke-width="2.5"/><circle cx="${x + 2}" cy="${y + 2}" r="8" fill="#22303c"/>`).join('')}</g>`;
  // 올챙이 → 개구리: back 뒷다리, front 앞다리, tail 꼬리 길이(1~0)
  const tadpole = (back = 0, front = 0, tail = 1) => `<g ${RJ}>
    ${tail > .05 ? `<path d="M20 -6 C ${f(20 + 40 * tail)} ${f(-40 * tail - 8)} ${f(20 + 100 * tail)} ${f(-30 * tail)} ${f(20 + 140 * tail)} 0 C ${f(20 + 104 * tail)} ${f(8 * tail)} ${f(20 + 70 * tail)} ${f(44 * tail)} 20 14Z" fill="#8a9a5a" fill-opacity=".8" stroke="#4d5a2e" stroke-width="4"/><path d="M26 4 C ${f(20 + 50 * tail)} ${f(-6 * tail)} ${f(20 + 90 * tail)} ${f(8 * tail)} ${f(20 + 130 * tail)} 0" fill="none" stroke="#4d5a2e" stroke-width="3"/>` : ''}
    ${back ? '<path d="M8 22 C 40 26 54 46 36 56 L 62 66 M36 56 L 48 76 M36 56 L 24 74" fill="none" stroke="#4d5a2e" stroke-width="13"/><path d="M8 22 C 40 26 54 46 36 56 L 62 66 M36 56 L 48 76 M36 56 L 24 74" fill="none" stroke="#8a9a5a" stroke-width="7"/>' : ''}
    ${front ? '<path d="M-38 24 C -44 40 -42 52 -52 62 M-52 62 l -14 4 M-52 62 l -4 14 M-52 62 l 8 13" fill="none" stroke="#4d5a2e" stroke-width="12"/><path d="M-38 24 C -44 40 -42 52 -52 62 M-52 62 l -14 4 M-52 62 l -4 14 M-52 62 l 8 13" fill="none" stroke="#8a9a5a" stroke-width="6"/>' : ''}
    <path d="M-74 4 C -74 -26 -40 -40 -10 -34 C 18 -28 32 -12 30 4 C 30 24 6 34 -22 34 C -52 34 -74 24 -74 4Z" fill="#8a9a5a" stroke="#4d5a2e" stroke-width="4"/>
    <circle cx="-46" cy="-10" r="11" fill="#fff" stroke="#4d5a2e" stroke-width="3"/><circle cx="-48" cy="-10" r="6" fill="#1f2937"/><path d="M-73 8 q 8 8 20 6" fill="none" stroke="#4d5a2e" stroke-width="3.5"/></g>`;
  const frog = (s = 1) => A.at('frog', 0, 55 * s, s * 1.3);
  const water = () => `${sky('#e3f3ff')}<rect y="110" width="800" height="390" fill="#a9ddf2"/><path d="M0 110 q25 -9 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/><path d="M0 456 q200 -24 400 0 t400 0 v44 h-800z" fill="#b59b6c"/>`;
  const FR = [['알', () => eggs], ['올챙이', () => tadpole()], ['뒷다리가 나와요', () => tadpole(1)], ['앞다리가 나오고 꼬리가 짧아져요', () => tadpole(1, 1, .45)], ['개구리', () => frog(1)]];

  /* ---------- 장면 ---------- */
  const bfScene = (i, o = {}) => svg(`${sky('#eef8ea')}${at(400, 270, 1.6, BF[i][1]())}${chip(400, 64, BF[i][0], 42)}`, `배추흰나비 ${BF[i][0]}`, o.cls || '');
  const frScene = (i, o = {}) => svg(`${water()}${at(390, i === 4 ? 270 : 280, i === 0 ? 1.4 : 1.6, FR[i][1]())}${chip(400, 64, FR[i][0], 40)}`, `개구리 ${FR[i][0]}`, o.cls || '');
  // 참새: 알 → 아기 새
  function sparrowBorn(p = 0, o = {}) {
    const out = p > .55;
    const nest = `<path d="M370 360 C 400 450 690 450 720 360Z" fill="#a9763f" stroke="#6d4a25" stroke-width="5" stroke-linejoin="round"/><path d="M388 376 q 100 30 210 -8 M404 402 q 90 20 190 -12 M470 424 q 70 0 140 -34" fill="none" stroke="#d8ab6b" stroke-width="4" stroke-linecap="round"/>`;
    const e = out ? A.at('sparrow', 545, 372, .95) : `<g transform="translate(545 330) rotate(${p > .05 ? f(Math.sin(p * 60) * 8) : 0})">${`<path d="M0 -62 C 30 -62 44 -24 44 0 C 44 30 24 44 0 44 C -24 44 -44 30 -44 0 C -44 -24 -30 -62 0 -62Z" fill="#fdf6e3" stroke="#b9a47a" stroke-width="5"/>`}${p > .35 ? '<path d="M-42 -6 l 18 -14 l 12 18 l 16 -20 l 12 18 l 22 -12" fill="none" stroke="#7a643a" stroke-width="5" stroke-linejoin="round"/>' : ''}</g>`;
    return svg(`${sky()}${A.at('sparrow', 200, 410, 2)}${nest}${e}${chip(200, 468, '어미 참새', 34)}${chip(545, 110, out ? '어미를 닮은 아기 참새' : '참새 알', 36, '#b45309')}`, out ? '알에서 어미를 닮은 아기 참새가 나왔어요' : '참새 알', o.cls || '');
  }
  function eggOpen(p = 0, o = {}) {
    const out = clamp((p - .5) / .45);
    const body = out <= 0 ? at(0, 4, .9, egg) + (p > .3 ? '<path d="M-14 -16 l 8 -7 l 6 9 l 8 -10 l 8 9" fill="none" stroke="#7a643a" stroke-width="3" stroke-linejoin="round"/>' : '') : at(f(-70 * out), 4, .6, `<path d="M-20 4 C -20 24 -12 34 0 34 C 12 34 20 24 20 4 L 10 14 L 0 0 L -10 14Z" fill="#ffe97a" stroke="#c99a0a" stroke-width="4"/>`) + at(f(out * 34), -4, .62, caterpillar(1));
    return svg(`${sky('#eef8ea')}${at(400, 280, 1.7, leaf + body)}${chip(400, 64, out >= 1 ? '알에서 애벌레가 나왔어요' : '배추흰나비의 알', 38, out >= 1 ? '#2f6b22' : '#1d3b57')}`, out >= 1 ? '알에서 애벌레가 나왔어요' : '배춧잎에 붙은 노란 알', o.cls || '');
  }
  // 애벌레 → (자람) → 번데기 → 나비
  function grow(p = 0, o = {}) {
    let body, t;
    if (p < .35) { body = leaf + at(0, -6, 1, caterpillar(f(.6 + clamp(p / .35) * .55))); t = p < .02 ? '애벌레' : '허물을 벗으며 커져요'; }
    else if (p < .6) { body = stem + at(14, 0, 1, pupa()); t = '번데기가 됐어요'; }
    else if (p < .8) { body = stem + at(14, 0, 1, pupa(1)); t = '번데기 속에서 모습이 바뀌어요'; }
    else { body = stem + at(-34, 20, .8, pupa(1)) + at(46, 14, .95, butterfly(1)); t = '나비가 나왔어요!'; }
    return svg(`${sky('#eef8ea')}${at(400, 280, 1.6, body)}${chip(400, 64, t, 38)}`, t, o.cls || '');
  }
  function legs(p = 0, o = {}) {
    return svg(`${water()}${at(390, 280, 1.7, p > .5 ? tadpole(1) : tadpole())}${chip(400, 64, p >= 1 ? '뒷다리가 먼저 나왔어요' : '올챙이', 40)}`, p >= 1 ? '올챙이에게 뒷다리가 먼저 나왔어요' : '올챙이', o.cls || '');
  }
  function tailGo(p = 0, o = {}) {
    const k = clamp((p - .15) / .75), body = k <= 0 ? tadpole(1) : k < .8 ? tadpole(1, 1, f(1 - k)) : frog(1);
    return svg(`${water()}${at(390, k >= .8 ? 270 : 280, 1.6, body)}${chip(400, 64, p >= 1 ? '꼬리가 없어지고 개구리가 됐어요' : k > 0 ? '꼬리가 점점 짧아져요' : '뒷다리가 난 올챙이', 38)}`, p >= 1 ? '꼬리가 없어진 개구리' : '뒷다리가 난 올챙이', o.cls || '');
  }
  // 둥글게 이어지는 한살이 그림
  function cycle(kind, o = {}) {
    const S = kind === 'bf' ? BF : [FR[0], FR[1], FR[3], FR[4]];
    const names = kind === 'bf' ? ['알', '애벌레', '번데기', '어른벌레'] : ['알', '올챙이', '다리가 나요', '개구리'];
    const pos = [[210, 130], [590, 130], [590, 370], [210, 370]];
    const arrow = (d, x, y, a) => `<path d="${d}" fill="none" stroke="#2a8fd8" stroke-width="10" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${a})" d="M14 0 L -12 -15 L -12 15Z" fill="#2a8fd8"/>`;
    return svg(`${sky()}${pos.map(([x, y], i) => `${panel(x - 156, y - 112, 312, 224)}${at(x, y - 14, kind === 'bf' ? .62 : i === 3 ? .8 : .9, S[i][1]())}${chip(x, y + 90, names[i], 32)}`).join('')}${arrow('M372 130 H 420', 424, 130, 0)}${arrow('M590 244 V 254', 590, 252, 90)}${arrow('M428 370 H 380', 376, 370, 180)}${arrow('M210 256 V 248', 210, 248, -90)}`, kind === 'bf' ? '배추흰나비의 한살이가 둥글게 이어져요' : '개구리의 한살이가 둥글게 이어져요', o.cls || '');
  }
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>번데기</em>는 안 움직이니까 죽은 거야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['번데기 다음에 무엇이 나왔나요?', '겉은 가만히 있어도 속은 어땠나요?'], why: '맞아요! 번데기는 <em>살아 있어요</em>. 속에서 나비의 모습으로 바뀌고 있어요.', art: s => s ? grow(1) : talk('“번데기는 안 움직이니까', '죽은 거야.”') },
    { q: '친구가 말해요. “<em>올챙이</em>는 물에 사니까 <em>물고기</em>야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['올챙이는 자라서 무엇이 되었나요?', '어떤 알에서 나왔는지 떠올려 봐요.'], why: '맞아요! 올챙이는 <em>개구리의 새끼</em>예요. 자라면 다리가 나고 꼬리가 없어져요.', art: s => s ? cycle('fr') : talk('“올챙이는 물에 사니까', '물고기야.”') },
  ];
  const Q_PRAC = [
    { q: '배추흰나비의 한살이 <em>순서</em>로 알맞은 것은?', opts: ['알 → 애벌레 → 번데기 → 어른벌레', '알 → 번데기 → 애벌레 → 어른벌레', '애벌레 → 알 → 번데기 → 어른벌레'], ans: '알 → 애벌레 → 번데기 → 어른벌레', hints: ['알에서 처음 나온 것은 무엇이었나요?', '번데기는 애벌레가 다 자란 뒤에 돼요.'], why: '맞아요! <em>알 → 애벌레 → 번데기 → 어른벌레</em>예요.', art: s => s ? cycle('bf') : bfScene(0) },
    { q: '배추흰나비 <em>애벌레</em>는 무엇을 먹고 자랄까요?', opts: ['배추 같은 식물의 잎', '작은 벌레', '물만'], ans: '배추 같은 식물의 잎', hints: ['알이 어디에 붙어 있었나요?', '이름에 힌트가 있어요.'], why: '맞아요! 애벌레는 <em>배추 같은 식물의 잎</em>을 갉아 먹으며 자라요. 그래서 어미가 배춧잎에 알을 낳아요.', art: () => bfScene(1) },
    { q: '올챙이에게 <em>먼저</em> 나오는 다리는?', opts: ['뒷다리', '앞다리', '네 다리가 한꺼번에'], ans: '뒷다리', hints: ['올챙이를 지켜본 장면을 떠올려 봐요.', '꼬리 쪽 가까이에 먼저 났어요.'], why: '맞아요! <em>뒷다리</em>가 먼저 나오고 그다음 앞다리가 나와요.', art: s => s ? frScene(2) : frScene(1) },
    { q: '배추흰나비와 개구리의 한살이에서 <em>같은 점</em>은?', opts: ['알에서 나와 모습이 바뀌며 자라요', '번데기를 거쳐요', '새끼가 어미 젖을 먹어요'], ans: '알에서 나와 모습이 바뀌며 자라요', hints: ['둘의 첫 단계는 무엇이었나요?', '개구리에게도 번데기가 있었나요?'], why: '맞아요! 둘 다 <em>알</em>에서 나와 <em>모습이 바뀌며</em> 자라요. 번데기는 나비에게만 있어요.', art: () => svg(`${sky()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}${at(204, 250, .95, butterfly(1.3))}${at(596, 260, 1.15, frog(1.2))}${chip(204, 430, '배추흰나비', 36)}${chip(596, 430, '개구리', 36)}`, '배추흰나비와 개구리') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['알에서 작은 나비가 나와요', '애벌레가 나와서 나중에 나비가 돼요', '애벌레와 나비는 서로 다른 동물이에요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'spa', btn: '🐦 참새 알', q: '<em>참새</em> 알에서 나온 새끼는 어미와 닮았을까요?', picks: [['A', '닮았어요'], ['D', '아주 달라요']], whys: ['아기 새도 새 모양이라서', '알에서는 다른 게 나와서', '동생이 엄마를 닮아서', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['A'], ms: 2800, play: p => sparrowBorn(p), result: { name: '참새 알', what: '어미를 닮은 새끼가 나왔어요', note: '작지만 새의 모습이에요' } },
    { k: 'egg', btn: '🥬 나비 알', q: '<em>배추흰나비</em> 알에서는 무엇이 나올까요?', picks: [['B', '작은 나비'], ['C', '애벌레'], ['P', '번데기']], whys: ['참새처럼 어미를 닮을 것 같아서', '배춧잎의 벌레를 본 적 있어서', '알처럼 가만히 있을 것 같아서', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['C'], ms: 3000, play: p => eggOpen(p), result: { name: '배추흰나비 알', what: '애벌레가 나왔어요', note: '어미 나비와 아주 달라요' } },
  ];
  const HARD = [
    { k: 'grow', btn: '🐛 애벌레 계속 지켜보기', q: '날개도 없는 <em>애벌레</em>를 계속 지켜보면 어떻게 될까요?', picks: [['S', '모양 그대로 커지기만 해요'], ['C', '전혀 다른 모습으로 바뀌어요']], whys: ['강아지는 모습 그대로 커서', '나비가 되려면 바뀌어야 해서', '벌레는 늘 벌레라서', '그냥 그럴 것 같아서'], go: '⏳ 계속 지켜보기', ans: ['C'], ms: 5200, play: p => grow(p), result: { name: '애벌레의 다음', what: '번데기를 거쳐 나비가 됐어요', note: '모습이 크게 바뀌었어요' } },
  ];
  const LAB = [
    { k: 'leg', btn: '🦵 어느 다리 먼저?', q: '개구리 알에서 <em>올챙이</em>가 나왔어요. 먼저 나오는 다리는 어느 쪽일까요?', picks: [['F', '앞다리'], ['B', '뒷다리'], ['A', '네 다리 한꺼번에']], whys: ['머리 쪽부터 생길 것 같아서', '꼬리 쪽에 먼저 생길 것 같아서', '한 번에 생길 것 같아서', '그냥 그럴 것 같아서'], go: '⏳ 지켜보기', ans: ['B'], ms: 2800, play: p => legs(p), result: { name: '올챙이의 다리', what: '뒷다리가 먼저 나왔어요', note: '그다음에 앞다리가 나와요' } },
    { k: 'tail', btn: '〰️ 꼬리는 어떻게?', q: '다리가 다 나오면 올챙이의 <em>꼬리</em>는 어떻게 될까요?', picks: [['K', '그대로 있어요'], ['G', '점점 짧아져 없어져요'], ['D', '뚝 떨어져요']], whys: ['개구리에게 꼬리가 없어서', '헤엄치려면 꼬리가 필요해서', '도마뱀처럼 떨어질 것 같아서', '그냥 그럴 것 같아서'], go: '⏳ 지켜보기', ans: ['G'], ms: 3600, play: p => tailGo(p), result: { name: '올챙이의 꼬리', what: '점점 짧아져 없어졌어요', note: '떨어지는 게 아니라 줄어들어요' } },
  ];
  const THUMB = { spa: () => sparrowBorn(1, { cls: 'thumb' }), egg: () => eggOpen(1, { cls: 'thumb' }), grow: () => grow(1, { cls: 'thumb' }), leg: () => legs(1, { cls: 'thumb' }), tail: () => tailGo(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3142',
    labStep: 4,
    reviewLabel: '🔍 개구리 다시 지켜보기',
    steps: [
      S_.hook({ art: () => eggOpen(0), text: () => `${S.name}, 배춧잎에 아주 작은 <em>노란 알</em>이 붙어 있어요. 배추흰나비가 낳은 알이에요. 여기에서 무엇이 나올까?`, sub: '알이 어떻게 어른이 되는지 끝까지 지켜봐요!' }),
      S_.first({ art: () => eggOpen(0), q: '배추흰나비 알은 <em>어떻게</em> 나비가 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '두 알을 지켜봐요. <em>참새 알</em>과 <em>나비 알</em>, 둘 다 해 봐요.',
        art: () => sparrowBorn(0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('참새 새끼는 어미를 닮았는데, 나비 알에서는 어미와 아주 다른 애벌레가 나왔어요!'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>애벌레</em>는 어떻게 나비가 될까요?',
        art: () => grow(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '개구리도 지켜보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '애벌레가 나비가 되기 <em>바로 전</em>에 거친 단계는?', opts: ['번데기', '알', '올챙이'], ans: '번데기', hints: ['움직이지 않고 매달려 있던 때가 있었어요.', '그 속에서 모습이 바뀌었어요.'], why: '맞아요! 애벌레는 <em>번데기</em>가 되고, 그 속에서 어른벌레의 모습으로 바뀌어요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '이번에는 <em>개구리</em>예요. 두 가지를 지켜봐요.',
        art: () => frScene(0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('same', { q: '올챙이와 개구리는 어떤 사이일까요?', opts: ['올챙이가 자라서 개구리가 돼요', '서로 다른 동물이에요', '개구리가 올챙이를 잡아 와요'], ans: '올챙이가 자라서 개구리가 돼요', hints: ['꼬리가 짧아진 뒤에 누가 되었나요?', '같은 한 마리를 지켜봤어요.'], why: '맞아요! 같은 한 마리가 <em>모습을 바꾸며</em> 자라서 개구리가 돼요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '배추흰나비는 <em>알 → 애벌레 → 번데기 → 어른벌레</em>로 자라요.',
          '애벌레는 잎을 먹고 <em>허물을 벗으며</em> 커져요. 번데기 속에서 어른벌레의 모습으로 바뀌어요.',
          '개구리는 <em>알 → 올챙이 → 뒷다리 → 앞다리 → 개구리</em>로 자라요. 꼬리는 점점 짧아져 없어져요.',
          '다 자란 어른이 다시 알을 낳아요. 이렇게 되풀이되는 과정을 <em>한살이</em>라고 해요.',
          '배추흰나비 <em>알</em>은 노랗고 길쭉하며 줄무늬가 있어요. <em>번데기</em>는 점점 주변과 비슷한 색이 돼요.',
          '<em>어른벌레</em>는 몸이 머리·가슴·배로 나뉘고, 가슴에 <em>날개 2쌍</em>과 <em>다리 3쌍</em>이 있어요.',
        ],
        art: i => [cycle('bf'), grow(.2), cycle('fr'), cycle('bf'), cycle('bf'), cycle('bf')][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => cycle('bf'), opts: FIRST, q: '작은 <em>알</em>이 나비가 되기까지를 <em>내 말로</em> 들려주세요. 개구리와 다른 점도 말해 봐요.',
        wonders: ['번데기 속은 어떤 모습일까?', '올챙이 꼬리는 어디로 갈까?', '매미도 번데기가 될까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 알이 어른이 되는 과정을 끝까지 지켜봤어요!`,
    qNames: { tq: '나비 되기 전 단계', same: '올챙이와 개구리', m0: '번데기는 죽었다?', m1: '올챙이는 물고기?', p0: '나비 한살이 순서', p1: '애벌레 먹이', p2: '먼저 나는 다리', p3: '두 한살이의 같은 점' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“너도 아기 때와 지금 모습이 어떻게 달라졌을까?” 사진 보며 이야기하기', '그림 네 장으로 나비의 한살이를 순서대로 놓아 보기'],
    limits: ['실제로는 며칠에서 몇 주가 걸려요. 그림에서는 아주 빠르게 보여 줬어요.', '배추흰나비 애벌레는 허물을 네 번 벗어요. 크기 비율은 실제와 달라요.', '매미·잠자리처럼 번데기를 거치지 않는 곤충도 있어요.'],
  });
  window.SROOM._art3142 = { bfScene, frScene, sparrowBorn, eggOpen, grow, legs, tailGo, cycle };
})();
