/* =========================================================
   과학 탑 「소리 탐정 도전」 물병 소리 탐정(s3225) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과07-02] (2022 개정)
   두드리면 “병과 물”이, 불면 “병 속 공기”가 떨려요. 그래서 물의 양에 따른 높낮이가 반대예요.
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
  const table = '<rect y="420" width="800" height="80" fill="#e7cfa8"/><path d="M0 420 H800" stroke="#b08d5c" stroke-width="6"/>';
  /* 병: 바닥 가운데 (x, y). level = 물 높이(0~1) */
  function bottle(x, y, level, s = 1, shake = 0) {
    const d = 'M-18 -240 H 18 V -196 C 18 -176 56 -170 56 -138 V -14 Q 56 0 42 0 H -42 Q -56 0 -56 -14 V -138 C -56 -170 -18 -176 -18 -196Z';
    const id = 'bt' + Math.round(x) + Math.round(level * 100) + Math.round(s * 100);
    const wh = 180 * level;
    return `<g transform="translate(${f(x + shake)} ${y}) scale(${s})"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#e9f7ff" fill-opacity=".55"/><g clip-path="url(#${id})"><rect x="-60" y="${f(-wh)}" width="120" height="${f(wh)}" fill="#5ab4e8" opacity=".85"/></g>${level > 0 ? `<path d="M-55 ${f(-wh)} H 55" stroke="#1f6f9c" stroke-width="5"/>` : ''}<path d="${d}" fill="none" stroke="#3f7fa8" stroke-width="7" ${RJ}/><path d="M-40 -130 V -30" stroke="#fff" stroke-width="9" opacity=".7" ${RJ}/></g>`;
  }
  const LV = { empty: 0, half: .5, full: .92 };
  const NAME = { empty: '빈 병', half: '물 반 병', full: '물 가득 병' };
  const HIT = { empty: 1047, half: 784, full: 523 }, BLOW = { empty: 196, half: 330, full: 660 };
  const stores = {};
  const onceFor = k => (stores[k] || (stores[k] = once(.3)));
  const spoon = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 H 130" stroke="#8b95a5" stroke-width="12" stroke-linecap="round"/><ellipse cx="-12" cy="0" rx="28" ry="18" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/></g>`;
  function hit(k, p = 0, o = {}) {
    onceFor('h' + k)(p, () => { if (typeof tone === 'function') { tone(HIT[k], 1.1, 'triangle', .3); tone(HIT[k] * 2.7, .25, 'sine', .08); } });
    const sw = clamp(p / .3), back = clamp((p - .3) / .2), on = p > .3, sp = { empty: 190, half: 130, full: 70 }[k];
    const shake = on && p < 1 ? Math.sin(p * sp) * 4 : 0;
    const res = { empty: '맑은 소리', half: '가운데 높이', full: '낮은 소리' }[k];
    return svg(`${sky()}${table}${bottle(360, 420, LV[k], 1.35, shake)}${spoon(472 + 90 * (1 - sw) + 70 * back, 290, -20)}${on ? waves(360, 250, clamp((p - .3) / .4), { r0: 120, dirs: [-1] }) : ''}${chip(400, 52, `${NAME[k]} 두드리기`, 36)}${p >= 1 ? chip(640, 190, res, 32, '#0b63c5') : ''}`, p >= 1 ? `${NAME[k]}을 두드리면 ${res}` : `${NAME[k]}과 숟가락`, o.cls || '');
  }
  function blow(k, p = 0, o = {}) {
    onceFor('b' + k)(p, () => { if (typeof tone === 'function') { tone(BLOW[k], 1.3, 'sine', .35); tone(BLOW[k] * 2, 1, 'sine', .05); } });
    const on = p > .3, air = p > .08 && p < 1 ? [0, 1, 2].map(i => { const t = (p * 4 + i / 3) % 1; return `<path d="M${f(184 + t * 118)} ${f(92 - i * 9 + t * 14)} q 14 -6 26 0" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" opacity="${f(1 - t * .5)}"/>`; }).join('') : '';
    const g = window.SROOM.sound.girl({ open: .25 });
    const col = on ? Array.from({ length: 3 }, (_, i) => { const t = p >= 1 ? (i + .5) / 3 : (p * ({ empty: 3, half: 5, full: 9 }[k]) + i / 3) % 1, y0 = 420 - 1.35 * 180 * LV[k], y1 = 118; return `<path d="M${336} ${f(y1 + t * (y0 - y1))} q 12 8 24 0 t 24 0" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round" opacity=".85"/>`; }).join('') : '';
    const res = { empty: '낮은 소리', half: '조금 더 높은 소리', full: '높은 소리' }[k];
    return svg(`${sky('#eef6ff')}${table}<g transform="translate(120 150) scale(.5) translate(-400 -290)">${g}</g>${bottle(360, 420, LV[k], 1.35)}${air}${col}${chip(560, 52, `${NAME[k]} 입으로 불기`, 34)}${p >= 1 ? chip(620, 190, res, 32, '#c2410c') + chip(620, 240, '(병 속 공기가 떨림)', 26, '#9a3412') : ''}`, p >= 1 ? `${NAME[k]}을 불면 ${res}` : `${NAME[k]} 불기`, o.cls || '');
  }
  const three = (o = {}, tags) => svg(`${sky()}${table}${['empty', 'half', 'full'].map((k, i) => bottle(170 + i * 230, 420, LV[k], 1.1) + (tags ? chip(170 + i * 230, 468, NAME[k], 30) : '')).join('')}${chip(400, 52, '유리병 세 개', 36)}`, '물의 양이 다른 유리병 세 개', o.cls || '');
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “물병은 <em>언제나</em> 물이 많을수록 높은 소리가 나.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['두드렸을 때와 불었을 때를 견줘요.', '무엇이 떨렸는지 생각해요.'], why: '맞아요! <em>두드릴 때</em>는 물이 많을수록 낮고, <em>불 때</em>는 물이 많을수록 높아요.', art: s => s ? hit('full', 1) : talk('“물병은 언제나', '물이 많으면 높아.”') },
    { q: '친구가 말해요. “두드리든 불든 <em>떨리는 것은 똑같아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['불 때는 병 속의 무엇이 떨렸나요?', '두드릴 때는 숟가락이 어디에 닿았나요?'], why: '맞아요! 두드리면 <em>병과 물</em>이, 불면 <em>병 속 공기</em>가 주로 떨려요.', art: s => s ? blow('full', 1) : talk('“두드리든 불든', '똑같이 떨려.”') },
  ];
  const Q_PRAC = [
    { q: '숟가락으로 <em>두드렸을 때</em> 가장 낮은 소리가 나는 병은?', opts: ['물 가득 병', '빈 병', '물 반 병'], ans: '물 가득 병', hints: ['물이 많을수록 느리게 떨렸어요.', '느리게 떨리면 낮은 소리예요.'], why: '맞아요! 물이 <em>가득</em> 든 병이 가장 느리게 떨려 낮은 소리가 나요.', art: s => s ? hit('full', 1) : three({}, true) },
    { q: '입으로 <em>불 때</em> 가장 높은 소리가 나는 병은?', opts: ['물 가득 병', '빈 병', '물 반 병'], ans: '물 가득 병', hints: ['불 때는 공기가 떨려요.', '공기가 있는 칸이 짧아지면?'], why: '맞아요! 물이 많으면 <em>공기 칸이 짧아져</em> 빠르게 떨려 높은 소리가 나요.', art: s => s ? blow('full', 1) : three({}, true) },
    { q: '소리의 <em>높낮이</em>를 정하는 것은 무엇일까요?', opts: ['떨리는 빠르기', '병의 색깔', '소리를 낸 사람'], ans: '떨리는 빠르기', hints: ['자 실험을 떠올려요.', '빠르게 떨리면 어떤 소리?'], why: '맞아요! <em>빠르게</em> 떨릴수록 높은 소리예요.', art: () => three() },
    { q: '<em>피리</em>에서 구멍을 모두 막으면 낮은 소리가 나요. 왜 그럴까요?', opts: ['떨리는 공기 칸이 길어져서', '물이 들어가서', '숟가락으로 쳐서'], ans: '떨리는 공기 칸이 길어져서', hints: ['피리는 불어서 소리를 내요.', '물병을 불 때를 떠올려요.'], why: '맞아요! 공기 칸이 <em>길수록</em> 느리게 떨려 낮은 소리가 나요.', art: () => blow('empty', 1) },
  ];
  const FIRST = ['물이 많으면 높은 소리가 나요', '물이 많으면 낮은 소리가 나요', '물의 양과는 상관없어요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'h0', btn: '🥄 빈 병 두드리기', q: '빈 유리병을 숟가락으로 두드리면 <em>소리가 날까요?</em>', picks: [['Y', '나요'], ['N', '안 나요']], whys: ['두드리면 병이 떨려서', '속이 비어서', '유리라서', '그냥 그럴 것 같아서'], go: '🥄 두드리기', ans: ['Y'], ms: 2600, play: p => hit('empty', p), result: { name: '빈 병 두드리기', what: '맑고 높은 소리', note: '기준이 되는 소리예요' } },
  ];
  const HARD = [
    { k: 'h2', btn: '🥄 물 가득 병 두드리기', q: '물을 <em>가득</em> 채운 병을 두드리면, 빈 병보다 소리가?', picks: [['U', '더 높아요'], ['D', '더 낮아요'], ['S', '똑같아요']], whys: ['짧은 자처럼 높아질 것 같아서', '물 때문에 무거워져 느리게 떨릴 것 같아서', '같은 병이니까', '그냥 그럴 것 같아서'], go: '🥄 두드리기', ans: ['D'], ms: 2600, play: p => hit('full', p), result: { name: '물 가득 병 두드리기', what: '더 낮은 소리', note: '무거워져 느리게 떨려요' } },
  ];
  const LAB = [
    { k: 'h1', btn: '🥄 물 반 병 두드리기', q: '물이 <em>반</em>만 든 병을 두드리면?', picks: [['M', '두 병의 가운데 높이'], ['U', '빈 병보다 높아요']], whys: ['물이 늘면 점점 낮아질 것 같아서', '반은 특별할 것 같아서', '빈 병과 같을 것 같아서', '그냥 그럴 것 같아서'], go: '🥄 두드리기', ans: ['M'], ms: 2600, play: p => hit('half', p), result: { name: '물 반 병', what: '가운데 높이', note: '물이 늘수록 낮아져요' } },
    { k: 'b0', btn: '🗣️ 빈 병 불기', q: '빈 병의 입구를 <em>입으로 불면</em> 어떤 소리일까요?', picks: [['L', '낮고 “붕~” 하는 소리'], ['N', '소리가 안 나요']], whys: ['공기가 길게 차 있어서', '두드리지 않으니까', '유리라서', '그냥 그럴 것 같아서'], go: '🗣️ 불기', ans: ['L'], ms: 3000, play: p => blow('empty', p), result: { name: '빈 병 불기', what: '낮은 소리', note: '공기 칸이 길어요' } },
    { k: 'b2', btn: '🗣️ 물 가득 병 불기', q: '물 가득 병을 <em>불면</em> 빈 병을 불 때보다?', picks: [['U', '더 높아요'], ['D', '더 낮아요']], whys: ['공기 칸이 짧아져서', '두드릴 때처럼 낮아질 것 같아서', '물이 많으니까', '그냥 그럴 것 같아서'], go: '🗣️ 불기', ans: ['U'], ms: 3000, play: p => blow('full', p), result: { name: '물 가득 병 불기', what: '더 높은 소리', note: '두드릴 때와 반대예요' } },
  ];
  const THUMB = { h0: () => hit('empty', 1, { cls: 'thumb' }), h2: () => hit('full', 1, { cls: 'thumb' }), h1: () => hit('half', 1, { cls: 'thumb' }), b0: () => blow('empty', 1, { cls: 'thumb' }), b2: () => blow('full', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3225',
    labStep: 4,
    reviewLabel: '🔍 병 불기 실험 다시 보기',
    steps: [
      S_.hook({ art: () => three(), text: () => `${S.name}, 똑같은 병 세 개에 물이 <em>다르게</em> 들어 있어요. 두드리면 소리가 모두 같을까?`, sub: '소리 탐정이 되어 알아내요! (소리를 켜 두세요)' }),
      S_.first({ art: () => three(), q: '병에 든 <em>물의 양</em>이 달라지면 소리는 어떻게 될까요?', opts: FIRST }),
      S_.trials({ key: 'prior', cols: ' ', head: '먼저 <em>빈 병</em>부터 두드려 봐요.', art: () => hit('empty', 0), thumb: k => THUMB[k](), cases: PRIOR, after: done => { why('빈 병에서는 맑고 높은 소리가 났어요. 이제 물을 채워요.'); done(); } }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '물을 <em>가득</em> 채웠어요. 어떻게 될까?', art: () => hit('full', 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '더 조사하기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '자는 <em>짧아지면</em> 높아졌는데, 물 가득 병을 두드리면 낮아졌어요. 까닭으로 알맞은 것은?', opts: ['물이 더해져 무거워지고 느리게 떨려서', '병이 짧아져서', '숟가락이 작아져서'], ans: '물이 더해져 무거워지고 느리게 떨려서', hints: ['병의 길이는 그대로였어요.', '달라진 것은 안에 든 물이에요.'], why: '맞아요! 두드리면 <em>병과 물</em>이 함께 떨려요. 물이 많을수록 무거워서 <em>느리게</em> 떨려요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '두드리기 말고 <em>불기</em>도 해 봐요. 세 가지를 모두!', art: () => hit('half', 0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('blowq', { q: '<em>불었을 때</em>는 왜 물이 많으면 높아졌을까요?', opts: ['떨리는 공기 칸이 짧아져서', '물이 가벼워져서', '입술이 커져서'], ans: '떨리는 공기 칸이 짧아져서', hints: ['불면 무엇이 떨리나요?', '물이 차면 공기 칸은?'], why: '맞아요! 불면 <em>병 속 공기</em>가 떨려요. 공기 칸이 짧으면 빠르게 떨려 높은 소리예요. 자가 짧을 때와 닮았어요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '소리를 내는 방법에 따라 <em>떨리는 것</em>이 달라요.',
          '<em>두드리면</em> 병과 물이 떨려요. 물이 많을수록 느리게 떨려 <em>낮은 소리</em>가 나요.',
          '<em>불면</em> 병 속 공기가 떨려요. 물이 많아 공기 칸이 짧으면 <em>높은 소리</em>가 나요.',
          '두 경우 모두 <em>빠르게 떨리면 높은 소리</em>라는 규칙은 같아요.',
        ],
        art: i => [three({}, true), hit('full', 1), blow('full', 1), blow('empty', 1)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => three(), opts: FIRST, q: '물병을 <em>두드릴 때</em>와 <em>불 때</em> 소리가 어떻게 다른지, 왜 그런지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['빨대 길이를 바꾸면 어떻게 될까?', '물 대신 모래를 넣으면?', '내 목소리는 어떻게 높낮이를 바꿀까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 물병 소리의 비밀을 밝혀냈어요!`,
    qNames: { tq: '두드릴 때 낮아진 까닭', blowq: '불 때 높아진 까닭', m0: '물 많으면 언제나 높다?', m1: '떨리는 것은 같다?', p0: '두드려 낮은 병', p1: '불어 높은 병', p2: '높낮이', p3: '피리' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '유리컵 세 개에 물을 다르게 담아 살살 두드려 보기 (어른과 함께)', '빨대를 불며 길이를 잘라 가며 소리 들어 보기'],
    limits: ['기기에서 나는 소리 높이는 실제 병과 똑같지 않아요. 높고 낮음의 순서만 참고해요.', '실제 병은 두께와 모양에 따라 소리가 조금씩 달라요.', '주황 물결은 떨림의 빠르기를 알아보기 쉽게 표시한 것이에요.'],
  });
  window.SROOM._art3225 = { hit, blow, three };
})();
