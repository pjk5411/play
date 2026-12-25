/* =========================================================
   과학 탑 「타이밍이 바꾸는 마법!」(s3226, 교육과정 밖 도전) · 새 방식 (jaeverse 과학 박재국)
   성취기준 없음: 교육과정 밖 도전·심화 방
   물결 그림은 두 사인 물결을 실제로 더한 것(phPath), 달 그림은 원래 방의 phMoonScene·phMoonShape 그대로.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.sound || typeof phPath !== 'function') return;
  const S_ = window.SROOM.steps, api = window.SROOM.api, { svg, chip, waves, once } = window.SROOM.sound;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const bg = (c = '#eef6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const wave = (d, col) => `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const axis = y => `<path d="M190 ${y} H 770" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="8 8"/>`;

  /* 두 물결이 만나기: r = 둘째가 늦는 정도 (0 같은 타이밍, .5 반대 타이밍) */
  function meet(kind, r, p = 0, o = {}) {
    const s = kind === 'snd', tt = p * 1.5, sum = clamp((p - .35) / .35), I = Math.cos(Math.PI * r) ** 2;
    const c1 = s ? '#2563eb' : '#dc2626', c2 = s ? '#ea580c' : '#d97706', n = s ? '소리' : '빛';
    const res = s ? (r === 0 ? '더 크게 들려요' : '조용해졌어요') : (r === 0 ? '더 밝아요' : '어두워요');
    const spot = !s ? `<circle cx="96" cy="404" r="40" fill="#1f2937"/><circle cx="96" cy="404" r="40" fill="#fde047" opacity="${(sum * I).toFixed(2)}"/><circle cx="96" cy="404" r="40" fill="none" stroke="#64748b" stroke-width="4"/>` : '';
    const title = `${n} 물결 두 개 (${r === 0 ? '같은 타이밍' : '반대 타이밍'})`;
    return svg(`${bg()}${chip(400, 48, title, 34)}${axis(132)}${axis(226)}${axis(396)}
      ${chip(96, 142, `${n} ①`, 32, c1)}${chip(96, 236, `${n} ②`, 32, c2)}
      ${wave(phPath(190, 770, 132, 30, 0, tt, 1, 190), c1)}${wave(phPath(190, 770, 226, 30, r, tt, 2, 190), c2)}
      <path d="M40 292 H 760" stroke="#94a3b8" stroke-width="4"/>
      ${s ? chip(96, 406, '둘이 만나면', 28) : spot}
      ${sum > 0 ? `<g opacity="${sum.toFixed(2)}">${wave(phPath(190, 770, 396, 30, r, tt, 3, 190), '#7c3aed')}</g>` : chip(470, 416, '?', 60, '#7c3aed')}
      ${p >= 1 ? chip(470, 488, res, 34, '#6d28d9') : ''}`, p >= 1 ? `${title}: ${res}` : title, o.cls || '');
  }
  const heard = once(.2);
  const sndCase = r => (p, o) => { if (!(o && o.cls) && p < .9) heard(p, () => { if (typeof phPlay === 'function') phPlay(r); }); return meet('snd', r, p, o || {}); };

  /* 달의 자리와 지구에서 보이는 모양: k = 0~7 */
  function moon(k = 0, shown = true, o = {}) {
    const i = ((Math.round(k) % 8) + 8) % 8;
    return svg(`${bg('#0b1120')}<svg x="0" y="88" width="540" height="343" overflow="visible" viewBox="0 0 260 165">${phMoonScene(i)}</svg>
      <text x="400" y="42" font-size="30" text-anchor="middle" fill="#fff">달이 지구 둘레를 돌아요</text>
      <path d="M552 80 V 420" stroke="#334155" stroke-width="3"/>
      <text x="676" y="112" font-size="28" text-anchor="middle" fill="#bae6fd">지구에서 보면</text>
      ${shown ? phMoonShape(676, 236, 92, i) : '<circle cx="676" cy="236" r="92" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="12 10"/><text x="676" y="258" font-size="64" text-anchor="middle" fill="#94a3b8">?</text>'}
      ${shown ? `<text x="400" y="462" font-size="30" text-anchor="middle" fill="#fde68a">${PH_CIRC[i]} 자리: ${PH_MN[i]}</text>` : ''}`, shown ? `달 자리 ${i + 1}: ${PH_MN[i]}` : '지구 둘레를 도는 달과 해', o.cls || '');
  }
  const orbit = (p = 0, o = {}) => moon(Math.min(4, Math.floor(p * 4.999)), p > 0, o);

  function phones() {
    const spk = `<g transform="translate(150 270)"><rect x="-64" y="-110" width="128" height="220" rx="24" fill="#475569" stroke="#1f2937" stroke-width="6"/><circle cy="-56" r="24" fill="#94a3b8" stroke="#1f2937" stroke-width="5"/><circle cy="36" r="46" fill="#1e293b" stroke="#94a3b8" stroke-width="10"/></g>`;
    const hp = `<g transform="translate(590 270)" stroke-linejoin="round" stroke-linecap="round"><path d="M-112 10 C -116 -170 116 -170 112 10" fill="none" stroke="#334155" stroke-width="24"/><rect x="-150" y="-12" width="70" height="132" rx="32" fill="#6366f1" stroke="#3730a3" stroke-width="7"/><rect x="80" y="-12" width="70" height="132" rx="32" fill="#6366f1" stroke="#3730a3" stroke-width="7"/><path d="M-80 16 V 92 M 80 16 V 92" stroke="#1f2937" stroke-width="20"/></g>`;
    return svg(`${bg()}${spk}${waves(150, 270, 1, { dirs: [1], col: '#f59e0b', r0: 100 })}${hp}${chip(160, 440, '시끄러운 소리', 34, '#b45309')}${chip(590, 440, '조용해지는 헤드폰', 34, '#3730a3')}${chip(400, 62, '벽이 없는데 어떻게?', 38)}`, '시끄러운 소리를 내는 스피커와 헤드폰');
  }
  const talk = (a, b) => svg(`${bg('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const myth = (a, b, q, hints, why, art) => ({ q, opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints, why, art: s => s ? art() : talk(a, b) });

  const FIRST = ['귀를 꽉 막아서', '소리를 하나 더 내서', '소리를 빨아들여서', '아직 잘 모르겠어요'];
  const PRIOR = [{ k: 'same', btn: '🔊 똑같은 소리 두 개', q: '<em>똑같은 소리 두 개</em>를 같은 타이밍으로 함께 내면?', picks: [['U', '더 크게 들려요'], ['N', '똑같이 들려요'], ['Q', '조용해져요']], whys: ['소리가 더해지니까', '같은 소리라서 그대로일 것 같아서', '서로 부딪혀 막을 것 같아서', '그냥 그럴 것 같아서'], go: '🔔 함께 내기', ans: ['U'], ms: 3600, play: sndCase(0), result: { name: '같은 타이밍', what: '더 크게 들려요', note: '두 물결이 힘을 합쳤어요' } }];
  const HARD = [{ k: 'opp', btn: '🔊 반 박자 어긋나게', q: '둘째 소리를 <em>반대 타이밍</em>(올라갈 때 내려가게)으로 내면?', picks: [['U', '더 크게 들려요'], ['N', '똑같이 들려요'], ['Q', '아주 조용해져요']], whys: ['소리가 두 개니까 더 클 것 같아서', '타이밍은 상관없을 것 같아서', '올라감과 내려감이 지울 것 같아서', '그냥 그럴 것 같아서'], go: '🔔 함께 내기', ans: ['Q'], ms: 3600, play: sndCase(.5), result: { name: '반대 타이밍', what: '조용해졌어요', note: '서로 지워 줘요' } }];
  const LAB = [
    { k: 'mn', btn: '🌙 달의 자리', q: '달이 지구를 도는 동안 보이는 <em>모양이 바뀌는 까닭</em>은?', picks: [['S', '밝은 쪽이 보이는 만큼이 달라서'], ['G', '지구 그림자가 가려서']], whys: ['보는 방향이 달라질 것 같아서', '그림자는 어두우니까', '달이 모양을 바꾸는 것 같아서', '그냥 그럴 것 같아서'], go: '▶ 달 돌리기', ans: ['S'], ms: 7000, play: (p, o) => orbit(p, o || {}), result: { name: '달의 자리', what: '보이는 모양이 달라져요', note: '해 쪽 반쪽은 늘 밝아요' },
      extra: { btn: '🌙 한 바퀴 다 돌리기', ms: 9000, play: g => moon(Math.floor(g * 8.999), true), why: '한 바퀴를 돌면 ①부터 ⑧까지 지나고 다시 ①로 돌아와요. 달은 늘 해 쪽 <em>반쪽</em>이 밝고, 우리가 <em>보는 방향</em>만 달라져요.' } },
    { k: 'lc', btn: '💡 빛: 같은 타이밍', q: '한 줄기 빛을 둘로 나눠 <em>같은 타이밍</em>으로 만나게 하면?', picks: [['B', '더 밝아져요'], ['D', '어두워져요']], whys: ['소리처럼 합쳐질 것 같아서', '빛은 부딪히면 꺼질 것 같아서', '그냥 그럴 것 같아서'], go: '💡 빛 비추기', ans: ['B'], ms: 3600, play: (p, o) => meet('lgt', 0, p, o || {}), result: { name: '빛, 같은 타이밍', what: '더 밝아요', note: '두 물결이 합쳐졌어요' } },
    { k: 'lo', btn: '🌑 빛: 반대 타이밍', q: '이번에는 두 빛이 <em>반대 타이밍</em>으로 만나면?', picks: [['B', '빛이 두 개니 더 밝아요'], ['D', '어두워져요']], whys: ['빛을 더하면 밝아질 것 같아서', '반대 타이밍 소리가 지워졌으니까', '그냥 그럴 것 같아서'], go: '💡 빛 비추기', ans: ['D'], ms: 3600, play: (p, o) => meet('lgt', .5, p, o || {}), result: { name: '빛, 반대 타이밍', what: '어두워요', note: '그 자리에서는 서로 지워요' } },
  ];
  const THUMB = {}; [PRIOR, HARD, LAB].forEach(l => l.forEach(c => { THUMB[c.k] = () => c.play(1, { cls: 'thumb' }); }));
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };

  window.SROOM.add({
    id: 's3226', labStep: 4, reviewLabel: '🔍 달과 빛 실험 다시 보기',
    steps: [
      S_.hook({ art: phones, text: () => `${S.name}, 어떤 헤드폰은 <em>벽이 없어도</em> 시끄러운 소리가 조용해져요. 어떻게 그럴 수 있을까?`, sub: '소리·달·빛으로 알아봐요! (도전)' }),
      S_.first({ art: phones, q: '그 헤드폰은 어떻게 시끄러운 소리를 조용하게 할까요?', opts: FIRST }),
      S_.trials({ key: 'prior', cols: ' ', head: '먼저 <em>똑같은 소리 두 개</em>를 함께 내 봐요.', art: () => PRIOR[0].play(0), thumb: k => THUMB[k](), cases: PRIOR, after: done => { why('소리를 더하니 더 커졌어요. 그럼 소리를 <em>더 내서</em> 조용하게 만드는 것은 안 될까요?'); done(); } }),
      S_.trials({ key: 'conflict', cols: ' ', head: '소리를 <em>더 내는데</em> 조용해질 수 있을까요?', art: () => HARD[0].play(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '달과 빛도 알아보기 ▶', after: (done, head, keys) => { keys.style.display = 'none'; api.ask('tq', { q: '소리가 두 개인데 <em>조용해진 까닭</em>은?', opts: ['두 물결이 서로 지워서', '한 소리가 꺼져서', '소리가 멀어져서'], ans: '두 물결이 서로 지워서', hints: ['두 소리는 모두 나오고 있었어요.', '하나가 올라갈 때 다른 하나는 내려갔어요.'], why: '맞아요! 두 물결이 <em>어떤 타이밍으로 만나느냐</em>에 따라 커지기도, 지워지기도 해요.' }, done); } }),
      S_.trials({ key: 'lab', head: '달과 빛에도 <em>타이밍(자리)</em>이 중요할까요? 세 가지를 모두 해 봐요.', art: () => LAB[0].play(0), thumb: k => THUMB[k](), cases: LAB, after: done => { why('소리와 빛은 두 물결이 <em>만나는 타이밍</em>, 달은 <em>도는 자리</em>가 결과를 바꿨어요.'); done(); } }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '되풀이되는 물결 두 개가 <em>같은 타이밍</em>으로 만나면 커지고, <em>반대 타이밍</em>으로 만나면 서로 지워져요.',
          '빛도 물결처럼, 한 줄기를 둘로 나눠 만나게 하면 <em>밝은 곳</em>과 <em>어두운 곳</em>이 생겨요.',
          '달은 늘 해 쪽 <em>반쪽</em>이 밝아요. <em>도는 자리</em>에 따라 지구에서 보이는 밝은 부분이 달라져요.',
          '닮은 점은 <em>타이밍(자리)</em>이 결과를 바꾸는 것, 다른 점은 달은 만나는 것이 아니라 <em>보는 방향</em>이 달라지는 것이에요.',
          '되풀이되는 것이 지금 어느 타이밍(자리)에 있는지를 <em>위상</em>이라고 해요. 소음을 줄이는 헤드폰은 <em>반대 타이밍</em> 소리를 내요.',
        ],
        art: i => [meet('snd', .5, 1), meet('lgt', .5, 1), moon(2), moon(4), phones()][i],
      }),
      S_.quiz({ key: 'm', title: '🤔 친구 말 따져 보기', items: [
        myth('“소리 두 개를 합치면', '언제나 더 커져.”', '친구가 말해요. “소리 두 개를 합치면 <em>언제나</em> 더 커져.” 맞을까요?', ['반대 타이밍으로 냈을 때를 떠올려요.', '그때 결과는 조용했어요.'], '맞아요! <em>타이밍</em>에 따라 더 커지기도, 지워지기도 해요.', () => meet('snd', .5, 1)),
        myth('“달 모양은 지구 그림자가', '가려서 바뀌는 거야.”', '친구가 말해요. “달 모양은 <em>지구 그림자</em>가 가려서 바뀌어.” 맞을까요?', ['해 쪽 반쪽은 늘 밝았어요.', '달이 도는 자리에 따라 보는 방향이 달라졌어요.'], '맞아요! 달의 밝은 반쪽을 <em>어느 방향에서 보느냐</em>가 달라지는 거예요.', () => moon(2)),
      ] }),
      S_.quiz({ key: 'p', title: '✏️ 연습', items: [
        { q: '소음을 줄이는 헤드폰이 함께 내는 소리는?', opts: ['소음과 반대 타이밍인 소리', '소음보다 훨씬 큰 소리', '소음과 같은 타이밍인 소리'], ans: '소음과 반대 타이밍인 소리', hints: ['조용해졌던 실험을 떠올려 봐요.', '같은 타이밍이면 더 커졌어요.'], why: '맞아요! <em>반대 타이밍</em> 소리로 소음을 지워요.', art: s => s ? meet('snd', .5, 1) : phones() },
        { q: '두 빛이 그림처럼 <em>반대 타이밍</em>으로 만나는 자리는?', opts: ['어두워져요', '더 밝아져요', '그대로예요'], ans: '어두워져요', hints: ['한쪽이 올라갈 때 다른 쪽은 내려가요.', '소리는 그때 조용해졌어요.'], why: '맞아요! 그 자리에서는 <em>서로 지워</em> 어두워요.', art: s => meet('lgt', .5, s ? 1 : 0) },
        { q: '달이 이 자리에 있으면 <em>지구에서 보이는 모양</em>은?', opts: ['동그란 보름달', '거의 안 보여요', '가느다란 초승달'], ans: '동그란 보름달', hints: ['해는 오른쪽, 달은 지구 왼쪽이에요.', '우리가 밝은 반쪽을 정면으로 봐요.'], why: '맞아요! 해 반대쪽에 있으면 밝은 반쪽이 모두 보여 <em>보름달</em>이에요.', art: s => moon(4, !!s) },
        { q: '소리 물결 두 개가 <em>같은 타이밍</em>으로 만나면?', opts: ['더 크게 들려요', '들리지 않아요', '소리 하나만 들려요'], ans: '더 크게 들려요', hints: ['첫 번째 실험이에요.', '두 물결이 힘을 합쳤어요.'], why: '맞아요! 같은 타이밍이면 <em>더 커져요</em>.', art: s => meet('snd', 0, s ? 1 : 0) },
      ] }),
      S_.explain({ art: phones, opts: FIRST, q: '소음을 줄이는 헤드폰이 어떻게 조용하게 만드는지 <em>내 말로</em> 설명해 봐요. 달 모양은 왜 바뀔까요?', wonders: ['헤드폰은 소음을 어떻게 듣고 알까?', '비눗방울 무지개색도 타이밍 때문일까?', '보름달인데 왜 지구 그림자에 안 가려질까?', '지금은 다 알 것 같아'] }),
    ],
    doneMsg: () => `${S.name}, 타이밍의 비밀을 알아냈어요!`,
    qNames: { tq: '조용해진 까닭', m0: '합치면 늘 커진다?', m1: '달은 그림자 때문?', p0: '헤드폰의 소리', p1: '반대 타이밍 빛', p2: '보름달 자리', p3: '같은 타이밍 소리' },
    preds: rec => [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const x = cases.find(y => y.k === c), t = rec.tr[k][c]; return `${x.result.name}: 예상 「${x.picks.find(y => y[0] === t.p)[1]}」(${t.why}) → 결과 「${x.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '밤에 달을 며칠 동안 그려 보고 모양이 어떻게 바뀌는지 보기', '어두운 방에서 공에 손전등을 비춰, 도는 자리에 따라 밝은 부분이 어떻게 보이는지 보기'],
    limits: ['방에 스피커 두 개를 두면 완전히 조용해지는 곳은 일부뿐이에요. 헤드폰도 소음을 모두 없애지는 못해요.', '전등 두 개를 켜면 그냥 더 밝아져요. 빛이 서로 지우는 것은 한 빛을 둘로 나눈 때처럼 타이밍이 계속 일정할 때예요.', '달·지구·해의 크기와 거리는 실제와 아주 달라요. 보름달이 대개 지구 그림자에 안 가리는 것은 달이 도는 길이 조금 기울어 있어서예요(가릴 때가 월식).'],
  });
  window.SROOM._art3226 = { meet, moon, orbit, phones };
})();
