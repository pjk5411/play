/* =========================================================
   과학 탑 3학년 「물질의 종류로 물체 분류하기」(s3203) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-01] (2022 개정)
   질문(상자 정리) → 처음 생각 → 모양끼리 묶기(아는 것) → “물에 젖으면 안 되는 것”을 찾기 어려움(막히는 장면)
   → 물질끼리 묶기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.matter) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { obj } = window.SROOM.matter;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'so' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  /* 여섯 물체: [키, 그림, 물질, 이름, 모양] */
  const SIX = [['wr', 'ruler', 'wood', '나무 자', '긴'], ['pr', 'ruler', 'plastic', '플라스틱 자', '긴'], ['ws', 'spoon', 'wood', '나무 숟가락', '숟가락'],
    ['ms', 'spoon', 'metal', '금속 숟가락', '숟가락'], ['pc', 'cup', 'plastic', '플라스틱 컵', '컵'], ['mc', 'cup', 'metal', '금속 컵', '컵']];
  const get = k => SIX.find(x => x[0] === k);
  const draw = (k, x, y, s) => { const it = get(k); return obj(it[1], it[2], x, y, it[1] === 'spoon' ? s * .95 : s); };
  const MIXED = ['wr', 'ms', 'pc', 'ws', 'mc', 'pr'];
  const spot = i => [142 + (i % 3) * 258, i < 3 ? 210 : 430];
  const mixed = (tag, title, o = {}) => svg(`${sky('#fff7ea')}${title ? chip(400, 48, title, 34) : ''}${MIXED.map((k, i) => { const [x, y] = spot(i); return draw(k, x, y - (title ? 0 : 20), .95) + (tag ? chip(x, y + 40 - (title ? 0 : 20), get(k)[3], 30) : ''); }).join('')}`, '여러 물질로 만든 물체 여섯 개', o.cls || '');
  const hookArt = () => mixed(false, '');
  /* ---------- 묶음 상자: 모양끼리 / 물질끼리 ---------- */
  const GROUPS = {
    shape: [['긴 모양', ['wr', 'pr']], ['숟가락 모양', ['ws', 'ms']], ['컵 모양', ['pc', 'mc']]],
    mat: [['나무', ['wr', 'ws']], ['금속', ['ms', 'mc']], ['플라스틱', ['pr', 'pc']]],
  };
  function boxes(kind, p = 1, o = {}) {
    const k = clamp((p - .1) / .8), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const frame = GROUPS[kind].map(([label], c) => `<g opacity="${f(e)}">${panel(14 + c * 262, 70, 248, 416)}${chip(138 + c * 262, 116, label, 34, '#0b63c5')}</g>`).join('');
    const items = GROUPS[kind].map(([, list], c) => list.map((key, r) => { const [x0, y0] = spot(MIXED.indexOf(key)), x1 = 138 + c * 262, y1 = 250 + r * 180; return draw(key, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, .95 - .12 * e) + (p >= 1 ? chip(x1, y1 + 36, get(key)[3], 28) : ''); }).join('')).join('');
    return svg(`${sky('#fff7ea')}${frame}${items}${chip(400, 46, kind === 'shape' ? '모양이 비슷한 것끼리' : '만든 물질이 같은 것끼리', 34)}`, kind === 'shape' ? '긴 것, 숟가락, 컵끼리 묶었어요' : '나무, 금속, 플라스틱끼리 묶었어요', o.cls || '');
  }
  /* ---------- 모양 상자에서 금속 물체 찾기 ---------- */
  function find(p = 0, o = {}) {
    const k = clamp(p / .9);
    const lens = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="46" fill="#fff" fill-opacity=".25" stroke="#374151" stroke-width="10"/><path d="M33 33 L 72 72" stroke="#374151" stroke-width="16" stroke-linecap="round"/></g>`;
    const path = [[240, 190], [520, 180], [690, 200], [640, 370], [380, 390], [180, 370]], n = path.length - 1, seg = Math.min(Math.floor(k * n), n - 1), t = k * n - seg;
    const x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * t, y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * t;
    const groups = GROUPS.shape.map(([label], c) => `${panel(14 + c * 262, 70, 248, 416)}${chip(138 + c * 262, 116, label, 34, '#0b63c5')}`).join('');
    const items = GROUPS.shape.map(([, list], c) => list.map((key, r) => draw(key, 138 + c * 262, 250 + r * 180, .83) + chip(138 + c * 262, 286 + r * 180, get(key)[3], 28)).join('')).join('');
    const found = p >= 1 ? `<g fill="none" stroke="#e5484d" stroke-width="7"><rect x="286" y="298" width="228" height="164" rx="14"/><rect x="548" y="298" width="228" height="164" rx="14"/></g>` : '';
    return svg(`${sky('#fff7ea')}${groups}${items}${found}${p > 0 && p < 1 ? lens(x, y) : ''}${chip(400, 46, p >= 1 ? '금속 물체가 두 상자에 흩어져 있어요' : '모양 상자에서 금속 물체 찾기', 34)}`, p >= 1 ? '금속 숟가락과 금속 컵이 서로 다른 상자에 있어요' : '모양끼리 묶은 상자', o.cls || '');
  }
  /* ---------- 물질 상자에 직접 넣기 ---------- */
  const BINS = [['wood', '나무'], ['metal', '금속'], ['plastic', '플라스틱']];
  const PILE = [['wr', 'ruler', 'wood', '나무 자'], ['key', 'key', 'metal', '열쇠'], ['pc', 'cup', 'plastic', '플라스틱 컵'], ['ch', 'chair', 'wood', '의자'], ['blk', 'block', 'plastic', '블록'], ['nail', 'nail', 'metal', '못']];
  const keyArt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) translate(0 -60) rotate(45)"><path d="M0 -60 C -40 -60 -40 -2 -11 2 V 62 H 9 L 24 52 L 12 44 L 24 34 L 11 26 V 2 C 40 -2 40 -60 0 -60Z M 0 -42 C 14 -42 14 -22 0 -22 C -14 -22 -14 -42 0 -42Z" fill="#b9c4cf" fill-rule="evenodd" stroke="#596776" stroke-width="5" stroke-linejoin="round"/></g>`;
  const one = (k, x, y, s) => { const it = PILE.find(z => z[0] === k); return it[1] === 'key' ? keyArt(x, y, s) : obj(it[1], it[2], x, y, s); };
  const thumb = k => `<svg class="srm-ani" viewBox="-100 -180 200 190" width="68" height="64" aria-hidden="true">${one(k, 0, 0, 1)}</svg>`;
  function bins(placed, o = {}) {
    return svg(`${sky()}${BINS.map(([m, label], c) => { const x = 14 + c * 262; return panel(x, 16, 248, 470) + chip(x + 124, 62, label, 38, '#0b63c5') + placed.filter(k => PILE.find(z => z[0] === k)[2] === m).map((k, i) => { const y = 224 + i * 208; return one(k, x + 124, y, .78) + chip(x + 124, y + 38, PILE.find(z => z[0] === k)[3], 30); }).join(''); }).join('')}`, '나무, 금속, 플라스틱 상자', o.cls || '');
  }
  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = []);
    const all = () => T.length === PILE.length;
    api.setArt(bins(T));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts an4"></div>');
    const btns = api.add('<div class="srm-opts an4"></div>');
    const done = () => {
      keys.style.display = btns.style.display = 'none';
      head.innerHTML = '모두 나눴어요! 상자 속을 견줘 봐요.';
      api.ask('diff', { q: '같은 상자에 들어간 물체끼리 <em>같은 점</em>은?', opts: ['만든 물질이 같아요', '모양이 같아요', '쓰임이 같아요'], ans: '만든 물질이 같아요', hints: ['의자와 나무 자는 모양이 같은가요?', '상자 이름을 다시 봐요.'], why: '맞아요! 모양과 쓰임이 달라도 <em>같은 물질</em>로 만든 물체끼리 한 무리가 돼요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all()) return done();
    api.next(null, false);
    let sel = null;
    head.innerHTML = '새 물건이에요! 하나를 누르고, 알맞은 <em>물질 상자</em>에 넣어요.';
    PILE.filter(x => !T.includes(x[0])).forEach(([k, , , n]) => {
      const b = api.el(`<button class="srm-opt">${thumb(k)}<span>${n}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); btns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    BINS.forEach(([m, label]) => {
      const b = api.el(`<button class="srm-go sub">${label} 상자에</button>`); btns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 물건을 눌러요'); return; }
        const it = PILE.find(z => z[0] === sel);
        if (it[2] !== m) { SFX.pop(); st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast('모양이나 쓰임 말고, 무엇으로 만들었는지 색과 무늬를 봐요.'); api.speak('다시 생각해 봐요.'); return; }
        SFX.ok(); T.push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(bins(T));
        if (all()) done();
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·문제 그림 ---------- */
  const row = (list, title, tags = true) => svg(`${sky()}${chip(400, 58, title, 34)}${list.map(([k, m, t], i) => { const w = 800 / list.length, x = w * i + w / 2; return `${panel(x - w / 2 + 10, 90, w - 20, 360)}${k === 'key' ? keyArt(x, 320, 1.15) : obj(k, m, x, 320, list.length > 3 ? .9 : 1.15)}${tags ? chip(x, 400, t, 32) : ''}`; }).join('')}`, title);
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const colors = () => svg(`${sky()}${chip(400, 58, '모두 플라스틱', 36)}${['#4fb3e8', '#e8735a', '#7fbf5a'].map((c, i) => { const x = 140 + i * 260; return `${panel(x - 115, 90, 230, 360)}<g transform="translate(${x} 320) scale(1.3)"><path d="M-52 -132 L -40 -8 Q -38 2 -26 2 L 26 2 Q 38 2 40 -8 L 52 -132 Z" fill="${c}" stroke="#33546b" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="-132" rx="52" ry="11" fill="#fff" fill-opacity=".55" stroke="#33546b" stroke-width="4"/><path d="M-30 -110 L -23 -20" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/></g>`; }).join('')}`, '색깔이 다른 플라스틱 컵 세 개');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>모양이 같은 것</em>끼리 묶는 게 <em>물질</em>에 따라 나눈 거야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['컵 상자 안의 두 컵은 같은 물질이었나요?', '물질은 만드는 재료를 말해요.'], why: '맞아요! 모양으로 묶은 것과 <em>물질로 묶은 것</em>은 달라요. 물질은 재료예요.', art: s => s ? boxes('mat') : talk('“모양끼리 묶으면', '물질끼리 묶은 거야.”') },
    { q: '친구가 말해요. “<em>같은 물질</em>이면 <em>색깔</em>도 모두 같아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['집에 있는 플라스틱 장난감 색을 떠올려 봐요.', '색은 칠하거나 섞어서 바꿀 수 있어요.'], why: '맞아요! 플라스틱은 <em>색이 여러 가지</em>예요. 색만 보고 물질을 정하면 틀릴 수 있어요.', art: s => s ? colors() : talk('“같은 물질이면', '색도 모두 같아.”') },
  ];
  const Q_PRAC = [
    { q: '<em>금속</em>으로 만든 것끼리 묶은 것은?', opts: ['열쇠와 못', '못과 나무 자', '열쇠와 플라스틱 컵'], ans: '열쇠와 못', hints: ['둘 다 금속이어야 해요.', '하나라도 다른 물질이면 안 돼요.'], why: '맞아요! 열쇠와 못은 모두 <em>금속</em>이에요.', art: s => row([['key', 'metal', '열쇠'], ['nail', 'metal', '못']], s ? '둘 다 금속' : '열쇠와 못', s) },
    { q: '<em>나무</em> 무리에 넣을 수 <em>없는</em> 것은?', opts: ['금속 숟가락', '나무 의자', '나무 블록'], ans: '금속 숟가락', hints: ['무엇으로 만들었는지 하나씩 봐요.', '숟가락 모양이어도 재료가 중요해요.'], why: '맞아요! 금속 숟가락은 <em>금속</em> 무리에 넣어야 해요.', art: s => row([['spoon', 'metal', '금속'], ['chair', 'wood', '나무'], ['block', 'wood', '나무']], '나무 무리 찾기', s) },
    { q: '고무공, 고무줄, 지우개를 한 무리로 묶었어요. <em>분류 기준</em>은?', opts: ['만든 물질', '모양', '크기'], ans: '만든 물질', hints: ['세 물체의 모양과 크기는 어때요?', '같은 점은 말랑한 재료예요.'], why: '맞아요! 모양과 크기는 달라도 모두 <em>고무</em>로 만들었어요.', art: s => row([['ball', 'rubber', '고무공'], ['band', 'rubber', '고무줄'], ['block', 'rubber', '고무 블록']], s ? '모두 고무' : '한 무리', s) },
    { q: '재활용 쓰레기를 <em>물질에 따라</em> 나눌 때, 우유 담는 <em>유리병</em>은 어디에?', opts: ['유리', '플라스틱', '종이'], ans: '유리', hints: ['병이 무엇으로 만들어졌는지 생각해요.', '담는 것(우유) 말고 병의 재료예요.'], why: '맞아요! 무엇을 담았든 병은 <em>유리</em>예요. 분리배출도 물질에 따라 나눠요.', art: () => row([['cup', 'glass', '유리']], '유리병 버리기', false) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['모양이 비슷한 것끼리 묶어요', '만든 재료가 같은 것끼리 묶어요', '어떻게 묶어도 같아요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'shape', btn: '📦 모양끼리 묶기', q: '여섯 물건을 <em>모양</em>이 비슷한 것끼리 묶어요. 한 상자 속 물건은 재료도 같을까요?', picks: [['S', '재료도 같아요'], ['D', '재료는 달라요']], whys: ['모양이 같으면 비슷할 것 같아서', '색과 무늬가 달라 보여서', '둘씩이라서', '그냥 그럴 것 같아서'], go: '📦 묶기', ans: ['D'], ms: 2600, play: p => boxes('shape', p), result: { name: '모양끼리', what: '긴 것·숟가락·컵', note: '한 상자에 다른 재료가 섞였어요' } },
  ];
  const HARD = [
    { k: 'find', btn: '🔎 금속 물체 찾기', q: '동생이 “<em>금속</em>으로 만든 것만 꺼내 줘!” 해요. 모양 상자 <em>하나</em>에서 다 꺼낼 수 있을까요?', picks: [['Y', '상자 하나면 돼요'], ['N', '여러 상자를 뒤져야 해요']], whys: ['금속은 한 곳에 있을 것 같아서', '모양으로 묶어서 금속이 흩어져서', '상자가 작아서', '그냥 그럴 것 같아서'], go: '🔎 찾기', ans: ['N'], ms: 3200, play: p => find(p), result: { name: '금속 찾기', what: '두 상자에 흩어져 있었어요', note: '모양 상자로는 재료를 찾기 어려워요' } },
  ];
  const AGAIN = [
    { k: 'mat', btn: '♻️ 물질끼리 다시 묶기', q: '이번에는 <em>만든 물질</em>이 같은 것끼리 묶어요. 금속 물건은 몇 상자에 있을까요?', picks: [['1', '한 상자'], ['2', '두 상자']], whys: ['같은 재료끼리 모이니까', '숟가락과 컵은 모양이 달라서', '상자가 세 개라서', '그냥 그럴 것 같아서'], go: '♻️ 다시 묶기', ans: ['1'], ms: 2600, play: p => boxes('mat', p), result: { name: '물질끼리', what: '나무·금속·플라스틱', note: '금속은 한 상자에 다 있어요' } },
  ];
  const THUMB = { shape: () => boxes('shape', 1, { cls: 'thumb' }), find: () => find(1, { cls: 'thumb' }), mat: () => boxes('mat', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['again', AGAIN]];

  window.SROOM.add({
    id: 's3203',
    labStep: 4,
    reviewLabel: '🔍 물질 상자 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 동생 물건이 뒤죽박죽이에요! 상자에 <em>어떻게 나눠 담으면</em> 좋을까?`, sub: (S.best && S.best.s3201) ? '물체와 물질을 배웠지? 이번에는 물질로 나눠 봐요!' : '무엇이 같고 무엇이 다른지 살펴봐요!' }),
      S_.first({ art: hookArt, q: '여러 물건을 나눠 담을 때, <em>어떤 것끼리</em> 묶는 게 좋을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '먼저 눈에 바로 보이는 <em>모양</em>으로 묶어 봐요.',
        art: () => mixed(true, '이름표 붙은 여섯 물건'), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('모양끼리 묶으니 금방 정리됐어요. 그런데 한 상자에 서로 다른 재료가 섞였어요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '모양 상자로 <em>재료</em>도 찾을 수 있을까요?',
        art: () => find(0), thumb: k => THUMB[k](), cases: HARD,
        after: done => { why('“어떤 것을 알고 싶은가”에 따라 묶는 기준을 골라야 해요. 재료를 알고 싶으면 무엇으로 묶을까요?'); done(); },
      }),
      S_.trials({
        key: 'again', cols: ' ', head: '기준을 <em>바꿔서</em> 다시 묶어 봐요.',
        art: () => boxes('shape'), thumb: k => THUMB[k](), cases: AGAIN, readyLabel: '새 물건 나눠 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '<em>분류 기준</em>을 바꾸면 결과는 어떻게 될까요?', opts: ['무리가 달라질 수 있어요', '언제나 똑같아요', '물건의 재료가 바뀌어요'], ans: '무리가 달라질 수 있어요', hints: ['모양 상자와 물질 상자를 견줘 봐요.', '금속 숟가락은 어느 상자에 있었나요?'], why: '맞아요! <em>기준</em>에 따라 묶이는 것이 달라져요. 물질이 기준이면 <em>같은 재료끼리</em> 모여요.' }, done);
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '여러 물체를 나눌 때는 먼저 <em>분류 기준</em>을 정해요.',
          '<em>만든 물질</em>을 기준으로 하면, 모양과 쓰임이 달라도 같은 재료끼리 모여요.',
          '<em>기준이 다르면</em> 묶이는 무리도 달라져요. 모양 기준과 물질 기준은 결과가 달라요.',
          '재활용품을 <em>종이, 플라스틱, 유리, 금속</em>으로 나누는 것도 물질에 따른 분류예요.',
        ],
        art: i => [mixed(true, '먼저 기준 정하기'), boxes('mat'), boxes('shape'), row([['cup', 'glass', '유리'], ['cup', 'plastic', '플라스틱'], ['cup', 'metal', '금속'], ['cup', 'paper', '종이']], '재활용품 나누기')][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '물건을 <em>물질</em>에 따라 나누는 방법을 동생에게 <em>내 말로</em> 알려 주세요. 왜 그렇게 나누면 좋을까요?',
        wonders: ['두 가지 물질로 된 물건은 어디에 넣을까?', '색으로 나누면 어떻게 될까?', '유리병은 어떻게 다시 쓸까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 물질에 따라 분류했어요!`,
    qNames: { tq: '기준과 결과', diff: '같은 상자의 같은 점', sort: '물질 상자에 넣기', m0: '모양끼리=물질끼리?', m1: '같은 물질=같은 색?', p0: '금속 무리', p1: '나무 무리가 아닌 것', p2: '고무 무리의 기준', p3: '유리병' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '장난감이나 주방 도구를 물질에 따라 함께 나눠 보기', '“가위처럼 두 물질인 물건은 어디에 둘까?” 정답 없이 이야기하기'],
    limits: ['가위·연필처럼 두 가지 이상의 물질로 된 물체는 한 무리에 넣기 어려워요. 이 방에서는 한 가지 물질의 물체만 나눠요.', '실제 분리배출 방법은 사는 곳의 안내를 따라요.'],
  });
  window.SROOM._art3203 = { hookArt, mixed, boxes, find, bins, colors, keyArt, row };
})();
