/* =========================================================
   과학 탑 3학년 「알에서 태어나는 동물, 새끼를 낳는 동물」(s3141) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과04-01] (2022 개정)
   질문(알 흔들흔들) → 처음 생각 → 참새와 개(아는 것) → 박쥐·고래(막히는 장면)
   → 직접 나누기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const A = window.SROOM.animals;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'bn' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2937"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;

  /* ---------- 새 동물: (0,0) = 발밑 가운데 ---------- */
  const NEW = {
    turtle: () => `<g ${RJ}><path d="M-44 -22 C-58 -16 -60 -4 -46 -2 C-36 -2 -30 -8 -30 -18Z M30 -20 C30 -8 36 -2 48 -2 C60 -6 54 -18 42 -24Z" fill="#9fc26a" stroke="#4d6b2a" stroke-width="3.5"/>
      <path d="M46 -34 C58 -60 82 -66 92 -52 C100 -40 90 -30 76 -30 C66 -28 58 -20 48 -22Z" fill="#9fc26a" stroke="#4d6b2a" stroke-width="3.5"/>${eye(80, -50, 4)}<path d="M84 -38 q6 1 9 -3" fill="none" stroke="#4d6b2a" stroke-width="2.5"/>
      <path d="M-56 -24 C-54 -66 -28 -84 0 -84 C28 -84 52 -66 52 -24 C30 -12 -34 -12 -56 -24Z" fill="#5f8a3a" stroke="#31491c" stroke-width="4"/>
      <path d="M-18 -74 L14 -74 L28 -52 L12 -30 L-18 -30 L-32 -52Z M-18 -74 L-28 -80 M14 -74 L24 -80 M28 -52 L49 -48 M12 -30 L20 -18 M-18 -30 L-26 -18 M-32 -52 L-52 -46" fill="none" stroke="#c6dd8c" stroke-width="3.5"/></g>`,
    rabbit: () => `<g ${RJ}><path d="M20 -76 C8 -100 6 -136 20 -138 C34 -140 38 -108 34 -80Z M36 -78 C34 -104 46 -132 58 -126 C68 -118 56 -92 46 -74Z" fill="#e9dccb" stroke="#8a7560" stroke-width="3.5"/>
      <path d="M22 -88 C16 -106 16 -124 21 -128 C28 -124 30 -104 28 -88Z" fill="#f4b6c0"/>
      <path d="M-52 -40 C-66 -52 -70 -34 -56 -30Z" fill="#fff" stroke="#8a7560" stroke-width="3.5"/>
      <path d="M-56 -30 C-58 -64 -28 -80 0 -68 C10 -86 36 -92 52 -78 C68 -68 70 -48 56 -40 C46 -34 36 -34 30 -28 C28 -16 30 -8 40 -4 H16 C8 -10 6 -14 4 -18 C-6 -12 -14 -8 -10 -4 H-42 C-52 -6 -54 -18 -56 -30Z" fill="#e9dccb" stroke="#8a7560" stroke-width="4"/>
      ${eye(46, -66, 5)}<circle cx="65" cy="-54" r="3.5" fill="#d9707f"/><path d="M62 -50 q-4 5 -9 4 M58 -58 l18 -4 M58 -52 l18 4" fill="none" stroke="#8a7560" stroke-width="2"/></g>`,
    bat: () => { const wing = m => `<g transform="scale(${m} 1)"><path d="M14 -72 C34 -104 62 -118 108 -112 C96 -100 96 -90 102 -76 C88 -82 76 -78 74 -64 C62 -72 50 -68 48 -54 C38 -62 24 -58 14 -48Z" fill="#6d5a78" stroke="#3b2f45" stroke-width="4"/><path d="M16 -68 L100 -108 M40 -80 L74 -66 M40 -80 L48 -56" fill="none" stroke="#3b2f45" stroke-width="2.5"/></g>`;
      return `<g ${RJ}>${wing(1)}${wing(-1)}<path d="M-18 -80 L-24 -112 L-6 -94Z M18 -80 L24 -112 L6 -94Z" fill="#7d6288" stroke="#3b2f45" stroke-width="3.5"/>
      <path d="M0 -98 C22 -98 24 -74 18 -62 C24 -42 14 -24 0 -24 C-14 -24 -24 -42 -18 -62 C-24 -74 -22 -98 0 -98Z" fill="#8a6f95" stroke="#3b2f45" stroke-width="4"/>${eye(-8, -80, 4)}${eye(8, -80, 4)}<path d="M-5 -70 q5 4 10 0" fill="none" stroke="#3b2f45" stroke-width="2.5"/><path d="M-7 -25 v10 M7 -25 v10" stroke="#3b2f45" stroke-width="4"/></g>`; },
  };
  const NAME = Object.assign({ turtle: '거북', rabbit: '토끼', bat: '박쥐', whale: '고래' }, A.NAME);
  const whale = (window.SROOM._art3124 || {}).whale;
  const pet = (k, x, y, sc) => NEW[k] ? `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${NEW[k]()}</g>` : k === 'whale' ? (whale ? whale(x, y - 60 * sc * .6, sc * .6) : '') : A.at(k, f(x), f(y), sc);

  /* ---------- 태어나는 장면 ---------- */
  const EGGY = { sparrow: 1, turtle: 1 };
  const eggShape = (x, y, s, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -52 C24 -52 36 -20 36 0 C36 24 20 36 0 36 C-20 36 -36 24 -36 0 C-36 -20 -24 -52 0 -52Z" fill="#fdf6e3" stroke="#b9a47a" stroke-width="4" stroke-linejoin="round"/>`;
  function born(k, p = 0, o = {}) {
    const egg = EGGY[k], out = clamp((p - .55) / .4);
    let body;
    if (egg) {
      const wob = p > .05 && p < .45 ? Math.sin(p * 60) * 9 : 0, crack = p >= .4 && p < .62;
      const nest = k === 'sparrow' ? `<path d="M404 392 C 430 456 680 456 704 392Z" fill="#a9763f" stroke="#6d4a25" stroke-width="5" stroke-linejoin="round"/><path d="M418 404 q 90 26 190 -6 M430 424 q 80 16 170 -10 M520 440 q 60 -2 130 -36 M410 396 q 60 20 120 6" fill="none" stroke="#d8ab6b" stroke-width="4" stroke-linecap="round"/>` : `<path d="M380 420 C 440 376 680 376 730 420 C 680 462 440 462 380 420Z" fill="#e8c987" stroke="#c2a05a" stroke-width="4"/>`;
      let egg1 = '';
      if (p < .62) egg1 = eggShape(554, 374, .95, wob) + (crack ? `<path d="M520 368 l 14 -12 l 10 16 l 14 -18 l 10 16 l 16 -10" fill="none" stroke="#7a643a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` : '');
      else egg1 = pet(k, 554, 408 - out * 14, k === 'sparrow' ? .55 : .6) + `<path d="M508 392 l 10 -18 l 10 14 l 12 -16 l 8 18 C 544 412 518 414 508 392Z M572 396 l 12 -20 l 8 16 l 12 -12 l 6 16 C 602 416 580 414 572 396Z" fill="#fdf6e3" stroke="#b9a47a" stroke-width="3.5" stroke-linejoin="round"/>`;
      body = `${nest}${k === 'sparrow' ? eggShape(474, 388, .62, -14) + eggShape(636, 390, .62, 16) : eggShape(470, 404, .5) + eggShape(640, 406, .5)}${egg1}${pet(k, 200, 420, k === 'sparrow' ? 1.6 : 1.7)}${p < .5 ? chip(560, 120, '알', 40) : chip(560, 120, p >= 1 ? '알에서 새끼가 나왔어요' : '금이 가요!', 36, '#b45309')}`;
    } else {
      const show = p > .25, sc = { dog: 1.9, bat: 1.5, whale: 1, rabbit: 1.8 }[k] || 1.8;
      const mom = k === 'whale' ? pet(k, 330, 300, 2.1) : k === 'bat' ? pet(k, 260, 380, 2.2) : pet(k, 250, 420, sc);
      const baby = !show ? '' : k === 'whale' ? pet(k, 590, 420 - out * 20, .85) : k === 'bat' ? pet(k, 590, 380, 1.05) : pet(k, 580, 420, sc * .48);
      body = `${mom}${baby}${show ? chip(560, 120, p >= 1 ? '새끼로 태어났어요' : '태어났어요!', 36, '#047857') : chip(400, 90, `어미 ${NAME[k]}`, 40)}${p >= 1 ? chip(400, 478, '어미가 젖을 먹여 길러요', 34, '#1d3b57') : ''}`;
    }
    const back = k === 'whale' ? `${sky('#d9f0ff')}<rect y="100" width="800" height="400" fill="#7cc4ec"/><path d="M0 100 q25 -9 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/>` : k === 'bat' ? `${sky('#e6e3f6')}<circle cx="720" cy="80" r="40" fill="#ffe9a6"/>` : `${sky('#eaf6ff')}<rect y="424" width="800" height="76" fill="${k === 'turtle' ? '#f2d491' : '#bfe3a0'}"/>`;
    return svg(back + body, p >= 1 ? `${NAME[k]}: ${egg ? '알에서 나와요' : '새끼로 태어나요'}` : NAME[k], o.cls || '');
  }
  const pairArt = () => svg(`${sky()}${panel(16, 16, 376, 468)}${panel(408, 16, 376, 468)}${eggShape(204, 270, 2.6, 8)}<path d="M150 90 q -16 14 -18 34 M258 90 q 16 14 18 34" fill="none" stroke="#b9a47a" stroke-width="7" stroke-linecap="round"/>${pet('dog', 590, 350, 1.7)}${chip(204, 448, '흔들흔들 알', 38)}${chip(596, 448, '강아지', 38)}`, '흔들리는 알과 강아지');

  /* ---------- 두 바구니 ---------- */
  const ZOO = ['sparrow', 'dog', 'frog', 'rabbit', 'butterfly', 'elephant', 'goldfish', 'turtle'];
  const LIVE = ['dog', 'rabbit', 'elephant', 'bat', 'whale'];
  function trays(placed, o = {}) {
    const col = (x, label, list, tc) => `${panel(x, 12, 380, 478)}${chip(x + 190, 60, label, 36, tc)}${list.map((k, i) => { const cx = x + 100 + (i % 2) * 180, cy = 164 + Math.floor(i / 2) * 134; return pet(k, cx, cy, k === 'elephant' ? .6 : .68) + chip(cx, cy + 36, NAME[k], 30); }).join('')}`;
    return svg(`${sky()}${col(12, '알에서 태어나요', placed.filter(k => !LIVE.includes(k)), '#b45309')}${col(408, '새끼로 태어나요', placed.filter(k => LIVE.includes(k)), '#047857')}`, '알에서 태어나는 무리와 새끼로 태어나는 무리', o.cls || '');
  }
  const zooArt = () => svg(sky() + ZOO.map((k, i) => { const x = 12 + (i % 4) * 196, y = 40 + Math.floor(i / 4) * 222; return `${panel(x, y, 188, 204)}${pet(k, x + 94, y + 154, k === 'elephant' ? .85 : 1)}${chip(x + 94, y + 192, NAME[k], 30)}`; }).join(''), '동물 여덟 마리');
  const thumb = k => `<svg class="srm-ani" viewBox="-86 -140 180 146" width="74" height="60" aria-hidden="true">${pet(k, 0, 0, k === 'elephant' ? .9 : 1)}</svg>`;

  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = []);
    const all = () => T.length === ZOO.length;
    api.setArt(trays(T));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts an4"></div>');
    const btns = api.add('<div class="srm-opts c2"></div>');
    const done = () => {
      keys.style.display = btns.style.display = 'none';
      head.innerHTML = '모두 나눴어요! 두 무리를 견줘 봐요.';
      api.ask('common', { q: '<em>새끼를 낳는</em> 동물들이 새끼를 기를 때 같은 점은?', opts: ['어미가 젖을 먹여요', '어미가 알을 품어요', '새끼가 혼자 자라요'], ans: '어미가 젖을 먹여요', hints: ['강아지가 태어나면 무엇을 먹나요?', '앞에서 본 박쥐와 고래 장면을 떠올려 봐요.'], why: '맞아요! 새끼를 낳는 동물은 어미가 <em>젖을 먹여</em> 길러요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all()) return done();
    api.next(null, false);
    let sel = null;
    head.innerHTML = '동물을 하나 누르고, <em>어떻게 태어나는지</em> 알맞은 무리를 눌러요.';
    ZOO.filter(k => !T.includes(k)).forEach(k => {
      const b = api.el(`<button class="srm-opt">${thumb(k)}<span>${NAME[k]}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); btns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    [[false, '알'], [true, '새끼']].forEach(([live, label]) => {
      const b = api.el(`<button class="srm-go sub">${label} 무리에 넣기</button>`); btns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 동물을 눌러요'); return; }
        if (LIVE.includes(sel) !== live) { SFX.pop(); st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast(`${NAME[sel]}의 새끼가 어떻게 태어나는지 다시 생각해 봐요`); api.speak('다시 생각해 봐요.'); return; }
        SFX.ok(); T.push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(trays(T));
        if (all()) done();
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const group = (list, label, tc) => svg(`${sky()}${chip(400, 62, label, 40, tc)}${list.map((k, i) => { const cx = i < 3 ? (list.length === 2 ? 260 + i * 280 : 140 + i * 260) : 270 + (i - 3) * 260, cy = i < 3 ? 236 : 420; return pet(k, cx, cy, k === 'elephant' ? .95 : 1.1) + chip(cx, cy + 46, NAME[k], 32); }).join('')}`, label);
  const conceptArt = i => [group(['sparrow', 'goldfish', 'frog', 'butterfly', 'turtle'], '알을 낳는 동물', '#b45309'), group(['dog', 'rabbit', 'elephant', 'bat', 'whale'], '새끼를 낳는 동물', '#047857'), born('dog', 1), group(['bat', 'whale'], '날아도, 물에 살아도 새끼', '#0b63c5')][i];
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const one = (k, sc = 2.2) => svg(`${sky()}${panel(170, 20, 460, 460)}${pet(k, 400, 370, sc)}${chip(400, 450, NAME[k], 40)}`, NAME[k]);
  const penguin = () => { const p = (window.SROOM._art3125 || {}).penguin; return svg(`${sky()}${panel(170, 20, 460, 460)}${p ? p(400, 384, 1.6) : ''}${chip(400, 450, '펭귄', 40)}`, '펭귄'); };
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>날 수 있는</em> 동물은 모두 <em>알</em>을 낳아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['날개가 있는 동물 중에 새끼를 낳은 동물이 있었어요.', '밤에 날아다니는 동물을 떠올려 봐요.'], why: '맞아요! <em>박쥐</em>는 날 수 있지만 새끼를 낳아 젖을 먹여요.', art: s => s ? born('bat', 1) : talk('“날 수 있는 동물은', '모두 알을 낳아.”') },
    { q: '친구가 말해요. “배추흰<em>나비</em>는 작은 <em>새끼 나비</em>를 낳아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['나비를 어느 무리에 넣었나요?', '배춧잎에 붙은 작고 노란 것을 떠올려 봐요.'], why: '맞아요! 나비는 <em>알</em>을 낳아요. 알에서는 나비가 아니라 <em>애벌레</em>가 나와요.', art: s => s ? one('butterfly', 2.4) : talk('“배추흰나비는', '새끼 나비를 낳아.”') },
  ];
  const Q_PRAC = [
    { q: '<em>토끼</em>는 어떻게 태어날까요?', opts: ['새끼로 태어나요', '알에서 태어나요', '씨에서 태어나요'], ans: '새끼로 태어나요', hints: ['토끼 어미는 새끼에게 젖을 먹여요.', '개와 비슷해요.'], why: '맞아요! 토끼는 <em>새끼를 낳아</em> 젖을 먹여요.', art: () => one('rabbit') },
    { q: '둘 다 <em>알</em>을 낳는 동물끼리 짝지은 것은?', opts: ['거북과 개구리', '개와 참새', '고래와 금붕어'], ans: '거북과 개구리', hints: ['두 동물이 모두 알을 낳아야 해요.', '개와 고래는 새끼를 낳아요.'], why: '맞아요! <em>거북</em>과 <em>개구리</em>는 알을 낳아요.', art: () => zooArt() },
    { q: '<em>펭귄</em>은 날지 못하지만 <em>새</em>예요. 어떻게 태어날까요?', opts: ['알에서 태어나요', '새끼로 태어나요', '물에서 저절로 생겨요'], ans: '알에서 태어나요', hints: ['새들은 어떻게 태어났나요?', '날지 못해도 새예요.'], why: '맞아요! 펭귄도 새라서 <em>알</em>을 낳아요.', art: () => penguin() },
    { q: '새끼에게 <em>젖</em>을 먹여 기르는 동물은?', opts: ['고래', '개구리', '거북'], ans: '고래', hints: ['새끼를 낳는 동물이 젖을 먹여요.', '물에 살아도 새끼를 낳은 동물이 있었어요.'], why: '맞아요! 고래는 물에 살지만 <em>새끼를 낳아 젖</em>을 먹여요.', art: s => s ? born('whale', 1) : zooArt() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['모든 동물은 알에서 태어나요', '모든 동물은 새끼로 태어나요', '동물마다 알로도, 새끼로도 태어나요', '아직 잘 모르겠어요'];
  const PICK = [['E', '알에서 나와요'], ['B', '새끼로 태어나요']];
  const make = (k, ans, q, whys, what, note) => ({ k, btn: `${{ sparrow: '🐦', dog: '🐶', bat: '🦇', whale: '🐋' }[k]} ${NAME[k]}`, q, picks: PICK, whys, go: '👀 지켜보기', ans: [ans], ms: 3200, play: p => born(k, p), result: { name: NAME[k], what, note } });
  const PRIOR = [
    make('sparrow', 'E', '<em>참새</em>의 새끼는 어떻게 태어날까요?', ['새는 둥지에 알이 있어서', '몸집이 작아서', '개처럼 태어날 것 같아서', '그냥 그럴 것 같아서'], '알에서 나와요', '둥지에 알을 낳아요'),
    make('dog', 'B', '<em>개</em>의 새끼는 어떻게 태어날까요?', ['강아지가 젖을 먹는 걸 봐서', '털이 있으니까', '새처럼 알을 낳을 것 같아서', '그냥 그럴 것 같아서'], '새끼로 태어나요', '젖을 먹고 자라요'),
  ];
  const HARD = [
    make('bat', 'B', '<em>박쥐</em>는 새처럼 <em>날개</em>가 있어요. 새끼는 어떻게 태어날까요?', ['날개가 있으면 새 같아서', '털이 있어 개와 비슷해서', '밤에 다니니까', '그냥 그럴 것 같아서'], '새끼로 태어나요', '날개가 있어도 새끼를 낳아요'),
    make('whale', 'B', '<em>고래</em>는 물고기처럼 <em>물속</em>에 살아요. 새끼는 어떻게 태어날까요?', ['물에 사니까 물고기 같아서', '물 위로 숨 쉬러 오니까', '몸이 아주 커서', '그냥 그럴 것 같아서'], '새끼로 태어나요', '물에 살아도 새끼를 낳아요'),
  ];
  const THUMB = { sparrow: () => born('sparrow', 1, { cls: 'thumb' }), dog: () => born('dog', 1, { cls: 'thumb' }), bat: () => born('bat', 1, { cls: 'thumb' }), whale: () => born('whale', 1, { cls: 'thumb' }) };
  const ALL = [['prior', PRIOR], ['conflict', HARD]];

  window.SROOM.add({
    id: 's3141',
    labStep: 4,
    reviewLabel: '🔍 알과 새끼 나누기 다시 보기',
    steps: [
      S_.hook({ art: pairArt, text: () => `${S.name}, 알이 흔들흔들! 곧 무언가 나올 것 같아요. 그런데 <em>강아지</em>도 알에서 태어났을까요?`, sub: '동물마다 어떻게 태어나는지 알아봐요!' }),
      S_.first({ art: pairArt, q: '동물은 <em>어떻게</em> 태어날까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 잘 아는 <em>참새</em>와 <em>개</em>를 지켜봐요. 둘 다 해 봐요.',
        art: () => pairArt(), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '참새는 알에서 나오고, 개는 새끼로 태어났어요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '그럼 <em>날개</em>가 있거나 <em>물</em>에 살면 알을 낳을까요?',
        art: () => born('bat', 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '직접 나눠 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '박쥐와 고래를 보면, <em>날개</em>나 <em>사는 곳</em>만 보고 알 수 있을까요?', opts: ['알 수 없어요. 태어나는 모습을 살펴야 해요', '날개가 있으면 꼭 알을 낳아요', '물에 살면 꼭 알을 낳아요'], ans: '알 수 없어요. 태어나는 모습을 살펴야 해요', hints: ['박쥐는 날개가 있었는데 어떻게 태어났나요?', '고래는 물에 살았는데 어땠나요?'], why: '맞아요! 겉모습이나 사는 곳이 비슷해도 <em>태어나는 방법</em>은 다를 수 있어요.' }, done);
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>알을 낳는</em> 동물이 있어요. 새, 개구리, 곤충, 거북, 대부분의 물고기가 그래요.',
          '<em>새끼를 낳는</em> 동물이 있어요. 개, 토끼, 코끼리, 박쥐, 고래가 그래요. 사람도 아기로 태어나요.',
          '새끼를 낳는 동물은 어미가 <em>젖을 먹여</em> 길러요.',
          '날아다니거나 물에 산다고 모두 알을 낳는 것은 아니에요. 태어나 자라고 다시 알이나 새끼를 낳는 과정을 <em>한살이</em>라고 해요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: zooArt, opts: FIRST, q: '동생에게 <em>동물이 태어나는 방법</em>을 알려 주세요. 박쥐나 고래 이야기도 <em>내 말로</em> 넣어 봐요.',
        wonders: ['알 속에서 새끼는 무엇을 먹을까?', '뱀은 모두 알을 낳을까?', '오리너구리는 알을 낳는데 왜 젖을 먹일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 알에서 태어나는 동물과 새끼로 태어나는 동물을 나눴어요!`,
    qNames: { tq: '날개·사는 곳만 보고 알까', common: '새끼 낳는 동물의 같은 점', sort: '알·새끼 나누기', m0: '나는 동물은 알?', m1: '나비는 새끼 나비를?', p0: '토끼', p1: '알 낳는 짝', p2: '펭귄', p3: '젖 먹이는 동물' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“너는 어떻게 태어나고 무엇을 먹고 자랐을까?” 아기 때 사진 함께 보기', '동물 그림책을 보며 알/새끼로 나눠 보기'],
    limits: ['태어나는 장면은 알기 쉽게 간단히 그린 것이고, 동물의 크기 비율과 걸리는 시간은 실제와 달라요.', '물고기와 뱀 가운데에는 새끼를 낳는 것도 있어요. 그래서 “대부분”이라고 했어요.', '오리너구리처럼 알을 낳고 젖을 먹이는 드문 동물도 있어요.'],
  });
  window.SROOM._art3141 = { born, pairArt, trays, zooArt, group, one, penguin };
})();
