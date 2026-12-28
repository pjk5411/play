/* =========================================================
   과학 탑 5학년 2학기 「자원과 에너지」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-2 지도서(2022 개정) 4단원을 보고 맞춤. 글·그림은 새로 만듦.
   s5241 생활 속 자원 (1~2) · s5242 자원은 무한할까 (3) · s5243 재생에너지 (4) · s5244 쓰는 까닭 (5) · s5245 자원 효율 (6) · s5246 에너지 효율 (7~10)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, liquid, glass } = window.SKIT;

  const ground = (y = 420, col = '#94d82d') => `<path d="M0 ${y} q200 -26 400 0 t400 0 V500 H0Z" fill="${col}"/>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-12 0 C-7 -40 -9 -70 0 -112 C9 -70 7 -40 14 0Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="4"/><path d="M-62 -110 C-92 -150 -42 -200 0 -180 C40 -214 102 -160 66 -118 C88 -84 20 -74 0 -96 C-30 -70 -90 -80 -62 -110Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5"/></g>`;
  const tap = (x, y, on) => `<g ${RJ}><path d="M${x - 90} ${y} h90 q34 0 34 34 v24 h-28 v-20 q0 -12 -12 -12 h-84Z" fill="#ced4da" stroke="#495057" stroke-width="5"/><path d="M${x - 24} ${y} v-26 M${x - 48} ${y - 28} h48" stroke="#495057" stroke-width="10"/>${on ? `<path d="M${x + 20} ${y + 62} q-4 50 0 100" fill="none" stroke="#4dabf7" stroke-width="16"/>` : ''}</g>`;
  const can = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-36 -90 V0 Q0 16 36 0 V-90" fill="#e03131" stroke="#862e2e" stroke-width="5"/><ellipse cx="0" cy="-90" rx="36" ry="11" fill="#dee2e6" stroke="#868e96" stroke-width="5"/><path d="M-24 -66 q24 10 48 0" fill="none" stroke="#fff" stroke-width="7"/></g>`;
  const ore = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-90 0 L-64 -70 L-16 -94 L30 -66 L78 -74 L96 0Z" fill="#adb5bd" stroke="#495057" stroke-width="6"/><path d="M-64 -70 L-30 -40 L30 -66 M-30 -40 L-18 0 M30 -66 L48 -24 L96 0" fill="none" stroke="#495057" stroke-width="4"/><path d="M-6 -60 l14 8 -10 12Z M50 -48 l12 4 -6 12Z M-52 -28 l12 -2 -4 14Z" fill="#ffd43b"/></g>`;
  const sun = (x, y, r = 40) => `<g ${RJ}><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${x} ${y - r - 12} v-16" stroke="#f08c00" stroke-width="7" transform="rotate(${i * 45} ${x} ${y})"/>`).join('')}</g>`;
  const turbine = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-10 0 L-5 -180 h10 L10 0Z" fill="#f1f3f5" stroke="#495057" stroke-width="5"/><g transform="rotate(${f(a)} 0 -184)">${[0, 120, 240].map(d => `<path transform="rotate(${d} 0 -184)" d="M-6 -192 C-22 -240 -10 -290 2 -296 C12 -270 12 -220 7 -190Z" fill="#fff" stroke="#495057" stroke-width="4"/>`).join('')}<circle cx="0" cy="-184" r="12" fill="#868e96" stroke="#495057" stroke-width="4"/></g></g>`;
  const bulb = (x, y, on) => `<g transform="translate(${x} ${y})" ${RJ}>${on ? '<circle r="56" fill="#fff3bf"/>' : ''}<path d="M-14 22 C-14 8 -34 0 -34 -22 C-34 -42 -18 -54 0 -54 S34 -42 34 -22 C34 0 14 8 14 22Z" fill="${on ? '#ffe066' : '#f1f3f5'}" stroke="#495057" stroke-width="5"/><path d="M-13 30 h26 M-10 40 h20" stroke="#495057" stroke-width="8"/></g>`;
  const house = (x, y, s = 1, wrap = false) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-60 0 V-110 L0 -150 L60 -110 V0Z" fill="#fff" stroke="#495057" stroke-width="6"/><path d="M-60 -110 H60" stroke="#495057" stroke-width="4"/>${wrap ? Array.from({ length: 24 }, (_, i) => `<circle cx="${-42 + (i % 6) * 17}" cy="${-92 + Math.floor(i / 6) * 25}" r="7" fill="#d0ebff" stroke="#4a8cb8" stroke-width="2"/>`).join('') : ''}</g>`;

  /* ---------- s5241 생활 속 자원 ---------- */
  function res(k, p) {
    const end = p >= .85, v = ease(seg(p, .15, .75));
    let body = '', title = '', use = '', name = '';
    if (k === 'water') { title = '수도꼭지에서 나오는 것'; name = '물 자원'; use = '마시기, 목욕, 설거지'; body = `${tap(300, 170, p > 0)}${liquid(320, 400, 150, v * 110, '#74c0fc')}${glass(320, 400, 150, 170)}`; }
    else if (k === 'wood') { title = '나무에서 얻는 것'; name = '산림 자원'; use = '가구, 종이, 버섯·약초'; body = `${tree(230, 420, 1.3)}${p > .2 ? `${arrow(340, 290, 440, 290, '#047857', 12)}<g ${RJ}><path d="M480 250 h180 v18 h-180Z M496 268 v120 M644 268 v120 M496 340 h148" fill="#e8b97a" stroke="#8a5a33" stroke-width="9"/><path d="M520 170 h90 l20 20 v54 h-110Z" fill="#fff" stroke="#495057" stroke-width="5"/><path d="M536 196 h60 M536 214 h60 M536 232 h40" stroke="#adb5bd" stroke-width="5"/></g>` : ''}`; }
    else { title = '땅속 돌에서 얻는 것'; name = '광물 자원'; use = '알루미늄 → 캔, 철 → 클립·건물'; body = `${ore(210, 400)}${p > .2 ? `${arrow(340, 320, 440, 320, '#047857', 12)}${can(540, 390)}<g ${RJ}><path d="M640 390 V270 a22 22 0 0 1 44 0 v96 a14 14 0 0 1 -28 0 v-80" fill="none" stroke="#868e96" stroke-width="9"/></g>` : ''}`; }
    return svg(`${bg()}${ground(420, k === 'water' ? '#d9b98d' : '#94d82d')}${body}${chip(400, 56, title, 36)}${end ? `${chip(400, 116, name, 48, '#c2255c')}${good(use, 34)}` : ''}`, title);
  }
  room({
    id: 's5241',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}${can(200, 420, 1.1)}<g ${RJ}><path d="M330 420 L350 300 h110 l20 120Z" fill="#fff" stroke="#495057" stroke-width="6"/><path d="M360 340 h90 M356 372 h96" stroke="#adb5bd" stroke-width="7"/></g>${glass(600, 420, 100, 140)}${liquid(600, 420, 100, 90, '#74c0fc')}${chip(400, 150, '이것들은 어디에서 왔을까?', 40)}`, '캔, 종이, 물이 든 컵'),
    hook: ['캔, 공책, 컵 속의 물. 처음에는 <em>어디에</em> 있었을까요?', '바람으로 종이컵을 들어 올리는 것처럼, 자연은 우리에게 쓸 것을 줘요.'],
    first: { q: '<em>자원</em>은 무엇일까?', opts: ['공장에서 처음 만든 것', '자연에서 얻어 생활에 쓰는 것', '돈만 가리키는 말'] },
    trials: {
      head: '물건이 <em>어디에서 왔는지</em> 따라가요.', cols: 'c3',
      cases: [
        { k: 'water', btn: '🚰 수돗물', q: '마시고 씻는 <em>물</em>은 어떤 자원일까?', picks: ['물 자원', '광물 자원'], whys: ['이름 그대로 물이라서', '땅속에서 나오니까'], go: '🚰 틀기', play: p => res('water', p), name: '물 자원', what: '마시기, 목욕, 설거지', note: '강, 지하수에서' },
        { k: 'wood', btn: '🌳 나무', q: '<em>책상과 공책</em>은 어떤 자원에서 왔을까?', picks: ['산림 자원', '물 자원'], whys: ['나무로 만드니까', '물을 많이 써서'], go: '🌳 따라가기', play: p => res('wood', p), name: '산림 자원', what: '가구, 종이', note: '버섯·약초도 얻어요' },
        { k: 'ore', btn: '🪨 돌', q: '<em>캔과 클립</em>은 어떤 자원에서 왔을까?', picks: ['광물 자원', '산림 자원'], whys: ['단단한 금속이라서', '숲에서 캐니까'], go: '⛏️ 따라가기', play: p => res('ore', p), name: '광물 자원', what: '캔, 클립, 건물', note: '알루미늄, 철' },
      ],
      after: '자연에서 얻어 우리 생활에 쓰는 것을 자원이라고 해요. 물 자원, 산림 자원, 광물 자원처럼 여러 가지가 있고, 덕분에 마시고, 짓고, 만들 수 있어요.',
    },
    concept: {
      cards: ['<em>자원</em>: 자연에서 얻어 생활에 쓰는 것', '<em>물 자원</em>: 마시고 씻어요.', '<em>산림 자원</em>: 가구와 종이를 만들어요.', '<em>광물 자원</em>: 캔, 클립, 건물에 써요.'],
      art: [() => list('생활 속 자원', ['물 자원', '산림 자원', '광물 자원']), () => res('water', 1), () => res('wood', 1), () => res('ore', 1)],
    },
    myth: { say: ['“종이는 공장에서 만드니까', '자원과 상관없어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '종이는 무엇으로 만들까요?', why: '맞아요! 종이는 <em>나무</em>(산림 자원)로 만들어요.' },
    prac: [
      { q: '나무를 잘라 <em>가구</em>를 만들 때 이용한 자원은?', opts: ['산림 자원', '광물 자원', '물 자원'], hint: '나무가 모여 있는 곳은?', why: '맞아요! <em>산림</em> 자원이에요.', art: s => res('wood', s ? 1 : 0) },
      { q: '<em>광물 자원</em>으로 만든 것은?', opts: ['알루미늄 캔', '나무 의자', '종이 공책'], hint: '땅속 돌에서 나온 금속이에요.', why: '맞아요! <em>알루미늄</em>은 광물에서 얻어요.' },
      { q: '<em>자원</em>에 대한 설명으로 옳은 것은?', opts: ['자연에서 얻어 생활에 이용해요', '사람이 마음대로 만들 수 있어요', '생활에는 필요 없어요'], hint: '세 가지 예의 공통점은?', why: '맞아요! <em>자연에서</em> 얻어요.' },
    ],
    names: ['가구', '광물 자원', '자원의 뜻'],
    explain: { q: '지금 앞에 있는 물건 하나가 <em>어떤 자원</em>에서 왔는지 말해 봐요.', wonders: ['플라스틱은 무엇으로 만들까?', '흙도 자원일까?', '자원이 없으면 어떻게 될까?'] },
    done: '생활 속 자원을 찾았어요!',
    talk: ['식탁 위 물건이 어떤 자원에서 왔는지 함께 맞혀 볼까?', '“하루 동안 물 없이 지낸다면?”'],
    limits: ['물건 하나에는 여러 자원이 함께 쓰이기도 해요.'],
  });

  /* ---------- s5242 자원은 무한할까 ---------- */
  function limit(k, p) {
    const end = p >= .85, v = ease(seg(p, .1, .8));
    let body = '', title = '', res_ = '';
    if (k === 'under') { title = '땅속 지하수'; res_ = '채워지는 것보다 빨리 쓰면 줄어요'; const top = lerp(260, 390, v); body = `<path d="M0 230 H800 V500 H0Z" fill="#d9b98d"/><path d="M120 ${f(top)} q140 -14 280 0 t280 0 V440 H120Z" fill="#74c0fc" opacity=".9"/><path d="M120 250 V440 H680 V250" fill="none" stroke="#8a6116" stroke-width="6" ${RJ}/><g ${RJ}><path d="M386 140 h28 V420" fill="none" stroke="#495057" stroke-width="12"/><path d="M400 140 h80 v30" fill="none" stroke="#495057" stroke-width="12"/>${p > 0 && !end ? '<path d="M480 184 v40" stroke="#4dabf7" stroke-width="14"/>' : ''}</g>`; }
    else if (k === 'forest') { title = '숲의 나무를 베면'; res_ = '자라는 데 오래 걸려 숲이 줄어요'; const n = Math.round(v * 8); body = `${ground(400)}${Array.from({ length: 12 }, (_, i) => { const x = 80 + (i % 6) * 128, y = i < 6 ? 300 : 420; return (i * 5) % 12 < n ? `<g ${RJ}><path d="M${x - 16} ${y} v-24 q16 -8 32 0 v24Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="4"/></g>` : tree(x, y, .65); }).join('')}`; }
    else { title = '땅속 광물을 캐면'; res_ = '캐낸 만큼 다시 생기지 않아요'; const n = Math.round((1 - v * .75) * 24); body = `<path d="M0 200 H800 V500 H0Z" fill="#d9b98d"/>${Array.from({ length: n }, (_, i) => { const x = 150 + (i % 8) * 70, y = 400 - Math.floor(i / 8) * 64; return `<path d="M${x - 28} ${y} l10 -30 24 -10 22 18 2 22Z" fill="#adb5bd" stroke="#495057" stroke-width="4" ${RJ}/>`; }).join('')}<g ${RJ}><path d="M640 190 l60 -90" stroke="#8a5a33" stroke-width="12"/><path d="M660 90 q50 0 72 44" fill="none" stroke="#495057" stroke-width="12"/></g>`; }
    return svg(`${bg()}${body}${chip(400, 56, title, 36)}${end ? good(res_, 32) : ''}`, title);
  }
  room({
    id: 's5242',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${tap(330, 190, true)}${chip(400, 100, '틀면 언제까지나 나올까?', 40)}`, '물이 나오는 수도꼭지'),
    hook: ['수도꼭지를 틀면 물이 계속 나와요. 자원은 <em>아무리 써도</em> 괜찮을까요?', '땅속과 숲을 들여다봐요.'],
    first: { q: '자원을 <em>계속 쓰면</em> 어떻게 될까?', opts: ['쓴 만큼 바로 다시 생겨요', '점점 줄어들 수 있어요', '더 많아져요'] },
    trials: {
      head: '<em>많이 쓰면</em> 어떻게 되는지 봐요.', cols: 'c3',
      cases: [
        { k: 'under', btn: '💧 지하수', q: '<em>지하수</em>를 계속 퍼 올리면?', picks: ['점점 낮아져요', '늘 그대로예요'], whys: ['채워지는 데 오래 걸려서', '비가 오니까'], go: '💧 퍼 올리기', ms: 5500, play: p => limit('under', p), name: '지하수', what: '줄어들어요', note: '채워지는 데 오래 걸려요' },
        { k: 'forest', btn: '🌲 숲', q: '나무를 <em>빨리 많이</em> 베면?', picks: ['숲이 줄어요', '바로 다시 자라요'], whys: ['나무는 천천히 자라서', '씨가 떨어지니까'], go: '🪓 베기', ms: 5500, play: p => limit('forest', p), name: '숲', what: '줄어들어요', note: '다시 자라는 데 수십 년' },
        { k: 'mine', btn: '⛏️ 광물', q: '땅속 <em>광물</em>을 계속 캐면?', picks: ['남은 양이 줄어요', '캐낸 만큼 생겨요'], whys: ['만들어지는 데 아주 오래 걸려서', '땅이 넓으니까'], go: '⛏️ 캐기', ms: 5500, play: p => limit('mine', p), name: '광물', what: '줄어들어요', note: '다시 생기기 어려워요' },
      ],
      after: '자원은 끝없이 있지 않아요. 생기는 것보다 빨리 쓰면 줄어들어요. 그래서 지금 쓰는 사람도, 나중에 살 사람도 쓸 수 있게 아껴 써야 해요.',
    },
    concept: {
      cards: ['자원의 양은 <em>정해져</em> 있거나 천천히 생겨요.', '지하수와 숲도 <em>빨리 쓰면</em> 줄어요.', '광물은 다시 생기는 데 <em>아주 오래</em> 걸려요.', '그래서 자원을 <em>아껴</em> 써야 해요.'],
      art: [() => limit('mine', 1), () => limit('under', 1), () => limit('forest', 1), () => list('왜 아낄까?', ['쓸 수 있는 양에는 끝이 있어요', '나중 사람도 써야 해요', '아끼면 오래 쓸 수 있어요'])],
    },
    myth: { say: ['“물은 지구에 많으니까', '마음껏 써도 돼.”'], q: '친구의 말은 어떨까요?', right: false, hint: '지하수를 퍼 올렸을 때를 떠올려요.', why: '맞아요! 우리가 <em>쓸 수 있는 물</em>은 줄어들 수 있어요.' },
    prac: [
      { q: '<em>자원</em>에 대한 설명으로 옳은 것은?', opts: ['끝없이 있는 것이 아니에요', '아무리 써도 줄지 않아요', '광물은 금방 다시 생겨요'], hint: '세 실험의 끝을 떠올려요.', why: '맞아요! <em>한정</em>되어 있어요.' },
      { q: '숲의 나무를 벤 뒤 해야 할 일로 알맞은 것은?', opts: ['나무를 다시 심고 아껴 써요', '더 빨리 베어요', '아무것도 안 해도 내일 자라요'], hint: '나무는 얼마나 천천히 자랄까요?', why: '맞아요! <em>심고 아끼기</em>.', art: s => limit('forest', s ? 1 : 0) },
      { q: '지하수를 <em>채워지는 것보다 빨리</em> 쓰면?', opts: ['지하수가 줄어요', '지하수가 늘어요', '달라지지 않아요'], hint: '파란 높이를 떠올려요.', why: '맞아요! <em>줄어요</em>.', art: s => limit('under', s ? 1 : 0) },
    ],
    names: ['자원의 양', '숲', '지하수'],
    explain: { q: '자원을 <em>아껴 써야 하는 까닭</em>을 내 말로 말해 봐요.', wonders: ['물은 돌고 도는데 왜 부족할까?', '종이를 아끼면 숲에 좋을까?', '바닷물은 마실 수 없을까?'] },
    done: '자원을 아껴야 하는 까닭을 알았어요!',
    talk: ['양치할 때 컵을 쓰면 물이 얼마나 덜 드는지 함께 재 볼까?', '“오늘 아낄 수 있는 것 하나는?”'],
    limits: ['그림은 줄어드는 모습을 나타낸 것이에요. 실제 남은 양이나 기간을 뜻하지 않아요.'],
  });

  /* ---------- s5243 재생에너지 ---------- */
  function renew(k, p) {
    const on = p >= .75, a = p * 900, end = p >= .85;
    const NAMES = { sun: ['햇빛을 받는 판', '태양 에너지'], wind: ['바람에 도는 날개', '풍력 에너지'], water: ['떨어지는 물', '수력 에너지'], sea: ['밀려오는 바닷물', '해양 에너지'], bio: ['음식물 찌꺼기와 가축 분뇨', '바이오 에너지'], geo: ['땅속의 뜨거운 열', '지열 에너지'] };
    let body = '';
    if (k === 'sun') body = `${ground(420)}${sun(160, 180, 48)}${p > .05 ? [0, 1, 2].map(i => `<path d="M${220 + i * 14} ${200 + i * 26} L${400 + i * 40} ${300}" stroke="#fab005" stroke-width="7" stroke-dasharray="18 14" stroke-dashoffset="${f(-p * 300)}" ${RJ}/>`).join('') : ''}<g ${RJ}><path d="M360 380 L420 290 H600 L540 380Z" fill="#1c7ed6" stroke="#0b4a85" stroke-width="6"/><path d="M420 380 L480 290 M480 380 L540 290 M390 335 H570" stroke="#a5d8ff" stroke-width="4"/><path d="M450 380 v36" stroke="#495057" stroke-width="12"/></g>${bulb(680, 250, on)}`;
    else if (k === 'wind') body = `${ground(420)}${p > .05 ? [140, 220, 300].map(y => `<path d="M${f(40 + (p * 300) % 80)} ${y} q50 -18 100 0 t100 0" fill="none" stroke="#74c0fc" stroke-width="9" ${RJ}/>`).join('') : ''}${turbine(430, 420, a)}${bulb(680, 250, on)}`;
    else if (k === 'water') body = `<path d="M0 180 H260 V500 H0Z" fill="#74c0fc"/><path d="M260 130 h60 l40 370 h-100Z" fill="#adb5bd" stroke="#495057" stroke-width="6" ${RJ}/>${p > .05 ? `<path d="M300 200 C360 220 380 300 400 390" fill="none" stroke="#4dabf7" stroke-width="26" stroke-dasharray="30 12" stroke-dashoffset="${f(-p * 500)}" ${RJ}/>` : ''}<path d="M340 440 H800 V500 H340Z" fill="#74c0fc"/><g transform="rotate(${f(a)} 430 400)" ${RJ}><circle cx="430" cy="400" r="14" fill="#495057"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(d => `<path transform="rotate(${d} 430 400)" d="M430 386 v-36 q14 2 14 16" fill="none" stroke="#495057" stroke-width="9"/>`).join('')}</g>${bulb(650, 250, on)}`;
    else if (k === 'sea') body = `<path d="M0 ${f(330 - Math.sin(p * 14) * 26)} q100 -30 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#4dabf7"/><g ${RJ}><path d="M370 210 h60 V440 h-60Z" fill="#f1f3f5" stroke="#495057" stroke-width="6"/></g><g transform="rotate(${f(a)} 400 400)" ${RJ}>${[0, 120, 240].map(d => `<path transform="rotate(${d} 400 400)" d="M394 396 C380 370 390 340 402 336 C412 356 412 380 407 398Z" fill="#fff" stroke="#0b4a85" stroke-width="4"/>`).join('')}<circle cx="400" cy="400" r="10" fill="#495057"/></g>${bulb(620, 180, on)}`;
    else if (k === 'bio') body = `${ground(420)}<g ${RJ}><path d="M90 320 h150 l-16 90 h-118Z" fill="#8a5a33" stroke="#4a2f1a" stroke-width="6"/><path d="M110 320 q20 -44 46 -8 q26 -40 52 0 q14 -10 22 8Z" fill="#82c91e" stroke="#2b8a3e" stroke-width="5"/><path d="M350 420 V280 q70 -64 140 0 V420Z" fill="#ced4da" stroke="#495057" stroke-width="6"/></g>${p > .2 ? `${arrow(256, 360, 336, 360, '#047857', 12)}${arrow(506, 340, 586, 340, '#047857', 12)}` : ''}<g ${RJ}><path d="M610 410 h120 v-18 h-120Z" fill="#495057"/>${on ? '<path d="M640 390 q-10 -30 8 -52 q4 18 14 22 q0 -30 22 -46 q-4 26 14 42 q14 16 4 34Z" fill="#4dabf7" stroke="#1864ab" stroke-width="4"/>' : ''}</g>`;
    else body = `<path d="M0 260 H800 V500 H0Z" fill="#d9b98d"/><path d="M0 420 q200 -30 400 0 t400 0 V500 H0Z" fill="#ff8787"/>${house(560, 262, 1)}<g ${RJ}><path d="M520 262 V440 q20 24 40 0 V262" fill="none" stroke="#c92a2a" stroke-width="10"/></g>${p > .15 ? [0, 1, 2].map(i => arrow(440 - i * 90, 410 - (p * 60) % 30, 440 - i * 90, 340 - (p * 60) % 30, '#e8590c', 11)).join('') : ''}${on ? '<path d="M536 200 q14 -18 0 -34 M566 206 q14 -18 0 -34 M596 200 q14 -18 0 -34" fill="none" stroke="#e8590c" stroke-width="7" stroke-linecap="round"/>' : ''}`;
    return svg(`${bg()}${body}${chip(400, 56, NAMES[k][0], 34)}${end ? chip(400, 116, NAMES[k][1], 46, '#c2255c') : ''}`, NAMES[k][0]);
  }
  const rcase = (k, btn, q, picks, whys, name, what, note) => ({ k, btn, q, picks, whys, go: '▶️ 보기', ms: 4500, play: p => renew(k, p), name, what, note });
  room({
    id: 's5243',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${turbine(560, 420, 20, .9)}${sun(150, 150, 46)}${bulb(330, 300, false)}${chip(400, 80, '써도 줄지 않는 에너지가 있을까?', 36)}`, '해와 큰 바람개비와 꺼진 전구'),
    hook: ['석탄과 석유는 쓰면 줄어요. 아무리 써도 <em>없어지지 않는</em> 것으로 불을 켤 수는 없을까요?', '여섯 가지를 찾아봐요.'],
    first: { q: '<em>써도 계속 다시 얻을 수 있는</em> 것은?', opts: ['석유', '햇빛과 바람', '석탄'] },
    trials: {
      head: '무엇에서 <em>에너지</em>를 얻는지 봐요.',
      cases: [
        rcase('sun', '☀️ 햇빛', '햇빛의 빛과 열로 얻는 것은?', ['태양 에너지', '지열 에너지'], ['해를 태양이라고 해서', '뜨거우니까'], '햇빛', '태양 에너지', '빛과 열을 이용해요'),
        rcase('wind', '🍃 바람', '바람으로 날개를 돌려 얻는 것은?', ['풍력 에너지', '수력 에너지'], ['바람 풍(風) 자라서', '빙글빙글 도니까'], '바람', '풍력 에너지', '바람의 힘'),
        rcase('water', '💦 떨어지는 물', '높은 곳에서 떨어지는 물로 얻는 것은?', ['수력 에너지', '풍력 에너지'], ['물 수(水) 자라서', '바퀴가 도니까'], '물', '수력 에너지', '움직이는 물'),
        rcase('sea', '🌊 바다', '바닷물의 움직임으로 얻는 것은?', ['해양 에너지', '지열 에너지'], ['바다를 해양이라고 해서', '바닷속이 깊으니까'], '바닷물', '해양 에너지', '파도, 밀물·썰물'),
        rcase('bio', '🌽 찌꺼기', '식물·농사 찌꺼기, 가축 분뇨로 얻는 것은?', ['바이오 에너지', '태양 에너지'], ['생물에서 나온 것이라서', '햇빛에 말리니까'], '찌꺼기', '바이오 에너지', '버릴 것을 연료로'),
        rcase('geo', '🌋 땅속', '땅속의 열로 얻는 것은?', ['지열 에너지', '해양 에너지'], ['땅 지(地) 자라서', '바다 밑도 땅이라서'], '땅속 열', '지열 에너지', '난방에도 써요'),
      ],
      after: '태양, 수력, 풍력, 해양, 바이오, 지열 에너지를 재생에너지라고 해요. 써도 다시 얻을 수 있어 없어지지 않고, 환경을 적게 더럽혀요.',
    },
    concept: {
      cards: ['<em>재생에너지</em>: 써도 다시 얻을 수 있는 에너지', '<em>태양</em>(빛·열), <em>풍력</em>(바람), <em>수력</em>(물)', '<em>해양</em>(바닷물), <em>지열</em>(땅속 열)', '<em>바이오</em>(식물·찌꺼기·분뇨)'],
      art: [() => list('재생에너지', ['태양 · 풍력 · 수력', '해양 · 바이오 · 지열', '없어지지 않고 환경에 좋아요']), () => renew('wind', 1), () => renew('geo', 1), () => renew('bio', 1)],
    },
    myth: { say: ['“석탄도 땅에서 나오니까', '지열 에너지야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '지열은 무엇을 쓰는 것이었나요?', why: '맞아요! 지열은 땅속의 <em>열</em>이에요. 석탄은 태우면 없어져요.' },
    prac: [
      { q: '다음 중 <em>재생에너지가 아닌</em> 것은?', opts: ['천연가스', '풍력', '지열'], hint: '태우면 없어지는 것을 찾아요.', why: '맞아요! <em>천연가스</em>는 쓰면 줄어요.' },
      { q: '땅속의 <em>뜨거운 열</em>을 이용하는 것은?', opts: ['지열 에너지', '해양 에너지', '수력 에너지'], hint: '지(地)는 땅이에요.', why: '맞아요! <em>지열</em>.', art: s => renew('geo', s ? 1 : 0) },
      { q: '<em>재생에너지</em>의 공통점은?', opts: ['써도 없어지지 않고 환경오염이 적어요', '태워서 연기를 많이 내요', '쓸수록 빨리 줄어요'], hint: '여섯 가지를 떠올려요.', why: '맞아요!' },
    ],
    names: ['아닌 것', '땅속 열', '공통점'],
    explain: { q: '우리 동네에 어울리는 <em>재생에너지</em> 하나를 고르고 까닭을 말해 봐요.', wonders: ['밤에는 태양 에너지를 어떻게 쓸까?', '바람이 없으면?', '우리 집에도 달 수 있을까?'] },
    done: '재생에너지 여섯 가지를 만났어요!',
    talk: ['나들이 길에 태양 전지판이나 풍력 발전기를 찾아 볼까?', '“바닷가 마을에는 무엇이 어울릴까?”'],
    limits: ['재생에너지 시설도 만들 때 자원이 들고, 날씨나 장소의 영향을 받아요.'],
  });

  /* ---------- s5244 재생에너지를 쓰는 까닭 ---------- */
  function compare(k, p) {
    const end = p >= .85, v = seg(p, .1, .8);
    const smoke = (x, y) => Array.from({ length: Math.round(v * 16) }, (_, i) => `<circle cx="${f(x + rnd(i, 40) - 20 + i * 5)}" cy="${f(y - i * 6.5)}" r="${f(10 + i * 1.3)}" fill="#868e96" opacity=".6"/>`).join('');
    const fuel = (x, y, label) => { const h = 150 * (1 - v * .7); return `<g ${RJ}><path d="M${x} ${y} h70 v-160 h-70Z" fill="#fff" stroke="#495057" stroke-width="6"/><path d="M${x + 6} ${f(y - 6)} h58 v${f(-h)} h-58Z" fill="#495057"/></g>${chip(x + 35, y - 182, label, 28)}`; };
    let body = '', title = '', res_ = '';
    if (k === 'old') { title = '석탄·석유·천연가스를 태우면'; res_ = '점점 줄고, 공기를 더럽혀요'; body = `${ground(420)}<g ${RJ}><path d="M250 420 V310 h60 v50 l60 -50 v50 l60 -50 V420Z" fill="#ced4da" stroke="#495057" stroke-width="6"/><path d="M270 310 V240 h26 v70" fill="#adb5bd" stroke="#495057" stroke-width="6"/></g>${smoke(283, 226)}${fuel(600, 400, '남은 연료')}`; }
    else { title = '바람·햇빛·땅속 열을 쓰면'; res_ = '계속 쓸 수 있고, 공기가 깨끗해요'; body = `${ground(420)}${turbine(200, 420, p * 900, .8)}${sun(660, 170, 36)}<g ${RJ}><path d="M330 400 L372 340 H500 L458 400Z" fill="#1c7ed6" stroke="#0b4a85" stroke-width="6"/><path d="M372 400 L414 340 M416 400 L458 340" stroke="#a5d8ff" stroke-width="4"/></g>${house(600, 420, .8)}`; }
    return svg(`${bg()}${body}${chip(400, 56, title, 34)}${end ? good(res_, 32) : ''}`, title);
  }
  room({
    id: 's5244',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}<g ${RJ}><path d="M150 420 V330 h120 v90Z M170 330 V260 h26 v70" fill="#ced4da" stroke="#495057" stroke-width="6"/></g>${turbine(590, 420, 30, .9)}${chip(400, 90, '둘 다 전기를 만들 수 있다면?', 38)}`, '굴뚝 있는 건물과 바람개비'),
    hook: ['석탄으로도, 바람으로도 전기를 만들어요. 왜 사람들은 <em>바람과 햇빛</em>을 더 쓰려고 할까요?', '두 방법을 오래 써 봐요.'],
    first: { q: '<em>오래오래</em> 쓰기에 좋은 방법은?', opts: ['태우면 없어지는 연료', '다시 얻을 수 있는 재생에너지', '어느 쪽이든 똑같아요'] },
    trials: {
      head: '두 방법을 <em>오래</em> 쓰면 어떻게 될까요?',
      cases: [
        { k: 'old', btn: '🏭 태우기', q: '석탄·석유를 <em>계속 태우면</em>?', picks: ['줄어들고 오염이 생겨요', '그대로 남고 깨끗해요'], whys: ['탄 것은 없어지고 연기가 나서', '땅에 많이 있으니까'], go: '🔥 태우기', ms: 5500, play: p => compare('old', p), name: '석탄·석유·천연가스', what: '줄고, 오염', note: '전기·자동차·난방에 써 왔어요' },
        { k: 'new', btn: '🍃 재생에너지', q: '바람·햇빛·지열을 <em>계속 쓰면</em>?', picks: ['계속 쓸 수 있고 오염이 적어요', '금방 다 없어져요'], whys: ['다시 불고 비치니까', '많이 쓰면 사라져서'], go: '▶️ 돌리기', ms: 5500, play: p => compare('new', p), name: '바람·햇빛·지열', what: '지속 가능, 깨끗', note: '풍력 전기, 태양 자동차, 지열 난방' },
      ],
      after: '석탄·석유·천연가스는 양이 정해져 있고 태울 때 환경을 오염시켜요. 재생에너지는 계속 얻을 수 있고 오염이 적어서, 지속 가능한 생활에 도움이 돼요.',
    },
    concept: {
      cards: ['석탄·석유·천연가스는 <em>양이 정해져</em> 있어요.', '태울 때 <em>환경이 오염</em>돼요.', '재생에너지는 <em>계속</em> 얻고 오염이 적어요.', '<em>지속 가능</em>: 나중 사람도 쓸 수 있게'],
      art: [() => compare('old', 1), () => compare('old', 1), () => compare('new', 1), () => list('지속 가능한 생활', ['풍력으로 전기', '태양으로 가는 자동차', '땅속 열로 난방'])],
    },
    myth: { say: ['“재생에너지를 쓰면', '전기를 마음껏 낭비해도 돼.”'], q: '친구의 말은 어떨까요?', right: false, hint: '시설을 만들 때도 무엇이 들까요?', why: '맞아요! 재생에너지도 <em>아껴</em> 써야 해요.' },
    prac: [
      { q: '<em>지속 가능한</em> 방법끼리 짝지은 것은?', opts: ['풍력 발전과 태양 자동차', '석탄 발전과 석유 자동차', '석유 난방과 가스 난방'], hint: '없어지지 않는 것을 써야 해요.', why: '맞아요!' },
      { q: '재생에너지를 이용하려는 까닭으로 알맞은 것은?', opts: ['자원이 한정되어 있고 환경을 지키려고', '연기를 더 많이 내려고', '석유를 더 빨리 쓰려고'], hint: '두 방법의 차이를 떠올려요.', why: '맞아요!', art: s => compare('new', s ? 1 : 0) },
      { q: '석탄을 태워 전기를 만들 때의 <em>문제점</em>은?', opts: ['공기가 오염되고 석탄이 줄어요', '석탄이 점점 늘어요', '바람이 있어야만 해요'], hint: '굴뚝과 남은 연료를 떠올려요.', why: '맞아요!', art: s => compare('old', s ? 1 : 0) },
    ],
    names: ['지속 가능', '쓰는 까닭', '석탄의 문제'],
    explain: { q: '<em>재생에너지를 써야 하는 까닭</em>을 두 가지 말해 봐요.', wonders: ['전기 자동차는 깨끗할까?', '재생에너지의 어려움은?', '우리나라는 무엇을 많이 쓸까?'] },
    done: '재생에너지를 쓰는 까닭을 알았어요!',
    talk: ['집에서 전기를 가장 많이 쓰는 것은 무엇일지 찾아 볼까?', '“전기가 하루 없다면?”'],
    limits: ['그림의 연료 양은 줄어드는 모습을 나타낸 것이에요. 실제 남은 양이 아니에요.'],
  });

  /* ---------- s5245 자원을 효율적으로 ---------- */
  function save(k, p) {
    const end = p >= .85, mv = p > .15;
    let body = '', title = '', res_ = '';
    if (k === 'less') { title = '샤워기를 절수형으로'; res_ = '절약: 처음부터 적게 써요'; const v = seg(p, .15, .85); body = `<g ${RJ}><path d="M120 150 h60 q30 0 30 30 v10 M180 190 h60 l12 24 h-84Z" fill="#ced4da" stroke="#495057" stroke-width="6"/><path d="M480 150 h60 q30 0 30 30 v10 M540 190 h60 l12 24 h-84Z" fill="#ced4da" stroke="#495057" stroke-width="6"/></g>${p > 0 ? [0, 1, 2, 3, 4, 5].map(i => `<path d="M${178 + i * 14} 222 v60" stroke="#4dabf7" stroke-width="8" stroke-dasharray="14 8" stroke-dashoffset="${f(-p * 300)}"/>`).join('') + [0, 1, 2].map(i => `<path d="M${548 + i * 20} 222 v60" stroke="#4dabf7" stroke-width="6" stroke-dasharray="10 14" stroke-dashoffset="${f(-p * 300)}"/>`).join('') : ''}${liquid(210, 420, 150, v * 110, '#74c0fc')}${glass(210, 420, 150, 130)}${liquid(570, 420, 150, v * 50, '#74c0fc')}${glass(570, 420, 150, 130)}${chip(210, 460, '보통', 28)}${chip(570, 460, '절수형', 28)}`; }
    else if (k === 'again') { title = '다 먹은 통조림 캔'; res_ = '재사용: 모양 그대로 다시 써요'; body = `${desk(420)}${mv ? `${can(400, 420, 2)}<g ${RJ}><path d="M366 250 L350 182 M400 244 L404 172 M434 250 L456 186" stroke="#fab005" stroke-width="14"/><path d="M350 182 l-6 -22 M404 172 l2 -22 M456 186 l10 -20" stroke="#495057" stroke-width="10"/></g>` : can(400, 420, 2)}`; }
    else { title = '다 마신 우유갑'; res_ = '재활용: 녹여 새 물건으로 만들어요'; body = `${desk(420)}<g ${RJ}><path d="M130 420 V290 l40 -46 40 46 V420Z M130 290 h80" fill="#fff" stroke="#1971c2" stroke-width="7"/></g>${mv ? `${arrow(250, 340, 330, 340, '#047857', 12)}<g ${RJ}><path d="M360 300 q40 -30 90 0 v100 h-90Z" fill="#adb5bd" stroke="#495057" stroke-width="6"/><path d="M370 330 q30 14 70 0" fill="none" stroke="#fff" stroke-width="6"/></g>${arrow(480, 340, 560, 340, '#047857', 12)}<g ${RJ}><path d="M590 310 h90 v100 h-90Z" fill="#fff" stroke="#868e96" stroke-width="6"/><ellipse cx="635" cy="310" rx="45" ry="14" fill="#f1f3f5" stroke="#868e96" stroke-width="6"/><ellipse cx="635" cy="310" rx="14" ry="5" fill="#868e96"/><path d="M680 320 q26 20 18 70" fill="none" stroke="#868e96" stroke-width="6"/></g>` : ''}`; }
    return svg(`${bg('#fdf3e3')}${body}${chip(400, 56, title, 36)}${end ? good(res_, 32, 400, 110) : ''}`, title);
  }
  room({
    id: 's5245',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}${can(230, 420, 1.3)}<g ${RJ}><path d="M470 420 V290 l40 -46 40 46 V420Z M470 290 h80" fill="#fff" stroke="#1971c2" stroke-width="7"/></g>${chip(400, 120, '버리기 전에 할 수 있는 일은?', 38)}`, '빈 캔과 우유갑'),
    hook: ['빈 캔과 우유갑, 그냥 버리면 끝이에요. <em>한 번 더</em> 살릴 수 있을까요?', '자원을 알뜰하게 쓰는 방법을 찾아요.'],
    first: { q: '자원을 <em>효율적으로</em> 쓴다는 것은?', opts: ['많이 쓰고 많이 버리기', '낭비를 줄이고 알뜰하게 쓰기', '아무것도 안 쓰기'] },
    trials: {
      head: '세 가지 <em>알뜰한 방법</em>이에요.', cols: 'c3',
      cases: [
        { k: 'less', btn: '🚿 절수 샤워기', q: '절수 샤워기로 바꾸면?', picks: ['물을 적게 써요', '쓴 물을 다시 마셔요'], whys: ['물줄기가 덜 나오니까', '모였다가 나오니까'], go: '🚿 틀기', ms: 5000, play: p => save('less', p), name: '절약', what: '적게 쓰기', note: '절수 샤워기, 컵 쓰기' },
        { k: 'again', btn: '🥫 캔 연필꽂이', q: '캔을 <em>연필꽂이</em>로 쓰면?', picks: ['그대로 다시 쓰는 것', '녹여 새로 만드는 것'], whys: ['모양이 그대로라서', '새 물건이 되니까'], go: '✏️ 꽂기', play: p => save('again', p), name: '재사용', what: '다시 쓰기', note: '이면지, 목욕물 다시 쓰기' },
        { k: 'new', btn: '🥛 우유갑', q: '우유갑으로 <em>휴지</em>를 만들면?', picks: ['재활용', '절약'], whys: ['녹여서 새 물건을 만들어서', '우유를 아껴서'], go: '♻️ 만들기', ms: 5000, play: p => save('new', p), name: '재활용', what: '새 물건 만들기', note: '플라스틱·캔·종이·유리 분리배출' },
      ],
      after: '자원을 효율적으로 쓰는 방법에는 절약(적게 쓰기), 재사용(다시 쓰기), 재활용(새 물건으로 만들기)이 있어요. 재활용하려면 종류별로 나누어 버려야 해요.',
    },
    concept: {
      cards: ['<em>절약</em>: 필요한 만큼만 써요.', '<em>재사용</em>: 그대로 다시 써요.', '<em>재활용</em>: 새 물건의 재료로 써요.', '<em>분리배출</em>: 종류별로 나누어요.'],
      art: [() => save('less', 1), () => save('again', 1), () => save('new', 1), () => list('분리배출', ['플라스틱 · 캔', '종이 · 유리', '씻어서 종류별로'])],
    },
    myth: { say: ['“재활용을 하니까', '컵은 한 번 쓰고 버려도 돼.”'], q: '친구의 말은 어떨까요?', right: false, hint: '녹여 만들 때도 에너지가 들어요.', why: '맞아요! 먼저 <em>덜 쓰고 다시 쓰는</em> 것이 좋아요.' },
    prac: [
      { q: '자원을 <em>효율적으로</em> 이용한 것은?', opts: ['통조림 캔으로 연필꽂이 만들기', '새 공책을 한 쪽만 쓰고 버리기', '물을 틀어 놓고 양치하기'], hint: '버릴 것을 살린 것은?', why: '맞아요! <em>재사용</em>.', art: s => save('again', s ? 1 : 0) },
      { q: '<em>재활용</em>에 해당하는 것은?', opts: ['우유갑으로 재생 휴지 만들기', '이면지에 그림 그리기', '물 받아서 쓰기'], hint: '새 물건이 되는 것은?', why: '맞아요!', art: s => save('new', s ? 1 : 0) },
      { q: '“수도꼭지를 <em>틀어 놓고</em> 설거지해요”를 바르게 고치면?', opts: ['물을 받아서 설거지해요', '물을 더 세게 틀어요', '뜨거운 물을 계속 틀어요'], hint: '물을 덜 쓰는 방법은?', why: '맞아요! <em>절약</em>.' },
    ],
    names: ['효율적 이용', '재활용', '설거지'],
    explain: { q: '오늘 내가 할 수 있는 <em>절약·재사용·재활용</em> 한 가지를 말해 봐요.', wonders: ['재활용이 안 되는 것은?', '옷도 다시 쓸 수 있을까?', '음식물 쓰레기는?'] },
    done: '자원을 알뜰하게 쓰는 방법을 알았어요!',
    talk: ['오늘 분리배출을 함께 해 볼까?', '“버리려던 것 중 다시 쓸 수 있는 건?”'],
    limits: ['분리배출 방법은 사는 곳의 안내를 따라요.'],
  });

  /* ---------- s5246 에너지를 효율적으로 ---------- */
  const DATA = { bare: [25, 31, 29, 27, 26], wrap: [25, 33, 32, 30, 29] };
  function model(k, p) {
    const d = DATA[k], n = p <= 0 ? 0 : Math.min(5, 1 + Math.floor(seg(p, .1, .85) * 4.99)), end = p >= .9, wrap = k === 'wrap';
    const rows = d.slice(0, n).map((t, i) => chip(590, 190 + i * 50, `${i * 5}분  ${t}℃`, 36)).join('');
    return svg(`${bg('#fdf3e3')}${desk(440)}${house(230, 440, 1.6, wrap)}${liquid(230, 430, 60, 44, '#ff8787')}${glass(230, 430, 60, 70)}${rows}${chip(400, 56, wrap ? '뽁뽁이로 감싼 집' : '감싸지 않은 집', 36)}${chip(590, 126, '집 안의 온도', 30)}${end ? good(wrap ? '20분 뒤 29℃' : '20분 뒤 26℃', 34, 230, 130) : ''}`, wrap ? '단열한 우유갑 집의 온도 재기' : '단열하지 않은 우유갑 집의 온도 재기');
  }
  room({
    id: 's5246',
    hookArt: () => svg(`${bg('#d0ebff')}${ground(420, '#fff')}${house(230, 420, 1.5)}${house(570, 420, 1.5, true)}${chip(400, 90, '추운 날, 어느 집이 덜 식을까?', 38)}`, '그냥 지은 집과 감싼 집'),
    hook: ['똑같이 난방을 했는데 어떤 집은 <em>금방</em> 추워져요. 왜 그럴까요?', '우유갑 집 두 채로 확인해요.'],
    first: { q: '집에 든 열을 <em>오래 지키려면</em>?', opts: ['창문을 열어 둬요', '벽을 감싸 열이 덜 빠지게 해요', '난방을 계속 세게만 해요'] },
    trials: {
      head: '두 집에 <em>따뜻한 물 100mL</em>씩 넣고 입구를 막아요.',
      cases: [
        { k: 'bare', btn: '🏠 그냥 집', q: '감싸지 않은 집은 <em>20분 뒤</em>?', picks: ['빨리 식어요', '온도가 계속 올라요'], whys: ['열이 벽으로 빠져나가서', '물이 뜨거우니까'], go: '⏱️ 20분 재기', ms: 7000, play: p => model('bare', p), name: '감싸지 않은 집', what: '26℃', note: '31℃까지 올랐다가 내려가요' },
        { k: 'wrap', btn: '🫧 감싼 집', q: '뽁뽁이로 감싼 집은?', picks: ['천천히 식어요', '더 빨리 식어요'], whys: ['공기 방울이 열을 덜 보내서', '비닐이 차가워서'], go: '⏱️ 20분 재기', ms: 7000, play: p => model('wrap', p), name: '뽁뽁이로 감싼 집', what: '29℃', note: '33℃까지 올랐다가 천천히' },
      ],
      after: '벽을 감싸(단열) 열이 잘 빠져나가지 않게 하면 온도가 천천히 변해요. 그러면 난방을 덜 해도 되어 에너지를 아낄 수 있어요. 집 모형의 우유갑은 벽과 지붕, 따뜻한 물은 난방을 뜻해요.',
    },
    concept: {
      cards: ['<em>단열</em>은 온도가 천천히 변하게 해요.', '<em>절약</em>: 창문 닫기, 전원 끄기, 내복, 계단', '<em>햇빛</em> 쓰기: 겨울엔 커튼을 열어요.', '<em>다시 쓰기</em>: 자동차 엔진의 열로 난방'],
      art: [() => model('wrap', 1), () => list('에너지 절약', ['난방할 때 문 닫기', '안 쓰는 전원 끄기', '내복 입기, 계단 걷기']), () => list('햇빛과 열', ['겨울 낮: 커튼 열기', '여름 낮: 블라인드 내리기', '온돌: 불의 열을 방바닥에']), () => list('실천 나누기', ['우리 집에서 한 가지', '학교에서 한 가지', '친구에게 알려 주기'])],
    },
    myth: { say: ['“뽁뽁이가 열을', '만들어 주는 거야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '따뜻한 것은 무엇이었나요?', why: '맞아요! 뽁뽁이는 열이 <em>덜 빠지게</em> 할 뿐이에요.' },
    prac: [
      { q: '집 모형을 감싼 것은 어떤 <em>역할</em>일까?', opts: ['열이 잘 빠져나가지 않게 해요', '열을 새로 만들어요', '물을 차갑게 해요'], hint: '온도가 어떻게 달랐나요?', why: '맞아요! <em>단열</em>이에요.', art: s => model('wrap', s ? 1 : 0) },
      { q: '<em>에너지를 아끼는</em> 행동은?', opts: ['난방할 때 창문과 문 닫기', '빈방 불 켜 두기', '냉장고 문 열어 두기'], hint: '새는 것을 막아요.', why: '맞아요!' },
      { q: '우유갑 집의 <em>따뜻한 물</em>은 실제 집의 무엇일까?', opts: ['난방', '창문', '지붕'], hint: '집을 따뜻하게 하는 것은?', why: '맞아요! <em>난방</em>이에요.' },
    ],
    names: ['단열', '절약 행동', '모형의 물'],
    explain: { q: '우리 집에서 에너지를 아낄 <em>방법 하나</em>와 까닭을 말해 봐요.', wonders: ['여름에도 단열이 좋을까?', '이중창은 왜 쓸까?', '전기 요금은 어디서 볼까?'] },
    done: '에너지를 알뜰하게 쓰는 방법을 알았어요!',
    talk: ['우리 집에서 바람이 새는 곳을 함께 찾아 볼까?', '“오늘 끈 전기 제품은?”'],
    limits: ['따뜻한 물을 쓸 때는 어른과 함께해요.', '온도 값은 한 번의 실험 예시예요.'],
  });
})();
