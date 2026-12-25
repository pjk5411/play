/* =========================================================
   과학 탑 「마찰력 이용하기」(s3113, 교육과정 밖) · 새 방식 (jaeverse 과학 박재국)
   성취기준 없음: 교육과정 밖 도전·심화 방
   멈추는 거리: 36 km/h(10 m/s)에서 브레이크, d = v²/(2μg): 마른 7, 모래 눈길 11, 눈 26, 얼음 51 m (반응 시간 제외)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.force) return;
  const { svg, chip, sky, arrow, box, myth, room } = window.SROOM.force;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const RD = { dry: ['마른 도로', '#6b7280', 7], snow: ['눈길', '#e2e8f0', 26], sand: ['모래 뿌린 눈길', '#d6c7a8', 11], ice: ['얼음길', '#bfe9ff', 51] };
  const car = (x, y) => `<g transform="translate(${f(x)} ${y})" stroke-linejoin="round"><path d="M-58 -8 V -34 L -34 -38 L -18 -62 H 24 L 46 -38 L 62 -32 V -8Z" fill="#e5484d" stroke="#8f1f24" stroke-width="4"/><path d="M-10 -56 H 20 L 36 -40 H -22Z" fill="#cfeefc" stroke="#5d9fbd" stroke-width="3"/><circle cx="-32" cy="-6" r="13" fill="#1f2937"/><circle cx="36" cy="-6" r="13" fill="#1f2937"/><circle cx="-32" cy="-6" r="5" fill="#cbd5e1"/><circle cx="36" cy="-6" r="5" fill="#cbd5e1"/></g>`;
  const road = k => { const c = RD[k][1]; let tx = ''; if (k === 'snow' || k === 'sand') tx = Array.from({ length: 70 }, (_, i) => `<circle cx="${f((i * .618034 % 1) * 800)}" cy="${f(348 + (i * .569840 % 1) * 56)}" r="${k === 'sand' ? 2.6 : 3.4}" fill="${k === 'sand' ? '#8f7a55' : '#fff'}"/>`).join(''); if (k === 'ice') tx = '<path d="M120 360 l 40 30 M 430 360 l 40 30 M 640 360 l 40 30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'; if (k === 'dry') tx = '<path d="M0 376 H800" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>'; return `<rect y="340" width="800" height="70" fill="${c}"/>${tx}<path d="M0 340 H800" stroke="#475569" stroke-width="4"/><rect y="410" width="800" height="90" fill="#8fbf7a"/>`; };
  const X = m => 140 + m * 11.6;
  function brake(k, p = 0, o = {}) {
    const d = RD[k][2], t = clamp((p - .25) / .65), appr = clamp(p / .25);
    const x = p <= .25 ? 20 + 120 * appr : X(d * (1 - (1 - t) * (1 - t)));
    const skid = t > 0 ? `<path d="M ${X(0) - 32} 366 H ${f(x - 32)}" stroke="#1f2937" stroke-width="6" opacity=".45" stroke-linecap="round"/>` : '';
    const light = p > .25 && t < 1 ? chip(x, 250, '브레이크!', 28, '#b91c1c') : '';
    return svg(`${sky()}${road(k)}${skid}<path d="M ${X(0)} 260 V 410" stroke="#e5484d" stroke-width="4" stroke-dasharray="12 10"/>${chip(X(0), 440, '브레이크 밟은 곳', 24, '#b91c1c')}${car(x, 362)}${light}${chip(400, 52, `${RD[k][0]}에서 브레이크`, 36)}${p >= 1 ? chip(Math.min(690, Math.max(280, X(d))), 130, `${d} m 가서 멈췄어요`, 34, '#0b63c5') + `<path d="M ${X(0)} 180 H ${X(d)} M ${X(0)} 168 v 24 M ${X(d)} 168 v 24" stroke="#0b63c5" stroke-width="5"/>` : ''}`, p >= 1 ? `${RD[k][0]}에서 ${d} m 가서 멈췄어요` : `${RD[k][0]}의 자동차`, o.cls || '');
  }
  /* 끌기 vs 바퀴 */
  function wheels(on, p = 0, o = {}) {
    const x = 220 + (on ? 300 : 80) * clamp((p - .1) / .8), y = on ? 372 : 390, rot = (x - 220) * 1.9;
    const wheel = wx => `<g transform="translate(${f(wx)} 376) rotate(${f(rot)})"><circle r="18" fill="#4b5563" stroke="#1f2937" stroke-width="4"/><path d="M-12 0 H 12 M 0 -12 V 12" stroke="#cbd5e1" stroke-width="3"/></g>`;
    const rope = `<path d="M ${f(x + 46)} ${y - 40} L ${f(x + 140)} ${y - 62}" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>` + arrow(x + 120, y - 58, x + 210, y - 80, '#2a8fd8', 9);
    const name = on ? '바퀴를 달고 끌기' : '바닥에 대고 끌기';
    return svg(`${sky()}<rect y="394" width="800" height="106" fill="#c9b79c"/><path d="M0 394 H800" stroke="#8f7a55" stroke-width="5"/>${box(x, y)}${on ? wheel(x - 30) + wheel(x + 30) : ''}${rope}${chip(400, 52, name, 36)}${chip(x + 210, y - 108, '같은 힘', 28, '#0b63c5')}${p >= 1 ? chip(400, 120, on ? '훨씬 멀리, 쉽게 움직여요' : '힘이 들고 조금만 움직여요', 34, on ? '#047857' : '#b45309') : ''}`, p >= 1 ? `${name}: ${on ? '쉽게 움직여요' : '조금만 움직여요'}` : name, o.cls || '');
  }
  const ex = () => svg(`${sky()}${[['타이어 홈', 150, '<circle r="66" fill="#374151"/><circle r="30" fill="#cbd5e1"/><path d="M-66 0 H -40 M 40 0 H 66 M 0 -66 V -40 M 0 40 V 66 M -46 -46 L -30 -30 M 30 30 L 46 46 M 46 -46 L 30 -30 M -30 30 L -46 46" stroke="#cbd5e1" stroke-width="8"/>'], ['고무장갑', 400, '<path d="M-40 66 V 0 C -56 -8 -70 -30 -60 -38 C -50 -46 -40 -26 -30 -22 V -58 C -30 -72 -12 -72 -12 -58 V -22 V -68 C -12 -82 8 -82 8 -68 V -22 V -60 C 8 -74 28 -74 28 -60 V -16 L 38 -40 C 42 -52 60 -46 54 -34 L 40 10 V 66Z" fill="#e8735a" stroke="#97331f" stroke-width="4"/>'], ['문 경첩 기름', 650, '<path d="M-48 -60 H -6 V 60 H -48Z M 6 -60 H 48 V 60 H 6Z" fill="#b9c4cf" stroke="#596776" stroke-width="5"/><circle r="10" fill="#596776"/><path d="M30 -92 C 42 -76 42 -68 30 -66 C 18 -68 18 -76 30 -92Z" fill="#f2b84b"/>']].map(([t, x, g]) => `<g transform="translate(${x} 250)">${g}</g>${chip(x, 400, t, 30)}`).join('')}${chip(400, 60, '마찰력을 이용해요', 36)}`, '타이어 홈, 고무장갑, 기름 친 경첩');

  const CASE = (k, q, picks, whys, ans, what, note) => ({ k, btn: `🚗 ${RD[k][0]}`, q, picks, whys, go: '🚗 브레이크!', ans: [ans], ms: 4200, play: (p, o) => brake(k, p, o), result: { name: RD[k][0], what, note } });

  room({
    id: 's3113',
    review: '🔍 모래와 바퀴 실험 다시 보기',
    hookArt: () => svg(`${sky()}${road('snow')}${car(200, 362)}${car(540, 362)}${chip(400, 60, '같은 속력으로 달리다 브레이크!', 32)}`, '눈길의 자동차 두 대'),
    hook: '자동차 두 대가 <em>똑같은 속력</em>으로 달리다 브레이크를 밟아요. 길에 따라 멈추는 곳이 다를까?',
    sub: '마찰력을 배웠지? 이번에는 마찰력을 이용해 봐요! (도전)',
    firstQ: '눈길에서 브레이크를 밟으면 마른 도로보다 어떻게 될까요?',
    first: ['더 멀리 가서 멈춰요', '더 빨리 멈춰요', '똑같은 거리에서 멈춰요', '아직 잘 모르겠어요'],
    prior: {
      head: '먼저 <em>마른 도로</em>에서 브레이크를 밟아요.',
      cases: [CASE('dry', '마른 도로에서 달리던 자동차가 브레이크를 밟으면?', [['S', '조금 더 가다 멈춰요'], ['Z', '밟는 순간 바로 멈춰요']], ['달리던 것은 조금 더 가니까', '브레이크는 강해서', '자동차가 무거워서', '그냥 그럴 것 같아서'], 'S', '7 m 가서 멈춰요', '멈추는 데 거리가 필요해요')],
      why: '브레이크를 밟아도 자동차는 조금 더 가요. 타이어와 길 사이의 <em>마찰력</em>이 자동차를 멈춰 줘요.',
    },
    hard: {
      head: '이번에는 <em>눈길</em>이에요.',
      label: '멈추기와 움직이기를 더 알아보기 ▶',
      cases: [CASE('snow', '같은 속력으로 <em>눈길</em>에서 브레이크를 밟으면 마른 도로(7 m)보다?', [['F', '훨씬 멀리 가요'], ['S', '똑같이 7 m'], ['N', '더 짧게 멈춰요']], ['눈은 미끄러워서', '속력이 같으니까', '눈이 바퀴를 잡아서', '그냥 그럴 것 같아서'], 'F', '26 m, 훨씬 멀리', '마찰력이 작아요')],
      ask: { key: 'tq', q: '눈길에서 더 멀리 간 까닭은?', opts: ['타이어와 길 사이의 마찰력이 작아서', '자동차가 더 빨라져서', '눈이 자동차를 밀어서'], ans: '타이어와 길 사이의 마찰력이 작아서', hints: ['속력은 똑같았어요.', '달라진 것은 길의 상태예요.'], why: '맞아요! 속력이 같아도 <em>마찰력이 작으면</em> 멈추는 거리가 길어요. 눈길은 천천히 달려야 해요.' },
    },
    lab: {
      head: '마찰력을 <em>크게</em>, 또는 <em>작게</em> 해 봐요. 세 가지를 모두 해 봐요.',
      cases: [
        { k: 'sand', btn: '⏳ 눈길에 모래', q: '눈길에 <em>모래</em>를 뿌리면 멈추는 거리는? (눈길 26 m)', picks: [['L', '짧아져요'], ['F', '더 길어져요']], whys: ['모래가 거칠어서 마찰력이 커질 것 같아서', '모래가 더 미끄러워서', '눈이 녹아서', '그냥 그럴 것 같아서'], go: '🚗 브레이크!', ans: ['L'], ms: 4200, play: (p, o) => brake('sand', p, o), result: { name: '모래 뿌린 눈길', what: '11 m로 짧아져요', note: '거칠어져 마찰력이 커졌어요' } },
        { k: 'dg', btn: '📦 바닥에 끌기', q: '무거운 상자를 <em>바닥에 대고</em> 끌면?', picks: [['H', '힘이 많이 들어요'], ['E', '아주 쉬워요']], whys: ['바닥과 상자가 많이 걸려서', '상자가 가벼워서', '바닥이 미끄러워서', '그냥 그럴 것 같아서'], go: '💪 끌기', ans: ['H'], ms: 2800, play: (p, o) => wheels(false, p, o), result: { name: '바닥에 끌기', what: '힘이 많이 들어요', note: '바닥과의 마찰이 커요' } },
        { k: 'wh', btn: '🛞 바퀴 달고 끌기', q: '같은 힘으로 <em>바퀴</em>를 단 상자를 끌면?', picks: [['E', '훨씬 쉽게 움직여요'], ['H', '똑같이 힘들어요']], whys: ['바퀴가 구르면 덜 걸릴 것 같아서', '바퀴도 무거워서', '바퀴는 장식이라서', '그냥 그럴 것 같아서'], go: '💪 끌기', ans: ['E'], ms: 2800, play: (p, o) => wheels(true, p, o), result: { name: '바퀴 달고 끌기', what: '쉽게 움직여요', note: '굴러가면 마찰이 훨씬 작아요' } },
      ],
      why: '모래는 마찰력을 <em>크게</em> 해 덜 미끄러지게 하고, 바퀴는 <em>작게</em> 해 쉽게 움직이게 해요. 필요에 따라 골라 써요.',
    },
    cards: ['<em>마찰력</em>이 있어서 브레이크를 밟으면 자동차가 멈춰요.', '눈길·얼음길은 마찰력이 작아 <em>멈추는 거리가 길어요</em>. 천천히 달려요.', '마찰력을 <em>크게</em>: 모래 뿌리기, 타이어 홈, 신발 홈, 고무장갑.', '마찰력을 <em>작게</em>: 바퀴, 기름칠, 매끄럽게 하기. 쓰임에 맞게 골라요.'],
    cardArt: i => [brake('dry', 1), brake('snow', 1), ex(), wheels(true, 1)][i],
    myths: [
      myth('“속력이 같으면', '어느 길이든 똑같이 멈춰.”', '친구가 말해요. “<em>속력이 같으면</em> 어느 길이든 <em>같은 거리</em>에서 멈춰.” 맞을까요?', ['마른 도로와 눈길의 결과를 떠올려요.', '7 m와 26 m였어요.'], '맞아요! 같은 속력이어도 <em>길의 마찰력</em>에 따라 멈추는 거리가 달라요.', () => brake('snow', 1)),
      myth('“마찰력은 없을수록', '좋아.”', '친구가 말해요. “마찰력은 <em>없을수록</em> 좋아.” 맞을까요?', ['브레이크를 밟을 때는?', '걸을 때는?'], '맞아요! 멈추고 걸으려면 <em>마찰력이 필요</em>해요. 상황에 따라 크게 또는 작게 해요.', () => ex()),
    ],
    practice: [
      { q: '<em>눈길</em>에서 차가 덜 미끄러지게 하는 방법은?', opts: ['모래를 뿌려요', '기름을 뿌려요', '물을 뿌려요'], ans: '모래를 뿌려요', hints: ['거칠게 해야 해요.', '26 m가 11 m가 된 실험이에요.'], why: '맞아요! <em>모래</em>는 마찰력을 크게 해요.', art: s => brake(s ? 'sand' : 'snow', 1) },
      { q: '<em>마찰력을 작게</em> 하려는 것은?', opts: ['문 경첩에 기름 치기', '신발 바닥에 홈 파기', '타이어에 체인 감기'], ans: '문 경첩에 기름 치기', hints: ['부드럽게 움직이게 하려면?', '나머지 둘은 덜 미끄러지게 해요.'], why: '맞아요! <em>기름</em>은 마찰을 줄여 잘 움직이게 해요.', art: () => ex() },
      { q: '<em>바퀴</em>를 달면 무거운 상자를 옮기기 쉬운 까닭은?', opts: ['굴러가면 마찰이 작아져서', '상자가 가벼워져서', '상자가 스스로 가서'], ans: '굴러가면 마찰이 작아져서', hints: ['끌기와 견줘 봐요.', '바닥에 대고 끄는 것과 달라요.'], why: '맞아요! 구르면 <em>마찰이 훨씬 작아져요</em>.', art: () => wheels(true, 1) },
      { q: '비 오는 날 운전할 때 가장 알맞은 것은?', opts: ['천천히 달려요', '더 빨리 달려요', '브레이크를 늦게 밟아요'], ans: '천천히 달려요', hints: ['젖은 길은 마찰력이 작아요.', '멈추는 거리가 길어져요.'], why: '맞아요! 젖은 길은 <em>멈추는 거리가 길어져</em> 천천히 달려야 해요.', art: () => brake('dry', 0) },
    ],
    explainQ: '마찰력을 <em>크게</em> 하는 것과 <em>작게</em> 하는 것의 예를 하나씩 들고, 왜 그런지 <em>내 말로</em> 설명해 봐요.',
    wonders: ['스키는 왜 잘 미끄러질까?', '타이어 홈은 빗물과 어떤 관계일까?', '자전거 브레이크는 어떻게 멈출까?', '지금은 다 알 것 같아'],
    done: '마찰력을 이용하는 방법을 알아냈어요!',
    qNames: { tq: '눈길이 먼 까닭', m0: '어느 길이든 같다?', m1: '없을수록 좋다?', p0: '눈길 대책', p1: '작게 하는 것', p2: '바퀴', p3: '비 오는 날' },
    talkTips: ['신발 바닥의 홈을 함께 살펴보고 왜 있는지 이야기하기', '장난감 자동차를 여러 바닥에서 밀어 멈추는 거리 견주기', '비 오는 날 차 안에서 “왜 천천히 갈까?” 이야기'],
    limits: ['거리(m)는 36 km/h로 달리다 브레이크를 밟은 뒤 바퀴가 미끄러지며 멈춘다고 정한 예시예요. 사람이 반응하는 동안 더 가는 거리는 빼고 계산했어요.', '바퀴가 구를 때에도 아주 작은 마찰은 있어요.'],
  });
  window.SROOM._art3113 = { brake, wheels, ex };
})();
