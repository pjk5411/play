/* =========================================================
   과학 탑 6학년 1학기 「물체의 운동」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 6-1 지도서(2022 개정) 2단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6121 운동 (2) · s6122 운동 나타내기 (3) · s6123 같은 시간 비교 (4~5) · s6124 속력 구하기 (6) · s6125 속력으로 비교 (7) · s6126 교통안전 (8~11)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow } = window.SKIT;

  const ground = (y = 420, col = '#94d82d') => `<path d="M0 ${y} q200 -20 400 0 t400 0 V500 H0Z" fill="${col}"/>`;
  const wheel = (x, y, r, a = 0) => `<g transform="rotate(${f(a)} ${f(x)} ${f(y)})"><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#343a40" stroke="#111" stroke-width="3"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .45)}" fill="#ced4da"/><path d="M${f(x - r * .45)} ${f(y)} H${f(x + r * .45)} M${f(x)} ${f(y - r * .45)} V${f(y + r * .45)}" stroke="#868e96" stroke-width="3"/></g>`;
  const car = (x, y, s = 1, col = '#f03e3e', a = 0) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-70 -18 q0 -18 20 -20 l18 -26 q4 -6 14 -6 h38 q10 0 18 8 l22 24 q18 2 18 22 v14 q0 6 -8 6 h-132 q-8 0 -8 -6Z" fill="${col}" stroke="#495057" stroke-width="5"/><path d="M-24 -38 l13 -20 h17 v20Z M16 -38 v-20 h12 l20 20Z" fill="#d0ebff" stroke="#495057" stroke-width="3"/>${wheel(-42, 2, 17, a)}${wheel(40, 2, 17, a)}</g>`;
  const dog = (x, y, run = 0) => { const k = Math.sin(run) * 10; return `<g transform="translate(${f(x)} ${f(y)})" ${RJ}><path d="M-44 -34 q-22 -14 -18 -36 q10 16 22 20 C-20 -62 16 -58 30 -46 q4 -26 24 -30 q22 -2 26 14 q14 4 12 12 q-6 8 -20 8 q-4 18 -22 24 l4 ${f(14)} q${f(4 + k)} 8 ${f(10 + k)} 14 h-14 q-8 -8 -12 -20 q-24 6 -44 0 l${f(-6 - k)} 20 h-13 q4 -10 ${f(8)} -26 q-6 -10 -5 -24Z" fill="#e8a866" stroke="#8a5a33" stroke-width="4"/><path d="M50 -76 q-12 6 -12 28 q14 0 18 -20Z" fill="#8a5a33"/><circle cx="66" cy="-62" r="4" fill="#212529"/><circle cx="90" cy="-52" r="5" fill="#212529"/></g>`; };
  const tree = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-10 0 C-6 -36 -8 -60 0 -96 C8 -60 6 -36 12 0Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="4"/><path d="M-54 -96 C-80 -130 -36 -174 0 -156 C36 -186 90 -140 58 -104 C76 -74 18 -66 0 -84 C-26 -62 -78 -72 -54 -96Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5"/></g>`;
  const signal = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-6 0 V-110 h12 V0Z" fill="#868e96"/><rect x="-28" y="-196" width="56" height="92" rx="12" fill="#343a40"/><circle cy="-174" r="14" fill="#ff6b6b"/><circle cy="-132" r="14" fill="#2b8a3e"/></g>`;
  const timer = (x, y, t) => `${chip(x, y, t, 40, '#1864ab')}`;

  /* ---------- s6121 운동 ---------- */
  function moved(k, p) {
    const q = seg(p, .1, .85), sec = Math.round(q * 5), end = p >= .9;
    const cx = k === 'car' ? lerp(170, 640, q) : 170, dx = k === 'dog' ? lerp(300, 560, q) : 300;
    const flags = [[170, '처음 차'], [300, '처음 개']];
    const moving = k === 'car' || k === 'dog';
    return svg(`${bg()}${ground(430)}${tree(470, 414)}${signal(720, 420)}<path d="M40 444 H760" stroke="#495057" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${60 + i * 100} 434 v20" stroke="#495057" stroke-width="5"/>`).join('')}${car(cx, 404, .9, '#f03e3e', (cx - 170) * 2)}${dog(dx, 330, k === 'dog' ? p * 60 : 0)}<path d="M240 334 H380" stroke="#8a6116" stroke-width="0"/>${timer(400, 66, `${p > 0 ? sec : 0}초`)}${end ? good(moving ? '위치가 변했어요 → 운동했어요' : '위치가 그대로 → 운동하지 않았어요', 34, 400, 134) : ''}`, '시간이 지나며 거리의 물체를 관찰하기');
  }
  const mc = (k, btn, q, moves, whys, name) => ({ k, btn, q, picks: moves ? ['운동했어요', '운동하지 않았어요'] : ['운동하지 않았어요', '운동했어요'], whys, go: '⏱️ 5초 보기', ms: 5500, play: p => moved(k, p), name, what: moves ? '운동함' : '운동 안 함', note: moves ? '위치가 변했어요' : '위치가 그대로예요' });
  room({
    id: 's6121',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${car(250, 394, 1.1)}${tree(560, 404)}${chip(400, 90, '사진 한 장으로 알 수 있을까?', 38)}`, '자동차와 나무가 있는 사진 한 장'),
    hook: ['사진 속 자동차는 <em>달리는 중</em>일까요, <em>서 있는</em> 걸까요?', '움직였는지는 무엇을 보고 알 수 있을까요?'],
    first: { q: '물체가 <em>운동했다</em>는 것을 어떻게 알까?', opts: ['바퀴가 있으면 운동해요', '시간이 지나며 위치가 변했는지 봐요', '색을 보면 알아요'] },
    trials: {
      head: '<em>5초</em> 동안 지켜보며 위치를 견줘요.',
      cases: [
        mc('car', '🚗 자동차', '<em>자동차</em>는 5초 동안 운동할까?', true, ['앞으로 갈 것 같아서', '지금 서 있으니까'], '자동차'),
        mc('tree', '🌳 나무', '<em>나무</em>는 운동할까?', false, ['뿌리가 있어서', '바람이 불 수 있어서'], '나무'),
        mc('dog', '🐕 강아지', '<em>강아지</em>는 운동할까?', true, ['뛰어갈 것 같아서', '서 있는 것 같아서'], '강아지'),
        mc('sig', '🚦 신호등', '<em>신호등</em>은 불빛이 있으니 운동할까?', false, ['자리를 옮기지 않아서', '불이 켜져 있어서'], '신호등'),
      ],
      after: '시간이 지남에 따라 물체의 위치가 변할 때 물체가 운동한다고 해요. 자동차와 강아지는 운동했고, 나무와 신호등은 위치가 그대로라 운동하지 않았어요.',
    },
    concept: {
      cards: ['<em>운동</em>: 시간이 지남에 따라 위치가 변하는 것', '<em>위치</em>가 그대로면 운동하지 않은 거예요.', '<em>처음 위치</em>와 나중 위치를 견줘요.', '사진 한 장보다 <em>시간을 두고</em> 봐야 해요.'],
      art: [() => moved('car', 1), () => moved('tree', 1), () => moved('dog', 1), () => list('운동 확인하기', ['① 처음 위치를 기억해요', '② 시간이 지나요', '③ 위치가 달라졌나 봐요'])],
    },
    myth: { say: ['“바퀴가 있는 것은', '모두 운동하고 있어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '주차장의 차는 어떨까요?', why: '맞아요! <em>위치가 변해야</em> 운동이에요.' },
    prac: [
      { q: '다음 중 <em>운동한</em> 것은?', opts: ['1분 동안 운동장을 가로지른 공', '1시간 동안 책상에 놓인 책', '하루 종일 서 있는 가로등'], hint: '위치가 달라진 것은?', why: '맞아요!' },
      { q: '<em>운동</em>의 뜻으로 옳은 것은?', opts: ['시간이 지남에 따라 위치가 변함', '모양이 변함', '색이 변함'], hint: '무엇과 무엇을 견줬나요?', why: '맞아요!' },
      { q: '5초 뒤에도 신호등이 <em>같은 자리</em>에 있다면?', opts: ['운동하지 않았어요', '빠르게 운동했어요', '알 수 없어요'], hint: '위치가 변했나요?', why: '맞아요!', art: s => moved('sig', s ? 1 : 0) },
    ],
    names: ['운동한 것', '운동의 뜻', '신호등'],
    explain: { q: '지금 주변에서 <em>운동하는 것</em>과 운동하지 않는 것을 하나씩 말하고 까닭을 말해 봐요.', wonders: ['지구는 운동할까?', '달리는 차 안의 나는?', '시계 바늘은?'] },
    done: '운동이 무엇인지 알았어요!',
    talk: ['창밖에서 운동하는 것을 함께 찾아 볼까?', '“어떻게 움직인 줄 알았니?”'],
    limits: ['운동은 무엇을 기준으로 보느냐에 따라 달라질 수 있어요. 여기서는 땅을 기준으로 해요.'],
  });

  /* ---------- s6122 운동 나타내기 ---------- */
  const compass = (x, y) => `<g transform="translate(${x} ${y})"><circle r="44" fill="#fff" stroke="#495057" stroke-width="4"/><path d="M0 -32 L9 0 L-9 0Z" fill="#e03131"/><path d="M0 32 L9 0 L-9 0Z" fill="#adb5bd"/></g>${chip(x, y - 62, '북', 28, '#e03131')}${chip(x + 66, y + 10, '동', 28)}`;
  const grid = () => `${Array.from({ length: 12 }, (_, i) => `<path d="M${60 + i * 56} 150 V430" stroke="#ced4da" stroke-width="3"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M60 ${150 + i * 56} H676" stroke="#ced4da" stroke-width="3"/>`).join('')}`;
  function move(k, p) {
    const q = seg(p, .15, .8), end = p >= .85;
    const D = { dog: { from: [116, 374], dx: 4, dy: 0, t: 5, say: '5초 동안 동쪽으로 4m' }, car: { from: [60, 318], dx: 10, dy: 0, t: 2, say: '2초 동안 동쪽으로 10m' }, cat: { from: [396, 374], dx: 0, dy: 3, t: 3, say: '3초 동안 북쪽으로 3m' } }[k];
    const [x0, y0] = D.from, x = x0 + D.dx * 56 * q, y = y0 - D.dy * 56 * q;
    const who = k === 'dog' ? `<g transform="translate(${f(x)} ${f(y)}) scale(.62)">${dog(0, 20, p * 60)}</g>` : k === 'car' ? car(x + 10, y - 8, .55, '#1c7ed6', q * 900) : `<g transform="translate(${f(x)} ${f(y)})" ${RJ}><path d="M-20 22 C-28 4 -22 -16 -12 -20 L-18 -40 L-4 -28 h8 L18 -40 L12 -20 C22 -16 28 4 20 22Z" fill="#868e96" stroke="#343a40" stroke-width="4"/><path d="M-8 -12 h2 M7 -12 h2" stroke="#ffe066" stroke-width="6"/><path d="M18 18 q22 4 18 -22" fill="none" stroke="#343a40" stroke-width="6"/></g>`;
    return svg(`${bg('#f8f9fa')}${grid()}${compass(716, 250)}<circle cx="${x0}" cy="${y0}" r="11" fill="#e8590c"/>${p > .2 ? arrow(x0, y0, x, y, '#e8590c', 9) : ''}${who}${chip(180, 62, `${p > 0 ? Math.round(q * D.t) : 0}초`, 40, '#1864ab')}${chip(500, 62, '모눈 1칸 = 1m', 30)}${end ? good(D.say, 36, 400, 474) : ''}`, '모눈 위에서 이동하는 모습');
  }
  room({
    id: 's6122',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${dog(400, 390)}${chip(400, 100, '“강아지가 저기로 갔어!”', 40)}${chip(400, 170, '저기가 어디일까?', 32)}`, '강아지와 말풍선'),
    hook: ['“강아지가 <em>저기로</em> 갔어!” 이 말만 듣고 강아지를 찾을 수 있을까요?', '누구나 알 수 있게 말하려면 무엇이 필요할까요?'],
    first: { q: '물체의 운동을 정확히 나타내려면 <em>무엇</em>을 말해야 할까?', opts: ['색과 크기', '걸린 시간과 방향·거리', '이름만'] },
    trials: {
      head: '모눈 지도에서 <em>시간, 방향, 거리</em>를 읽어요.', cols: 'c3',
      cases: [
        { k: 'dog', btn: '🐕 강아지', q: '강아지의 운동을 바르게 나타낸 것은?', picks: ['5초 동안 동쪽으로 4m', '동쪽으로 갔어요'], whys: ['시간, 방향, 거리가 다 있어서', '짧게 말하면 돼서'], go: '▶️ 출발', ms: 6000, play: p => move('dog', p), name: '강아지', what: '5초, 동쪽, 4m', note: '모눈 4칸' },
        { k: 'car', btn: '🚙 자동차', q: '파란 차는 어느 쪽으로, 얼마나 갈까? <em>말해야 할 것</em>은?', picks: ['2초 동안 동쪽으로 10m', '10m'], whys: ['세 가지를 모두 말해야 해서', '거리만 알면 돼서'], go: '▶️ 출발', ms: 4500, play: p => move('car', p), name: '자동차', what: '2초, 동쪽, 10m', note: '모눈 10칸' },
        { k: 'cat', btn: '🐈 고양이', q: '고양이처럼 <em>위쪽(북)</em>으로 가면?', picks: ['북쪽으로 3m라고 해요', '동쪽으로 3m라고 해요'], whys: ['나침반의 북이 위라서', '오른쪽이 아니라도 동쪽이라서'], go: '▶️ 출발', ms: 5000, play: p => move('cat', p), name: '고양이', what: '3초, 북쪽, 3m', note: '모눈 3칸' },
      ],
      after: '물체의 운동은 이동하는 데 걸린 시간과 위치의 변화(처음 위치에서 어느 방향으로 얼마나)로 나타내요. 그러면 듣는 사람이 정확히 알 수 있어요.',
    },
    concept: {
      cards: ['<em>걸린 시간</em>을 말해요.', '<em>방향</em>(동·서·남·북)을 말해요.', '<em>이동 거리</em>를 말해요.', '예: 자전거가 <em>2초 동안 동쪽으로 10m</em>'],
      art: [() => move('dog', 1), () => move('cat', 1), () => move('car', 1), () => list('운동 나타내기', ['걸린 시간', '+ 처음 위치에서의 방향', '+ 이동한 거리'])],
    },
    myth: { say: ['“4m 갔어.', '이 말이면 충분해.”'], q: '친구의 말은 어떨까요?', right: false, hint: '어느 쪽으로, 몇 초 동안일까요?', why: '맞아요! <em>시간과 방향</em>도 필요해요.' },
    prac: [
      { q: '운동을 <em>가장 잘</em> 나타낸 것은?', opts: ['3초 동안 북쪽으로 3m 이동했다', '저쪽으로 조금 갔다', '빨리 움직였다'], hint: '세 가지가 모두 있는 것은?', why: '맞아요!' },
      { q: '강아지는 <em>몇 m</em> 이동했나요?', opts: ['4m', '5m', '10m'], hint: '모눈의 칸을 세어요.', why: '맞아요! <em>4칸</em>이에요.', art: s => move('dog', s ? 1 : 0) },
      { q: '파란 차가 이동한 <em>방향</em>은?', opts: ['동쪽', '서쪽', '남쪽'], hint: '나침반을 봐요.', why: '맞아요!', art: s => move('car', s ? 1 : 0) },
    ],
    names: ['바른 표현', '이동 거리', '방향'],
    explain: { q: '내 방에서 문까지 가는 운동을 <em>시간, 방향, 거리</em>로 말해 봐요.', wonders: ['구불구불 가면 거리는?', '제자리로 돌아오면?', '지도 앱은 어떻게 알까?'] },
    done: '운동을 정확히 말할 수 있어요!',
    talk: ['집 안에서 보물찾기를 방향과 거리로 설명해 볼까?', '“북쪽은 어느 쪽일까?”'],
    limits: ['여기서는 곧게 이동하는 경우만 다뤄요.'],
  });

  /* ---------- s6123 같은 시간 동안 비교 ---------- */
  const DIST = { a: 120, b: 200, c: 90 };
  const sailCar = (x, y, col, s = 1, a = 0) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-34 -18 h68 v18 h-68Z" fill="#e8b97a" stroke="#8a5a33" stroke-width="4"/><path d="M4 -18 V-96" stroke="#8a5a33" stroke-width="6"/><path d="M6 -94 q46 22 0 64Z" fill="${col}" stroke="#495057" stroke-width="4"/>${wheel(-22, 6, 13, a)}${wheel(22, 6, 13, a)}</g>`;
  function race(k, p) {
    const q = seg(p, .15, .8), end = p >= .85, d = DIST[k], col = { a: '#ff6b6b', b: '#339af0', c: '#fcc419' }[k], x = 80 + d * 3 * q;
    return svg(`${bg()}<path d="M40 340 H760 V376 H40Z" fill="#ffe8a1" stroke="#a9813c" stroke-width="5"/>${[0, 50, 100, 150, 200].map(m => `<path d="M${80 + m * 3} 340 v18" stroke="#8a6116" stroke-width="5"/><text x="${80 + m * 3}" y="410" font-size="26" text-anchor="middle" fill="#495057">${m}</text>`).join('')}<text x="730" y="410" font-size="26" text-anchor="middle" fill="#495057">cm</text><path d="M80 200 V340" stroke="#495057" stroke-width="4" stroke-dasharray="10 8"/>${sailCar(x, 320, col, 1.2, q * d * 8)}${p > .15 && !end ? [0, 1, 2].map(i => `<path d="M${f(x - 90 - i * 16)} ${250 + i * 22} q24 -10 46 0" fill="none" stroke="#74c0fc" stroke-width="7" ${RJ}/>`).join('') : ''}${chip(400, 64, `바람 자동차 ${k === 'a' ? '가' : k === 'b' ? '나' : '다'}`, 36)}${chip(400, 130, `${p > 0 ? Math.round(q * 3) : 0}초 동안`, 40, '#1864ab')}${end ? good(`3초 동안 ${d}cm 이동`, 36, 400, 470) : ''}`, '바람 자동차가 3초 동안 이동한 거리');
  }
  const board = () => svg(`${bg('#fff9db')}${chip(400, 60, '3초 동안 이동한 거리', 36)}${[['가', 120, '#ff6b6b'], ['나', 200, '#339af0'], ['다', 90, '#fcc419']].map(([n, d, c], i) => `${chip(100, 162 + i * 110, n, 40)}<path d="M150 ${124 + i * 110} h${d * 2.6} v56 h-${d * 2.6}Z" fill="${c}" stroke="#495057" stroke-width="4"/>${chip(150 + d * 2.6 + 66, 165 + i * 110, d + 'cm', 32)}`).join('')}${good('나 > 가 > 다 순서로 빨라요', 34, 400, 466)}`, '세 자동차가 이동한 거리 막대그래프');
  const dc = (k, q, ans, other, name) => ({ k, btn: `🚗 ${name} 자동차`, q, picks: [ans, other], whys: ['바람을 많이 받을 것 같아서', '가벼워 보여서'], go: '💨 바람 불기', ms: 6000, play: p => race(k, p), name: name + ' 자동차', what: DIST[k] + 'cm', note: '3초 동안' });
  room({
    id: 's6123',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 420 H800 V500 H0Z" fill="#d9b98d"/>${sailCar(200, 396, '#ff6b6b', 1.5)}${sailCar(400, 396, '#339af0', 1.5)}${sailCar(600, 396, '#fcc419', 1.5)}${chip(400, 100, '누가 가장 빠를까?', 42)}`, '돛을 단 장난감 자동차 세 대'),
    hook: ['바람 자동차 세 대 중 <em>누가 가장 빠를까요?</em> 겉모습만 보고 알 수 있을까요?', '빠르기를 견주는 공정한 방법을 찾아요.'],
    first: { q: '빠르기를 <em>공정하게</em> 견주려면?', opts: ['바람을 각자 마음대로 불어요', '같은 시간 동안 간 거리를 재요', '색이 진한 것을 골라요'] },
    trials: {
      head: '모두 <em>3초 동안</em> 같은 세기의 바람을 보내요.', cols: 'c3',
      cases: [
        dc('a', '<em>가</em> 자동차는 3초 동안 1m(100cm)를 넘을까?', '1m를 넘어요', '1m를 못 가요', '가'),
        dc('b', '<em>나</em> 자동차는 가보다 더 멀리 갈까?', '더 멀리 가요', '덜 가요', '나'),
        dc('c', '<em>다</em> 자동차는 1m를 넘을까?', '1m를 못 가요', '1m를 넘어요', '다'),
      ],
      after: '같은 시간 동안 더 긴 거리를 이동한 물체가 더 빨라요. 3초 동안 나는 200cm, 가는 120cm, 다는 90cm를 갔으므로 나가 가장 빨라요.',
    },
    concept: {
      cards: ['빠르기를 견줄 때 <em>시간을 같게</em> 해요.', '<em>더 긴 거리</em>를 가면 더 빨라요.', '거리는 <em>줄자</em>로 재요.', '막대그래프로 <em>한눈에</em> 견줘요.'],
      art: [() => race('a', 1), () => board(), () => list('공정한 실험', ['같게: 걸린 시간 3초', '같게: 바람의 세기', '재기: 이동한 거리']), () => board()],
    },
    myth: { say: ['“가장 큰 자동차가', '가장 빨라.”'], q: '친구의 말은 어떨까요?', right: false, hint: '무엇을 재서 견줬나요?', why: '맞아요! <em>같은 시간에 간 거리</em>로 견줘요.' },
    prac: [
      { q: '3초 동안 가장 <em>빠른</em> 자동차는?', opts: ['나', '가', '다'], hint: '가장 긴 막대는?', why: '맞아요!', art: () => board() },
      { q: '10초 동안 A는 30m, B는 50m 갔어요. 더 빠른 것은?', opts: ['B', 'A', '같아요'], hint: '시간이 같아요.', why: '맞아요! <em>더 멀리</em> 갔어요.' },
      { q: '실험에서 <em>같게</em> 해야 하는 것은?', opts: ['움직인 시간', '이동한 거리', '자동차 색'], hint: '거리는 결과예요.', why: '맞아요!' },
    ],
    names: ['가장 빠른 것', 'A와 B', '같게 할 것'],
    explain: { q: '<em>같은 시간 동안</em> 빠르기를 견주는 방법을 말해 봐요.', wonders: ['100m 달리기는 무엇이 같을까?', '돛을 크게 하면?', '바닥이 다르면?'] },
    done: '같은 시간으로 빠르기를 견줬어요!',
    talk: ['종이컵 배를 입으로 불어 3초 동안 누가 멀리 가는지 볼까?', '“시간이 다르면 어떻게 견줄까?”'],
    limits: ['화면의 거리는 예시예요. 실험마다 달라요.'],
  });

  /* ---------- s6124 속력 구하기 ---------- */
  const SPD = {
    run: { title: '50m를 10초에 달리기', total: 50, unit: 'm', t: 10, tu: '초', v: 5, say: '속력 5m/s (초속 5미터)', icon: (x, y) => dog(x, y, x / 9) },
    plane: { title: '1800km를 2시간에 비행', total: 1800, unit: 'km', t: 2, tu: '시간', v: 900, say: '속력 900km/h (시속 900km)', icon: (x, y) => `<g transform="translate(${f(x)} ${f(y - 30)})" ${RJ}><path d="M-60 -8 H40 q34 2 34 12 q-2 10 -34 10 H-52Z M-4 -8 l-30 -46 h20 l44 46Z M-4 14 l-30 40 h20 l44 -40Z M-52 -8 l-16 -28 h14 l24 28Z" fill="#f1f3f5" stroke="#495057" stroke-width="5"/></g>` },
    bike: { title: '자동차가 120m를 6초에', total: 120, unit: 'm', t: 6, tu: '초', v: 20, say: '속력 20m/s', icon: (x, y) => car(x, y - 16, .7, '#40c057', x * 2) },
  };
  function split(k, p) {
    const D = SPD[k], q = seg(p, .15, .75), end = p >= .85, n = Math.floor(q * D.t + .001), w = 640 / D.t;
    return svg(`${bg()}${D.icon(80 + 640 * q, 240)}<path d="M80 270 H720" stroke="#495057" stroke-width="8"/>${Array.from({ length: D.t + 1 }, (_, i) => `<path d="M${f(80 + w * i)} 256 v28" stroke="#495057" stroke-width="5"/>`).join('')}${Array.from({ length: n }, (_, i) => `<path d="M${f(80 + w * i + 5)} 292 h${f(w - 10)} v44 h-${f(w - 10)}Z" fill="${i % 2 ? '#ffd8a8' : '#ffc078'}" stroke="#e8590c" stroke-width="3"/>${D.t <= 2 || i === 0 ? chip(80 + w * i + w / 2, 326, `${D.v}${D.unit}`, D.t > 6 ? 24 : 32) : ''}`).join('')}${chip(400, 56, D.title, 36)}${chip(400, 380, p > 0 ? `${n}${D.tu} 지남 · 1${D.tu}에 ${n ? D.v + D.unit : '?'}` : `1${D.tu}에 얼마씩 갈까?`, 32, '#1864ab')}${end ? `${chip(400, 434, `${D.total}${D.unit} ÷ ${D.t}${D.tu} = ${D.v}`, 36)}${good(D.say, 34, 400, 484)}` : ''}`, D.title);
  }
  const sc = (k, btn, q, ans, o1, o2, name) => ({ k, btn, q, picks: [ans, o1, o2], whys: ['거리를 시간으로 나눠서', '두 수를 곱해서', '두 수를 빼서'], go: '✂️ 똑같이 나누기', ms: 6500, play: p => split(k, p), name, what: ans, note: `${SPD[k].total}${SPD[k].unit} ÷ ${SPD[k].t}${SPD[k].tu}` });
  room({
    id: 's6124',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${dog(230, 390, 3)}<g transform="translate(560 200)" ${RJ}><path d="M-60 -8 H40 q34 2 34 12 q-2 10 -34 10 H-52Z M-4 -8 l-30 -46 h20 l44 46Z M-4 14 l-30 40 h20 l44 -40Z" fill="#f1f3f5" stroke="#495057" stroke-width="5"/></g>${chip(400, 70, '거리도 시간도 다르면?', 40)}`, '달리는 강아지와 날아가는 비행기'),
    hook: ['강아지는 50m를 10초에, 비행기는 1800km를 2시간에 갔어요. <em>빠르기를 어떻게 나타낼까요?</em>', '“1초에”, “1시간에” 얼마나 가는지 알아봐요.'],
    first: { q: '거리와 시간이 다를 때 빠르기를 나타내려면?', opts: ['거리만 보면 돼요', '같은 시간(1초, 1시간)에 가는 거리를 구해요', '시간만 보면 돼요'] },
    trials: {
      head: '전체 거리를 <em>시간만큼 똑같이</em> 나눠요.', cols: 'c3',
      cases: [
        sc('run', '🐕 강아지', '50m를 10초에. <em>1초에</em> 몇 m?', '5m/s', '500m/s', '40m/s', '강아지'),
        sc('plane', '✈️ 비행기', '1800km를 2시간에. <em>1시간에</em> 몇 km?', '900km/h', '3600km/h', '1798km/h', '비행기'),
        sc('bike', '🚗 자동차', '120m를 6초에. <em>1초에</em> 몇 m?', '20m/s', '720m/s', '114m/s', '자동차'),
      ],
      after: '속력은 1초, 1시간처럼 일정한 시간 동안 이동한 거리예요. 속력 = 이동 거리 ÷ 걸린 시간. 5m/s는 “초속 5미터”, 900km/h는 “시속 900킬로미터”라고 읽어요.',
    },
    concept: {
      cards: ['<em>속력</em>: 일정한 시간 동안 이동한 거리', '<em>속력 = 이동 거리 ÷ 걸린 시간</em>', '<em>m/s</em>: 초속, <em>km/h</em>: 시속', '속력이 <em>클수록</em> 더 빨라요.'],
      art: [() => split('run', 1), () => split('bike', 1), () => split('plane', 1), () => list('속력 읽기', ['5m/s: 초속 5미터', '(5미터 매 초)', '900km/h: 시속 900km'])],
    },
    myth: { say: ['“900km/h는', '1초에 900km라는 뜻이야.”'], q: '친구의 말은 맞을까요?', right: false, hint: 'h는 시간(hour)이에요.', why: '맞아요! <em>1시간</em>에 900km예요.' },
    prac: [
      { q: '자전거가 <em>20m를 4초</em>에 갔어요. 속력은?', opts: ['5m/s', '80m/s', '16m/s'], hint: '거리 ÷ 시간', why: '맞아요! 20 ÷ 4 = <em>5</em>.' },
      { q: '기차가 <em>300km를 2시간</em>에 갔어요. 속력은?', opts: ['150km/h', '600km/h', '302km/h'], hint: '1시간에 얼마씩일까요?', why: '맞아요! <em>150km/h</em>.' },
      { q: '<em>3m/s</em>의 뜻은?', opts: ['1초에 3m를 가는 빠르기', '3초에 1m를 가는 빠르기', '1시간에 3m를 가는 빠르기'], hint: '/s는 1초마다예요.', why: '맞아요!' },
    ],
    names: ['자전거', '기차', '3m/s의 뜻'],
    explain: { q: '<em>속력</em>이 무엇인지, 어떻게 구하는지 내 말로 설명해 봐요.', wonders: ['빛의 속력은?', '내가 걷는 속력은?', '속력계는 무엇을 보여 줄까?'] },
    done: '속력을 구할 수 있어요!',
    talk: ['거실 끝에서 끝까지 거리와 시간을 재서 속력을 구해 볼까?', '“자동차 계기판의 60은 무슨 뜻일까?”'],
    limits: ['빨라졌다 느려졌다 할 때 이 값은 전체의 평균 빠르기예요.'],
  });

  /* ---------- s6125 속력으로 비교 ---------- */
  const CMP = {
    ani: { title: '타조와 말', unit: 'm/s', tu: '1초', a: ['타조', '200m, 10초', 20], b: ['말', '90m, 6초', 15], col: ['#a9825c', '#5c3a1e'] },
    veh: { title: '기차와 버스', unit: 'km/h', tu: '1시간', a: ['기차', '300km, 2시간', 150], b: ['버스', '240km, 3시간', 80], col: ['#339af0', '#40c057'] },
    pet: { title: '토끼와 거북', unit: 'm/s', tu: '1초', a: ['토끼', '100m, 20초', 5], b: ['거북', '30m, 60초', .5], col: ['#ff8787', '#2b8a3e'] },
  };
  function vs(k, p) {
    const C = CMP[k], q = ease(seg(p, .2, .8)), end = p >= .85, max = C.a[2];
    const row = (r, i) => { const y = 180 + i * 140, w = r[2] / max * 520 * q; return `${chip(96, y - 6, r[0], 36)}${chip(96, y + 36, r[1], 26)}<path d="M180 ${y - 30} h${f(Math.max(w, 2))} v56 h-${f(Math.max(w, 2))}Z" fill="${C.col[i]}" stroke="#495057" stroke-width="4"/>${end ? chip(400, y + 62, `${r[2]}${C.unit}`, 36, '#1864ab') : ''}`; };
    return svg(`${bg()}${row(C.a, 0)}${row(C.b, 1)}${chip(400, 52, C.title, 38)}${chip(400, 108, `${C.tu} 동안 간 거리로 바꿔요`, 30)}${end ? good(`${C.a[0]} > ${C.b[0]} : ${C.a[0]}의 속력이 더 커요`, 30, 400, 478) : ''}`, C.title + ' 속력 비교');
  }
  const vc = (k, btn, q, picks, name) => ({ k, btn, q, picks, whys: ['1초(1시간)에 간 거리를 어림해서', '간 거리만 보고'], go: '📊 견주기', ms: 5000, play: p => vs(k, p), name, what: `${CMP[k].a[2]} > ${CMP[k].b[2]} ${CMP[k].unit}`, note: CMP[k].a[0] + ' 쪽이 더 빨라요' });
  room({
    id: 's6125',
    hookArt: () => svg(`${bg('#fff9db')}${ground(420)}${chip(230, 200, '200m를 10초에', 34)}${chip(570, 200, '90m를 6초에', 34)}${chip(230, 270, '타조', 40)}${chip(570, 270, '말', 40)}${chip(400, 90, '거리도 시간도 달라요', 40)}`, '타조와 말의 기록'),
    hook: ['타조는 200m를 10초에, 말은 90m를 6초에 갔어요. <em>누가 더 빠를까요?</em>', '거리도 시간도 달라요. 어떻게 견줄까요?'],
    first: { q: '거리도 시간도 다를 때 견주는 방법은?', opts: ['더 멀리 간 쪽이 무조건 빨라요', '속력을 구해서 견줘요', '더 오래 간 쪽이 빨라요'] },
    trials: {
      head: '두 기록의 <em>속력</em>을 구해 견줘요.', cols: 'c3',
      cases: [
        vc('ani', '🐎 타조·말', '타조(200m, 10초)와 말(90m, 6초) 중 <em>더 빠른</em> 것은?', ['타조', '말'], '타조와 말'),
        vc('veh', '🚄 기차·버스', '기차(300km, 2시간)와 버스(240km, 3시간) 중 더 빠른 것은?', ['기차', '버스'], '기차와 버스'),
        vc('pet', '🐇 토끼·거북', '토끼(100m, 20초)와 거북(30m, 60초) 중 더 빠른 것은?', ['토끼', '거북'], '토끼와 거북'),
      ],
      after: '거리와 시간이 모두 달라도 속력으로 바꾸면 견줄 수 있어요. 속력이 클수록 같은 시간에 더 멀리 가므로 더 빨라요.',
    },
    concept: {
      cards: ['거리·시간이 달라도 <em>속력</em>으로 견줘요.', '속력 = <em>거리 ÷ 시간</em>', '<em>단위</em>를 같게 해야 견줄 수 있어요.', '속력이 <em>큰</em> 쪽이 더 빨라요.'],
      art: [() => vs('ani', 1), () => vs('veh', 1), () => list('단위 확인', ['m/s끼리', 'km/h끼리', '섞어서 견주지 않아요']), () => vs('pet', 1)],
    },
    myth: { say: ['“200m 간 타조가', '더 멀리 갔으니 무조건 빨라.”'], q: '친구의 말은 어떨까요?', right: false, hint: '걸린 시간이 100초였다면?', why: '맞아요! <em>시간</em>도 함께 봐야 해요.' },
    prac: [
      { q: '(가) 60m를 12초, (나) 40m를 5초. 더 빠른 것은?', opts: ['(나)', '(가)', '같아요'], hint: '1초에 몇 m씩일까요?', why: '맞아요! (가) 5m/s, (나) <em>8m/s</em>.' },
      { q: '속력이 가장 <em>큰</em> 것은?', opts: ['90km/h', '30km/h', '60km/h'], hint: '1시간에 간 거리를 견줘요.', why: '맞아요!' },
      { q: '거북의 속력은?', opts: ['0.5m/s', '2m/s', '90m/s'], hint: '30 ÷ 60', why: '맞아요! <em>0.5m/s</em>.', art: s => vs('pet', s ? 1 : 0) },
    ],
    names: ['가와 나', '가장 큰 속력', '거북'],
    explain: { q: '거리도 시간도 다른 두 물체의 <em>빠르기를 견주는 방법</em>을 말해 봐요.', wonders: ['가장 빠른 동물은?', '비행기와 소리 중?', '내 속력과 개미 속력은?'] },
    done: '속력으로 빠르기를 견줬어요!',
    talk: ['가족 셋이 같은 복도를 걸어 속력을 견줘 볼까?', '“단위가 다르면 어떻게 할까?”'],
    limits: ['동물의 기록은 계산 연습용 예시예요.'],
  });

  /* ---------- s6126 교통안전 ---------- */
  function safe(k, p) {
    const end = p >= .85;
    let body, title, res;
    if (k === 'slow' || k === 'fast') {
      const fast = k === 'fast', hit = .45, q = seg(p, .1, hit), after = ease(seg(p, hit, hit + (fast ? .4 : .2))), bx = 500 + after * (fast ? 180 : 46);
      title = fast ? '속력이 큰 장난감 차' : '속력이 작은 장난감 차'; res = fast ? '상자가 멀리 밀려요: 충격이 커요' : '상자가 조금 밀려요';
      body = `${desk(400)}${car(p < hit ? lerp(120, 410, q) : 410 + (bx - 500), 380, 1, fast ? '#f03e3e' : '#40c057', q * (fast ? 900 : 400))}<path d="M${f(bx)} 400 v-90 h80 v90Z" fill="#d9a066" stroke="#8a5a33" stroke-width="6" ${RJ}/><path d="M580 400 v18" stroke="#495057" stroke-width="0"/>${fast && p > .12 && p < hit ? [0, 1, 2].map(i => `<path d="M${f(lerp(20, 310, q) - i * 14)} ${340 + i * 18} h46" stroke="#868e96" stroke-width="7" ${RJ}/>`).join('') : ''}${p > hit && p < hit + .15 ? '<path d="M492 300 l-12 -30 M506 296 l6 -32 M520 302 l24 -22" stroke="#f08c00" stroke-width="8" stroke-linecap="round"/>' : ''}`;
    } else if (k === 'belt') { title = '갑자기 멈춘 자동차 (안전띠)'; res = '안전띠가 몸이 튀어 나가지 않게 잡아요'; const q = seg(p, .15, .6), lean = q < .5 ? q * 2 : 1 - (q - .5) * 1.2; body = `<path d="M140 420 H660 V440 H140Z" fill="#868e96"/><path d="M220 420 V190 q0 -30 30 -30 h24 v260Z" fill="#74c0fc" stroke="#1864ab" stroke-width="6" ${RJ}/><path d="M270 420 V376 H420 V420Z" fill="#74c0fc" stroke="#1864ab" stroke-width="6"/><g transform="rotate(${f(lean * 14)} 310 372)" ${RJ}><path d="M276 372 C270 300 280 254 310 246 C344 252 354 300 348 372Z" fill="#ffd43b" stroke="#a9813c" stroke-width="5"/><circle cx="318" cy="206" r="36" fill="#f5c7a1" stroke="#a86b4c" stroke-width="4"/><path d="M283 202 q-4 -44 38 -42 q36 2 34 40 q-22 -20 -72 2Z" fill="#5c3a1e"/><path d="M334 204 h7" stroke="#212529" stroke-width="7"/><path d="M306 268 Q306 318 330 334 L372 352" fill="none" stroke="#ffd43b" stroke-width="22"/><path d="M366 340 q14 0 24 8 l16 6 q6 4 0 7 l-13 -3 16 8 q4 5 -3 7 l-18 -7 12 8 q2 5 -5 5 l-18 -9 q-12 0 -18 -8Z" fill="#f5c7a1" stroke="#a86b4c" stroke-width="3"/><path d="M322 224 q10 4 18 -2" fill="none" stroke="#a86b4c" stroke-width="4"/></g><path d="M282 262 L346 366 H420 q26 4 30 46 h-30 q-4 -18 -16 -18 H300Z" fill="#495057" opacity="0"/><path d="M330 372 H420 q30 2 34 28 v20 h-26 v-18 H330Z" fill="#495057" stroke="#212529" stroke-width="4"/>${p > 0 ? `<path d="M262 236 L${f(352 + lean * 8)} 366" stroke="#e03131" stroke-width="14" ${RJ}/>` : ''}<path d="M520 420 L560 300 h30 v120Z" fill="#ced4da" stroke="#495057" stroke-width="5"/>${p > .15 && p < .6 ? chip(540, 220, '끼익! 급정지', 30, '#c92a2a') : ''}`; }
    else if (k === 'bump') { title = '과속 방지턱'; res = '운전자가 속력을 줄이게 해요'; const q = seg(p, .08, .9), slowQ = q < .4 ? q * 1.6 : .64 + (q - .4) * .6, x = lerp(80, 700, clamp(slowQ)), over = Math.max(0, 1 - Math.abs(x - 430) / 90); body = `<path d="M0 390 H800 V500 H0Z" fill="#868e96"/><path d="M370 390 q60 -44 120 0Z" fill="#ffd43b" stroke="#495057" stroke-width="5"/><path d="M398 372 l22 18 M430 364 l22 24" stroke="#343a40" stroke-width="10"/>${car(x, 370 - over * 22, .95, '#1c7ed6', x * 2)}${p > 0 ? chip(400, 170, x < 250 ? '속력 빠름' : x < 560 ? '속력 줄임' : '천천히 지나감', 36, '#1864ab') : ''}`; }
    else { title = '어린이 보호 구역'; res = '자동차는 시속 30km 이하로'; const q = seg(p, .1, .85), x = q < .5 ? lerp(60, 420, q * 2) : lerp(420, 560, (q - .5) * 2); body = `<path d="M0 390 H800 V500 H0Z" fill="#868e96"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${600 + i * 34} 396 h18 v100 h-18Z" fill="#fff"/>`).join('')}<g ${RJ}><path d="M250 390 V250" stroke="#495057" stroke-width="10"/><circle cx="250" cy="206" r="56" fill="#fff" stroke="#e03131" stroke-width="14"/><text x="250" y="226" font-size="54" text-anchor="middle" fill="#212529">30</text></g>${car(x, 370, .9, '#fab005', x * 2)}`; }
    return svg(`${bg()}${body}${chip(400, 52, title, 36)}${end ? good(res, 32, 400, 112) : ''}`, title);
  }
  room({
    id: 's6126',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 390 H800 V500 H0Z" fill="#868e96"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${470 + i * 34} 396 h18 v100 h-18Z" fill="#fff"/>`).join('')}${car(230, 370, 1.2)}${chip(400, 100, '빠른 차는 왜 더 위험할까?', 40)}`, '횡단보도로 달려오는 자동차'),
    hook: ['학교 앞에서는 차가 <em>천천히</em> 다녀야 해요. 속력이 크면 무엇이 달라질까요?', '장난감 차로 알아보고 안전장치를 찾아요.'],
    first: { q: '<em>속력이 클 때</em> 부딪치면?', opts: ['충격이 더 커요', '충격이 더 작아요', '똑같아요'] },
    trials: {
      head: '속력과 <em>안전</em>을 살펴봐요.',
      cases: [
        { k: 'slow', btn: '🐢 느린 충돌', q: '<em>느린</em> 차가 상자에 부딪치면?', picks: ['조금 밀려요', '아주 멀리 날아가요'], whys: ['속력이 작아서', '차가 무거워서'], go: '▶️ 출발', ms: 4500, play: p => safe('slow', p), name: '속력 작음', what: '조금 밀림', note: '충격이 작아요' },
        { k: 'fast', btn: '🐇 빠른 충돌', q: '<em>빠른</em> 차가 부딪치면?', picks: ['더 멀리 밀려요', '덜 밀려요'], whys: ['충격이 더 클 것 같아서', '금방 지나가니까'], go: '▶️ 출발', ms: 4500, play: p => safe('fast', p), name: '속력 큼', what: '멀리 밀림', note: '피해가 커져요' },
        { k: 'belt', btn: '💺 안전띠', q: '차가 갑자기 멈출 때 <em>안전띠</em>는?', picks: ['몸이 튀어 나가지 않게 잡아요', '차를 더 빨리 가게 해요'], whys: ['몸을 붙잡아 주어서', '끈이 당겨서'], go: '▶️ 보기', ms: 4500, play: p => safe('belt', p), name: '안전띠', what: '몸을 잡아 줌', note: '에어백도 충격을 줄여요' },
        { k: 'bump', btn: '⛰️ 방지턱', q: '<em>과속 방지턱</em>의 쓸모는?', picks: ['속력을 줄이게 해요', '속력을 높여 줘요'], whys: ['덜컹해서 천천히 가게 돼서', '언덕에서 내려오니까'], go: '▶️ 보기', ms: 5500, play: p => safe('bump', p), name: '과속 방지턱', what: '속력 줄임', note: '도로의 안전장치' },
        { k: 'zone', btn: '🚸 보호 구역', q: '어린이 보호 구역의 <em>30</em>은?', picks: ['시속 30km 이하', '30초 동안 정지'], whys: ['속력 제한 표지라서', '멈추라는 뜻 같아서'], go: '▶️ 보기', ms: 5000, play: p => safe('zone', p), name: '보호 구역', what: '30km/h 이하', note: '사고와 피해를 줄여요' },
      ],
      after: '속력이 클수록 충돌할 때 충격이 커서 피해가 커요. 안전띠와 에어백, 과속 방지턱 같은 안전장치와 속력 제한이 우리를 지켜 줘요.',
    },
    concept: {
      cards: ['속력이 <em>크면 충격</em>이 커요.', '<em>자동차</em>: 안전띠, 에어백 / <em>도로</em>: 과속 방지턱', '<em>보행자</em>: 횡단보도에서 뛰지 않기, 멈춘 차를 확인하고 좌우 살피기', '<em>자전거·킥보드</em>: 보호 장구, 도로 옆에서 공놀이 금지'],
      art: [() => safe('fast', 1), () => safe('bump', 1), () => list('걸을 때 약속', ['차가 멈춘 뒤 좌우 살피기', '횡단보도에서 뛰지 않기', '스마트 기기·이어폰 넣기']), () => list('탈 때 약속', ['안전띠 매기', '자전거는 보호 장구', '도로 주변 공놀이 안 하기'])],
    },
    myth: { say: ['“가까운 거리는', '안전띠를 안 매도 돼.”'], q: '친구의 말은 맞을까요?', right: false, hint: '갑자기 멈추는 일은 언제 생길까요?', why: '맞아요! 거리에 상관없이 <em>항상</em> 매요.' },
    prac: [
      { q: '속력이 큰 차가 더 <em>위험한</em> 까닭은?', opts: ['부딪칠 때 충격이 크기 때문', '색이 진하기 때문', '소리가 작기 때문'], hint: '상자가 어떻게 됐나요?', why: '맞아요!', art: s => safe('fast', s ? 1 : 0) },
      { q: '<em>도로</em>에 설치한 안전장치는?', opts: ['과속 방지턱', '안전띠', '에어백'], hint: '길바닥에 있는 것은?', why: '맞아요!', art: s => safe('bump', s ? 1 : 0) },
      { q: '횡단보도를 건널 때 바른 행동은?', opts: ['차가 멈춘 것을 확인하고 좌우를 살펴요', '휴대 전화를 보며 뛰어요', '공을 차며 건너요'], hint: '안전 약속을 떠올려요.', why: '맞아요!' },
    ],
    names: ['위험한 까닭', '도로 안전장치', '횡단보도'],
    explain: { q: '교통안전 <em>팻말</em>에 적을 한 문장을 만들어 까닭과 함께 말해 봐요.', wonders: ['에어백은 어떻게 부풀까?', '눈길에서는 왜 더 천천히?', '우리 학교 앞 표지는?'] },
    done: '속력과 안전을 알았어요!',
    talk: ['집 앞길의 안전 표지와 장치를 함께 찾아 볼까?', '“가장 지키기 어려운 약속은?”'],
    limits: ['장난감 차 실험은 속력에 따른 차이를 보는 모형이에요.', '자동차 안전띠는 몸에 맞는 어린이 보호 장치와 함께 써요.'],
  });
})();
