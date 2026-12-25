/* =========================================================
   과학 탑 3학년 「한살이의 여러 가지 유형」(s3110) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과04-03] (2022 개정)
   질문(병아리) → 처음 생각 → 닭·개(아는 것) → 잠자리도 번데기가 될까?(막히는 장면)
   → 모습이 비슷한지 나누기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals || !window.SROOM._art3142) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const A = window.SROOM.animals, P = window.SROOM._art3142;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'ty' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2937"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;

  /* ---------- 그림: (0,0) = 발밑 가운데 ---------- */
  const hen = () => `<g ${RJ}><path d="M-6 -24 L-10 -4 M20 -24 L22 -4" stroke="#d97706" stroke-width="6"/><path d="M-10 -4 l-12 4 M-10 -4 l2 7 M-10 -4 l12 3 M22 -4 l-10 4 M22 -4 l4 7 M22 -4 l12 2" fill="none" stroke="#d97706" stroke-width="4"/>
    <path d="M-40 -66 C -64 -80 -66 -108 -58 -118 C -46 -108 -44 -100 -36 -96 C -44 -112 -32 -122 -26 -122 C -26 -106 -22 -90 -10 -80Z" fill="#d8b27a" stroke="#7c4a1e" stroke-width="4"/>
    <path d="M-44 -62 C -48 -34 -20 -18 10 -20 C 40 -20 58 -40 56 -70 L 56 -100 C 58 -122 32 -130 24 -112 C 18 -96 18 -82 0 -82 C -20 -84 -40 -82 -44 -62Z" fill="#f2d6a2" stroke="#7c4a1e" stroke-width="4"/>
    <path d="M-28 -64 C -10 -74 20 -66 24 -52 C 10 -36 -18 -38 -34 -48Z" fill="#d8b27a" stroke="#7c4a1e" stroke-width="3.5"/>
    <path d="M28 -120 C 26 -136 36 -136 38 -126 C 42 -138 52 -136 50 -124 C 58 -130 62 -120 54 -116Z" fill="#e23b3b" stroke="#991b1b" stroke-width="3"/>
    <path d="M55 -106 L 74 -100 L 55 -92Z" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><path d="M54 -92 C 64 -86 62 -74 54 -74 C 48 -78 50 -86 54 -92Z" fill="#e23b3b" stroke="#991b1b" stroke-width="2.5"/>${eye(42, -104, 4.5)}</g>`;
  const chick = () => `<g ${RJ}><path d="M-6 -12 L-8 -2 M10 -12 L10 -2 M-8 -2 l-7 3 M-8 -2 l7 3 M10 -2 l-6 3 M10 -2 l8 2" fill="none" stroke="#d97706" stroke-width="3.5"/>
    <path d="M-28 -30 C -34 -10 -10 -6 6 -8 C 24 -8 30 -24 24 -38 C 38 -46 34 -70 16 -70 C 0 -70 -4 -58 -2 -50 C -14 -52 -26 -44 -28 -30Z" fill="#ffe25a" stroke="#c99a06" stroke-width="3.5"/>
    <path d="M-16 -32 q 10 -8 22 0 q -8 12 -22 0Z" fill="#ffd12a" stroke="#c99a06" stroke-width="2.5"/><path d="M31 -54 l 12 4 l -12 6Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>${eye(20, -55, 3.5)}</g>`;
  const eggS = () => `<path d="M0 -76 C 24 -76 36 -44 36 -26 C 36 -6 20 2 0 2 C -20 2 -36 -6 -36 -26 C -36 -44 -24 -76 0 -76Z" fill="#fdf6e3" stroke="#b9a47a" stroke-width="4" ${RJ}/>`;
  // 잠자리 애벌레(수채): 날개 싹, 큰 눈, 여섯 다리
  const nymph = () => `<g ${RJ}><path d="M-22 -26 L-44 -10 L-52 -4 M-4 -24 L-12 -6 L-20 0 M14 -26 L24 -8 L34 -2 M-24 -38 L-50 -40 L-60 -32 M16 -38 L40 -44 L52 -36" fill="none" stroke="#4b4a24" stroke-width="5"/>
    <path d="M-70 -30 C -58 -46 -30 -46 -10 -46 C 8 -58 36 -56 42 -40 C 46 -28 36 -20 20 -20 C -4 -18 -48 -18 -70 -30Z" fill="#8a8544" stroke="#4b4a24" stroke-width="4"/>
    <path d="M-56 -34 q 4 8 0 14 M-40 -38 q 4 9 0 18 M-24 -42 q 4 10 0 21" fill="none" stroke="#4b4a24" stroke-width="2.5"/><path d="M-8 -46 C -24 -56 -40 -52 -46 -46 C -34 -42 -20 -42 -8 -46Z" fill="#b3ab6a" stroke="#4b4a24" stroke-width="3"/>${eye(30, -46, 7)}</g>`;
  const dragonfly = () => { const wing = (d) => `<path d="${d}" fill="#d9f0ff" fill-opacity=".85" stroke="#4b6b8a" stroke-width="3" ${RJ}/>`;
    return `<g ${RJ}>${wing('M-4 -62 C -20 -100 -60 -124 -86 -114 C -92 -96 -46 -70 -4 -62Z')}${wing('M8 -62 C 6 -104 -14 -134 -40 -134 C -52 -118 -24 -80 8 -62Z')}
      <path d="M-2 -58 C -32 -56 -66 -48 -96 -36" fill="none" stroke="#1d5c74" stroke-width="12"/><path d="M-2 -58 C -32 -56 -66 -48 -96 -36" fill="none" stroke="#38a3c8" stroke-width="7" stroke-dasharray="12 4"/>
      <path d="M6 -56 L -2 -30 L -10 -24 M16 -54 L 18 -30 L 12 -22 M24 -56 L 36 -36 L 34 -26" fill="none" stroke="#1d3b47" stroke-width="4"/>
      <path d="M-6 -62 C 4 -76 30 -76 34 -62 C 30 -50 6 -48 -6 -62Z" fill="#38a3c8" stroke="#1d5c74" stroke-width="4"/><circle cx="42" cy="-66" r="15" fill="#2f8f6b" stroke="#1d5c4a" stroke-width="4"/>${eye(47, -69, 6)}</g>`; };
  const ART = {
    hen, chick, eggS, nymph, dragonfly,
    puppy: () => A.at('dog', 0, 0, .55), dog: () => A.at('dog', 0, 0, 1),
    tadpole: () => `<g transform="translate(0 -36) scale(.72)">${tad}</g>`, frog: () => A.at('frog', 0, 0, 1),
    caterpillar: () => `<g transform="translate(-8 -30) scale(.75)">${cat}</g>`, butterfly: () => A.at('butterfly', 0, 0, 1),
  };
  // s3142 의 올챙이·애벌레 그림을 다시 씀
  const tad = `<g ${RJ}><path d="M20 -6 C 60 -48 120 -30 160 0 C 124 8 90 44 20 14Z" fill="#8a9a5a" fill-opacity=".85" stroke="#4d5a2e" stroke-width="5"/><path d="M-74 4 C -74 -26 -40 -40 -10 -34 C 18 -28 32 -12 30 4 C 30 24 6 34 -22 34 C -52 34 -74 24 -74 4Z" fill="#8a9a5a" stroke="#4d5a2e" stroke-width="5"/><circle cx="-46" cy="-10" r="11" fill="#fff" stroke="#4d5a2e" stroke-width="3"/><circle cx="-48" cy="-10" r="6" fill="#1f2937"/></g>`;
  const cat = `<g ${RJ} fill="none"><path d="M-92 10 C -60 -8 -30 18 0 6 C 28 -6 52 -10 78 -4" stroke="#3f7d2c" stroke-width="46"/><path d="M-92 10 C -60 -8 -30 18 0 6 C 28 -6 52 -10 78 -4" stroke="#79c04c" stroke-width="38"/><path d="M-70 -15 q -6 18 2 36 M-46 -12 q -6 19 2 36 M-22 -9 q -6 18 2 35 M2 -13 q -4 19 4 36 M26 -22 q -4 19 4 36 M50 -26 q -4 19 4 36" stroke="#4d8f35" stroke-width="3.5"/><path d="M-72 30 v 10 M-48 30 v 10 M-22 32 v 10 M4 28 v 10 M30 20 v 10 M54 16 v 10" stroke="#3f7d2c" stroke-width="9"/><path d="M78 -28 C 108 -32 118 -8 108 8 C 98 22 74 20 70 4 C 66 -12 68 -26 78 -28Z" fill="#8bd05a" stroke="#3f7d2c" stroke-width="4"/><circle cx="96" cy="-10" r="5" fill="#1f2937"/></g>`;
  const at = (k, x, y, sc = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${ART[k]()}</g>`;

  const NAME = { hen: '닭', dog: '개', frog: '개구리', butterfly: '배추흰나비', dragonfly: '잠자리' };
  const LIFE = {
    hen: { steps: [['eggS', '알'], ['chick', '병아리'], ['hen', '닭']] },
    dog: { steps: [['puppy', '갓 태어난 강아지'], ['puppy', '강아지'], ['dog', '개']] },
    dragonfly: { steps: [['eggS', '알'], ['nymph', '애벌레(물속)'], ['dragonfly', '잠자리']] },
  };
  /* 한 단계씩 나타남 */
  function life(k, p = 0, o = {}) {
    const S = LIFE[k].steps, n = p >= 1 ? S.length : 1 + Math.floor(clamp((p - .1) / .8) * S.length * .999);
    const body = S.slice(0, n).map(([art, label], i) => { const x = 140 + i * 260; return `${panel(x - 118, 110, 236, 290)}${at(art, x, i === 0 && k === 'dog' ? 310 : 320, art === 'eggS' ? .9 : art === 'puppy' ? (i === 0 ? .62 : 1) : art === 'chick' ? 1.3 : art === 'nymph' ? 1.5 : art === 'hen' ? 1.15 : art === 'dragonfly' ? 1.15 : 1)}${chip(x, 372, label, i === 0 && k === 'dog' ? 26 : 32)}${i ? `<path transform="translate(${x - 130} 255)" d="M12 0 L -8 -14 L -8 14Z" fill="#2a8fd8"/>` : ''}`; }).join('');
    return svg(`${sky()}${chip(400, 62, `${NAME[k]}의 한살이`, 40)}${body}${p >= 1 && k === 'dragonfly' ? chip(400, 462, '번데기 단계가 없어요', 36, '#b45309') : ''}`, `${NAME[k]}의 한살이 ${S.map(s => s[1]).slice(0, n).join(', ')}`, o.cls || '');
  }
  const hookArt = () => svg(`${sky()}${panel(16, 16, 376, 468)}${panel(408, 16, 376, 468)}${at('chick', 204, 340, 2.2)}${at('caterpillar', 596, 330, 1.35)}${chip(204, 440, '병아리', 40)}${chip(596, 440, '애벌레', 40)}`, '병아리와 애벌레');

  /* ---------- 두 무리 ---------- */
  const PAIRS = { hen: ['chick', 'hen', '병아리 → 닭'], dog: ['puppy', 'dog', '강아지 → 개'], frog: ['tadpole', 'frog', '올챙이 → 개구리'], butterfly: ['caterpillar', 'butterfly', '애벌레 → 나비'] };
  const KEYS = ['hen', 'frog', 'dog', 'butterfly'], ALIKE = ['hen', 'dog'];
  const pair = (k, x, y, s) => { const [a, b] = PAIRS[k]; return `${at(a, x - (a === 'tadpole' ? 116 : 82) * s, y, s * (a === 'chick' ? .9 : a === 'puppy' ? .9 : .72))}<path transform="translate(${f(x)} ${f(y - 40 * s)}) scale(${s})" d="M13 0 L -8 -14 L -8 14Z" fill="#2a8fd8"/>${at(b, x + 88 * s, y, s * .8)}`; };
  function trays(placed, o = {}) {
    const col = (x, label, list, tc) => `${panel(x, 12, 380, 478)}${chip(x + 190, 58, label, 34, tc)}${list.map((k, i) => { const cy = 200 + i * 200; return pair(k, x + 190, cy, 1) + chip(x + 190, cy + 44, PAIRS[k][2], 30); }).join('')}`;
    return svg(`${sky()}${col(12, '어른과 모습이 비슷해요', placed.filter(k => ALIKE.includes(k)), '#047857')}${col(408, '모습이 많이 달라요', placed.filter(k => !ALIKE.includes(k)), '#b45309')}`, '어릴 때 모습이 어른과 비슷한 무리와 많이 다른 무리', o.cls || '');
  }
  const thumb = k => `<svg class="srm-ani" viewBox="-150 -150 300 160" width="86" height="46" aria-hidden="true">${pair(k, 0, 0, 1)}</svg>`;
  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = []);
    const all = () => T.length === KEYS.length;
    api.setArt(trays(T));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts c2"></div>');
    const btns = api.add('<div class="srm-opts c2"></div>');
    const done = () => {
      keys.style.display = btns.style.display = 'none';
      head.innerHTML = '두 무리로 나눴어요!';
      api.ask('same', { q: '네 동물의 한살이에서 <em>같은 점</em>은 무엇일까요?', opts: ['자라서 어른이 되면 다시 알이나 새끼를 낳아요', '모두 번데기를 거쳐요', '모두 알에서 태어나요'], ans: '자라서 어른이 되면 다시 알이나 새끼를 낳아요', hints: ['개는 알에서 태어났나요?', '한살이가 되풀이되려면 어른은 무엇을 할까요?'], why: '맞아요! 모습이 달라지는 정도는 달라도, <em>어른이 다시 알이나 새끼를 낳아</em> 한살이가 이어져요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all()) return done();
    api.next(null, false);
    let sel = null;
    head.innerHTML = '하나를 누르고, <em>어릴 때 모습</em>이 어른과 비슷한지 골라 넣어요.';
    KEYS.filter(k => !T.includes(k)).forEach(k => {
      const b = api.el(`<button class="srm-opt">${thumb(k)}<span>${NAME[k]}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); btns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    [[true, '비슷해요'], [false, '많이 달라요']].forEach(([alike, label]) => {
      const b = api.el(`<button class="srm-go sub">${label}</button>`); btns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 동물을 눌러요'); return; }
        if (ALIKE.includes(sel) !== alike) { SFX.pop(); st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast(`${NAME[sel]}의 어릴 때 모습과 어른 모습을 다시 견줘 봐요`); api.speak('다시 견줘 봐요.'); return; }
        SFX.ok(); T.push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(trays(T));
        if (all()) done();
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>곤충</em>은 모두 <em>번데기</em>를 거쳐.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['잠자리의 한살이를 떠올려 봐요.', '애벌레 다음에 바로 무엇이 되었나요?'], why: '맞아요! <em>잠자리</em>는 번데기 없이 애벌레에서 바로 어른벌레가 돼요. 메뚜기, 사마귀도 그래요.', art: s => s ? life('dragonfly', 1) : talk('“곤충은 모두', '번데기를 거쳐.”') },
    { q: '친구가 말해요. “<em>알</em>에서 태어나면 한살이가 모두 <em>똑같아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['닭과 배추흰나비는 둘 다 알에서 나왔어요.', '그다음 모습은 같았나요?'], why: '맞아요! 닭은 병아리에서 닭이 되지만, 나비는 <em>번데기</em>를 거치며 모습이 크게 바뀌어요.', art: s => s ? trays(KEYS) : talk('“알에서 태어나면', '한살이가 똑같아.”') },
  ];
  const Q_PRAC = [
    { q: '<em>번데기</em>를 거치는 동물은?', opts: ['배추흰나비', '잠자리', '닭'], ans: '배추흰나비', hints: ['가만히 매달려 있던 때가 있었어요.', '애벌레와 어른의 모습이 아주 달라요.'], why: '맞아요! 배추흰나비는 <em>알 → 애벌레 → 번데기 → 어른벌레</em>예요.', art: s => s ? P.cycle('bf') : hookArt() },
    { q: '<em>병아리</em>가 자라면?', opts: ['닭이 돼요', '번데기가 돼요', '새끼 닭을 낳는 알이 돼요'], ans: '닭이 돼요', hints: ['닭의 한살이를 떠올려 봐요.', '모습이 조금씩 닮아 가요.'], why: '맞아요! 병아리가 자라 <em>닭</em>이 되고, 암탉은 다시 알을 낳아요.', art: s => s ? life('hen', 1) : svg(`${sky()}${panel(200, 40, 400, 420)}${at('chick', 400, 340, 2.6)}${chip(400, 430, '병아리', 40)}`, '병아리') },
    { q: '어릴 때와 어른일 때 모습이 <em>많이 다른</em> 동물끼리 짝지은 것은?', opts: ['개구리와 배추흰나비', '개와 닭', '개와 개구리'], ans: '개구리와 배추흰나비', hints: ['두 동물 모두 많이 달라야 해요.', '올챙이와 애벌레를 떠올려 봐요.'], why: '맞아요! <em>올챙이와 개구리</em>, <em>애벌레와 나비</em>는 모습이 많이 달라요.', art: s => s ? trays(KEYS) : hookArt() },
    { q: '<em>소</em>는 송아지를 낳아요. 송아지와 어미 소의 모습은?', opts: ['많이 닮았어요', '아주 달라요', '번데기를 거쳐 닮아요'], ans: '많이 닮았어요', hints: ['강아지와 개를 떠올려 봐요.', '새끼로 태어나 그대로 자라요.'], why: '맞아요! 송아지는 어미와 <em>닮은 모습</em>으로 태어나 몸이 커져요.', art: () => life('dog', 1) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['모든 동물이 번데기를 거쳐요', '모든 동물의 한살이는 똑같아요', '동물마다 한살이가 달라요', '아직 잘 모르겠어요'];
  const PICK = [['A', '닮은 모습으로 자라요'], ['D', '아주 다른 모습이 돼요']];
  const PRIOR = [
    { k: 'hen', btn: '🐔 닭', q: '<em>닭</em>은 어릴 때 모습과 어른 모습이 어떨까요?', picks: PICK, whys: ['병아리도 새처럼 생겨서', '나비처럼 바뀔 것 같아서', '알에서 나오니까', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['A'], ms: 3200, play: p => life('hen', p), result: { name: '닭', what: '병아리가 닮은 모습으로 자랐어요', note: '알 → 병아리 → 닭' } },
    { k: 'dog', btn: '🐶 개', q: '<em>개</em>는 어릴 때 모습과 어른 모습이 어떨까요?', picks: PICK, whys: ['강아지가 개를 닮아서', '자라면 모습이 바뀔 것 같아서', '새끼로 태어나니까', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['A'], ms: 3200, play: p => life('dog', p), result: { name: '개', what: '닮은 모습으로 몸이 커졌어요', note: '새끼 → 강아지 → 개' } },
  ];
  const HARD = [
    { k: 'dra', btn: '💧 잠자리', q: '<em>잠자리</em>도 곤충이에요. 배추흰나비처럼 <em>번데기</em>가 될까요?', picks: [['Y', '번데기가 돼요'], ['N', '번데기 없이 자라요']], whys: ['곤충은 다 나비 같아서', '물속에 사는 애벌레라서', '번데기 본 적이 없어서', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['N'], ms: 3600, play: p => life('dragonfly', p), result: { name: '잠자리', what: '번데기 없이 어른벌레가 됐어요', note: '알 → 애벌레 → 어른벌레' } },
  ];
  const THUMB = { hen: () => life('hen', 1, { cls: 'thumb' }), dog: () => life('dog', 1, { cls: 'thumb' }), dra: () => life('dragonfly', 1, { cls: 'thumb' }) };
  const ALL = [['prior', PRIOR], ['conflict', HARD]];

  window.SROOM.add({
    id: 's3110',
    labStep: 4,
    reviewLabel: '🔍 모습 나누기 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 알에서 나온 <em>병아리</em>와 <em>애벌레</em>가 있어요. 둘은 같은 방법으로 어른이 될까?`, sub: (S.best && S.best.s3142) ? '나비와 개구리의 한살이, 해 봤지? 다른 동물도 견줘 봐요!' : '여러 동물의 한살이를 견줘 봐요!' }),
      S_.first({ art: hookArt, q: '동물의 <em>한살이</em>는 모두 비슷할까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '잘 아는 <em>닭</em>과 <em>개</em>부터 지켜봐요. 둘 다 해 봐요.',
        art: () => life('hen', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '닭과 개는 어릴 때부터 어른과 닮은 모습으로 자랐어요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그런데 나비는 번데기를 거쳤어요. <em>곤충</em>은 모두 그럴까요?',
        art: () => life('dragonfly', 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '여러 동물 견주기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '배추흰나비와 잠자리를 견주면 알 수 있는 것은?', opts: ['곤충도 번데기를 거치기도, 안 거치기도 해요', '곤충은 모두 번데기를 거쳐요', '잠자리는 곤충이 아니에요'], ans: '곤충도 번데기를 거치기도, 안 거치기도 해요', hints: ['잠자리에게 번데기가 있었나요?', '잠자리도 다리가 여섯 개인 곤충이에요.'], why: '맞아요! 번데기를 거치는 것을 <em>갖춘탈바꿈</em>, 거치지 않는 것을 <em>안갖춘탈바꿈</em>이라고 해요.' }, done);
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '동물의 <em>한살이</em>는 동물마다 달라요. 알에서 태어나기도 하고, 새끼로 태어나기도 해요.',
          '닭, 개, 소처럼 어릴 때부터 어른과 <em>닮은 모습</em>으로 자라는 동물이 있어요.',
          '배추흰나비, 개구리처럼 자라면서 모습이 <em>많이 바뀌는</em> 동물이 있어요.',
          '곤충 가운데 나비는 <em>번데기</em>를 거치고(갖춘탈바꿈), 잠자리는 거치지 않아요(안갖춘탈바꿈).',
        ],
        art: i => [hookArt(), trays(ALIKE), trays(['frog', 'butterfly']), life('dragonfly', 1)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '친구에게 <em>두 동물의 한살이</em>를 골라 무엇이 같고 다른지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['사람의 한살이는 어떨까?', '매미는 땅속에서 얼마나 살까?', '왜 나비는 번데기가 될까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 여러 동물의 한살이를 견줘 봤어요!`,
    qNames: { tq: '번데기 있고 없음', same: '한살이의 같은 점', sort: '모습 나누기', m0: '곤충은 다 번데기?', m1: '알이면 똑같다?', p0: '번데기 거치는 동물', p1: '병아리', p2: '많이 다른 짝', p3: '송아지' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '아기 때 사진과 지금 모습을 보며 “너는 어느 무리와 비슷할까?”', '그림책 동물을 “닮게 자라요 / 많이 바뀌어요”로 나눠 보기'],
    limits: ['그림은 알기 쉽게 단순하게 그렸고 크기 비율과 걸리는 시간은 실제와 달라요.', '갖춘탈바꿈·안갖춘탈바꿈은 말만 살짝 소개했어요. 외우지 않아도 돼요.', '잠자리 애벌레(수채)는 물속에서 여러 번 허물을 벗어요.'],
  });
  window.SROOM._art3110 = { life, hookArt, trays };
})();
