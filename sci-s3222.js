/* =========================================================
   과학 탑 3학년 「큰 소리와 작은 소리」(s3222) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과07-02] (2022 개정)
   질문(속삭임·외침) → 처음 생각 → 북 약하게/세게(아는 것) → 같은 고무줄을 살짝/크게 당기면?·큰 북 살짝 vs 작은 북 세게(막히는 장면)
   → 스피커 소리 크기와 좁쌀·가까이/멀리 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.sound) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { svg, chip, waves, once } = window.SROOM.sound;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const sky = (c = '#fff7ea') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>`;
  const thump = (hz, vol, dur = .5) => { if (typeof tone === 'function') { tone(hz, dur, 'sine', vol, 0, hz * .65); tone(hz * 1.5, dur * .5, 'triangle', vol * .4, 0, hz); } };

  /* 북: 가운데 x, 북면 y, 크기 s. 좁쌀 튀는 높이 jump */
  function drumArt(x, y, s, jump, p, seed = 0) {
    const rx = 150 * s, ry = 46 * s, h = 120 * s;
    const grains = Array.from({ length: 26 }, (_, i) => { const u = ((i + seed) * .618034) % 1, v = ((i + seed) * .754878) % 1, gx = x + (u - .5) * rx * 1.45, gy = y + (v - .5) * ry * 1.05, t = p >= 1 ? ((i * .173) % 1) : (p * 4 + i * .173) % 1, up = jump ? Math.sin(t * Math.PI) * jump * (.45 + (i % 5) * .14) : 0; return `<ellipse cx="${f(gx)}" cy="${f(gy - up)}" rx="7" ry="5" fill="#f2b84b" stroke="#8a5a12" stroke-width="2"/>`; }).join('');
    return `<path d="M${x - rx} ${y} V ${y + h} C ${x - rx} ${y + h + ry * .7} ${x - rx * .55} ${y + h + ry} ${x} ${y + h + ry} C ${x + rx * .55} ${y + h + ry} ${x + rx} ${y + h + ry * .7} ${x + rx} ${y + h} V ${y}" fill="#e5484d" stroke="#8f1f24" stroke-width="6" ${RJ}/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f8ecd2" stroke="#8f1f24" stroke-width="8"/>${grains}`;
  }
  const stick = (x, y, a, len = 150) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 H ${len}" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><circle r="19" fill="#f8fafc" stroke="#64748b" stroke-width="5"/></g>`;
  /* ---------- 같은 북을 약하게 / 세게 ---------- */
  const d1 = once(.3);
  function hitDrum(strong, p = 0, o = {}) {
    d1(p, () => thump(120, strong ? .55 : .12));
    const up = strong ? 120 : 34, hit = p > .3;
    // 북채를 높이 들었다가(세게) / 조금 들었다가(약하게) 내려치기
    const lift = p <= .18 ? clamp(p / .18) : p <= .3 ? 1 - clamp((p - .18) / .12) : clamp((p - .3) / .2) * .6;
    const sy = 230 - lift * up, name = strong ? '세게' : '약하게';
    return svg(`${sky()}${drumArt(380, 270, 1, hit ? (strong ? 130 : 26) : 0, p)}${stick(430, sy, -26)}${hit ? waves(380, 290, clamp((p - .3) / .5), { r0: strong ? 172 : 160 }) : ''}${chip(400, 52, `북을 ${name} 치기`, 36)}${p >= 1 ? chip(400, 486, strong ? '“둥!!” 큰 소리, 좁쌀이 높이 튀어요' : '“둥” 작은 소리, 좁쌀이 조금 튀어요', 34, strong ? '#b91c1c' : '#475569') : ''}`, p >= 1 ? (strong ? '세게 치자 큰 소리가 나고 좁쌀이 높이 튀었어요' : '약하게 치자 작은 소리가 나고 좁쌀이 조금 튀었어요') : `북을 ${name} 치려고 해요`, o.cls || '');
  }
  /* ---------- 고무줄을 살짝 / 크게 당겼다 놓기 ---------- */
  const d2 = once(.45);
  function pluck(big, p = 0, o = {}) {
    d2(p, () => { if (typeof tone === 'function') { tone(196, big ? 1 : .6, 'triangle', big ? .45 : .09); tone(392, .4, 'sine', big ? .12 : .02); } });
    const A = big ? 96 : 26, pull = clamp((p - .05) / .3), free = p > .45, y0 = 230;
    const mid = !free ? y0 + A * pull : p < 1 ? y0 + A * Math.cos((p - .45) * 75) * (1 - (p - .45) * .5) : y0;
    const lens = free ? `<path d="M110 ${y0} Q 400 ${y0 + A * 2} 690 ${y0} Q 400 ${y0 - A * 2} 110 ${y0}Z" fill="#e5484d" opacity=".18"/><path d="M110 ${y0} Q 400 ${y0 + A * 2} 690 ${y0} M110 ${y0} Q 400 ${y0 - A * 2} 690 ${y0}" fill="none" stroke="#e5484d" stroke-width="4" opacity=".55"/>` : '';
    const band = `<path d="M110 ${y0} Q 400 ${f(2 * mid - y0)} 690 ${y0}" fill="none" stroke="#e5484d" stroke-width="10" ${RJ}/>`;
    const finger = !free && pull > 0 ? `<g transform="translate(400 ${f(mid + 4)})" ${RJ}><path d="M-16 6 C -16 -6 16 -6 16 6 L 20 70 C 36 84 44 110 34 132 L -34 132 C -44 106 -34 82 -18 72Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4"/><path d="M-9 2 q 9 -7 18 0" fill="none" stroke="#e7a582" stroke-width="5"/></g>` : '';
    const name = big ? '크게 당겼다 놓기' : '살짝 당겼다 놓기';
    return svg(`${sky()}<rect x="90" y="196" width="620" height="190" rx="18" fill="#c98f55" stroke="#7c4a22" stroke-width="6"/><ellipse cx="400" cy="300" rx="90" ry="46" fill="#5b3717"/>${lens}${band}<circle cx="110" cy="${y0}" r="12" fill="#596776"/><circle cx="690" cy="${y0}" r="12" fill="#596776"/>${finger}${free ? waves(160, 140, clamp((p - .45) / .4), { r0: big ? 46 : 36, dirs: [-1], col: big ? '#e5484d' : '#2a8fd8' }) + waves(640, 140, clamp((p - .45) / .4), { r0: big ? 46 : 36, dirs: [1], col: big ? '#e5484d' : '#2a8fd8' }) : ''}${chip(400, 52, `고무줄을 ${name}`, 36)}${p >= 1 ? chip(400, 440, big ? '크게 떨리고 소리가 커요' : '작게 떨리고 소리가 작아요', 34, big ? '#b91c1c' : '#475569') : ''}`, p >= 1 ? (big ? '크게 당긴 고무줄은 크게 떨리며 큰 소리' : '살짝 당긴 고무줄은 작게 떨리며 작은 소리') : `고무줄을 ${name}`, o.cls || '');
  }
  /* ---------- 큰 북 살짝 vs 작은 북 세게 ---------- */
  const d3 = once(.3);
  function sizes(p = 0, o = {}) {
    d3(p, () => { thump(80, .1, .6); if (typeof tone === 'function') tone(220, .35, 'sine', .55, .9, 130); });
    const hitA = p > .3 && p < .62, hitB = p > .68, doneA = p > .3;
    const lift = (s, e) => p < s ? 0 : p < e ? Math.sin(clamp((p - s) / (e - s)) * Math.PI) : 0;
    return svg(`${sky()}${drumArt(220, 262, 1.05, doneA && p < 1 ? (p < .66 ? 18 : 0) : p >= 1 ? 18 : 0, p, 3)}${drumArt(600, 288, .66, hitB ? 120 : 0, p, 11)}${stick(255, 224 - lift(.1, .3) * 26, -30, 120)}${stick(625, 254 - lift(.4, .68) * 130, -30, 120)}${hitA ? waves(220, 250, clamp((p - .3) / .25), { r0: 100 }) : ''}${hitB ? waves(600, 280, clamp((p - .68) / .2), { r0: 100, col: '#e5484d' }) : ''}${chip(220, 60, '큰 북을 살짝', 34)}${chip(600, 60, '작은 북을 세게', 34)}${p >= 1 ? chip(220, 480, '작은 소리', 34, '#475569') + chip(600, 480, '큰 소리', 34, '#b91c1c') : ''}`, p >= 1 ? '큰 북을 살짝 치면 작은 소리, 작은 북을 세게 치면 큰 소리' : '큰 북과 작은 북', o.cls || '');
  }
  /* ---------- 스피커 소리 크기 ---------- */
  const d4 = once(.2);
  function speaker(p = 0, o = {}) {
    d4(p, () => { if (typeof tone === 'function') { tone(150, .7, 'sine', .1); tone(150, .9, 'sine', .55, .9); } });
    const big = p > .55, on = p > .2, jump = !on ? 0 : big ? 100 : 22;
    const grains = Array.from({ length: 30 }, (_, i) => { const t = p >= 1 ? ((i * .173) % 1) : (p * 5 + i * .173) % 1; return `<ellipse cx="${f(300 + ((i * .618034) % 1) * 200)}" cy="${f(286 + ((i * .754878) % 1) * 24 - Math.sin(t * Math.PI) * jump * (.4 + (i % 5) * .15))}" rx="7" ry="5" fill="#f2b84b" stroke="#8a5a12" stroke-width="2"/>`; }).join('');
    return svg(`${sky('#eef6ff')}<path d="M240 300 H 560 L 530 430 Q 526 446 508 446 H 292 Q 274 446 270 430Z" fill="#4b5563" stroke="#1f2937" stroke-width="7" ${RJ}/><ellipse cx="400" cy="300" rx="160" ry="44" fill="#1f2937" stroke="#9aa4b2" stroke-width="9"/><ellipse cx="400" cy="300" rx="120" ry="30" fill="#374151"/><rect x="330" y="380" width="140" height="20" rx="10" fill="#9aa4b2"/><circle cx="${big ? 456 : 356}" cy="390" r="18" fill="#ffd83d" stroke="#9c6a09" stroke-width="4"/>${grains}${on ? waves(400, 320, 1, { r0: big ? 180 : 160, col: big ? '#e5484d' : '#2a8fd8' }) : ''}${chip(400, 52, '좁쌀 올린 스피커 소리 키우기', 36)}${p >= 1 ? chip(400, 110, '소리를 키우자 좁쌀이 더 높이 튀어요', 34, '#b91c1c') : ''}`, p >= 1 ? '스피커 소리를 키우자 좁쌀이 더 높이 튀었어요' : '좁쌀을 올린 스피커', o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const face = (x, y, open) => `<g transform="translate(${x} ${y}) scale(.6) translate(-400 -250)">${window.SROOM.sound.girl({ open })}</g>`;
  const hookArt = () => svg(`${sky('#eef6ff')}${panel(14, 40, 376, 420)}${panel(410, 40, 376, 420)}${face(202, 270, .15)}${face(598, 270, 1)}${waves(244, 296, .34, { r0: 44, dirs: [1] })}${waves(598, 290, 1, { r0: 84 })}${chip(202, 432, '“쉿, 소곤소곤”', 34)}${chip(598, 432, '“야호~!”', 34)}`, '속삭이는 아이와 크게 외치는 아이');
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>큰 북</em>은 <em>언제나</em> 작은 북보다 소리가 커.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['큰 북을 살짝, 작은 북을 세게 쳤을 때를 떠올려요.', '어느 쪽 좁쌀이 더 높이 튀었나요?'], why: '맞아요! 같은 북이라도 <em>얼마나 세게 치는지</em>에 따라 소리 크기가 달라져요. 작은 북도 세게 치면 클 수 있어요.', art: s => s ? sizes(1) : talk('“큰 북은 언제나', '소리가 더 커.”') },
    { q: '친구가 말해요. “소리를 <em>크게</em> 해도 물체의 <em>떨림은 똑같아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['스피커를 키웠을 때 좁쌀을 떠올려요.', '고무줄을 크게 당겼을 때는?'], why: '맞아요! <em>큰 소리</em>일 때 물체가 <em>더 크게</em> 떨려요.', art: s => s ? pluck(true, 1) : talk('“소리를 키워도', '떨림은 똑같아.”') },
  ];
  const Q_PRAC = [
    { q: '북을 <em>작은 소리</em>로 내려면?', opts: ['살짝 쳐요', '세게 쳐요', '좁쌀을 더 올려요'], ans: '살짝 쳐요', hints: ['약하게 쳤을 때 좁쌀이 어땠나요?', '떨림이 작으면 소리도 작아요.'], why: '맞아요! <em>살짝</em> 치면 북면이 작게 떨려서 소리가 작아요.', art: s => hitDrum(false, s ? 1 : 0) },
    { q: '고무줄을 <em>더 크게 당겼다</em> 놓으면?', opts: ['크게 떨리고 큰 소리', '작게 떨리고 작은 소리', '떨리지 않아요'], ans: '크게 떨리고 큰 소리', hints: ['크게 당겼을 때 고무줄이 어디까지 움직였나요?', '떨림의 폭을 떠올려요.'], why: '맞아요! 많이 당기면 <em>크게</em> 떨려서 소리가 커져요.', art: s => pluck(true, s ? 1 : 0) },
    { q: '좁쌀 올린 북에서 좁쌀이 <em>가장 높이</em> 튀었어요. 그때 소리는?', opts: ['큰 소리', '작은 소리', '소리가 안 남'], ans: '큰 소리', hints: ['좁쌀은 북면이 얼마나 떨리는지 알려 줘요.', '떨림이 크면?'], why: '맞아요! 좁쌀이 높이 튀면 북면이 <em>크게 떨린</em> 것이고, 소리도 커요.', art: () => hitDrum(true, 1) },
    { q: '<em>도서관</em>에서 친구에게 말할 때 알맞은 것은?', opts: ['작게 속삭여요', '크게 외쳐요', '책상을 쳐요'], ans: '작게 속삭여요', hints: ['다른 사람이 공부하고 있어요.', '목을 작게 떨리게 해요.'], why: '맞아요! 조용한 곳에서는 <em>작은 소리</em>로 말해요.', art: () => svg(`${sky('#eef6ff')}${face(280, 290, .15)}<g transform="translate(560 300)" ${RJ}><path d="M-110 -90 H 110 V 110 H -110Z" fill="#a0522d" stroke="#5b2d17" stroke-width="7"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${-96 + i * 40}" y="-78" width="30" height="80" rx="4" fill="${['#e5484d', '#4fb3e8', '#7fbf5a', '#f2b84b', '#9b86d6'][i]}"/>`).join('')}<path d="M-110 6 H 110" stroke="#5b2d17" stroke-width="9"/></g>`, '도서관에서 속삭이는 아이') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['세게 칠수록 떨림이 커져서 소리가 커요', '물체가 클수록 늘 소리가 커요', '치는 세기와 소리 크기는 상관없어요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'w', btn: '🥁 약하게 치기', q: '좁쌀 올린 북을 <em>약하게</em> 치면?', picks: [['S', '작은 소리'], ['B', '큰 소리']], whys: ['살짝 치니까', '북이 커서', '좁쌀이 있어서', '그냥 그럴 것 같아서'], go: '🥁 살짝 치기', ans: ['S'], ms: 2600, play: p => hitDrum(false, p), result: { name: '약하게', what: '작은 소리', note: '좁쌀이 조금 튀어요' } },
    { k: 's', btn: '🥁 세게 치기', q: '같은 북을 <em>세게</em> 치면 좁쌀은?', picks: [['H', '더 높이 튀어요'], ['S', '약하게 쳤을 때와 같아요']], whys: ['세게 치면 북면이 크게 떨려서', '같은 북이니까', '좁쌀이 작아서', '그냥 그럴 것 같아서'], go: '🥁 세게 치기', ans: ['H'], ms: 2600, play: p => hitDrum(true, p), result: { name: '세게', what: '큰 소리, 좁쌀이 높이', note: '북면이 더 크게 떨려요' } },
  ];
  const HARD = [
    { k: 'sz', btn: '🥁 큰 북 vs 작은 북', q: '<em>큰 북은 살짝</em>, <em>작은 북은 세게</em> 쳐요. 어느 소리가 더 클까요?', picks: [['B', '큰 북'], ['S', '작은 북'], ['E', '똑같아요']], whys: ['큰 물건이 큰 소리를 낼 것 같아서', '세게 친 쪽이 더 크게 떨려서', '둘 다 북이니까', '그냥 그럴 것 같아서'], go: '👂 들어 보기', ans: ['S'], ms: 3800, play: p => sizes(p), result: { name: '크기 대결', what: '세게 친 작은 북이 더 커요', note: '크기만으로 정해지지 않아요' } },
  ];
  const LAB = [
    { k: 'pa', btn: '🪕 살짝 당기기', q: '상자에 건 고무줄을 <em>살짝</em> 당겼다 놓으면?', picks: [['S', '작게 떨려요'], ['B', '크게 떨려요']], whys: ['조금 당겼으니까', '고무줄은 늘 크게 떨려서', '상자가 커서', '그냥 그럴 것 같아서'], go: '🪕 놓기', ans: ['S'], ms: 3000, play: p => pluck(false, p), result: { name: '살짝 당김', what: '작게 떨리고 작은 소리', note: '떨림 폭이 좁아요' } },
    { k: 'pb', btn: '🪕 크게 당기기', q: '<em>크게</em> 당겼다 놓으면?', picks: [['S', '작게 떨려요'], ['B', '크게 떨려요']], whys: ['많이 당겼으니까', '고무줄이 그대로라서', '소리는 상관없어서', '그냥 그럴 것 같아서'], go: '🪕 놓기', ans: ['B'], ms: 3000, play: p => pluck(true, p), result: { name: '크게 당김', what: '크게 떨리고 큰 소리', note: '떨림 폭이 넓어요' } },
    { k: 'sp', btn: '🔈 스피커 키우기', q: '좁쌀 올린 스피커의 소리를 <em>키우면</em> 좁쌀은?', picks: [['H', '더 높이 튀어요'], ['S', '그대로예요']], whys: ['큰 소리는 크게 떨려서', '좁쌀은 스피커와 상관없어서', '스피커가 단단해서', '그냥 그럴 것 같아서'], go: '🔈 소리 키우기', ans: ['H'], ms: 3400, play: p => speaker(p), result: { name: '스피커', what: '좁쌀이 더 높이 튀어요', note: '떨림이 커졌어요' } },
  ];
  const THUMB = { w: () => hitDrum(false, 1, { cls: 'thumb' }), s: () => hitDrum(true, 1, { cls: 'thumb' }), sz: () => sizes(1, { cls: 'thumb' }), pa: () => pluck(false, 1, { cls: 'thumb' }), pb: () => pluck(true, 1, { cls: 'thumb' }), sp: () => speaker(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3222',
    labStep: 4,
    reviewLabel: '🔍 고무줄·스피커 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, <em>속삭일 때</em>와 <em>크게 외칠 때</em>, 무엇이 다를까?`, sub: (S.best && S.best.s3221) ? '소리가 나는 물체는 떨렸지? 이번에는 소리의 크기예요!' : '소리를 켜고 직접 들어 봐요!' }),
      S_.first({ art: hookArt, q: '소리의 <em>크기</em>는 무엇과 관계가 있을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>북</em>! 약하게도, 세게도 쳐 봐요.',
        art: () => hitDrum(false, 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('세게 치니 소리가 커지고 좁쌀이 더 높이 튀었어요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>큰 물체</em>면 언제나 큰 소리가 날까요?',
        art: () => sizes(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '떨림을 더 살펴보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '작은 북이 더 큰 소리를 낸 까닭은?', opts: ['세게 쳐서 더 크게 떨렸어요', '작은 북이 늘 소리가 커요', '북채가 달라서'], ans: '세게 쳐서 더 크게 떨렸어요', hints: ['좁쌀은 어느 쪽이 높이 튀었나요?', '치는 세기가 달랐어요.'], why: '맞아요! 소리의 크기는 <em>떨림이 얼마나 큰지</em>와 관계가 있어요. 세게 치면 크게 떨려요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '고무줄과 스피커에서도 확인해요. 세 가지를 모두 해 봐요.',
        art: () => pluck(false, 0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('size', { q: '북, 고무줄, 스피커에서 <em>큰 소리</em>일 때의 공통점은?', opts: ['물체가 크게 떨려요', '물체가 커져요', '색이 변해요'], ans: '물체가 크게 떨려요', hints: ['좁쌀이 튄 높이, 고무줄이 움직인 폭을 떠올려요.', '무엇이 커졌나요?'], why: '맞아요! <em>큰 소리</em>는 <em>크게</em> 떨리고, 작은 소리는 작게 떨려요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '소리의 <em>크기</em>는 <em>떨림의 크기</em>와 관계가 있어요.',
          '<em>크게 떨리면 큰 소리</em>, <em>작게 떨리면 작은 소리</em>가 나요.',
          '악기를 <em>세게</em> 치거나 켜면 크게 떨려서 큰 소리가 나요.',
          '도서관처럼 조용해야 하는 곳은 <em>작은 소리</em>, 멀리 부를 때는 <em>큰 소리</em>를 써요.',
        ],
        art: i => [hitDrum(true, 1), pluck(true, 1), sizes(1), hookArt()][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '큰 소리와 작은 소리가 <em>어떻게 다른지</em>, 직접 해 본 것을 들어 <em>내 말로</em> 설명해 봐요.',
        wonders: ['멀리 있으면 왜 작게 들릴까?', '확성기는 어떻게 소리를 크게 할까?', '아주 큰 소리는 귀에 나쁠까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 큰 소리와 작은 소리의 비밀을 찾았어요!`,
    qNames: { tq: '작은 북이 큰 까닭', size: '큰 소리의 공통점', m0: '큰 북은 늘 크다?', m1: '떨림은 똑같다?', p0: '작은 소리 내기', p1: '크게 당기기', p2: '좁쌀 높이', p3: '도서관' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '컵을 숟가락으로 살짝/세게 두드려 손끝으로 떨림 견주기', '“조용히 해야 하는 곳”과 “크게 불러야 할 때” 이야기하기'],
    limits: ['좁쌀이 튀는 높이와 고무줄이 움직이는 폭은 알아보기 쉽게 크게 그렸어요.', '소리 크기는 듣는 사람과의 거리, 주변 소리에 따라서도 다르게 들려요.', '기기의 음량에 따라 들리는 크기가 달라요. 소리를 너무 크게 켜지 마세요.'],
  });
  window.SROOM._art3222 = { hitDrum, pluck, sizes, speaker, hookArt };
})();
