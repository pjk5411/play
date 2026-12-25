/* =========================================================
   과학 탑 3학년 「물체와 물질」(s3201) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-01] (2022 개정)
   단원: 물체와 물질 — 물체를 이루는 물질
   질문(네 가지 컵) → 처음 생각 → 모양·쓰임으로 이름 붙이기(아는 것) → 이름은 같은데 떨어뜨리면 다름(막히는 장면)
   → 물체/물질 나누기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.matter) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { MAT, obj, shape } = window.SROOM.matter;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'ob' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const CUPS = ['glass', 'paper', 'metal', 'plastic'];
  const cups = (labels, o = {}) => svg(`${sky('#fff7ea')}<rect y="340" width="800" height="160" fill="#e7cfa8"/>${CUPS.map((m, i) => { const x = 112 + i * 192; return obj('cup', m, x, 340, 1.25) + (labels ? chip(x, 420, labels(m), 34) : ''); }).join('')}`, '재료가 서로 다른 컵 네 개', o.cls || '');
  const hookArt = () => cups(null);
  /* ---------- 모양·쓰임으로 이름 붙이기 ---------- */
  function names(set, p = 0, o = {}) {
    const items = set === 'cup' ? CUPS.map(m => ['cup', m, '컵']) : [['chair', 'wood', '의자'], ['spoon', 'wood', '숟가락'], ['block', 'wood', '블록'], ['ruler', 'wood', '자']];
    const n = p >= 1 ? 4 : Math.floor(clamp((p - .1) / .75) * 4.99);
    return svg(`${sky()}${items.map(([k, m, t], i) => { const x = 112 + i * 192; return `${panel(x - 90, 90, 180, 320)}${obj(k, m, x, 300, .82)}${i < n ? chip(x, 376, t, 36, '#0b63c5') : ''}`; }).join('')}${chip(400, 56, set === 'cup' ? '모양과 쓰임을 보고 이름 붙이기' : '모두 나무로 만들었어요', 34)}`, set === 'cup' ? '재료가 다른 네 컵' : '나무로 만든 의자, 숟가락, 블록, 자', o.cls || '');
  }
  /* ---------- 단단한 바닥에 떨어뜨리기 ---------- */
  function drop(p = 0, o = {}) {
    const fall = clamp(p / .55), hit = p >= .55, after = clamp((p - .55) / .35), floor = 400;
    const body = CUPS.map((m, i) => {
      const x = 112 + i * 192, y = 190 + (floor - 190) * fall * fall;
      if (!hit) return obj('cup', m, x, y, .9);
      if (m === 'glass') {
        const piece = (d, dx, dy, r) => `<g transform="translate(${f(x + dx * after)} ${f(floor + dy * after)}) rotate(${f(r * after)})">${shape(d, 'glass')}</g>`;
        return piece('M-44 -78 L -14 -64 L -22 -22 L -38 -18 Z', -20, 12, -55) + piece('M-12 -84 L 26 -90 L 8 -46 Z', 2, 40, 30) + piece('M20 -62 L 46 -96 L 38 -14 Z', 26, 8, 62) + piece('M-26 -20 L 8 -40 L 30 -2 L -24 2 Z', 0, 2, 4) + piece('M-4 -50 L 14 -40 L -2 -20 Z', -40, 20, -90);
      }
      const bounce = Math.sin(after * Math.PI) * (m === 'metal' ? 26 : 34);
      return `<g transform="rotate(${f(after * (i % 2 ? 10 : -9))} ${x} ${floor})">${obj('cup', m, x, floor - bounce, .9)}</g>`;
    }).join('');
    const tags = p >= 1 ? CUPS.map((m, i) => chip(112 + i * 192, 470, m === 'glass' ? '깨졌어요' : '안 깨졌어요', 32, m === 'glass' ? '#b91c1c' : '#047857')).join('') : '';
    return svg(`${sky('#fff7ea')}<rect y="${floor}" width="800" height="100" fill="#cbd2da"/><path d="M0 ${floor} H800" stroke="#8a96a3" stroke-width="6"/>${body}${tags}${chip(400, 56, p >= 1 ? '이름은 모두 컵인데 결과가 달라요' : '단단한 바닥에 떨어뜨리기', 36)}`, p >= 1 ? '유리컵만 깨지고 다른 컵은 안 깨졌어요' : '네 가지 컵을 떨어뜨려요', o.cls || '');
  }
  /* ---------- 물체 / 물질 카드 ---------- */
  const ITEMS = [['cup', 'obj', '컵', () => obj('cup', 'plastic', 0, 0, .62)], ['glass', 'mat', '유리', () => `<g transform="translate(0 -46)">${shape('M-52 -40 L 20 -48 L 54 -6 L 30 44 L -40 36Z', 'glass')}</g>`],
    ['chair', 'obj', '의자', () => obj('chair', 'wood', 0, 0, .6)], ['wood', 'mat', '나무', () => `<g transform="translate(0 -46)">${shape('M-62 -34 H 50 C 70 -34 70 34 50 34 H -62Z', 'wood')}<ellipse cx="50" cy="0" rx="15" ry="34" fill="#e8c79a" stroke="#7c4a22" stroke-width="4"/><ellipse cx="50" cy="0" rx="7" ry="18" fill="none" stroke="#9c6531" stroke-width="3"/></g>`],
    ['spoon', 'obj', '숟가락', () => obj('spoon', 'metal', 0, 0, .62)], ['metal', 'mat', '금속', () => `<g transform="translate(0 -46)">${shape('M-58 -18 L 30 -34 L 60 -18 L 60 20 L -28 38 L -58 22Z', 'metal')}<path d="M-58 -18 L -28 -4 L 60 -18 M-28 -4 V 38" fill="none" stroke="#596776" stroke-width="4"/></g>`],
    ['ball', 'obj', '공', () => obj('ball', 'rubber', 0, 0, .66)], ['rubber', 'mat', '고무', () => `<g transform="translate(0 -46)">${shape('M-56 -30 C -10 -44 40 -38 58 -20 C 66 10 40 40 0 36 C -40 40 -66 16 -56 -30Z', 'rubber')}</g>`]];
  const item = k => ITEMS.find(x => x[0] === k);
  const thumb = k => `<svg class="srm-ani" viewBox="-80 -108 160 112" width="80" height="56" aria-hidden="true">${item(k)[3]()}</svg>`;
  function trays(placed, o = {}) {
    const col = (x, label, list, tc) => `${panel(x, 12, 380, 478)}${chip(x + 190, 60, label, 38, tc)}${list.map((k, i) => { const cx = x + 100 + (i % 2) * 180, cy = 196 + Math.floor(i / 2) * 210; return `<g transform="translate(${cx} ${cy}) scale(1.05)">${item(k)[3]()}</g>` + chip(cx, cy + 46, item(k)[2], 36); }).join('')}`;
    return svg(`${sky()}${col(12, '물체', placed.filter(k => item(k)[1] === 'obj'), '#047857')}${col(408, '물질', placed.filter(k => item(k)[1] === 'mat'), '#b45309')}`, '물체와 물질 두 무리', o.cls || '');
  }
  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = []);
    const all = () => T.length === ITEMS.length;
    api.setArt(trays(T));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts an4"></div>');
    const btns = api.add('<div class="srm-opts c2"></div>');
    const done = () => {
      keys.style.display = btns.style.display = 'none';
      head.innerHTML = '모두 나눴어요! 두 무리를 견줘 봐요.';
      api.ask('diff', { q: '<em>물질</em> 무리의 낱말은 무엇을 말하나요?', opts: ['물체를 만드는 재료', '물체의 모양', '물체의 쓰임'], ans: '물체를 만드는 재료', hints: ['컵은 유리로도, 종이로도 만들 수 있었어요.', '유리, 나무, 금속, 고무의 같은 점을 생각해요.'], why: '맞아요! <em>물질</em>은 물체를 만드는 재료예요. 물체는 모양이 있고 쓰임이 있는 것이에요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all()) return done();
    api.next(null, false);
    let sel = null;
    head.innerHTML = '낱말을 하나 누르고, <em>물체</em>인지 <em>물질</em>인지 골라 넣어요.';
    ITEMS.filter(x => !T.includes(x[0])).forEach(([k, , n]) => {
      const b = api.el(`<button class="srm-opt">${thumb(k)}<span>${n}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); btns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    [['obj', '물체'], ['mat', '물질']].forEach(([z, label]) => {
      const b = api.el(`<button class="srm-go sub">${label} 무리에 넣기</button>`); btns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 낱말을 눌러요'); return; }
        if (item(sel)[1] !== z) { SFX.pop(); st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast(`${item(sel)[2]}: 모양과 쓰임이 있는 것일까요, 만드는 재료일까요?`); api.speak('다시 생각해 봐요.'); return; }
        SFX.ok(); T.push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(trays(T));
        if (all()) done();
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const row = (list, title, tags = true) => svg(`${sky()}${chip(400, 60, title, 36)}${list.map(([k, m, t], i) => { const w = 800 / list.length, x = w * i + w / 2; return `${panel(x - w / 2 + 10, 100, w - 20, 340)}${obj(k, m, x, 320, list.length > 3 ? .9 : 1.15)}${tags ? chip(x, 396, t, 32) : ''}`; }).join('')}`, title);
  const woodArt = () => row([['chair', 'wood', '의자'], ['spoon', 'wood', '숟가락'], ['block', 'wood', '블록'], ['ruler', 'wood', '자']], '나무로 만든 여러 물체');
  const spoons = () => row([['spoon', 'metal', '금속'], ['spoon', 'wood', '나무'], ['spoon', 'plastic', '플라스틱']], '숟가락을 만드는 여러 물질');
  const pencil = tags => svg(`${sky()}${panel(100, 30, 600, 440)}${obj('pencil', '', 320, 420, 2)}${tags ? chip(560, 130, '나무', 38, '#7c4a22') + chip(560, 220, '흑연(심)', 38, '#374151') + chip(560, 310, '금속', 38, '#596776') + chip(560, 400, '고무', 38, '#97331f') : chip(560, 270, '연필', 44)}`, tags ? '나무, 심, 금속, 고무로 된 연필' : '연필');
  const conceptArt = i => [cups(() => '컵'), cups(m => MAT[m].n), woodArt(), pencil(true)][i];
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>모양이 같으면</em> 같은 <em>물질</em>이야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['네 컵은 모양이 비슷했어요.', '떨어뜨렸을 때 결과는 같았나요?'], why: '맞아요! 컵처럼 모양이 같아도 <em>유리, 종이, 금속, 플라스틱</em>처럼 물질은 다를 수 있어요.', art: s => s ? cups(m => MAT[m].n) : talk('“모양이 같으면', '같은 물질이야.”') },
    { q: '친구가 말해요. “<em>나무</em>로는 <em>한 가지 물체</em>만 만들 수 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['교실에서 나무로 만든 것을 떠올려 봐요.', '의자 말고 또 있나요?'], why: '맞아요! 같은 <em>나무</em>로 의자, 숟가락, 블록, 자를 모두 만들 수 있어요.', art: s => s ? woodArt() : talk('“나무로는 한 가지', '물체만 만들 수 있어.”') },
  ];
  const Q_PRAC = [
    { q: '<em>유리</em>는 물체일까요, 물질일까요?', opts: ['물질', '물체'], ans: '물질', keepOrder: true, cls: 'c2', hints: ['유리로 무엇을 만들 수 있나요?', '만드는 재료인가요, 만들어진 것인가요?'], why: '맞아요! 유리는 컵, 창문, 구슬을 만드는 <em>물질</em>이에요.', art: () => row([['cup', 'glass', '컵'], ['marble', 'glass', '구슬']], '유리로 만든 것', false) },
    { q: '<em>같은 물질</em>로 만든 물체끼리 짝 지은 것은?', opts: ['금속 못과 금속 숟가락', '유리컵과 종이컵', '고무공과 나무 의자'], ans: '금속 못과 금속 숟가락', hints: ['이름 말고 재료를 견줘요.', '둘 다 같은 재료여야 해요.'], why: '맞아요! 못과 숟가락은 모양과 쓰임은 달라도 모두 <em>금속</em>이에요.', art: s => row([['nail', 'metal', '못'], ['spoon', 'metal', '숟가락']], s ? '둘 다 금속' : '못과 숟가락', s) },
    { q: '<em>자전거</em> 하나에는 몇 가지 물질이 쓰였을까요?', opts: ['여러 가지 물질', '한 가지 물질', '물질이 없어요'], ans: '여러 가지 물질', hints: ['바퀴와 몸체의 재료가 같은가요?', '타이어는 말랑하고 뼈대는 단단해요.'], why: '맞아요! 타이어는 <em>고무</em>, 몸체는 <em>금속</em>, 손잡이는 고무나 플라스틱처럼 <em>여러 물질</em>을 함께 써요.', art: () => svg(`${sky()}${panel(100, 30, 600, 440)}${obj('bike', '', 400, 390, 2)}`, '자전거') },
    { q: '숟가락에 대해 알맞은 말은?', opts: ['여러 물질로 만들 수 있어요', '금속으로만 만들 수 있어요', '숟가락은 물질이에요'], ans: '여러 물질로 만들 수 있어요', hints: ['집에 있는 숟가락을 떠올려 봐요.', '아기 숟가락, 국자, 나무 수저….'], why: '맞아요! 숟가락은 <em>물체</em>이고, 금속·나무·플라스틱 같은 <em>여러 물질</em>로 만들 수 있어요.', art: s => s ? spoons() : row([['spoon', 'metal', '']], '숟가락', false) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['모두 컵이니까 다른 점이 없어요', '만든 재료가 달라요', '크기만 달라요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'cup', btn: '🥤 네 가지 컵', q: '재료가 다른 네 컵을 <em>모양과 쓰임</em>으로 부르면 이름이 같을까요?', picks: [['S', '같은 이름이에요'], ['D', '다른 이름이에요']], whys: ['모두 담아 마시는 모양이라서', '재료가 달라 보여서', '색이 서로 달라서', '그냥 그럴 것 같아서'], go: '🏷️ 이름 붙이기', ans: ['S'], ms: 2600, play: p => names('cup', p), result: { name: '네 가지 컵', what: '이름이 모두 “컵”이에요', note: '모양과 쓰임이 비슷해요' } },
    { k: 'wood', btn: '🪵 나무로 만든 것', q: '이번에는 모두 <em>나무</em>로 만들었어요. 이름이 같을까요?', picks: [['S', '같은 이름이에요'], ['D', '다른 이름이에요']], whys: ['모두 나무라서', '모양과 쓰임이 달라서', '색이 비슷해서', '그냥 그럴 것 같아서'], go: '🏷️ 이름 붙이기', ans: ['D'], ms: 2600, play: p => names('wood', p), result: { name: '나무로 만든 것', what: '이름이 모두 달라요', note: '모양과 쓰임이 달라요' } },
  ];
  const HARD = [
    { k: 'drop', btn: '💥 컵 떨어뜨리기', q: '네 컵을 <em>단단한 바닥</em>에 떨어뜨리면 결과가 모두 같을까요?<small>진짜 유리컵으로는 해 보지 않아요. 깨진 조각에 다칠 수 있어요.</small>', picks: [['S', '모두 같아요'], ['D', '컵마다 달라요']], whys: ['모두 컵이니까', '재료가 달라서', '크기가 비슷하니까', '그냥 그럴 것 같아서'], go: '👇 떨어뜨리기', ans: ['D'], ms: 2600, play: p => drop(p), result: { name: '컵 떨어뜨리기', what: '유리컵만 깨졌어요', note: '이름은 같아도 결과가 달라요' } },
  ];
  const THUMB = { cup: () => names('cup', 1, { cls: 'thumb' }), wood: () => names('wood', 1, { cls: 'thumb' }), drop: () => drop(1, { cls: 'thumb' }) };
  const ALL = [['prior', PRIOR], ['conflict', HARD]];

  window.SROOM.add({
    id: 's3201',
    labStep: 4,
    reviewLabel: '🔍 물체·물질 나누기 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 컵이 <em>네 개</em> 있어요. 모두 컵인데 어딘가 달라 보여요. 무엇이 다를까?`, sub: '컵을 만든 것을 자세히 살펴봐요!' }),
      S_.first({ art: hookArt, q: '네 컵은 무엇이 <em>다를까요</em>?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 늘 하던 대로 <em>이름</em>을 붙여 봐요. 두 가지를 모두 해 봐요.',
        art: () => hookArt(), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '이름은 모양과 쓰임을 보고 붙였어요. 그래서 재료가 달라도 모두 컵이었어요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그런데 <em>이름</em>만 알면 컵에 대해 다 아는 걸까요?',
        art: () => drop(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '낱말 나눠 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '모두 컵인데 <em>결과가 다른</em> 까닭은 무엇일까요?', opts: ['컵을 만든 재료가 달라서', '컵의 이름이 달라서', '컵의 쓰임이 달라서'], ans: '컵을 만든 재료가 달라서', hints: ['이름과 쓰임은 네 컵 모두 같았어요.', '유리, 종이, 금속, 플라스틱이라는 점을 떠올려요.'], why: '맞아요! 컵 같은 것을 <em>물체</em>, 물체를 만드는 재료를 <em>물질</em>이라고 해요. 물질이 다르면 성질도 달라요.' }, done);
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '모양이 있고 쓰임이 있는 것을 <em>물체</em>라고 해요. 컵, 의자, 공은 물체예요.',
          '물체를 만드는 재료를 <em>물질</em>이라고 해요. 유리, 종이, 금속, 플라스틱, 나무, 고무는 물질이에요.',
          '<em>한 가지 물질</em>로 여러 가지 물체를 만들 수 있어요.',
          '<em>한 물체</em>에 여러 물질이 함께 쓰이기도 해요. 연필은 나무, 심, 금속, 고무로 되어 있어요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '동생에게 <em>물체</em>와 <em>물질</em>이 어떻게 다른지, 집에 있는 것을 예로 들어 <em>내 말로</em> 알려 주세요.',
        wonders: ['유리는 무엇으로 만들까?', '플라스틱은 어디에서 올까?', '물과 공기도 물질일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 물체와 물질을 구별했어요!`,
    qNames: { tq: '결과가 다른 까닭', diff: '물질의 뜻', sort: '물체·물질 나누기', m0: '모양 같으면 같은 물질?', m1: '나무로는 한 가지?', p0: '유리', p1: '같은 물질 짝', p2: '자전거의 물질', p3: '숟가락' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '집 안 물건 하나를 골라 “이건 무슨 물질로 만들었을까?”', '“숟가락 만들기” 놀이: 어떤 물질로 만들면 좋을지 까닭 말하기'],
    limits: ['유리컵은 떨어뜨려도 안 깨질 때가 있고, 금속컵은 찌그러질 수 있어요. 그림은 흔한 경우예요.', '연필심(흑연)처럼 3학년에서 따로 배우지 않는 물질도 있어요.'],
  });
  window.SROOM._art3201 = { hookArt, names, drop, trays, conceptArt, pencil, spoons, row };
})();
