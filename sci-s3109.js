/* =========================================================
   과학 탑 3학년 「식물이 자라는 데 필요한 조건」(s3109) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과04-02] (2022 개정)
   질문(노란 싹) → 처음 생각 → 물(아는 것) → 빛이 없으면 싹도 안 날까?(막히는 장면)
   → 한 가지만 다르게 하는 실험 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'gr' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const leafT = (x, y, a, s, fill, line) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${f(s)})" ${RJ}><path d="M0 0 C 30 6 58 -20 46 -48 C 36 -70 12 -80 0 -98 C -12 -80 -36 -70 -46 -48 C -58 -20 -30 6 0 0Z" fill="${fill}" stroke="${line}" stroke-width="4"/><path d="M0 -4 L0 -82 M0 -30 q 14 -6 24 -18 M0 -30 q -14 -6 -24 -18" fill="none" stroke="#f1f8d8" stroke-width="3"/></g>`;
  const seed = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-46 -4 C -46 -30 -20 -34 0 -26 C 20 -34 48 -28 48 0 C 48 26 24 32 0 30 C -28 32 -46 20 -46 -4Z" fill="#b4433a" stroke="#6e221d" stroke-width="5" ${RJ}/>`;
  /* 화분: kind 'good' | 'dry' | 'dark', k 자란 정도 0~1. (x,370) = 흙 높이 */
  function pot(x, kind, k) {
    const soil = kind === 'dry' ? '#b79a73' : '#7a5a3c';
    let plant = '';
    if (kind === 'good') { const H = 190 * k; plant = k > 0 ? `<path d="M${x} 374 C ${x - 6} ${f(370 - H * .4)} ${x + 6} ${f(370 - H * .7)} ${x} ${f(370 - H)}" fill="none" stroke="#3f7d2c" stroke-width="14" stroke-linecap="round"/>${k > .5 ? leafT(x, 370 - H * .55, -62, .72 * k, '#4f9e48', '#2d6b27') + leafT(x, 370 - H * .55, 62, .72 * k, '#4f9e48', '#2d6b27') : ''}${leafT(x, 370 - H + 4, -36, .75 * k, '#5aab4f', '#2d6b27')}${leafT(x, 370 - H + 4, 36, .75 * k, '#5aab4f', '#2d6b27')}` : ''; }
    else if (kind === 'dark') { const H = 250 * k; plant = k > 0 ? `<path d="M${x} 374 C ${x - 22} ${f(370 - H * .35)} ${x + 26} ${f(370 - H * .65)} ${x + 8} ${f(370 - H)}" fill="none" stroke="#c9bd62" stroke-width="7" stroke-linecap="round"/>${leafT(x + 8, 370 - H + 3, -48, .34 * k, '#f1e27a', '#a8952f')}${leafT(x + 8, 370 - H + 3, 48, .34 * k, '#f1e27a', '#a8952f')}` : ''; }
    const shown = plant || seed(x, 384, .7);
    const cracks = kind === 'dry' ? `<path d="M${x - 58} 376 l 18 10 l -4 12 M${x + 20} 374 l -6 14 l 14 8 M${x + 58} 378 l -14 8" fill="none" stroke="#8a6d46" stroke-width="3" ${RJ}/>` : '';
    return `<path d="M${x - 88} 372 L ${x + 88} 372 L ${x + 68} 448 L ${x - 68} 448Z" fill="#d98a55" stroke="#9c5328" stroke-width="6" ${RJ}/><path d="M${x - 78} 374 Q ${x} 358 ${x + 78} 374 L ${x + 74} 396 Q ${x} 404 ${x - 74} 396Z" fill="${soil}"/>${cracks}${shown}`;
  }
  const sun = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="36" fill="#ffc23d"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<path d="M${f(46 * Math.cos(a))} ${f(46 * Math.sin(a))} L${f(62 * Math.cos(a))} ${f(62 * Math.sin(a))}" stroke="#ffc23d" stroke-width="7" stroke-linecap="round"/>`; }).join('')}</g>`;
  const dropIcon = (x, y, no) => `<path transform="translate(${x} ${y})" d="M0 -30 C 20 0 24 20 0 22 C -24 20 -20 0 0 -30Z" fill="#3b9fd0"/>${no ? `<path d="M${x - 30} ${y + 24} L ${x + 30} ${y - 30}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>` : ''}`;
  const boxDark = x => `<rect x="${x - 180}" y="16" width="360" height="468" rx="18" fill="#3b4257"/>`;
  // 두 화분 나란히
  function two(a, b, k, day, o = {}) {
    const side = (x, c) => `${c.light ? panel(x - 188, 16, 376, 468, '#fff7df') + sun(x - 110, 80, .9) : boxDark(x) + `<path d="M${x - 128} 78 a 34 34 0 1 0 40 40 a 28 28 0 0 1 -40 -40z" fill="#dbe3f0"/>`}${dropIcon(x + 120, 88, !c.water)}${pot(x, c.water ? (c.light ? 'good' : 'dark') : 'dry', c.water ? k : 0)}${chip(x, 478, `물 ${c.water ? '○' : '×'} · 빛 ${c.light ? '○' : '×'}`, 32)}`;
    return svg(`${sky()}${side(204, a)}${side(596, b)}${day ? chip(400, 56, day, 34, '#51708f') : ''}`, o.label || '두 화분', o.cls || '');
  }
  const BOTH = { water: true, light: true }, NOWATER = { water: false, light: true }, DARK = { water: true, light: false }, NONE = { water: false, light: false };
  const grow = (a, b) => (p, o = {}) => { const k = clamp((p - .12) / .8); return two(a, b, k, p >= 1 ? '14일' : p > .1 ? `${Math.max(1, Math.round(k * 14))}일` : '심은 날', Object.assign({ label: p >= 1 ? `14일 뒤: 물 ${a.water ? '있음' : '없음'} 빛 ${a.light ? '있음' : '없음'} 화분과 물 ${b.water ? '있음' : '없음'} 빛 ${b.light ? '있음' : '없음'} 화분` : '콩을 심은 두 화분' }, o)); };
  const waterExp = grow(BOTH, NOWATER), lightExp = grow(BOTH, DARK), mixed = grow(BOTH, NONE);
  // 싹 트기와 온도: 지퍼 백 두 개(둘 다 어둠상자 속), 하나는 냉장고 밖, 하나는 안
  function fridge(p, o = {}) {
    const k = clamp((p - .15) / .75);
    const bean = (x, y, a, grow) => `<g transform="translate(${x} ${y}) rotate(${a})">${grow > 0 ? `<path d="M14 8 C 30 ${f(14 + 20 * grow)} ${f(16 + 10 * grow)} ${f(20 + 44 * grow)} ${f(30 + 6 * grow)} ${f(22 + 66 * grow)}" fill="none" stroke="#8a6d3b" stroke-width="15" stroke-linecap="round"/><path d="M14 8 C 30 ${f(14 + 20 * grow)} ${f(16 + 10 * grow)} ${f(20 + 44 * grow)} ${f(30 + 6 * grow)} ${f(22 + 66 * grow)}" fill="none" stroke="#fffbea" stroke-width="8" stroke-linecap="round"/>` : ''}<path d="M-30 0 C-30 -22 -8 -24 2 -17 C12 -24 32 -20 32 0 C32 20 12 24 0 21 C-14 24 -30 20 -30 0Z" fill="${grow > 0 ? '#e7b47c' : '#c98a4b'}" stroke="#7c4a1e" stroke-width="4"/><path d="M-12 -4 q12 -6 24 0" fill="none" stroke="#fff3e0" stroke-width="5" stroke-linecap="round"/></g>`;
    const bag = (x, grow) => `<g transform="translate(${x} 0)" stroke-linejoin="round"><rect x="-130" y="130" width="260" height="280" rx="24" fill="#fff" fill-opacity=".55" stroke="#5b8db8" stroke-width="5"/><path d="M-130 170H130" stroke="#3b82f6" stroke-width="8"/><path d="M-108 280 q20 -30 52 -14 q24 -28 58 -8 q34 -22 60 4 q34 -4 46 26 q10 40 -30 44 h-164 q-40 -6 -22 -52Z" fill="#f1f8ff" stroke="#93c5fd" stroke-width="4"/>${bean(-62, 262, -12, grow)}${bean(12, 250, 8, grow * .85)}${bean(74, 266, -4, grow * .92)}</g>`;
    const snow = (x, y, r) => `<path transform="translate(${x} ${y})" d="M0 ${-r}V${r}M${f(-r * .87)} ${-r / 2}L${f(r * .87)} ${r / 2}M${f(-r * .87)} ${r / 2}L${f(r * .87)} ${-r / 2}" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>`;
    const day = p >= 1 ? '7일' : p > .15 ? `${Math.max(1, Math.round(k * 7))}일` : '올려놓은 날';
    return svg(`${sky()}<rect x="14" y="70" width="372" height="416" rx="22" fill="#fff4dc"/><rect x="414" y="70" width="372" height="416" rx="22" fill="#d6ecff" stroke="#7aa7cc" stroke-width="6"/><path d="M420 424H780" stroke="#7aa7cc" stroke-width="8"/>${snow(454, 112, 22)}${snow(746, 112, 22)}${bag(200, k)}${bag(600, 0)}${chip(400, 48, day, 34, '#51708f')}${chip(200, 464, '냉장고 밖', 36)}${chip(600, 464, '냉장고 안', 36)}`, p >= 1 ? '7일 뒤: 냉장고 밖 콩만 싹이 텄어요' : '냉장고 밖과 안에 둔 콩', o.cls || '');
  }
  const one = (c, k = 1) => svg(`${sky(c.light ? '#fff7df' : '#3b4257')}${c.light ? sun(170, 120) : ''}${pot(400, c.water ? (c.light ? 'good' : 'dark') : 'dry', c.water ? k : 0)}${chip(400, 484, `물 ${c.water ? '○' : '×'} · 빛 ${c.light ? '○' : '×'}`, 34)}`, `물 ${c.water ? '있음' : '없음'}, 빛 ${c.light ? '있음' : '없음'} 화분`);
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>빛이 없으면</em> 콩은 <em>싹도 안 터</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['어두운 상자 속 화분에서 무엇이 나왔나요?', '노랗고 긴 것은 무엇이었나요?'], why: '맞아요! 어두워도 <em>싹은 터요</em>. 하지만 노랗고 가늘게 자라서 튼튼하지 않아요.', art: s => s ? one(DARK) : talk('“빛이 없으면 콩은', '싹도 안 터.”') },
    { q: '친구가 말해요. “<em>물도 빛도</em> 한꺼번에 다르게 해도 까닭을 알 수 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['둘 다 바꾼 실험에서 안 자란 까닭을 고를 수 있었나요?', '하나만 다르면 무엇 때문인지 알 수 있어요.'], why: '맞아요! 두 가지를 함께 바꾸면 <em>무엇 때문인지</em> 알 수 없어요.', art: s => s ? mixed(1) : talk('“한꺼번에 바꿔도', '까닭을 알 수 있어.”') },
  ];
  const Q_PRAC = [
    { q: '콩이 <em>싹 트려면</em> 꼭 필요한 것은?', opts: ['물', '빛', '흙 속의 돌'], ans: '물', hints: ['어두운 곳의 콩도 싹이 텄어요.', '물 없는 화분은 어땠나요?'], why: '맞아요! <em>물</em>이 있어야 싹이 터요. 알맞은 온도도 필요해요.', art: s => s ? waterExp(1) : one(BOTH, 0) },
    { q: '<em>빛</em>이 필요한지 알아보려면 무엇을 <em>다르게</em> 해야 할까요?', opts: ['빛', '물의 양', '씨앗의 종류'], ans: '빛', hints: ['알아보고 싶은 것 하나만 다르게 해요.', '나머지는 모두 같게 해요.'], why: '맞아요! <em>빛만</em> 다르게 하고 물, 화분, 씨앗은 같게 해요.', art: s => s ? lightExp(1) : one(BOTH) },
    { q: '어두운 곳에서 자란 콩 싹의 모습은?', opts: ['노랗고 가늘어요', '진한 초록색이고 굵어요', '싹이 전혀 없어요'], ans: '노랗고 가늘어요', hints: ['상자 속 화분을 떠올려 봐요.', '색과 굵기를 생각해 봐요.'], why: '맞아요! 빛이 없으면 <em>노랗고 가늘게</em> 자라요.', art: s => s ? one(DARK) : one(BOTH) },
    { q: '<em>물</em>이 필요한지 알아보는 실험에서 <em>같게</em> 해야 하는 것은?', opts: ['빛, 화분, 씨앗', '물', '아무것도 같지 않아도 돼요'], ans: '빛, 화분, 씨앗', hints: ['다르게 할 것은 물 하나예요.', '나머지는 어떻게 해야 할까요?'], why: '맞아요! 물만 다르게 하고 <em>나머지는 같게</em> 해야 해요.', art: () => waterExp(0) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['흙만 있으면 튼튼히 자라요', '물만 있으면 튼튼히 자라요', '물과 빛 같은 알맞은 조건이 필요해요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'water', btn: '💧 물을 다르게', q: '두 화분을 밝은 곳에 두고 한쪽만 <em>물</em>을 줘요. 14일 뒤에는?', picks: [['D', '물 준 쪽만 자라요'], ['S', '둘 다 자라요']], whys: ['콩은 물이 있어야 싹 터서', '흙에 물이 조금은 있어서', '햇빛이 있으면 되니까', '그냥 그럴 것 같아서'], go: '⏳ 14일 키우기', ans: ['D'], ms: 3800, play: p => waterExp(p), result: { name: '물을 다르게', what: '물 없는 화분은 싹이 안 텄어요', note: '빛과 씨앗은 같았어요' } },
    { k: 'temp', btn: '🧊 온도를 다르게', q: '젖은 솜에 올린 콩을 하나는 <em>냉장고 밖</em>, 하나는 <em>냉장고 안</em>에 둬요. (둘 다 어둠상자를 씌워요) 7일 뒤에는?', picks: [['O', '냉장고 밖 콩만 싹 터요'], ['B', '둘 다 싹 터요']], whys: ['너무 추우면 싹이 못 틀 것 같아서', '물만 있으면 되니까', '냉장고는 신선하게 해 줘서', '그냥 그럴 것 같아서'], go: '⏳ 7일 기다리기', ans: ['O'], ms: 3400, play: p => fridge(p), result: { name: '온도를 다르게', what: '냉장고 안 콩은 싹이 안 텄어요', note: '물은 똑같이 주었어요' } },
  ];
  const HARD = [
    { k: 'light', btn: '🌑 어두운 곳에서', q: '이번에는 둘 다 물을 주고, 한쪽은 <em>상자로 덮어</em> 빛을 가려요. 상자 속 콩은?', picks: [['N', '싹도 안 나요'], ['G', '똑같이 튼튼해요'], ['Y', '싹은 나지만 모습이 달라요']], whys: ['콩은 빛이 있어야 싹 터서', '물만 주면 똑같이 자라서', '싹은 콩 속 양분으로 날 것 같아서', '그냥 그럴 것 같아서'], go: '⏳ 14일 키우기', ans: ['Y'], ms: 3800, play: p => lightExp(p), result: { name: '빛을 다르게', what: '어두운 쪽은 노랗고 가늘게 자랐어요', note: '싹은 텄지만 약해요' } },
  ];
  const FAIR = [
    { k: 'mix', btn: '🧪 둘 다 바꾼 실험', q: '한쪽은 <em>물도 주고 밝게</em>, 다른 쪽은 <em>물 없이 어둡게</em> 했어요. 안 자란 까닭이 <em>빛</em>인지 알 수 있을까요?', picks: [['Y', '알 수 있어요'], ['N', '알 수 없어요']], whys: ['어두운 쪽이 안 자랐으니까', '물도 함께 달라서', '실험을 했으니까', '그냥 그럴 것 같아서'], go: '⏳ 14일 키우기', ans: ['N'], ms: 3800, play: p => mixed(p), result: { name: '둘 다 바꾼 실험', what: '까닭을 하나로 고를 수 없어요', note: '물 때문일 수도, 빛 때문일 수도 있어요' } },
  ];
  const THUMB = { temp: () => fridge(1, { cls: 'thumb' }), water: () => waterExp(1, { cls: 'thumb' }), light: () => lightExp(1, { cls: 'thumb' }), mix: () => mixed(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['fair', FAIR]];

  window.SROOM.add({
    id: 's3109',
    labStep: 4,
    reviewLabel: '🔍 실험 방법 다시 보기',
    steps: [
      S_.hook({ art: () => svg(`${sky('#fff7df')}${pot(230, 'good', 1)}${pot(570, 'dark', 1)}`, '초록색으로 튼튼한 싹과 노랗고 가는 싹'), text: () => `${S.name}, 같은 콩을 심었는데 한 화분은 <em>튼튼한 초록색</em>, 다른 화분은 <em>노랗고 가늘게</em> 자랐어요. 무엇이 달랐을까?`, sub: (S.best && S.best.s3143) ? '마른 콩에 물을 줬던 것, 기억나지? 더 알아봐요!' : '실험으로 까닭을 찾아봐요!' }),
      S_.first({ art: () => one(BOTH), q: '콩이 <em>튼튼하게</em> 자라려면 무엇이 필요할까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '먼저 <em>싹 트기</em>부터 알아봐요. <em>물</em>과 <em>온도</em>, 두 가지를 모두 해 봐요.',
        art: () => waterExp(0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('물이 없으면 싹이 안 텄고, 냉장고처럼 추운 곳에서도 싹이 안 텄어요. 싹이 트려면 물과 알맞은 온도가 필요해요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '물만 있으면 될까요? 이번에는 <em>빛</em>을 가려 봐요.',
        art: () => lightExp(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '실험 방법 살펴보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '이 실험으로 알 수 있는 <em>빛</em>의 일은?', opts: ['식물이 튼튼하게 자라려면 빛이 필요해요', '빛이 있어야만 싹이 터요', '빛은 식물과 상관없어요'], ans: '식물이 튼튼하게 자라려면 빛이 필요해요', hints: ['상자 속에서도 싹은 났어요.', '두 싹의 색과 굵기를 견줘 봐요.'], why: '맞아요! 싹은 어두워도 트지만, <em>튼튼하게 자라려면 빛</em>이 필요해요.' }, done);
        },
      }),
      S_.trials({
        key: 'fair', cols: ' ', head: '한 친구가 <em>다른 방법</em>으로 실험했어요. 따라 해 봐요.',
        art: () => mixed(0), thumb: k => THUMB[k](), cases: FAIR,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('fix', { q: '<em>빛</em> 때문인지 알아보려면 어떻게 고쳐야 할까요?', opts: ['빛만 다르게 하고 물은 똑같이 줘요', '물만 다르게 해요', '화분을 더 큰 것으로 바꿔요'], ans: '빛만 다르게 하고 물은 똑같이 줘요', hints: ['알아보고 싶은 것은 무엇인가요?', '그것 하나만 다르게 해요.'], why: '맞아요! <em>알아보려는 것 하나만</em> 다르게 하고 나머지는 같게 해야 까닭을 알 수 있어요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '씨가 <em>싹 트려면</em> <em>물</em>과 알맞은 온도가 필요해요.',
          '식물이 <em>튼튼하게 자라려면</em> 물과 함께 <em>빛</em>이 필요해요.',
          '빛이 없는 곳에서는 싹이 <em>노랗고 가늘게</em> 자라요.',
          '까닭을 알아보는 실험은 <em>한 가지만 다르게</em> 하고 나머지는 같게 해요.',
        ],
        art: i => [waterExp(1), lightExp(1), one(DARK), lightExp(0)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => lightExp(1), opts: FIRST, q: '<em>콩을 튼튼하게</em> 키우는 방법과, 그것을 <em>어떻게 알아냈는지</em> 내 말로 설명해 봐요.',
        wonders: ['식물은 밤에 안 자랄까?', '전등 빛으로도 식물이 자랄까?', '물을 아주 많이 주면 어떻게 될까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 한 가지만 다르게 해서 까닭을 알아냈어요!`,
    qNames: { tq: '빛의 일', fix: '실험 고치기', m0: '빛 없으면 싹 안 터?', m1: '한꺼번에 바꿔도?', p0: '싹 트는 데 필요', p1: '다르게 할 것', p2: '어두운 곳의 싹', p3: '같게 할 것' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '콩 두 컵을 하나만 다르게 해서 함께 키워 보기', '“종이비행기가 왜 멀리 가는지 알아보려면 무엇 하나만 바꿀까?”'],
    limits: ['실제로는 화분마다 조금씩 다르게 자라요. 그림의 크기와 날짜는 알기 쉽게 정한 것이에요.', '싹이 트려면 물·온도 말고도 공기가 필요해요.', '물을 너무 많이 주면 씨나 뿌리가 썩을 수 있어요.'],
  });
  window.SROOM._art3109 = { two, one, waterExp, lightExp, mixed, pot };
})();
