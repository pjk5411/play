/* =========================================================
   과학 탑 6학년 2학기 「전기의 이용」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 6-2 지도서(2022 개정) 3단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6231 전구 켜기 (2) · s6232 잘 흐르는 물질 (3) · s6233 전지의 수 (4) · s6234 전자석 (5) · s6235 전자석의 성질 (6) · s6236 안전과 절약 (8~)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, hand } = window.SKIT;

  const wire = (d, col = '#e03131') => `<path d="${d}" fill="none" stroke="#343a40" stroke-width="13" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="7" ${RJ}/>`;
  // 전지: flip=false 이면 오른쪽이 +극. 양 끝 좌표는 x-w/2-2, x+w/2+8
  const batt = (x, y, flip = false, w = 124) => { const l = x - w / 2, r = x + w / 2; return `<g ${RJ}>${flip ? `<path d="M${l - 9} ${y - 9} h10 v18 h-10Z" fill="#adb5bd" stroke="#343a40" stroke-width="4"/>` : `<path d="M${r - 1} ${y - 9} h10 v18 h-10Z" fill="#adb5bd" stroke="#343a40" stroke-width="4"/>`}<rect x="${l}" y="${y - 24}" width="${w}" height="48" rx="9" fill="#ffd43b" stroke="#343a40" stroke-width="5"/><path d="M${flip ? l : r - 30} ${y - 22} h30 v44 h-30Z" fill="#495057"/><text x="${flip ? l + 15 : r - 15}" y="${y + 11}" font-size="32" text-anchor="middle" fill="#fff">+</text><text x="${flip ? r - 18 : l + 18}" y="${y + 11}" font-size="32" text-anchor="middle" fill="#343a40">−</text></g>`; };
  // 전구와 소켓: 단자는 (x-44, y+10), (x+44, y+10)
  const bulb = (x, y, lv = 0) => `<g ${RJ}>${lv > 0 ? `<circle cx="${x}" cy="${y - 48}" r="${f(44 + lv * 42)}" fill="#ffe066" opacity="${f(.2 + lv * .45)}"/>` : ''}<path d="M${x - 17} ${y - 8} C${x - 17} ${y - 26} ${x - 36} ${y - 34} ${x - 36} ${y - 56} C${x - 36} ${y - 76} ${x - 20} ${y - 90} ${x} ${y - 90} S${x + 36} ${y - 76} ${x + 36} ${y - 56} C${x + 36} ${y - 34} ${x + 17} ${y - 26} ${x + 17} ${y - 8}Z" fill="${lv > 0 ? (lv > .7 ? '#fff3bf' : '#ffe8a1') : '#f1f3f5'}" stroke="#495057" stroke-width="5"/><path d="M${x - 8} ${y - 10} v-30 l8 -14 8 14 v30" fill="none" stroke="${lv > 0 ? '#e8590c' : '#868e96'}" stroke-width="4"/><path d="M${x - 20} ${y - 8} h40 v10 h-40Z" fill="#ced4da" stroke="#495057" stroke-width="4"/><rect x="${x - 52}" y="${y + 1}" width="104" height="20" rx="6" fill="#69db7c" stroke="#2b8a3e" stroke-width="4"/><circle cx="${x - 44}" cy="${y + 11}" r="6" fill="#adb5bd" stroke="#343a40" stroke-width="3"/><circle cx="${x + 44}" cy="${y + 11}" r="6" fill="#adb5bd" stroke="#343a40" stroke-width="3"/></g>`;
  const sw = (x, y, closed) => `<g ${RJ}><rect x="${x - 42}" y="${y + 4}" width="84" height="16" rx="5" fill="#a5d8ff" stroke="#1864ab" stroke-width="4"/><circle cx="${x - 30}" cy="${y}" r="7" fill="#868e96" stroke="#343a40" stroke-width="3"/><circle cx="${x + 30}" cy="${y}" r="7" fill="#868e96" stroke="#343a40" stroke-width="3"/><path d="M${x - 30} ${y} L${closed ? x + 30 : x + 16} ${closed ? y - 2 : y - 40}" stroke="#495057" stroke-width="9"/></g>`;

  /* ---------- s6231 전구 켜기 ---------- */
  function circ(k, p) {
    const done = p > .3, on = k === 'ok' && done, end = p >= .75;
    const L = 'M338 380 H240 V181 H356', R = 'M470 380 H560 V181 H444';
    let w = '';
    if (k === 'ok') w = wire(L, '#1c7ed6') + wire(R);
    else if (k === 'cut') w = wire(L, '#1c7ed6') + wire('M470 380 H560 V300') + wire('M560 252 V181 H444');
    else if (k === 'same') w = wire(R) + wire('M470 380 L500 440 H240 V181 H356', '#1c7ed6');
    else w = wire(R) + wire('M338 380 H240 V250 L262 214', '#1c7ed6');
    const title = { ok: '① 두 끝을 이어 고리 모양', cut: '② 전선 한 곳이 끊어짐', same: '③ 전지 한쪽 끝에만 연결', one: '④ 전구 한쪽에만 연결' }[k];
    return svg(`${bg('#f8f9fa')}${w}${batt(400, 380)}${bulb(400, 170, on ? .9 : 0)}${chip(400, 48, title, 32)}${end ? good(on ? '불이 켜져요' : '불이 켜지지 않아요', 36, 400, 486) : ''}`, title);
  }
  const loopPic = () => svg(`${bg('#fff9db')}${wire('M338 380 H240 V181 H356', '#1c7ed6')}${wire('M470 380 H560 V181 H444')}${batt(400, 380)}${bulb(400, 170, .9)}<path d="M200 130 H600 V440 H200Z" fill="none" stroke="#e8590c" stroke-width="6" stroke-dasharray="18 14"/>${chip(400, 48, '끊어진 곳 없는 길 = 전기 회로', 34)}`, '끊어지지 않게 이어진 전기 회로');
  const cc1 = (k, btn, q, on, whys, name) => ({ k, btn, q, picks: on ? ['켜져요', '안 켜져요'] : ['안 켜져요', '켜져요'], whys, go: '🔌 연결해 보기', ms: 3800, play: p => circ(k, p), name, what: on ? '켜짐' : '안 켜짐', note: '' });
  room({
    id: 's6231',
    hookArt: () => svg(`${bg('#f8f9fa')}${batt(280, 370)}${bulb(540, 300, 0)}${wire('M360 420 q40 -70 120 -30', '#1c7ed6')}${chip(400, 90, '전지와 전구, 어떻게 이어야 켜질까?', 36)}`, '흩어진 전지와 전구와 전선'),
    hook: ['전지, 전구, 전선이 있어요. 아무렇게나 이어도 <em>불이 켜질까요?</em>', '네 가지 방법으로 이어 봐요.'],
    first: { q: '전구에 불이 켜지려면?', opts: ['전지와 전구가 가까우면 돼요', '전지와 전구가 끊어지지 않게 이어져야 해요', '전선이 한 가닥만 닿으면 돼요'] },
    trials: {
      head: '<em>네 가지</em> 연결을 하나씩 확인해요.',
      cases: [
        cc1('ok', '① 고리 모양', '전지 <em>양 끝</em>과 전구 <em>두 곳</em>을 이으면?', true, ['길이 이어져 있어서', '전선이 두 개라서'], '① 고리'),
        cc1('cut', '② 끊어진 선', '전선이 <em>한 곳 끊어지면</em>?', false, ['길이 끊겨서', '전선이 하나 더 있어서'], '② 끊긴 선'),
        cc1('same', '③ 전지 한쪽', '두 전선을 모두 전지 <em>+쪽에만</em> 이으면?', false, ['다른 끝이 빠져서', '전선이 두 개니까'], '③ 전지 한쪽'),
        cc1('one', '④ 전구 한쪽', '전구에 전선이 <em>하나만</em> 닿으면?', false, ['들어온 길만 있어서', '하나라도 닿았으니까'], '④ 전구 한쪽'),
      ],
      after: '전지의 양 끝과 전구의 두 곳이 끊어지지 않게 이어져야 전기가 흘러 불이 켜져요. 이렇게 전기가 흐를 수 있게 이은 것을 전기 회로라고 해요.',
    },
    concept: {
      cards: ['<em>전기 회로</em>: 전기 부품을 이어 전기가 흐르게 한 것', '전지의 <em>양쪽 끝</em>이 모두 이어져야 해요.', '전구의 <em>두 곳</em>이 모두 이어져야 해요.', '한 곳이라도 <em>끊기면</em> 꺼져요.'],
      art: [() => loopPic(), () => circ('ok', 1), () => circ('one', 1), () => circ('cut', 1)],
    },
    myth: { say: ['“전선이 두 개만 있으면', '언제나 불이 켜져.”'], q: '친구의 말은 맞을까요?', right: false, hint: '③번을 떠올려요.', why: '맞아요! <em>어디에</em> 잇는지가 중요해요.' },
    prac: [
      { q: '불이 <em>켜지는</em> 것은?', opts: ['전지 양 끝과 전구 두 곳을 고리처럼 이음', '전선 한 곳이 끊어짐', '전지 한쪽 끝에만 이음'], hint: '끊어진 곳 없는 길을 찾아요.', why: '맞아요!', art: s => circ('ok', s ? 1 : 0) },
      { q: '전기가 흐르도록 부품을 이은 것은?', opts: ['전기 회로', '전기 고리', '전자석'], hint: '돌 회(回), 길 로(路).', why: '맞아요!' },
      { q: '켜지던 전구의 전선이 빠지면?', opts: ['꺼져요', '더 밝아져요', '그대로예요'], hint: '길이 끊겼어요.', why: '맞아요!', art: s => circ('cut', s ? 1 : 0) },
    ],
    names: ['켜지는 회로', '회로', '전선이 빠지면'],
    explain: { q: '전구에 불을 켜는 <em>연결 방법</em>을 말로 설명해 봐요.', wonders: ['손전등 속은 어떨까?', '스위치는 무슨 일을 할까?', '전구 속 가는 선은?'] },
    done: '전기 회로를 알았어요!',
    talk: ['손전등을 열어 전지가 놓인 방향을 함께 볼까?', '“어디가 끊기면 안 켜질까?”'],
    limits: ['전지의 두 끝을 전선으로 바로 잇지 않아요. 뜨거워져 위험해요.', '콘센트 전기로는 절대 실험하지 않아요.'],
  });

  /* ---------- s6232 도체와 부도체 ---------- */
  const OBJ = {
    nail: ['쇠못', true, `<g ${RJ}><path d="M296 394 h180 l26 6 -26 6 h-180Z" fill="#adb5bd" stroke="#495057" stroke-width="4"/><path d="M288 382 v36" stroke="#495057" stroke-width="12"/></g>`],
    foil: ['알루미늄 포일', true, `<path d="M292 384 l40 8 36 -10 44 12 40 -8 46 6 -6 24 -52 -4 -40 10 -46 -10 -58 6Z" fill="#dee2e6" stroke="#868e96" stroke-width="4" ${RJ}/>`],
    wood: ['나무젓가락', false, `<path d="M292 390 H504 V410 H292Z" fill="#e8b97a" stroke="#8a5a33" stroke-width="5" ${RJ}/>`],
    ruler: ['플라스틱 자', false, `<g ${RJ}><path d="M292 382 H504 V418 H292Z" fill="#a5d8ff" fill-opacity=".75" stroke="#1971c2" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${304 + i * 14} 382 v${i % 2 ? 9 : 15}" stroke="#1971c2" stroke-width="3"/>`).join('')}</g>`],
    blade: ['가위의 날', true, `<g ${RJ}><path d="M270 399 L460 388 H512 C526 388 530 380 530 366 V352 H512 V364 C512 372 508 388 496 412 H460 L270 401Z" fill="#ced4da" stroke="#495057" stroke-width="4"/><ellipse cx="521" cy="322" rx="22" ry="30" fill="none" stroke="#f06595" stroke-width="14"/><circle cx="478" cy="400" r="6" fill="#343a40"/></g>`],
    handle: ['가위의 손잡이', false, `<g ${RJ}><ellipse cx="322" cy="400" rx="34" ry="24" fill="none" stroke="#f06595" stroke-width="16"/><ellipse cx="474" cy="400" rx="34" ry="24" fill="none" stroke="#f06595" stroke-width="16"/><path d="M356 400 H440" stroke="#f06595" stroke-width="16"/></g>`],
  };
  function test(k, p) {
    const [name, on, art] = OBJ[k], closed = p > .3, lit = closed && on, end = p >= .75;
    const L = wire('M356 161 H270', '#1c7ed6') + wire('M210 160 H140 V400 H296', '#1c7ed6');
    const R = wire('M444 161 H660 V400 H650') + wire('M518 400 H500');
    const clip = x => `<path d="M${x - 8} 386 l8 14 -8 14 M${x + 8} 386 l-8 14 8 14" fill="none" stroke="#343a40" stroke-width="6" ${RJ}/>`;
    return svg(`${bg('#f8f9fa')}${L}${R}${art}${clip(296)}${clip(500)}${batt(580, 400, false, 116)}${sw(240, 160, closed)}${bulb(400, 150, lit ? .9 : 0)}${chip(400, 48, name, 36)}${chip(240, 224, '스위치', 26)}${end ? good(on ? '불이 켜져요: 전기가 잘 흘러요' : '불이 안 켜져요: 전기가 잘 안 흘러요', 30, 400, 482) : ''}`, name + '을 회로에 연결하기');
  }
  const groups = () => svg(`${bg('#fff9db')}${chip(220, 90, '도체', 52, '#047857')}${chip(580, 90, '부도체', 52, '#c92a2a')}<path d="M400 60 V440" stroke="#495057" stroke-width="6" stroke-dasharray="16 12"/>${['철', '구리', '알루미늄'].map((t, i) => chip(220, 190 + i * 90, t, 44)).join('')}${['나무', '플라스틱', '유리·고무'].map((t, i) => chip(580, 190 + i * 90, t, 44)).join('')}`, '도체와 부도체의 예');
  const tc = (k, btn, q) => ({ k, btn, q, picks: OBJ[k][1] ? ['켜져요', '안 켜져요'] : ['안 켜져요', '켜져요'], whys: ['쇠붙이인지 떠올려서', '단단한지 떠올려서'], go: '🔌 스위치 닫기', ms: 3600, play: p => test(k, p), name: OBJ[k][0], what: OBJ[k][1] ? '흘러요' : '안 흘러요', note: OBJ[k][1] ? '도체' : '부도체' });
  room({
    id: 's6232',
    hookArt: () => svg(`${bg('#fff4e6')}${desk(420)}<g ${RJ}><path d="M230 420 V240 q0 -30 30 -30 h80 q30 0 30 30 v180Z" fill="#f1f3f5" stroke="#495057" stroke-width="7"/><circle cx="276" cy="290" r="10" fill="#343a40"/><circle cx="324" cy="290" r="10" fill="#343a40"/></g>${wire('M400 420 q10 -150 90 -120 q70 30 110 -40', '#495057')}${chip(400, 90, '전선은 왜 겉을 고무로 감쌀까?', 38)}`, '콘센트와 전선'),
    hook: ['전선의 속은 구리, 겉은 <em>고무나 비닐</em>이에요. 왜 두 가지를 쓸까요?', '회로 사이에 물건을 끼워 확인해요.'],
    first: { q: '전기는 <em>모든 물질</em>에서 잘 흐를까?', opts: ['네, 다 똑같아요', '잘 흐르는 것과 잘 안 흐르는 것이 있어요', '단단한 것에서만 흘러요'] },
    trials: {
      head: '집게 사이에 물건을 끼우고 <em>스위치</em>를 닫아요.',
      cases: [
        tc('nail', '📌 쇠못', '<em>쇠못</em>을 끼우면 전구는?'),
        tc('foil', '🥈 포일', '<em>알루미늄 포일</em>은?'),
        tc('wood', '🥢 나무젓가락', '<em>나무젓가락</em>은?'),
        tc('ruler', '📏 플라스틱 자', '<em>플라스틱 자</em>는?'),
        tc('blade', '✂️ 가위 날', '<em>가위의 날</em> 쪽은?'),
        tc('handle', '✂️ 손잡이', '<em>가위의 손잡이</em>(플라스틱) 쪽은?'),
      ],
      after: '철, 알루미늄처럼 전기가 잘 흐르는 물질을 도체, 나무, 플라스틱처럼 잘 흐르지 않는 물질을 부도체라고 해요. 가위처럼 한 물건에 두 가지가 함께 있기도 해요.',
    },
    concept: {
      cards: ['<em>도체</em>: 전기가 잘 흐르는 물질', '<em>부도체</em>: 전기가 잘 흐르지 않는 물질', '전선 <em>속</em>은 도체, <em>겉</em>은 부도체', '손이 닿는 곳은 <em>부도체</em>로 감싸 안전하게'],
      art: [() => groups(), () => groups(), () => svg(`${bg('#fff9db')}<path d="M80 240 H560 V300 H80Z" fill="#495057" stroke="#212529" stroke-width="6"/><path d="M560 252 H720 V288 H560Z" fill="#e8925a" stroke="#a0522d" stroke-width="6"/>${chip(300, 200, '겉: 고무·비닐(부도체)', 36)}${chip(620, 350, '속: 구리(도체)', 34)}`, '전선의 속과 겉'), () => test('handle', 1)],
    },
    myth: { say: ['“가위는 쇠니까', '어디를 잡아도 전기가 흘러.”'], q: '친구의 말은 맞을까요?', right: false, hint: '손잡이는 무엇으로 되어 있었나요?', why: '맞아요! <em>플라스틱 손잡이</em>는 부도체예요.' },
    prac: [
      { q: '다음 중 <em>도체</em>는?', opts: ['알루미늄 포일', '나무젓가락', '고무줄'], hint: '전구가 켜진 물건은?', why: '맞아요!', art: s => test('foil', s ? 1 : 0) },
      { q: '다음 중 <em>부도체</em>는?', opts: ['유리판', '쇠못', '구리선'], hint: '쇠붙이가 아닌 것을 찾아요.', why: '맞아요!' },
      { q: '플러그의 손잡이를 플라스틱으로 만든 까닭은?', opts: ['전기가 잘 흐르지 않아 안전해서', '전기가 잘 흘러서', '무거워서'], hint: '손이 닿는 곳이에요.', why: '맞아요!' },
    ],
    names: ['도체', '부도체', '플러그 손잡이'],
    explain: { q: '<em>도체와 부도체</em>를 각각 하나씩 들고, 어디에 쓰이는지 말해 봐요.', wonders: ['물에도 전기가 흐를까?', '사람 몸은?', '연필심은?'] },
    done: '도체와 부도체를 알았어요!',
    talk: ['집 안 물건을 도체와 부도체로 나누어 말해 볼까? (전기에 대지 않고)', '“젖은 손은 왜 위험할까?”'],
    limits: ['실험은 전지로만 해요. 콘센트에는 아무것도 넣지 않아요.', '물과 사람 몸은 전기가 흐를 수 있어 조심해요.'],
  });

  /* ---------- s6233 전지의 수 ---------- */
  function load(kind, x, on, lv, p) {
    if (kind === 'bulb') return bulb(x, 170, on ? lv : 0);
    if (kind === 'buzzer') return `<g ${RJ}><rect x="${x - 52}" y="171" width="104" height="20" rx="6" fill="#69db7c" stroke="#2b8a3e" stroke-width="4"/><path d="M${x - 40} 171 v-44 q40 -22 80 0 v44Z" fill="#343a40" stroke="#212529" stroke-width="5"/><ellipse cx="${x}" cy="125" rx="40" ry="13" fill="#495057" stroke="#212529" stroke-width="4"/><circle cx="${x}" cy="125" r="7" fill="#111"/></g>${on ? Array.from({ length: lv > .7 ? 3 : 1 }, (_, i) => `<path d="M${x - 62 - i * 20} ${108 - i * 6} q-14 24 0 48 M${x + 62 + i * 20} ${108 - i * 6} q14 24 0 48" fill="none" stroke="#e8590c" stroke-width="${lv > .7 ? 8 : 5}" stroke-linecap="round"/>`).join('') : ''}`;
    const a = on ? p * (lv > .7 ? 2600 : 900) : 0;
    return `<g ${RJ}><rect x="${x - 52}" y="171" width="104" height="20" rx="6" fill="#69db7c" stroke="#2b8a3e" stroke-width="4"/><rect x="${x - 26}" y="120" width="52" height="52" rx="10" fill="#adb5bd" stroke="#495057" stroke-width="5"/><g transform="rotate(${f(a)} ${x} 118)">${[0, 120, 240].map(d => `<path transform="rotate(${d} ${x} 118)" d="M${x} 118 q-24 -14 -18 -48 q28 -8 30 14 q2 20 -12 34Z" fill="#4dabf7" stroke="#1864ab" stroke-width="4"/>`).join('')}<circle cx="${x}" cy="118" r="10" fill="#343a40"/></g></g>`;
  }
  function two(kind, p) {
    const on = p > .25, end = p >= .75;
    const one = `${wire('M147 380 H80 V181 H156', '#1c7ed6')}${wire('M263 380 H320 V181 H244')}${batt(200, 380, false, 110)}`;
    const dbl = `${wire('M497 380 H470 V181 H556', '#1c7ed6')}${wire('M705 380 H730 V181 H644')}${batt(550, 380, false, 96)}${batt(652, 380, false, 96)}`;
    const word = { bulb: ['전구의 밝기', '전지 2개 쪽이 더 밝아요'], buzzer: ['버저의 소리', '전지 2개 쪽이 더 커요'], motor: ['전동기의 날개', '전지 2개 쪽이 더 빨라요'] }[kind];
    return svg(`${bg('#f8f9fa')}<path d="M400 90 V440" stroke="#ced4da" stroke-width="5" stroke-dasharray="14 12"/>${one}${dbl}${load(kind, 200, on, .45, p)}${load(kind, 600, on, 1, p)}${chip(200, 444, '전지 1개', 32)}${chip(600, 444, '전지 2개 (직렬)', 32)}${chip(400, 48, word[0], 36)}${end ? good(word[1], 30, 400, 490) : ''}`, '전지 1개와 2개일 때 ' + word[0] + ' 비교');
  }
  const series = () => svg(`${bg('#fff9db')}${batt(330, 260, false, 130)}${batt(466, 260, false, 130)}${arrow(398, 130, 398, 222, '#e8590c', 10)}${chip(398, 110, '+극과 −극이 만나요', 38)}${chip(400, 380, '전지의 직렬연결', 46, '#c2255c')}`, '전지 두 개를 서로 다른 극끼리 이은 모습');
  const sc2 = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['힘이 더해질 것 같아서', '전선 길이가 같아서'], go: '🔌 둘 다 연결', ms: 5000, play: p => two(k, p), name, what, note: '전지 2개 쪽' });
  room({
    id: 's6233',
    hookArt: () => svg(`${bg('#fff4e6')}${batt(250, 300, false, 130)}${batt(480, 300, false, 130)}${batt(610, 300, false, 130)}${chip(250, 390, '1개', 40)}${chip(545, 390, '2개', 40)}${chip(400, 100, '전지를 더 넣으면 무엇이 달라질까?', 38)}`, '전지 한 개와 두 개'),
    hook: ['손전등이나 장난감에 <em>전지를 두 개</em> 넣는 까닭은 무엇일까요?', '전구, 버저, 전동기로 견줘 봐요.'],
    first: { q: '전지 2개를 <em>다른 극끼리</em> 이으면?', opts: ['1개일 때와 똑같아요', '전구가 더 밝아지는 등 더 세져요', '전기가 흐르지 않아요'] },
    trials: {
      head: '왼쪽은 전지 <em>1개</em>, 오른쪽은 <em>2개</em>예요.', cols: 'c3',
      cases: [
        sc2('bulb', '💡 전구', '전지 2개 쪽 <em>전구</em>는?', '더 밝아요', '똑같아요', '전구', '더 밝음'),
        sc2('buzzer', '🔔 버저', '전지 2개 쪽 <em>버저</em> 소리는?', '더 커요', '더 작아요', '버저', '소리 더 큼'),
        sc2('motor', '🌀 전동기', '전지 2개 쪽 <em>날개</em>는?', '더 빨리 돌아요', '더 느려요', '전동기', '더 빠름'),
      ],
      after: '전지 두 개를 서로 다른 극끼리 한 줄로 이으면(직렬연결), 한 개일 때보다 전구는 더 밝고, 버저 소리는 더 크고, 전동기는 더 빨리 돌아요.',
    },
    concept: {
      cards: ['<em>직렬연결</em>: 전지를 서로 다른 극끼리 한 줄로', '전구가 <em>더 밝아져요</em>.', '버저 소리는 <em>더 크게</em>, 전동기는 <em>더 빠르게</em>', '전지의 <em>방향</em>을 잘 보고 넣어요.'],
      art: [() => series(), () => two('bulb', 1), () => two('buzzer', 1), () => series()],
    },
    myth: { say: ['“전지를 어느 방향으로 넣어도', '두 개면 더 밝아.”'], q: '친구의 말은 맞을까요?', right: false, hint: '어떤 극끼리 이었나요?', why: '맞아요! <em>다른 극끼리</em> 이어야 해요. 같은 극끼리 마주 보면 켜지지 않을 수 있어요.' },
    prac: [
      { q: '전지의 <em>직렬연결</em>은?', opts: ['+극과 −극을 이어 한 줄로', '+극끼리 마주 보게', '전지를 전선 없이 따로'], hint: '서로 다른 극이에요.', why: '맞아요!', art: () => series() },
      { q: '버저 소리가 더 <em>큰</em> 것은?', opts: ['전지 2개 직렬연결', '전지 1개', '둘이 같아요'], hint: '오른쪽을 떠올려요.', why: '맞아요!', art: s => two('buzzer', s ? 1 : 0) },
      { q: '전동기 날개가 더 <em>빨리</em> 도는 것은?', opts: ['전지를 하나 더 직렬로 이었을 때', '전지를 하나 뺐을 때', '스위치를 열었을 때'], hint: '힘이 더 세진 때는?', why: '맞아요!' },
    ],
    names: ['직렬연결', '버저', '전동기'],
    explain: { q: '전지를 <em>어떻게 더 이으면</em> 무엇이 달라지는지 말해 봐요.', wonders: ['전지 3개면?', '전지를 나란히 이으면?', '리모컨 전지는 왜 반대로 놓일까?'] },
    done: '전지의 수에 따른 변화를 알았어요!',
    talk: ['리모컨 전지 칸의 +, − 방향을 함께 살펴볼까?', '“전지 방향이 왜 정해져 있을까?”'],
    limits: ['얼마나 더 밝아지는지 수로 견주지는 않아요.', '새 전지와 다 쓴 전지를 섞어 쓰지 않아요. 전지를 너무 많이 이으면 부품이 상해요.'],
  });

  /* ---------- s6234 전자석 ---------- */
  const bolt = (cx = 390, y = 230) => `<g ${RJ}><path d="M${cx - 170} ${y - 30} h24 v60 h-24Z M${cx - 146} ${y - 14} h306 q8 14 0 28 h-306Z" fill="#adb5bd" stroke="#495057" stroke-width="5"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${cx - 112 + i * 14} ${y - 22} v44" stroke="#8a4b1f" stroke-width="11"/><path d="M${cx - 112 + i * 14} ${y - 20} v40" stroke="#e8925a" stroke-width="6"/>`).join('')}</g>`;
  const pclip = (x, y, rot = 0) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" d="M-5 -10 v20 a5 5 0 0 0 10 0 v-24 a8 8 0 0 0 -16 0 v22" fill="none" stroke="#495057" stroke-width="3.5" stroke-linecap="round"/>`;
  function magnet(k, p) {
    const two_ = k === 'more', openCase = k === 'open';
    const closed = openCase ? p < .35 : p > .25, q = openCase ? 1 - ease(seg(p, .35, .65)) : ease(seg(p, .3, .65)), end = p >= .8;
    const total = 14, n = two_ ? 9 : 5;
    const clips = Array.from({ length: total }, (_, i) => {
      const fx = (i % 2 ? 540 : 230) + (rnd(i, 90) - 45), fy = 452 - rnd(i + 5, 10), rr = 60 + rnd(i + 2, 60);
      if (i >= n) return pclip(fx, fy, rr);
      const side = i % 2, row = Math.floor(i / 2), tx = (side ? 548 : 222) + (row % 2 ? 8 : -6), ty = 262 + row * 30;
      return pclip(lerp(fx, tx, q), lerp(fy, ty, q), lerp(rr, row % 2 ? 8 : -6, q));
    }).join('');
    const batts = two_ ? batt(330, 390, false, 86) + batt(422, 390, false, 86) : batt(380, 390, false, 110);
    const L = two_ ? 'M278 230 H150 V390 H286' : 'M278 230 H150 V390 H323';
    const R = two_ ? 'M502 210 V150 H700 V390 H640' : 'M502 210 V150 H700 V390 H640';
    const M = two_ ? 'M473 390 H580' : 'M443 390 H580';
    const title = { on: '스위치를 닫으면', open: '다시 스위치를 열면', more: '전지를 2개 직렬로' }[k];
    return svg(`${bg('#f8f9fa')}${desk(462)}${wire(L, '#e8925a')}${wire(R, '#e8925a')}${wire(M)}${bolt()}${clips}${batts}${sw(610, 390, closed)}${chip(400, 56, title, 36)}${chip(610, 345, '스위치', 26)}${end ? good({ on: '클립이 붙어요: 자석이 됐어요', open: '클립이 떨어져요: 자석이 아니에요', more: '클립이 더 많이 붙어요' }[k], 30, 400, 112) : ''}`, title);
  }
  const make = () => svg(`${bg('#fff9db')}${bolt(400, 270)}${wire('M288 270 H180 V360', '#e8925a')}${wire('M512 250 V200 H620 V360', '#e8925a')}${chip(400, 100, '볼트에 전선을 같은 방향으로', 38)}${chip(400, 150, '촘촘히 여러 번 감아요', 38)}${chip(400, 440, '감은 전선의 양 끝을 전지에 이어요', 32)}`, '볼트에 전선을 감은 전자석');
  room({
    id: 's6234',
    hookArt: () => svg(`${bg('#e7f5ff')}<g ${RJ}><path d="M200 120 h260 v40 h-260Z M320 160 v80" fill="#fab005" stroke="#a9813c" stroke-width="8"/><ellipse cx="320" cy="258" rx="90" ry="28" fill="#495057" stroke="#212529" stroke-width="6"/></g>${[[270, 290], [310, 300], [352, 292], [296, 330], [340, 336]].map(([x, y], i) => pclip(x, y, i * 37 - 60)).join('')}<path d="M80 440 H720" stroke="#868e96" stroke-width="8"/>${chip(590, 260, '고철을 옮기는 기계', 30)}${chip(400, 64, '붙였다가 뗐다가 할 수 있는 자석?', 36)}`, '고철을 들어 올리는 기계'),
    hook: ['고철을 옮기는 기계는 쇠를 <em>붙였다가</em> 원하는 곳에서 <em>떼어 놓아요</em>. 자석이라면 어떻게 뗄까요?', '볼트에 전선을 감아 확인해요.'],
    first: { q: '전선을 감은 볼트에 <em>전기를 흘리면</em>?', opts: ['자석의 성질이 생겨요', '아무 변화 없어요', '볼트가 녹아요'] },
    trials: {
      head: '<em>스위치</em>와 전지 수를 바꾸며 클립을 가까이해요.', cols: 'c3',
      cases: [
        { k: 'on', btn: '🔒 스위치 닫기', q: '스위치를 <em>닫으면</em> 클립은?', picks: ['볼트 끝에 붙어요', '그대로 있어요'], whys: ['전기가 흘러 자석이 될 것 같아서', '볼트는 그냥 쇠라서'], go: '🔌 닫기', ms: 4500, play: p => magnet('on', p), name: '스위치 닫음', what: '클립이 붙음', note: '' },
        { k: 'open', btn: '🔓 스위치 열기', q: '붙어 있을 때 스위치를 <em>열면</em>?', picks: ['클립이 떨어져요', '계속 붙어 있어요'], whys: ['전기가 끊겨서', '한번 자석이 되었으니까'], go: '🔌 열기', ms: 4500, play: p => magnet('open', p), name: '스위치 엶', what: '클립이 떨어짐', note: '' },
        { k: 'more', btn: '🔋 전지 2개', q: '전지를 <em>2개 직렬</em>로 이으면?', picks: ['클립이 더 많이 붙어요', '더 적게 붙어요'], whys: ['전기의 힘이 세질 것 같아서', '전지가 무거워서'], go: '🔌 닫기', ms: 4500, play: p => magnet('more', p), name: '전지 2개', what: '더 많이 붙음', note: '' },
      ],
      after: '전선을 감은 철 막대는 전기가 흐를 때만 자석의 성질이 생겨요. 이것을 전자석이라고 해요. 전지를 직렬로 더 이으면 전자석의 세기가 더 세져요.',
    },
    concept: {
      cards: ['<em>전자석</em>: 전기가 흐를 때만 자석이 되는 것', '철 막대에 전선을 <em>여러 번</em> 감아 만들어요.', '스위치를 <em>열면</em> 자석 성질이 없어져요.', '전지를 <em>직렬로</em> 더 이으면 세져요.'],
      art: [() => magnet('on', 1), () => make(), () => magnet('open', 1), () => magnet('more', 1)],
    },
    myth: { say: ['“전선만 감으면', '전지가 없어도 자석이야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '스위치를 열었을 때는?', why: '맞아요! <em>전기가 흐를 때만</em> 자석이에요.' },
    prac: [
      { q: '전자석이 자석 성질을 띠는 때는?', opts: ['전기가 흐를 때', '스위치를 열었을 때', '전선을 감기 전'], hint: '클립이 붙은 때는?', why: '맞아요!', art: s => magnet('on', s ? 1 : 0) },
      { q: '전자석을 <em>더 세게</em> 하는 방법은?', opts: ['전지를 직렬로 더 잇기', '스위치 열기', '클립을 치우기'], hint: '더 많이 붙은 때를 떠올려요.', why: '맞아요!', art: s => magnet('more', s ? 1 : 0) },
      { q: '실험할 때 스위치를 <em>오래 닫아 두지 않는</em> 까닭은?', opts: ['전선과 전지가 뜨거워져서', '클립이 녹아서', '볼트가 가벼워져서'], hint: '안전을 생각해요.', why: '맞아요!' },
    ],
    names: ['자석이 되는 때', '더 세게', '뜨거워짐'],
    explain: { q: '<em>전자석</em>이 보통 자석과 다른 점을 말해 봐요.', wonders: ['고철 기계에도 전자석이?', '감는 횟수를 늘리면?', '초인종 속에는?'] },
    done: '전자석을 만들었어요!',
    talk: ['집에서 자석이 들어 있을 것 같은 전기 기구를 함께 찾아 볼까?', '“붙였다 뗄 수 있으면 어디에 쓸까?”'],
    limits: ['클립 수는 예시예요.', '스위치는 잠깐만 닫아요. 뜨거워져요.'],
  });

  /* ---------- s6235 전자석의 성질 ---------- */
  function compass(k, p) {
    const flip = k === 'flip', closed = p > .25, q = ease(seg(p, .3, .7)), end = p >= .8;
    // 바늘의 N(빨강) 방향: -90=위(북), 0=오른쪽, 180=왼쪽
    const target = flip ? -180 : 0, a = closed ? lerp(-90, target, q) : -90;
    const comp = `<g ${RJ}><circle cx="670" cy="230" r="66" fill="#fff" stroke="#495057" stroke-width="7"/><g transform="rotate(${f(a)} 670 230)"><path d="M670 219 L724 230 L670 241Z" fill="#e03131"/><path d="M670 219 L616 230 L670 241Z" fill="#1c7ed6"/></g><circle cx="670" cy="230" r="7" fill="#343a40"/></g>`;
    const wires = wire('M248 230 H120 V390 H323', '#e8925a') + wire('M472 210 V150 H540 V390 H510', '#e8925a') + wire('M443 390 H450');
    const title = flip ? '전지의 방향을 바꾸면' : '처음 방향으로 연결';
    return svg(`${bg('#f8f9fa')}${desk(462)}${wires}${bolt(360)}${batt(380, 390, flip, 110)}${sw(480, 390, closed)}${comp}${chip(670, 340, '나침반', 28)}${chip(400, 56, title, 36)}${end ? good(flip ? '바늘이 반대로: 오른쪽 끝이 S극' : '빨간 N극이 바깥으로: 오른쪽 끝이 N극', 28, 400, 112) : ''}`, title + '일 때 나침반 바늘');
  }
  const vsPic = () => svg(`${bg('#fff9db')}${chip(230, 90, '막대자석', 44)}${chip(570, 90, '전자석', 44, '#c2255c')}<path d="M400 60 V440" stroke="#495057" stroke-width="6" stroke-dasharray="16 12"/>${['늘 자석', '극을 못 바꿔요', '세기를 못 바꿔요'].map((t, i) => chip(230, 190 + i * 90, t, 36)).join('')}${['전기 흐를 때만', '극을 바꿀 수 있어요', '세기를 바꿀 수 있어요'].map((t, i) => chip(570, 190 + i * 90, t, 32)).join('')}`, '막대자석과 전자석 비교');
  const mc2 = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['앞에서 본 것을 떠올려서', '전지 방향이 관계있을 것 같아서'], go: '🔌 스위치 닫기', ms: 4500, play: p => compass(k, p), name, what, note: '' });
  room({
    id: 's6235',
    hookArt: () => svg(`${bg('#e7f5ff')}<g ${RJ}><path d="M180 230 h220 v70 h-220Z" fill="#e03131" stroke="#495057" stroke-width="6"/><path d="M400 230 h220 v70 h-220Z" fill="#1c7ed6" stroke="#495057" stroke-width="6"/></g>${chip(290, 278, 'N', 48)}${chip(510, 278, 'S', 48)}${chip(400, 100, '전자석의 N극도 정해져 있을까?', 38)}`, '막대자석'),
    hook: ['막대자석은 N극과 S극이 <em>정해져</em> 있어요. 전자석의 극도 그럴까요?', '나침반을 끝에 놓고 확인해요.'],
    first: { q: '전자석에서 <em>전지의 방향</em>을 바꾸면?', opts: ['아무것도 안 달라져요', 'N극과 S극이 서로 바뀌어요', '자석이 되지 않아요'] },
    trials: {
      head: '볼트 <em>오른쪽 끝</em>의 나침반 바늘을 봐요. 빨간 쪽이 N극이에요.',
      cases: [
        mc2('one', '➡️ 처음 방향', '스위치를 닫으면 <em>바늘</em>은?', '옆으로 돌아가요', '위(북)를 그대로 가리켜요', '처음 방향', '오른쪽 끝 N극'),
        mc2('flip', '🔄 전지 뒤집기', '<em>전지 방향</em>을 바꾸고 닫으면?', '바늘이 반대로 돌아요', '처음과 똑같아요', '전지 뒤집음', '오른쪽 끝 S극'),
      ],
      after: '전자석은 전지의 방향을 바꾸면 양 끝의 극이 서로 바뀌어요. 전지를 더 이어 세기도 바꿀 수 있어요. 보통의 막대자석은 극과 세기를 바꿀 수 없어요.',
    },
    concept: {
      cards: ['전자석도 <em>N극과 S극</em>이 있어요.', '전지 방향을 바꾸면 <em>극이 바뀌어요</em>.', '전지 수로 <em>세기</em>를 바꿀 수 있어요.', '<em>막대자석</em>은 극과 세기가 정해져 있어요.'],
      art: [() => compass('one', 1), () => compass('flip', 1), () => vsPic(), () => vsPic()],
    },
    myth: { say: ['“전자석의 왼쪽 끝은', '언제나 S극이야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '전지를 뒤집었을 때는?', why: '맞아요! 전지 방향에 따라 <em>바뀌어요</em>.' },
    prac: [
      { q: '전자석의 <em>극을 바꾸는</em> 방법은?', opts: ['전지의 방향 바꾸기', '스위치를 천천히 닫기', '클립 늘리기'], hint: '무엇을 뒤집었나요?', why: '맞아요!', art: s => compass('flip', s ? 1 : 0) },
      { q: '전자석만 할 수 <em>있는</em> 것은?', opts: ['극과 세기를 바꾸기', '철을 끌어당기기', 'N극과 S극 갖기'], hint: '막대자석은 못 하는 일이에요.', why: '맞아요!', art: () => vsPic() },
      { q: '나침반 바늘이 <em>돌아간</em> 까닭은?', opts: ['전자석이 자석처럼 작용해서', '바람이 불어서', '전지가 무거워서'], hint: '스위치를 닫기 전에는?', why: '맞아요!' },
    ],
    names: ['극 바꾸기', '전자석만', '바늘'],
    explain: { q: '<em>전자석과 막대자석</em>의 같은 점과 다른 점을 말해 봐요.', wonders: ['선풍기 속에도 전자석이?', '자기 부상 열차는?', '지구도 자석일까?'] },
    done: '전자석의 성질을 알았어요!',
    talk: ['나침반 앱을 켜고 자석을 멀리서 가까이 해 볼까? (전자기기에서 떨어져서)', '“극을 바꿀 수 있으면 무엇이 좋을까?”'],
    limits: ['나침반은 처음에 지구의 영향으로 북쪽(그림의 위)을 가리켜요.'],
  });

  /* ---------- s6236 안전과 절약 ---------- */
  const socket = (x, y) => `<g ${RJ}><rect x="${x - 56}" y="${y - 70}" width="112" height="140" rx="16" fill="#f8f9fa" stroke="#495057" stroke-width="6"/><circle cx="${x - 20}" cy="${y}" r="9" fill="#343a40"/><circle cx="${x + 20}" cy="${y}" r="9" fill="#343a40"/></g>`;
  const plug = (x, y, cord = true) => `<g ${RJ}>${cord ? `<path d="M${x + 40} ${y} q70 0 90 70 t120 60" fill="none" stroke="#343a40" stroke-width="12"/>` : ''}<rect x="${x - 34}" y="${y - 34}" width="76" height="68" rx="18" fill="#868e96" stroke="#343a40" stroke-width="6"/></g>`;
  const okRing = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2b8a3e" stroke-width="9" stroke-dasharray="16 12"/>`;
  const cross = (x, y, r = 30) => `<path d="M${x - r} ${y - r} l${r * 2} ${r * 2} M${x + r} ${y - r} l-${r * 2} ${r * 2}" stroke="#e03131" stroke-width="12" stroke-linecap="round"/>`;
  function safe(k, p) {
    const on = p > .25, end = p >= .75;
    let body, title, res;
    if (k === 'plug') { title = '플러그를 뽑을 때'; res = '머리를 잡고 뽑아요'; const dx = on ? 74 * ease(seg(p, .25, .6)) : 0; body = `${socket(240, 260)}${on ? `<path d="M${240 + 20} 260 H${240 + dx}" stroke="#adb5bd" stroke-width="12"/>` : ''}${plug(250 + dx, 260)}${end ? `${okRing(254 + dx, 260, 62)}${cross(510, 320)}${chip(600, 250, '선은 당기지 않아요', 28, '#c92a2a')}` : ''}`; }
    else if (k === 'wet') { title = '손에 물이 묻었을 때'; res = '물기를 닦은 뒤에 만져요'; body = `${socket(400, 370)}${hand(400, 215, .8, 1, 0)}${!on ? [[350, 280], [420, 290], [452, 250]].map(([x, y]) => `<path d="M${x} ${y} q11 18 0 24 q-11 -6 0 -24Z" fill="#74c0fc" stroke="#1971c2" stroke-width="3"/>`).join('') : `<g ${RJ}><path d="M540 190 H710" stroke="#868e96" stroke-width="10"/><path d="M560 190 q65 -16 130 0 q-6 70 4 150 q-24 14 -44 2 q-22 14 -44 0 q-22 12 -52 -2 q10 -80 6 -150Z" fill="#ffd8a8" stroke="#e8590c" stroke-width="5"/><path d="M563 300 q65 12 124 0 M562 318 q65 12 126 0 M600 196 q-8 60 0 92 M652 196 q8 50 0 88" fill="none" stroke="#e8590c" stroke-width="4"/><path d="M566 340 v18 M584 346 v18 M604 342 v18 M626 346 v18 M648 344 v18 M670 346 v18 M690 340 v18" stroke="#e8590c" stroke-width="5"/></g>${chip(625, 402, '수건', 28)}`}`; }
    else if (k === 'cord') { title = '겉이 벗겨진 전선'; res = '쓰지 않고 새것으로 바꿔요'; body = on ? `<path d="M80 280 q160 -90 320 0 t320 0" fill="none" stroke="#343a40" stroke-width="30" stroke-linecap="round"/>${chip(400, 190, '새 전선', 34, '#047857')}` : `<path d="M80 280 q80 -45 160 -45 M560 325 q80 0 160 -45" fill="none" stroke="#343a40" stroke-width="30" stroke-linecap="round"/><path d="M240 235 q90 0 160 45 t160 45" fill="none" stroke="#343a40" stroke-width="30" stroke-linecap="round"/><path d="M346 252 q30 8 54 28 t54 30" fill="none" stroke="#e8925a" stroke-width="18" stroke-linecap="round"/>`; }
    else if (k === 'light') { title = '아무도 없는 방'; res = '전등을 꺼요'; body = `<g ${RJ}><path d="M140 420 V130 h520 v290" fill="${on ? '#495057' : '#fff9db'}" stroke="#8a5a33" stroke-width="8"/>${on ? '' : '<circle cx="400" cy="220" r="96" fill="#ffe066" opacity=".55"/>'}<path d="M400 130 v50" stroke="#343a40" stroke-width="7"/><circle cx="400" cy="214" r="36" fill="${on ? '#adb5bd' : '#ffe066'}" stroke="#495057" stroke-width="6"/><path d="M190 330 h190 q10 0 10 9 q0 9 -10 9 h-190 q-10 0 -10 -9 q0 -9 10 -9Z M200 348 l-8 72 h16 l8 -72 M370 348 l8 72 h-16 l-8 -72" fill="#c9a27e" stroke="#8a5a33" stroke-width="5"/><path d="M470 262 q14 -6 18 8 l8 92 h66 q12 0 10 12 l-4 46 h-14 l0 -40 h-52 l-6 40 h-14 l4 -50Z" fill="#d9b38c" stroke="#8a5a33" stroke-width="5"/></g>`; }
    else if (k === 'wait') { title = '안 쓰는 전기 기구'; res = '플러그를 뽑아 대기 전력을 줄여요'; const dx = on ? 90 * ease(seg(p, .25, .6)) : 0; body = `<g ${RJ}><rect x="80" y="160" width="240" height="160" rx="14" fill="#343a40" stroke="#212529" stroke-width="7"/><circle cx="292" cy="296" r="8" fill="${on ? '#868e96' : '#ff6b6b'}"/><path d="M140 320 l-20 40 M260 320 l20 40" stroke="#212529" stroke-width="10"/></g>${socket(540, 270)}${plug(550 + dx, 270, false)}${on && dx > 40 ? `<path d="M${516 + dx} 258 h-22 M${516 + dx} 282 h-22" stroke="#adb5bd" stroke-width="8" stroke-linecap="round"/>` : ''}<path d="M320 300 C390 420 ${590 + dx} 440 ${592 + dx} 270" fill="none" stroke="#343a40" stroke-width="10" stroke-linecap="round"/>`; }
    else { title = '전기 기구를 고를 때'; res = '1등급에 가까운 것을 골라요'; body = [1, 3, 5].map((g, i) => { const x = 160 + i * 240; return `<g ${RJ}><rect x="${x - 78}" y="150" width="156" height="240" rx="18" fill="#f8f9fa" stroke="#495057" stroke-width="6"/><circle cx="${x}" cy="240" r="52" fill="${g === 1 ? '#40c057' : g === 3 ? '#fcc419' : '#ff6b6b'}"/><text x="${x}" y="260" font-size="56" text-anchor="middle" fill="#fff" stroke="#1d3b57" stroke-width="6" paint-order="stroke">${g}</text><text x="${x}" y="340" font-size="32" text-anchor="middle" fill="#1d3b57">${g}등급</text></g>${on && g === 1 ? okRing(x, 240, 70) : ''}`; }).join(''); }
    return svg(`${bg('#fff9db')}${body}${chip(400, 56, title, 38)}${end ? good(res, 32, 400, 482) : ''}`, title);
  }
  const sc3 = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['안전할 것 같아서', '편할 것 같아서'], go: '👉 해 보기', ms: 4200, play: p => safe(k, p), name, what, note: '' });
  room({
    id: 's6236',
    hookArt: () => svg(`${bg('#fff9db')}${socket(220, 250)}${plug(230, 250)}${chip(400, 90, '전기를 안전하게, 알뜰하게 쓰려면?', 36)}`, '콘센트에 꽂힌 플러그'),
    hook: ['전기는 편리하지만 잘못 쓰면 <em>위험하고</em>, 마구 쓰면 <em>낭비</em>돼요. 어떻게 써야 할까요?', '여섯 가지 장면에서 골라 봐요.'],
    first: { q: '전기를 <em>잘 쓰는</em> 방법은?', opts: ['편하면 아무렇게나', '안전 수칙을 지키고 필요한 만큼만', '플러그를 많이 꽂을수록 좋아요'] },
    trials: {
      head: '장면마다 <em>바른 방법</em>을 골라요.', cols: 'c3',
      cases: [
        sc3('plug', '🔌 플러그', '플러그를 <em>뽑을 때</em>는?', '머리(몸통)를 잡아요', '전선을 잡아당겨요', '플러그', '머리를 잡고'),
        sc3('wet', '💧 젖은 손', '손이 <em>젖었을 때</em> 플러그는?', '닦고 나서 만져요', '바로 만져요', '젖은 손', '닦고 나서'),
        sc3('cord', '🧵 벗겨진 선', '겉이 <em>벗겨진 전선</em>은?', '새것으로 바꿔요', '그냥 써요', '전선', '바꾸기'),
        sc3('light', '💡 빈 방', '빈 방의 <em>전등</em>은?', '꺼요', '켜 둬요', '빈 방', '끄기'),
        sc3('wait', '📺 대기 전력', '안 쓰는 기구의 <em>플러그</em>는?', '뽑아 둬요', '꽂아 둬요', '대기 전력', '뽑기'),
        sc3('grade', '🏷️ 등급', '<em>에너지 소비 효율</em> 등급은?', '1등급에 가까운 것', '5등급에 가까운 것', '효율 등급', '1등급'),
      ],
      after: '플러그는 머리를 잡고 뽑고, 젖은 손으로 만지지 않고, 벗겨진 전선은 바꿔요. 안 쓰는 전등과 플러그는 끄고 뽑고, 효율이 좋은 제품을 써서 전기를 아껴요.',
    },
    concept: {
      cards: ['<em>안전</em>: 플러그 머리 잡기, 젖은 손 조심', '<em>안전</em>: 벗겨진 전선 바꾸기', '<em>절약</em>: 끄기, 뽑기, 타이머 콘센트', '<em>효율</em>: 1등급에 가까울수록 덜 써요.'],
      art: [() => safe('plug', 1), () => safe('cord', 1), () => safe('wait', 1), () => safe('grade', 1)],
    },
    myth: { say: ['“전원을 끈 텔레비전은', '전기를 전혀 안 써.”'], q: '친구의 말은 맞을까요?', right: false, hint: '작은 불이 켜져 있었어요.', why: '맞아요! 꽂혀 있으면 <em>대기 전력</em>이 쓰일 수 있어요.' },
    prac: [
      { q: '<em>안전하지 않은</em> 행동은?', opts: ['전선을 잡아당겨 플러그 뽑기', '손의 물기 닦고 만지기', '벗겨진 전선 바꾸기'], hint: '선이 상할 수 있는 것은?', why: '맞아요!' },
      { q: '전기를 <em>아끼는</em> 방법은?', opts: ['안 쓰는 플러그 뽑기', '빈 방 전등 켜 두기', '냉장고 문 열어 두기'], hint: '새는 전기를 막아요.', why: '맞아요!', art: s => safe('wait', s ? 1 : 0) },
      { q: '전기를 더 <em>적게</em> 쓰는 제품의 등급은?', opts: ['1등급', '3등급', '5등급'], hint: '숫자가 작을수록?', why: '맞아요!', art: s => safe('grade', s ? 1 : 0) },
    ],
    names: ['위험한 행동', '아끼는 방법', '등급'],
    explain: { q: '우리 집에서 고칠 <em>전기 습관 하나</em>를 말해 봐요.', wonders: ['왜 콘센트에 많이 꽂으면 안 될까?', '타이머 콘센트는?', '번개도 전기일까?'] },
    done: '전기를 안전하고 알뜰하게 쓰는 법을 알았어요!',
    talk: ['집 안 콘센트와 전선을 함께 점검해 볼까? (만지지 않고 눈으로)', '“안 쓰는데 꽂혀 있는 것은?”'],
    limits: ['전선이나 콘센트가 상했으면 어른에게 알려요. 직접 고치지 않아요.'],
  });
})();
