/* =========================================================
   과학 탑 6학년 2학기 「물질의 연소」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 6-2 지도서(2022 개정) 2단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6221 섞으면 (2~3) · s6222 탈 때 (4) · s6223 탈 물질과 산소 (5) · s6224 발화점 (6) · s6225 연소 뒤 (7) · s6226 이산화 탄소와 생태계 (8) · s6227 줄이기 (9~11)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, liquid, glass, flame, candle } = window.SKIT;

  const blaze = (x, y, p, s = 1) => flame(x, y, s * (1 + Math.sin(p * 40) * .08));
  const spirit = (x, by, p, lit = true) => `<g ${RJ}><path d="M${x - 62} ${by} q-8 -70 40 -76 h44 q48 6 40 76Z" fill="#d0ebff" fill-opacity=".8" stroke="#4a8cb8" stroke-width="5"/><path d="M${x - 52} ${by - 30} h104 v22 h-104Z" fill="#a5d8ff"/><path d="M${x - 14} ${by - 96} h28 v22 h-28Z" fill="#adb5bd" stroke="#495057" stroke-width="4"/><path d="M${x} ${by - 96} v-14" stroke="#868e96" stroke-width="7"/>${lit ? blaze(x, by - 118, p, .9) : ''}</g>`;

  /* ---------- s6221 섞으면 ---------- */
  const spoon = (x, y, col, grains) => `<g ${RJ}><path d="M${x} ${y} l96 -66" stroke="#868e96" stroke-width="13"/><ellipse cx="${x - 12}" cy="${y + 8}" rx="44" ry="20" fill="#ced4da" stroke="#495057" stroke-width="4"/><ellipse cx="${x - 12}" cy="${y + 2}" rx="34" ry="14" fill="${col}"/>${grains}</g>`;
  function powder(p) {
    const q = ease(seg(p, .1, .7)), end = p >= .85;
    const G = Array.from({ length: 150 }, (_, i) => { const brown = i % 2, x0 = brown ? 190 + rnd(i, 80) - 40 : 610 + rnd(i, 80) - 40, y0 = 280 + rnd(i + 3, 24) - 12, x1 = 400 + rnd(i + 7, 220) - 110, y1 = 396 - rnd(i + 9, 40) * (1 - Math.abs(x1 - 400) / 130); return brown ? `<path d="M${f(lerp(x0, x1, q))} ${f(lerp(y0, y1, q))} l9 -4 4 8 -8 5Z" fill="#a9713c" stroke="#7a4a1e" stroke-width="1.5"/>` : `<circle cx="${f(lerp(x0, x1, q))}" cy="${f(lerp(y0, y1, q))}" r="3.6" fill="#fff" stroke="#adb5bd" stroke-width="1.5"/>`; }).join('');
    const lens = end ? `<g ${RJ}><circle cx="400" cy="210" r="86" fill="#fff" stroke="#495057" stroke-width="9"/><path d="M462 272 l56 56" stroke="#495057" stroke-width="18"/>${[[350, 180], [392, 236], [430, 186], [368, 222]].map(([x, y]) => `<path d="M${x} ${y} l22 -10 12 18 -20 14Z" fill="#a9713c" stroke="#7a4a1e" stroke-width="3"/>`).join('')}${[[386, 184], [414, 220], [440, 236], [360, 250], [404, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#f8f9fa" stroke="#868e96" stroke-width="3"/>`).join('')}</g>` : '';
    return svg(`${bg('#fdf3e3')}${desk(430)}<ellipse cx="400" cy="400" rx="180" ry="30" fill="#e7f5ff" stroke="#4a8cb8" stroke-width="5"/>${G}${lens}${chip(180, 366, '갈색설탕', 30)}${chip(620, 366, '제빵 소다', 30)}${chip(400, 52, '두 가지 가루 섞기', 36)}${end ? good('갈색 알갱이와 흰 가루가 그대로 있어요', 30, 400, 478) : ''}`, '갈색설탕과 제빵 소다를 섞기');
  }
  function beads(p) {
    const n = Math.floor(seg(p, .1, .8) * 7.99), end = p >= .88;
    const drop = p > .1 && p < .82 ? `<path d="M400 ${f(170 + ((p * 1400) % 110))} q14 20 0 28 q-14 -8 0 -28Z" fill="#ffec99" stroke="#e8a400" stroke-width="3"/>` : '';
    const balls = Array.from({ length: n }, (_, i) => { const x = 322 + (i % 4) * 52 + (i > 3 ? 24 : 0), y = 420 - (i > 3 ? 36 : 0); return `<circle cx="${x}" cy="${y}" r="22" fill="#f8f9fa" fill-opacity=".85" stroke="#4a8cb8" stroke-width="4"/><path d="M${x - 11} ${y - 6} q4 -10 14 -10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`; }).join('');
    return svg(`${bg('#fdf3e3')}${desk(444)}${liquid(400, 444, 260, 150, '#d0ebff', .6)}${balls}${glass(400, 444, 260, 200)}${drop}<g ${RJ}><path d="M386 92 h28 v60 l-9 18 h-10 l-9 -18Z" fill="#ffec99" stroke="#495057" stroke-width="4"/><path d="M378 92 q-6 -40 22 -40 t22 40Z" fill="#f06595" stroke="#a61e4d" stroke-width="4"/></g>${chip(186, 130, '알긴산 나트륨 용액', 28)}${chip(648, 330, '젖산 칼슘 용액', 28)}${end ? good('말랑한 구슬 모양 덩어리가 생겨요', 30, 400, 490) : ''}`, '알긴산 나트륨 용액을 젖산 칼슘 용액에 떨어뜨리기');
  }
  room({
    id: 's6221',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}${spoon(230, 390, '#a9713c', '')}${spoon(560, 390, '#fff', '')}${chip(400, 130, '섞으면 모두 새로운 것이 될까?', 38)}`, '두 숟가락의 가루'),
    hook: ['두 가지를 섞으면 늘 <em>새로운 것</em>이 생길까요, 아니면 그대로일까요?', '가루 둘, 용액 둘을 섞어 봐요.'],
    first: { q: '두 물질을 <em>섞으면</em> 성질은?', opts: ['언제나 그대로예요', '그대로일 때도, 변할 때도 있어요', '언제나 변해요'] },
    trials: {
      head: '섞기 <em>전과 후</em>의 색, 모양, 촉감을 견줘요.',
      cases: [
        { k: 'powder', btn: '🥄 가루 섞기', q: '<em>갈색설탕과 제빵 소다</em>를 섞으면?', picks: ['각각의 성질이 그대로예요', '새로운 덩어리가 돼요'], whys: ['알갱이가 따로 보일 것 같아서', '섞으면 하나가 될 것 같아서'], go: '🥣 섞기', ms: 5500, play: powder, name: '설탕+제빵 소다', what: '성질 그대로', note: '색과 알갱이가 남아요' },
        { k: 'bead', btn: '💧 용액 섞기', q: '<em>알긴산 나트륨 용액</em>을 <em>젖산 칼슘 용액</em>에 한 방울씩 넣으면?', picks: ['구슬 모양 덩어리가 생겨요', '물처럼 섞이기만 해요'], whys: ['미끈한 액체가 뭉칠 것 같아서', '둘 다 액체라서'], go: '💧 떨어뜨리기', ms: 6500, play: beads, name: '두 용액', what: '말랑한 덩어리', note: '처음에 없던 모습' },
      ],
      after: '물질을 섞으면 성질이 변하지 않을 때도 있고, 처음 물질과 다른 성질의 물질이 생길 때도 있어요. 섞기 전과 후를 견주어 보면 알 수 있어요.',
    },
    concept: {
      cards: ['섞어도 <em>성질이 그대로</em>인 경우가 있어요.', '섞으면 <em>성질이 변하는</em> 경우도 있어요.', '<em>색, 모양, 촉감</em>을 섞기 전과 견줘요.', '모르는 물질은 <em>함부로 섞지 않아요</em>.'],
      art: [() => powder(1), () => beads(1), () => list('견주어 보기', ['전: 알긴산 용액은 연노랑, 미끈', '전: 젖산 칼슘 용액은 투명', '후: 말랑한 구슬']), () => list('실험 약속', ['선생님이 정한 것만 섞기', '맛보지 않기', '손 씻기'])],
    },
    myth: { say: ['“섞으면 무조건', '새 물질이 생겨.”'], q: '친구의 말은 맞을까요?', right: false, hint: '설탕과 소다는 어땠나요?', why: '맞아요! <em>그대로인 경우</em>도 있어요.' },
    prac: [
      { q: '섞어도 <em>성질이 변하지 않은</em> 것은?', opts: ['갈색설탕 + 제빵 소다', '알긴산 나트륨 용액 + 젖산 칼슘 용액', '둘 다 변했어요'], hint: '알갱이가 남아 있던 쪽이에요.', why: '맞아요!', art: s => powder(s ? 1 : 0) },
      { q: '두 용액을 섞었을 때 <em>새로 나타난</em> 것은?', opts: ['말랑한 구슬 모양 덩어리', '갈색 알갱이', '거품과 불꽃'], hint: '비커 바닥을 떠올려요.', why: '맞아요!', art: s => beads(s ? 1 : 0) },
      { q: '성질이 <em>변했는지</em> 알아보는 방법은?', opts: ['섞기 전과 후의 색·모양·촉감 견주기', '섞은 시각 적기', '컵 색 보기'], hint: '무엇을 견줬나요?', why: '맞아요!' },
    ],
    names: ['그대로인 것', '새로 생긴 것', '알아보는 방법'],
    explain: { q: '섞어서 <em>성질이 변한 경우</em>와 변하지 않은 경우를 말해 봐요.', wonders: ['요리할 때도 성질이 변할까?', '톡톡 터지는 음료 알갱이는?', '다시 나눌 수 있을까?'] },
    done: '섞을 때의 두 가지 경우를 알았어요!',
    talk: ['부엌에서 섞어도 그대로인 것을 함께 찾아 볼까?', '“달걀을 익히면 무엇이 달라질까?”'],
    limits: ['실험 재료는 먹지 않아요.'],
  });

  /* ---------- s6222 탈 때 나타나는 현상 ---------- */
  function burn(k, p) {
    const isC = k === 'candle', lit = p > .12, q = seg(p, .2, .85), end = p >= .9;
    const h = 190 - q * 90, lv = 100 - q * 55;
    const body = isC ? `${candle(400, 420, h, lit ? 1 : 0)}<path d="M470 230 h60" stroke="#868e96" stroke-width="4" stroke-dasharray="8 6"/>${chip(586, 240, '처음 높이', 28)}` : `<g ${RJ}><path d="M330 420 q-10 -130 45 -140 h50 q55 10 45 140Z" fill="#d0ebff" fill-opacity=".55" stroke="#4a8cb8" stroke-width="6"/><path d="M338 ${f(414 - lv)} H462 L466 414 H334Z" fill="#74c0fc" opacity=".85"/><path d="M386 254 h28 v28 h-28Z" fill="#adb5bd" stroke="#495057" stroke-width="4"/><path d="M400 254 v-16" stroke="#868e96" stroke-width="8"/>${lit ? blaze(400, 228, p, 1.2) : ''}<path d="M474 314 h60" stroke="#868e96" stroke-width="4" stroke-dasharray="8 6"/></g>${chip(590, 324, '처음 높이', 28)}`;
    const glow = lit ? `<circle cx="400" cy="${isC ? f(420 - h - 36) : 222}" r="100" fill="#fff3bf" opacity=".65"/>` : '';
    const warm = lit ? `<path d="M300 180 q-16 -20 0 -40 t0 -40 M500 180 q-16 -20 0 -40 t0 -40" fill="none" stroke="#ff8787" stroke-width="8" stroke-linecap="round"/>` : '';
    return svg(`${bg('#343a40')}${desk(420)}${glow}${body}${warm}${chip(400, 48, isC ? '양초가 탈 때' : '알코올이 탈 때', 36)}${end ? good(isC ? '밝고 따뜻해요 · 양초가 짧아져요' : '밝고 따뜻해요 · 알코올이 줄어요', 30, 400, 478) : ''}`, isC ? '타는 양초 관찰' : '타는 알코올램프 관찰');
  }
  room({
    id: 's6222',
    hookArt: () => svg(`${bg('#343a40')}${desk(420)}${candle(400, 420, 180, 1)}<circle cx="400" cy="206" r="90" fill="#fff3bf" opacity=".25"/>${chip(400, 60, '불꽃 곁에서 무엇을 느낄 수 있을까?', 34)}`, '어두운 곳의 촛불'),
    hook: ['생일 케이크의 초가 <em>탈 때</em> 무엇이 달라질까요? 눈으로, 살갗으로 살펴봐요.', '불 관찰은 꼭 어른과 함께해요.'],
    first: { q: '물질이 <em>탈 때</em> 공통으로 나타나는 것은?', opts: ['차가워지고 어두워져요', '빛과 열이 나요', '아무 변화 없어요'] },
    trials: {
      head: '<em>양초와 알코올</em>이 탈 때를 견줘요.',
      cases: [
        { k: 'candle', btn: '🕯️ 양초', q: '양초가 타는 동안 <em>길이</em>는?', picks: ['짧아져요', '그대로예요'], whys: ['타면서 쓰일 것 같아서', '불꽃만 타는 것 같아서'], go: '🔥 불 켜고 지켜보기', ms: 6500, play: p => burn('candle', p), name: '양초', what: '빛·열, 짧아짐', note: '' },
        { k: 'spirit', btn: '🧪 알코올', q: '알코올이 타는 동안 <em>양</em>은?', picks: ['줄어들어요', '늘어나요'], whys: ['타면서 없어질 것 같아서', '물방울이 생길 것 같아서'], go: '🔥 불 켜고 지켜보기', ms: 6500, play: p => burn('spirit', p), name: '알코올', what: '빛·열, 줄어듦', note: '' },
      ],
      after: '물질이 탈 때는 빛과 열이 나요. 그래서 주변이 밝아지고 따뜻해져요. 타는 동안 양초는 짧아지고 알코올은 줄어들어요.',
    },
    concept: {
      cards: ['탈 때 <em>빛</em>이 나서 밝아져요.', '탈 때 <em>열</em>이 나서 따뜻해져요.', '시간이 지나면 탈 물질이 <em>줄어요</em>.', '<em>연소</em>: 물질이 산소와 빠르게 반응해 빛과 열을 내는 것'],
      art: [() => burn('candle', 1), () => burn('spirit', 1), () => burn('candle', 1), () => list('연소', ['물질이 산소와', '빠르게 반응하면서', '빛과 열을 내요'])],
    },
    myth: { say: ['“전구도 빛과 열을 내니까', '타고 있는 거야.”'], q: '친구의 말은 어떨까요?', right: false, hint: '전구 속 물질이 줄어들까요?', why: '맞아요! 빛과 열이 난다고 모두 <em>연소</em>는 아니에요.' },
    prac: [
      { q: '양초와 알코올이 탈 때의 <em>공통점</em>은?', opts: ['빛과 열이 나요', '길이가 늘어나요', '차가워져요'], hint: '두 관찰을 견줘요.', why: '맞아요!' },
      { q: '타고 있는 초가 <em>시간이 지나면</em>?', opts: ['짧아져요', '길어져요', '무거워져요'], hint: '점선과 견줘요.', why: '맞아요!', art: s => burn('candle', s ? 1 : 0) },
      { q: '<em>연소</em>에 대한 설명으로 옳은 것은?', opts: ['물질이 산소와 빠르게 반응하며 빛과 열을 내요', '물질이 물에 녹아요', '물질이 얼어요'], hint: '탈 때 무엇이 났나요?', why: '맞아요!' },
    ],
    names: ['공통점', '양초', '연소의 뜻'],
    explain: { q: '촛불을 보며 <em>탈 때 나타나는 현상</em> 두 가지를 말해 봐요.', wonders: ['불꽃 색은 왜 다를까?', '숯은 불꽃 없이도 탈까?', '옛날엔 불을 어떻게 썼을까?'] },
    done: '연소할 때의 모습을 알았어요!',
    talk: ['생활에서 불의 빛과 열을 쓰는 곳을 함께 찾아 볼까?', '“불이 없으면 무엇이 불편할까?”'],
    limits: ['불은 꼭 어른과 함께 다뤄요. 긴 머리와 옷자락을 조심해요.'],
  });

  /* ---------- s6223 탈 물질과 산소 ---------- */
  const box = (x, w = 180) => `<path d="M${x - w / 2} 440 V190 q0 -14 14 -14 h${w - 28} q14 0 14 14 V440" fill="#d0ebff" fill-opacity=".22" stroke="#a5d8ff" stroke-width="6"/>`;
  function cake(p) {
    const q = seg(p, .15, .8), end = p >= .85, h = Math.max(6, 120 * (1 - q * 1.15));
    return svg(`${bg('#343a40')}${desk(430)}<g ${RJ}><path d="M250 430 V340 q150 -46 300 0 V430Z" fill="#ffdeeb" stroke="#d6336c" stroke-width="6"/><path d="M250 360 q38 30 76 0 q38 30 74 0 q38 30 76 0 q36 30 74 0" fill="none" stroke="#f06595" stroke-width="7"/></g><rect x="393" y="${f(318 - h)}" width="14" height="${f(h)}" rx="5" fill="#74c0fc" stroke="#1971c2" stroke-width="3"/>${h > 8 ? blaze(400, 318 - h - 16, p, .7) : `<path d="M400 ${f(318 - h - 6)} q-14 -20 0 -40 t0 -40" fill="none" stroke="#adb5bd" stroke-width="7" stroke-linecap="round" opacity="${end ? .9 : 0}"/>`}${chip(400, 52, '생일 초를 끝까지 두면', 36)}${end ? good('초가 다 타면 불이 꺼져요', 32, 400, 480) : ''}`, '생일 초가 다 탈 때까지');
  }
  function oxy(p) {
    const q = seg(p, .15, .9), a = q < .5, b = q < .85, end = p >= .9;
    return svg(`${bg('#343a40')}${desk(440)}${candle(220, 440, 110, a ? 1 : 0)}${candle(580, 440, 110, b ? 1 : 0)}${box(220)}${box(580)}${!a ? '<path d="M220 300 q-14 -20 0 -40" fill="none" stroke="#adb5bd" stroke-width="7" stroke-linecap="round"/>' : ''}${p > 0 && p < .15 ? `<g ${RJ}><path d="M636 70 h56 v120 h-56Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="5"/><path d="M646 70 v-22 h24 l-30 -4 M636 130 l-44 56" fill="none" stroke="#2b8a3e" stroke-width="8"/></g>` : ''}${chip(220, 132, '그냥 둔 통', 30)}${chip(580, 132, '산소를 더 넣은 통', 30)}${end ? chip(220, 490, '먼저 꺼짐', 30, '#c92a2a') + chip(580, 490, '더 오래 탐', 30, '#047857') : ''}${chip(400, 50, '같은 초, 같은 크기의 통', 34)}`, '산소를 더 넣은 통과 그냥 둔 통의 촛불');
  }
  room({
    id: 's6223',
    hookArt: () => svg(`${bg('#343a40')}${desk(440)}${candle(400, 440, 130, 1)}<g transform="translate(0 620) scale(1 -1)">${glass(400, 440, 190, 260)}</g>${chip(400, 60, '컵을 씌우면 촛불은?', 38)}`, '컵 속의 촛불'),
    hook: ['초에 불을 켜 두면 <em>언제까지</em> 탈까요? 불이 계속 타려면 무엇이 있어야 할까요?', '케이크의 초와 통 속의 초를 살펴봐요.'],
    first: { q: '불이 <em>계속</em> 타려면 필요한 것은?', opts: ['탈 물질만 있으면 돼요', '탈 물질과 산소 등이 필요해요', '바람만 있으면 돼요'] },
    trials: {
      head: '무엇이 <em>없어지면</em> 꺼지는지 봐요.',
      cases: [
        { k: 'fuel', btn: '🎂 초가 다 타면', q: '케이크의 초를 <em>그대로 두면</em>?', picks: ['초가 다 타면 꺼져요', '초가 없어도 계속 타요'], whys: ['탈 것이 없어져서', '불꽃은 남을 것 같아서'], go: '⏱️ 지켜보기', ms: 6500, play: cake, name: '탈 물질', what: '다 타면 꺼짐', note: '' },
        { k: 'oxy', btn: '🫙 산소 더 넣기', q: '한 통에만 <em>산소</em>를 더 넣으면?', picks: ['그 통의 초가 더 오래 타요', '먼저 꺼져요'], whys: ['산소가 타는 것을 도와서', '바람이 세게 들어가서'], go: '🔥 불 켜고 덮기', ms: 7500, play: oxy, name: '산소', what: '많으면 더 오래', note: '산소가 줄면 꺼져요' },
      ],
      after: '연소하려면 탈 물질과 산소가 있어야 해요. 탈 물질이 다 없어지거나 산소가 부족해지면 불이 꺼져요.',
    },
    concept: {
      cards: ['연소에는 <em>탈 물질</em>이 필요해요.', '연소에는 <em>산소</em>가 필요해요.', '산소는 <em>공기</em> 속에 있어요.', '하나라도 모자라면 <em>꺼져요</em>.'],
      art: [() => cake(1), () => oxy(1), () => oxy(.4), () => cake(1)],
    },
    myth: { say: ['“통을 덮어 둔 초도', '초만 남아 있으면 계속 타.”'], q: '친구의 말은 맞을까요?', right: false, hint: '통 속의 초는 어떻게 됐나요?', why: '맞아요! <em>산소</em>가 부족해지면 꺼져요.' },
    prac: [
      { q: '생일 초가 <em>다 타서</em> 꺼진 까닭은?', opts: ['탈 물질이 없어져서', '산소가 없어져서', '케이크가 차가워서'], hint: '초의 길이를 떠올려요.', why: '맞아요!', art: s => cake(s ? 1 : 0) },
      { q: '산소를 더 넣은 통의 초가 오래 탄 까닭은?', opts: ['산소가 더 많아서', '초가 더 길어서', '통이 더 커서'], hint: '다르게 한 것 하나는?', why: '맞아요!' },
      { q: '두 통 실험에서 <em>같게</em> 한 것은?', opts: ['초와 통의 크기', '넣은 산소의 양', '꺼지는 시간'], hint: '산소만 다르게 했어요.', why: '맞아요!', art: s => oxy(s ? 1 : 0) },
    ],
    names: ['꺼진 까닭', '오래 탄 까닭', '같게 한 것'],
    explain: { q: '<em>탈 물질과 산소</em>가 연소에 필요한 까닭을 실험으로 설명해 봐요.', wonders: ['아궁이에 부채질은 왜 할까?', '우주에서도 불이 탈까?', '산소만 있으면 탈까?'] },
    done: '탈 물질과 산소가 필요함을 알았어요!',
    talk: ['캠핑에서 불을 살릴 때 왜 틈을 벌려 쌓는지 이야기해 볼까?', '“불 곁에 두면 안 되는 것은?”'],
    limits: ['불 실험과 산소 통 사용은 선생님만 해요.', '온도 조건은 다음 방에서 알아봐요.'],
  });

  /* ---------- s6224 발화점 ---------- */
  // 성냥 머리와 나무 조각은 판 위에 눕혀 놓음. 불꽃은 판 아래에만
  const match = (x, y, lit, p) => `<g ${RJ}><path d="M${x - 24} ${y - 6} h34" stroke="#e8b97a" stroke-width="10"/><ellipse cx="${x + 16}" cy="${y - 8}" rx="14" ry="11" fill="#c92a2a" stroke="#7a1a1a" stroke-width="3"/>${lit ? blaze(x + 14, y - 22, p, 1.1) : ''}</g>`;
  const wood = (x, y, lit, p) => `<g ${RJ}><path d="M${x - 24} ${y - 12} h48 v11 h-48Z" fill="#e8b97a" stroke="#8a5a33" stroke-width="3"/>${lit ? blaze(x, y - 17, p, 1.1) : ''}</g>`;
  const plate = () => `<path d="M180 262 h440 v18 h-440Z" fill="#e8925a" stroke="#a0522d" stroke-width="5" ${RJ}/>`;
  function ign(k, p) {
    const headOn = p > .55, woodOn = k === 'order' && p > .82, end = p >= .9;
    const heat = seg(p, .08, .5);
    const objs = k === 'head' ? match(268, 262, headOn, p) : `${match(268, 262, headOn, p)}${wood(532, 262, woodOn, p)}`;
    return svg(`${bg('#fff4e6')}${desk(440)}${spirit(400, 440, p, p > .08)}${plate()}${heat > 0 ? `<ellipse cx="400" cy="271" rx="${f(40 + heat * 170)}" ry="8" fill="#ff6b6b" opacity=".55"/>` : ''}${objs}${chip(268, 140, '성냥 머리', 30)}${k === 'order' ? chip(532, 140, '나무 조각', 30) : ''}${chip(400, 48, '구리판의 가운데만 가열', 34)}${end ? good(k === 'head' ? '불꽃이 닿지 않아도 불이 붙어요' : '성냥 머리에 먼저, 나무는 나중에', 30, 400, 484) : ''}`, k === 'head' ? '달군 구리판 위 성냥 머리' : '달군 구리판 위 성냥 머리와 나무 조각');
  }
  room({
    id: 's6224',
    hookArt: () => svg(`${bg('#fff4e6')}${desk(440)}${spirit(400, 440, 0, false)}${plate()}${match(268, 262, false, 0)}${chip(400, 90, '불을 직접 대지 않고 켤 수 있을까?', 36)}`, '구리판 위의 성냥 머리'),
    hook: ['탈 물질도 있고 산소도 있는데, 책상 위의 성냥은 <em>저절로 타지 않아요</em>. 무엇이 더 필요할까요?', '구리판을 데우며 관찰해요.'],
    first: { q: '연소에 <em>또 필요한 것</em>은?', opts: ['불꽃이 꼭 닿아야 해요', '물질이 타기 시작할 만큼의 높은 온도', '밝은 빛만 있으면 돼요'] },
    trials: {
      head: '불꽃은 구리판 <em>가운데 아래</em>에만 있어요.',
      cases: [
        { k: 'head', btn: '🔴 성냥 머리', q: '구리판 위의 <em>성냥 머리</em>는?', picks: ['불꽃이 닿지 않아도 불이 붙어요', '불꽃이 없으면 안 붙어요'], whys: ['판이 뜨거워져서', '불꽃이 있어야만 할 것 같아서'], go: '🔥 가열하기', ms: 6500, play: p => ign('head', p), name: '성냥 머리', what: '불이 붙음', note: '온도가 높아져서' },
        { k: 'order', btn: '🪵 머리와 나무', q: '가운데에서 <em>같은 거리</em>에 두면 먼저 타는 것은?', picks: ['성냥 머리', '나무 조각'], whys: ['성냥 머리가 잘 켜지던 것이 생각나서', '나무가 잘 탈 것 같아서'], go: '🔥 가열하기', ms: 7500, play: p => ign('order', p), name: '먼저 타는 것', what: '성냥 머리', note: '물질마다 발화점이 달라요' },
      ],
      after: '불꽃이 직접 닿지 않아도 온도가 높아지면 타기 시작해요. 물질이 타기 시작하는 온도를 발화점이라고 하며, 물질마다 달라요. 연소하려면 탈 물질, 산소, 발화점 이상의 온도가 모두 필요해요.',
    },
    concept: {
      cards: ['<em>발화점</em>: 물질이 타기 시작하는 온도', '발화점은 <em>물질마다</em> 달라요.', '<em>성냥 머리</em>는 나무보다 발화점이 낮아요.', '연소의 세 조건: <em>탈 물질, 산소, 발화점 이상</em>'],
      art: [() => ign('head', 1), () => ign('order', 1), () => ign('order', .7), () => list('연소의 세 가지 조건', ['탈 물질', '산소', '발화점 이상의 온도'])],
    },
    myth: { say: ['“불꽃만 안 닿으면', '절대 불이 나지 않아.”'], q: '친구의 말은 맞을까요?', right: false, hint: '구리판 위에서는 어땠나요?', why: '맞아요! <em>뜨거워지기만 해도</em> 불이 붙을 수 있어요.' },
    prac: [
      { q: '성냥 머리가 나무보다 <em>먼저</em> 탄 까닭은?', opts: ['발화점이 더 낮아서', '산소를 더 많이 가져서', '더 무거워서'], hint: '낮은 온도에서도 타기 시작해요.', why: '맞아요!', art: s => ign('order', s ? 1 : 0) },
      { q: '<em>발화점</em>의 뜻은?', opts: ['물질이 타기 시작하는 온도', '불이 꺼지는 온도', '물이 끓는 온도'], hint: '불이 일어나는(發火) 점이에요.', why: '맞아요!' },
      { q: '연소의 조건이 <em>아닌</em> 것은?', opts: ['밝은 곳', '탈 물질', '산소'], hint: '세 가지를 떠올려요.', why: '맞아요!' },
    ],
    names: ['먼저 탄 까닭', '발화점', '조건이 아닌 것'],
    explain: { q: '<em>연소의 세 가지 조건</em>을 말해 봐요.', wonders: ['기름 냄비에 불이 나면?', '돋보기로 종이를 태울 수 있을까?', '산불은 어떻게 날까?'] },
    done: '연소의 세 조건을 알았어요!',
    talk: ['난로 가까이에 두면 안 되는 물건을 함께 살펴볼까?', '“불꽃이 없어도 왜 위험할까?”'],
    limits: ['이 실험은 선생님만 해요. 집에서 따라 하지 않아요.'],
  });

  /* ---------- s6225 연소 뒤에 생기는 것 ---------- */
  function product(k, p) {
    const w = k === 'water', q = seg(p, .2, .8), end = p >= .88;
    if (w) {
      const col = `rgb(${Math.round(lerp(76, 240, q))},${Math.round(lerp(110, 90, q))},${Math.round(lerp(245, 140, q))})`;
      return svg(`${bg('#e7f5ff')}${desk(440)}${candle(400, 440, 90, p > .05 && p < .85 ? 1 : 0)}<path d="M290 440 V140 q0 -30 30 -30 h160 q30 0 30 30 V440" fill="#d0ebff" fill-opacity=".25" stroke="#4a8cb8" stroke-width="7"/><path d="M304 190 h40 v110 h-40Z" fill="${col}" stroke="#343a40" stroke-width="4"/>${chip(160, 250, '염화 코발트', 28)}${chip(160, 290, '종이', 28)}${q > .4 ? Array.from({ length: Math.round(q * 16) }, (_, i) => `<circle cx="${f(380 + rnd(i, 110))}" cy="${f(130 + rnd(i + 5, 110))}" r="${f(3 + rnd(i + 2, 5))}" fill="#a5d8ff" stroke="#1971c2" stroke-width="2"/>`).join('') : ''}${chip(400, 56, '촛불에 병을 씌우면', 36)}${end ? good('푸른 종이가 붉게 → 물이 생겼어요', 30, 400, 490) : ''}`, '촛불이 탄 병 속 푸른 염화 코발트 종이');
    }
    const milk = seg(p, .45, .8), shake = p > .2 && p < .8 ? Math.sin(p * 60) * 6 : 0;
    return svg(`${bg('#e7f5ff')}${desk(440)}<g transform="translate(${f(shake)} 0)">${liquid(400, 420, 200, 120, milk > 0 ? `rgb(${Math.round(lerp(208, 241, milk))},${Math.round(lerp(235, 243, milk))},${Math.round(lerp(255, 245, milk))})` : '#d0ebff', milk > 0 ? .9 + milk * .1 : .7)}${milk > .2 ? Array.from({ length: Math.round(milk * 60) }, (_, i) => `<circle cx="${f(312 + rnd(i, 176))}" cy="${f(310 + rnd(i + 3, 100))}" r="${f(3 + rnd(i + 1, 4))}" fill="#fff" stroke="#ced4da" stroke-width="1.5"/>`).join('') : ''}${glass(400, 420, 200, 280)}<path d="M290 128 h220 v22 h-220Z" fill="#adb5bd" stroke="#495057" stroke-width="5"/></g>${chip(400, 56, '초가 꺼진 병에 석회수를 넣고 흔들기', 32)}${end ? good('석회수가 뿌옇게 → 이산화 탄소가 생겼어요', 28, 400, 490) : ''}`, '초가 탄 병 속에서 석회수 흔들기');
  }
  room({
    id: 's6225',
    hookArt: () => svg(`${bg('#343a40')}${desk(440)}${candle(400, 440, 60, 1)}${chip(400, 90, '타서 없어진 초는 어디로 갔을까?', 36)}`, '짧아진 촛불'),
    hook: ['초가 타면 점점 <em>짧아져요</em>. 정말 그냥 사라진 걸까요?', '타고 난 자리에 남은 것을 확인해요.'],
    first: { q: '물질이 타면?', opts: ['아무것도 남기지 않고 사라져요', '눈에 안 보이는 새 물질이 생겨요', '모두 재만 돼요'] },
    trials: {
      head: '병 속에서 <em>두 가지</em>를 확인해요.',
      cases: [
        { k: 'water', btn: '🟦 코발트 종이', q: '병 안의 푸른 <em>염화 코발트 종이</em>는?', picks: ['붉게 변해요', '그대로예요'], whys: ['물이 생길 것 같아서', '종이는 타지 않으니까'], go: '🕯️ 덮고 지켜보기', ms: 6500, play: p => product('water', p), name: '코발트 종이', what: '붉게 → 물', note: '' },
        { k: 'co2', btn: '🥛 석회수', q: '초가 탄 병에 <em>석회수</em>를 넣고 흔들면?', picks: ['뿌옇게 흐려져요', '맑은 그대로예요'], whys: ['보이지 않는 기체가 생겼을 것 같아서', '물과 비슷해서'], go: '🫨 흔들기', ms: 6500, play: p => product('co2', p), name: '석회수', what: '뿌옇게 → 이산화 탄소', note: '' },
      ],
      after: '초가 산소와 반응해 타면 물과 이산화 탄소가 생겨요. 푸른 염화 코발트 종이는 물을 만나면 붉게 변하고, 석회수는 이산화 탄소를 만나면 뿌옇게 흐려져요.',
    },
    concept: {
      cards: ['연소하면 <em>새로운 물질</em>이 생겨요.', '양초가 타면 <em>물</em>이 생겨요.', '양초가 타면 <em>이산화 탄소</em>가 생겨요.', '<em>확인법</em>: 코발트 종이(물), 석회수(이산화 탄소)'],
      art: [() => product('water', 1), () => product('water', 1), () => product('co2', 1), () => list('확인하는 방법', ['푸른 코발트 종이 → 붉게: 물', '석회수 → 뿌옇게: 이산화 탄소'])],
    },
    myth: { say: ['“타서 줄어든 초는', '아주 없어진 거야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '병 속에서 무엇을 확인했나요?', why: '맞아요! <em>물과 이산화 탄소</em>로 바뀌었어요.' },
    prac: [
      { q: '<em>석회수</em>로 확인하는 것은?', opts: ['이산화 탄소', '물', '산소'], hint: '뿌옇게 흐려졌어요.', why: '맞아요!', art: s => product('co2', s ? 1 : 0) },
      { q: '푸른 염화 코발트 종이가 <em>붉게</em> 변하면?', opts: ['물이 있어요', '이산화 탄소가 있어요', '불이 났어요'], hint: '병 안에 맺힌 것은?', why: '맞아요!', art: s => product('water', s ? 1 : 0) },
      { q: '양초가 연소할 때 <em>생기는 것</em>끼리 짝지은 것은?', opts: ['물, 이산화 탄소', '산소, 소금', '얼음, 산소'], hint: '두 실험의 결과예요.', why: '맞아요!' },
    ],
    names: ['석회수', '코발트 종이', '생기는 것'],
    explain: { q: '타고 난 뒤 <em>무엇이 생기고 어떻게 확인</em>했는지 말해 봐요.', wonders: ['숯이 타면?', '우리 숨에도 이산화 탄소가?', '재는 무엇일까?'] },
    done: '연소 뒤에 생기는 것을 알았어요!',
    talk: ['겨울에 창문에 맺히는 물방울 이야기를 해 볼까?', '“연기와 이산화 탄소는 같을까?”'],
    limits: ['이산화 탄소는 눈에 보이지 않아요. 보이는 연기와는 달라요.', '그을음 같은 다른 것이 생길 수도 있어요.'],
  });

  /* ---------- s6226 이산화 탄소와 생태계 ---------- */
  function harm(k, p) {
    const q = ease(seg(p, .15, .8)), end = p >= .85;
    let body, title, res, sky = '#e7f5ff';
    if (k === 'ice') { title = '기후 변화: 극지방의 얼음'; res = '빙하가 줄어 살 곳이 좁아져요'; const w = 1 - q * .55; body = `<path d="M0 330 q100 -16 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#4dabf7"/><g transform="translate(400 340) scale(${f(w)} ${f(w)})" ${RJ}><path d="M-260 0 L-190 -130 L-100 -90 L-30 -190 L70 -110 L150 -150 L260 0Z" fill="#f8f9fa" stroke="#74c0fc" stroke-width="8"/><path d="M-30 -190 L-6 -80 L-60 -20 M150 -150 L120 -60" fill="none" stroke="#a5d8ff" stroke-width="7"/></g>`; }
    else if (k === 'fire') { title = '기후 변화: 큰 산불'; res = '덥고 건조해져 큰 산불이 잦아져요'; sky = q > .5 ? '#ffd8a8' : '#e7f5ff'; body = `<path d="M0 420 q200 -40 400 0 t400 0 V500 H0Z" fill="#a9825c"/>${[110, 220, 330, 450, 570, 690].map((x, i) => `<g ${RJ}><path d="M${x - 8} 420 v-40 h16 v40Z" fill="#6b4a2e"/><path d="M${x - 50} 388 L${x} 280 L${x + 50} 388Z" fill="${q > i / 6 ? '#495057' : '#2f9e44'}" stroke="#1b5e2a" stroke-width="4"/>${q > i / 6 && !(end && i < 2) ? blaze(x, 330, p + i, 1.7) : ''}</g>`).join('')}`; }
    else { title = '해양 산성화: 바닷속'; res = '조개껍데기와 산호가 약해져요'; const sick = p > .6; body = `<path d="M0 150 q100 -20 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#74c0fc"/><path d="M0 440 q200 -30 400 0 t400 0 V500 H0Z" fill="#eccb7a"/>${p > .05 && !end ? Array.from({ length: 16 }, (_, i) => arrow(70 + i * 44, 130 + ((rnd(i, 80) + p * 260) % 80), 70 + i * 44, 160 + ((rnd(i, 80) + p * 260) % 80), '#868e96', 5)).join('') : ''}${[170, 620].map(x => `<g transform="translate(${x} 450)" fill="none" stroke="${sick ? '#dee2e6' : '#ff6b6b'}" stroke-width="13" ${RJ}><path d="M0 0 v-80 M0 -40 q-36 -4 -40 -52 M0 -52 q36 -2 40 -54"/></g>`).join('')}<g transform="translate(400 420)" ${RJ}><path d="M-60 0 q6 -66 60 -66 t60 66 q-60 26 -120 0Z" fill="#fcc2d7" stroke="#a61e4d" stroke-width="5"/><path d="M0 8 V-64 M0 8 L-34 -54 M0 8 L34 -54" stroke="#a61e4d" stroke-width="4"/>${sick ? '<path d="M-20 -56 l10 16 -12 12 M26 -40 l-10 12 10 10" fill="none" stroke="#495057" stroke-width="5"/>' : ''}</g>`; }
    return svg(`${bg(sky)}${body}${p > 0 ? chip(110, 110, 'CO₂ ↑', 40, '#495057') : ''}${chip(420, 52, title, 34)}${end ? good(res, 30, 400, 490) : ''}`, title);
  }
  room({
    id: 's6226',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 420 H800 V500 H0Z" fill="#868e96"/><g ${RJ}><path d="M120 420 V280 h90 v40 l80 -40 v140Z M150 280 V200 h36 v80" fill="#ced4da" stroke="#495057" stroke-width="6"/><path d="M470 400 q0 -50 40 -54 l30 -40 h90 l34 40 q40 4 40 54Z" fill="#4dabf7" stroke="#1864ab" stroke-width="6"/><circle cx="520" cy="402" r="24" fill="#343a40"/><circle cx="660" cy="402" r="24" fill="#343a40"/></g>${chip(400, 90, '타면서 생긴 이산화 탄소가 쌓이면?', 34)}`, '공장과 자동차'),
    hook: ['자동차, 공장, 난방… 우리는 날마다 무언가를 <em>태워요</em>. 이산화 탄소가 많아지면 지구는 어떻게 될까요?', '생태계에 생기는 일을 알아봐요.'],
    first: { q: '이산화 탄소가 <em>지나치게 늘면</em>?', opts: ['생태계에 피해가 생길 수 있어요', '좋은 일만 생겨요', '아무 일도 없어요'] },
    trials: {
      head: '이산화 탄소가 늘 때 생기는 <em>세 가지</em> 일이에요.', cols: 'c3',
      cases: [
        { k: 'ice', btn: '🧊 빙하', q: '지구가 <em>더워지면</em> 극지방의 얼음은?', picks: ['줄어들어요', '늘어나요'], whys: ['따뜻하면 녹아서', '눈이 더 올 것 같아서'], go: '🌡️ 지켜보기', ms: 6000, play: p => harm('ice', p), name: '빙하', what: '줄어듦', note: '기후 변화' },
        { k: 'fire', btn: '🔥 산불', q: '덥고 건조한 날이 늘면 <em>산불</em>은?', picks: ['커지고 잦아져요', '거의 사라져요'], whys: ['마른 나무가 잘 타서', '비가 올 것 같아서'], go: '☀️ 지켜보기', ms: 6000, play: p => harm('fire', p), name: '산불', what: '큰 산불 증가', note: '발화점과도 관계' },
        { k: 'sea', btn: '🐚 바다', q: '이산화 탄소가 <em>바다</em>에 많이 녹으면?', picks: ['바다가 산성화돼 조개·산호가 힘들어요', '바다 생물이 더 잘 자라요'], whys: ['산성은 껍데기를 약하게 해서', '바다는 넓어서'], go: '🌊 지켜보기', ms: 6000, play: p => harm('sea', p), name: '해양 산성화', what: '조개·산호 피해', note: '6-1에서 배운 산성' },
      ],
      after: '연소할 때 생기는 이산화 탄소가 늘어나면 기후가 변해 빙하가 줄고 큰 산불이 늘며, 바다가 산성화돼 조개와 산호가 살기 어려워져요.',
    },
    concept: {
      cards: ['연소하면 <em>이산화 탄소</em>가 생겨요.', '늘어나면 <em>기후 변화</em>가 일어나요.', '바다에 녹으면 <em>해양 산성화</em>', '피해는 <em>생태계 전체</em>로 이어져요.'],
      art: [() => harm('ice', 1), () => harm('fire', 1), () => harm('sea', 1), () => list('이어지는 피해', ['살 곳이 사라져요', '먹이가 줄어요', '사람의 생활도 영향받아요'])],
    },
    myth: { say: ['“이산화 탄소는 안 보이니까', '아무 영향이 없어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '세 장면을 떠올려요.', why: '맞아요! 안 보여도 <em>기후와 바다</em>를 바꿔요.' },
    prac: [
      { q: '이산화 탄소 증가와 관계있는 것은?', opts: ['기후 변화와 해양 산성화', '낮과 밤의 변화', '그림자의 길이'], hint: '세 장면을 떠올려요.', why: '맞아요!' },
      { q: '<em>해양 산성화</em>로 피해를 입는 것은?', opts: ['조개와 산호', '자동차', '가로등'], hint: '껍데기가 있어요.', why: '맞아요!', art: s => harm('sea', s ? 1 : 0) },
      { q: '빙하가 줄어드는 일은 <em>무엇</em>과 관계있을까?', opts: ['기후 변화', '달의 모양', '지진'], hint: '지구가 더워져요.', why: '맞아요!', art: s => harm('ice', s ? 1 : 0) },
    ],
    names: ['관계있는 것', '산성화 피해', '빙하'],
    explain: { q: '이산화 탄소가 늘면 <em>생태계에 어떤 일</em>이 생기는지 말해 봐요.', wonders: ['나무는 이산화 탄소를 어떻게 할까?', '100년 뒤의 바다는?', '북극곰은?'] },
    done: '이산화 탄소와 생태계를 연결했어요!',
    talk: ['뉴스에서 날씨와 바다 소식을 함께 찾아 볼까?', '“우리 동네에서 달라진 것은?”'],
    limits: ['산불과 빙하에는 여러 원인이 함께 작용해요. 기후 변화는 그것을 더 심하게 만들 수 있어요.'],
  });

  /* ---------- s6227 이산화 탄소 줄이기 ---------- */
  function cut(k, p) {
    const on = p > .25, end = p >= .8;
    const M = {
      make: ['물건 만들 때', '아껴 쓰고 다시 쓰기', `<g ${RJ}><path d="M230 420 V300 h90 v40 l80 -40 v120Z M260 300 V230 h34 v70" fill="#ced4da" stroke="#495057" stroke-width="6"/>${[0, 1, 2].map(i => `<circle cx="${277 + i * 26}" cy="${200 - i * 22}" r="${18 + i * 5}" fill="#868e96" opacity="${on ? .2 : .65}"/>`).join('')}<path d="M520 420 l-14 -130 h110 l-14 130Z" fill="#fff9db" stroke="#a9813c" stroke-width="6"/><path d="M530 290 q-6 -60 31 -60 t31 60" fill="none" stroke="#a9813c" stroke-width="8"/></g>`],
      move: ['이동할 때', '걷기, 자전거, 대중교통', on ? `<g ${RJ}><path d="M140 400 V260 q0 -20 20 -20 h300 q30 0 30 30 v130Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="7"/>${[0, 1, 2, 3].map(i => `<path d="M${166 + i * 76} 262 h60 v56 h-60Z" fill="#e7f5ff" stroke="#2b8a3e" stroke-width="4"/>`).join('')}<circle cx="210" cy="402" r="30" fill="#343a40"/><circle cx="420" cy="402" r="30" fill="#343a40"/><g fill="none" stroke="#1d3b57" stroke-width="9"><circle cx="580" cy="385" r="38"/><circle cx="690" cy="385" r="38"/><path d="M580 385 L620 320 H670 L690 385 M620 320 L640 385 H580 M660 300 h24"/></g></g>` : `<g ${RJ}><path d="M250 390 q0 -50 40 -54 l30 -40 h130 l40 40 q40 4 40 54Z" fill="#4dabf7" stroke="#1864ab" stroke-width="7"/><circle cx="310" cy="394" r="30" fill="#343a40"/><circle cx="470" cy="394" r="30" fill="#343a40"/><circle cx="210" cy="370" r="22" fill="#868e96" opacity=".6"/><circle cx="170" cy="350" r="30" fill="#868e96" opacity=".5"/></g>`],
      heat: ['난방할 때', '실내 온도 낮추고 옷 입기', `<g ${RJ}><path d="M230 420 V180 h340 v240Z" fill="#fff4e6" stroke="#8a5a33" stroke-width="7"/><path d="M270 400 v-130 h200 v130Z M304 270 v130 M338 270 v130 M372 270 v130 M406 270 v130 M440 270 v130" fill="#f1f3f5" stroke="#868e96" stroke-width="7"/></g>${chip(400, 232, on ? '20℃' : '26℃', 48, on ? '#047857' : '#c92a2a')}`],
      trash: ['쓰레기를 태울 때', '일회용품 줄이고 분리배출', `<g ${RJ}>${[['#4dabf7', '플라스틱'], ['#fab005', '캔'], ['#69db7c', '종이']].map(([c, t], i) => `<path d="M${200 + i * 150} 420 l-10 -130 h120 l-10 130Z" fill="${on ? c : '#adb5bd'}" stroke="#495057" stroke-width="6"/><path d="M${182 + i * 150} 290 h136 v-18 h-136Z" fill="#dee2e6" stroke="#495057" stroke-width="5"/>${on ? `<text x="${250 + i * 150}" y="366" font-size="28" text-anchor="middle" fill="#fff" stroke="#1d3b57" stroke-width="5" paint-order="stroke">${t}</text>` : ''}`).join('')}</g>`],
      power: ['전기를 쓸 때', '끄고, 플러그 뽑기', `<g ${RJ}><circle cx="300" cy="270" r="66" fill="${on ? '#f1f3f5' : '#ffe066'}" stroke="#495057" stroke-width="7"/><path d="M276 334 h48 v30 h-48Z" fill="#adb5bd" stroke="#495057" stroke-width="5"/><path d="M480 220 h110 v150 h-110Z" fill="#f8f9fa" stroke="#495057" stroke-width="6"/><circle cx="515" cy="295" r="9" fill="#343a40"/><circle cx="555" cy="295" r="9" fill="#343a40"/><path d="${on ? 'M640 380 h40 v40' : 'M590 295 h40 q30 0 30 30 v95'}" fill="none" stroke="#343a40" stroke-width="10"/><path d="${on ? 'M640 364 h-30 v32 h30Z M610 372 h-20 M610 388 h-20' : 'M592 280 h24 v30 h-24Z'}" fill="#495057" stroke="#212529" stroke-width="5"/></g>`],
    }[k];
    return svg(`${bg('#ebfbee')}${desk(430)}${M[2]}${chip(400, 56, M[0], 38)}${end ? chip(400, 120, M[1], 36, '#047857') : ''}${end ? good('이산화 탄소를 덜 내요', 30, 400, 484) : ''}`, M[0] + ' 이산화 탄소 줄이기');
  }
  const cc = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['덜 태우게 될 것 같아서', '편리할 것 같아서'], go: '🌱 바꾸기', ms: 4500, play: p => cut(k, p), name, what, note: '' });
  room({
    id: 's6227',
    hookArt: () => svg(`${bg('#ebfbee')}<circle cx="400" cy="280" r="170" fill="#74c0fc" stroke="#1864ab" stroke-width="7"/><path d="M290 190 q60 -40 96 6 t70 50 q-12 60 -70 46 t-96 -102Z M330 390 q50 -16 70 30 q-50 30 -70 -30Z" fill="#51cf66"/>${chip(400, 70, '내가 줄일 수 있는 것은?', 40)}`, '지구'),
    hook: ['지구를 위해 <em>내가 할 수 있는 일</em>은 무엇일까요?', '다섯 가지 생활 장면에서 방법을 골라요.'],
    first: { q: '이산화 탄소를 <em>줄이려면</em>?', opts: ['덜 태우고 아껴 써요', '더 많이 태워요', '할 수 있는 게 없어요'] },
    trials: {
      head: '생활 속 <em>다섯 장면</em>을 바꿔 봐요.',
      cases: [
        cc('make', '🛍️ 물건', '물건을 <em>만들 때</em> 나오는 것을 줄이려면?', '아껴 쓰고 다시 써요', '한 번 쓰고 새로 사요', '물건', '아끼고 다시 쓰기'),
        cc('move', '🚌 이동', '가까운 곳에 갈 때는?', '걷거나 자전거·버스를 타요', '언제나 자동차를 타요', '이동', '걷기·대중교통'),
        cc('heat', '🌡️ 난방', '겨울 <em>난방</em>은?', '온도를 낮추고 옷을 더 입어요', '온도를 아주 높여요', '난방', '실내 온도 낮추기'),
        cc('trash', '🗑️ 쓰레기', '쓰레기를 <em>덜 태우려면</em>?', '일회용품을 줄이고 분리배출해요', '모두 섞어 버려요', '쓰레기', '분리배출'),
        cc('power', '💡 전기', '안 쓰는 <em>전기</em>는?', '끄고 플러그를 뽑아요', '켜 둔 채로 나가요', '전기', '끄고 뽑기'),
      ],
      after: '물건 아껴 쓰기와 재활용, 걷기와 대중교통, 실내 온도 낮추기, 일회용품 줄이기와 분리배출, 전등 끄고 플러그 뽑기로 이산화 탄소를 줄일 수 있어요.',
    },
    concept: {
      cards: ['<em>물건</em>: 아껴 쓰고 재활용', '<em>이동</em>: 걷기, 자전거, 대중교통', '<em>난방·전기</em>: 온도 낮추기, 끄기', '<em>알리기</em>: 카드 뉴스로 함께 실천'],
      art: [() => cut('make', 1), () => cut('move', 1), () => cut('heat', 1), () => list('카드 뉴스 만들기', ['① 문제: 무슨 일이?', '② 까닭: 왜?', '③ 실천: 내가 할 일'])],
    },
    myth: { say: ['“나 한 사람이 해 봐야', '아무 소용 없어.”'], q: '친구의 말은 어떨까요?', right: false, hint: '많은 사람이 함께하면?', why: '맞아요! <em>작은 실천</em>이 모이면 커져요.' },
    prac: [
      { q: '이산화 탄소를 <em>줄이는</em> 행동은?', opts: ['안 쓰는 전등 끄기', '자동차 시동 켜 두기', '일회용 컵 여러 개 쓰기'], hint: '덜 태우게 되는 것은?', why: '맞아요!' },
      { q: '<em>교통</em>에서 줄이는 방법은?', opts: ['대중교통 이용하기', '혼자 자동차 타기', '빈 차 달리기'], hint: '함께 타면?', why: '맞아요!', art: s => cut('move', s ? 1 : 0) },
      { q: '쓰레기를 <em>태우는 양</em>을 줄이려면?', opts: ['분리배출하고 다시 쓰기', '모두 한 봉지에 버리기', '더 많이 사기'], hint: '다시 쓰면 태울 것이 줄어요.', why: '맞아요!', art: s => cut('trash', s ? 1 : 0) },
    ],
    names: ['줄이는 행동', '교통', '쓰레기'],
    explain: { q: '이번 주에 <em>내가 실천할 것 하나</em>와 까닭을 말해 봐요.', wonders: ['나무 심기는 얼마나 도움 될까?', '우리 학교에서는?', '친구에게 어떻게 알릴까?'] },
    done: '실천할 일을 정했어요!',
    talk: ['이번 주 실천 약속을 냉장고에 붙여 볼까?', '“가장 쉬운 것과 어려운 것은?”'],
    limits: ['전기도 만들 때 연료를 태우는 경우가 있어 아끼면 이산화 탄소가 줄어요.'],
  });
})();
