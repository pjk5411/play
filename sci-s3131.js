/* =========================================================
   과학 탑 3학년 「잎 모양으로 식물 나누기」(s3131) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과03-01] (2022 개정)
   단원: 식물의 생활 — 잎의 생김새 특징에 따라 식물 분류하기
   질문(주운 잎 정리) → 처음 생각 → 색깔·모양으로 나눈 것이 계절이 바뀌어도 같은지
   → 넓적한 두 잎은 '넓적한가'로 못 가름(막히는 장면) → 기준 두 개로 직접 나누기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.plants) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { NAME, at, zoom } = window.SROOM.plants;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'lf' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const bg = () => `<rect width="800" height="500" rx="28" fill="#eef8ea"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#bfdcb4" stroke-width="4"/>`;
  const LEAVES = ['cherry', 'pine', 'persimmon', 'maple', 'foxtail', 'magnolia'];
  const WIDE = ['cherry', 'persimmon', 'maple', 'magnolia'];
  const AUTUMN = { cherry: 'orange', persimmon: 'orange', maple: 'red', magnolia: 'yellow', foxtail: 'dry', pine: 'green' };
  const grid = (col = () => 'green') => LEAVES.map((k, i) => { const x = 16 + (i % 3) * 261, y = 14 + Math.floor(i / 3) * 240; return `${panel(x, y, 246, 232)}${at(k, x + 123, y + 98, .86, col(k))}${chip(x + 123, y + 214, NAME[k], 32)}`; }).join('');
  const leavesArt = () => svg(bg() + grid(), '주운 잎 여섯 가지: 벚나무, 소나무, 감나무, 단풍나무, 강아지풀, 목련');

  /* ---------- 계절이 바뀌면 ---------- */
  // by: 'color' | 'shape', p: 0(여름) → 1(가을)
  function seasons(by, p = 0, o = {}) {
    const autumn = p > .45, col = k => autumn ? AUTUMN[k] : 'green';
    const isA = by === 'shape' ? k => WIDE.includes(k) : k => col(k) === 'green' || col(k) === 'dark';
    const labels = by === 'shape' ? ['넓적한 잎', '가늘고 긴 잎'] : ['초록색 잎', '다른 색 잎'];
    const box = (x, label, list) => `${panel(x, 66, 380, 422)}${chip(x + 190, 116, label, 36, '#2f6b22')}${list.map((k, i) => { const cx = x + 72 + (i % 3) * 118, cy = 214 + Math.floor(i / 3) * 176; return at(k, cx, cy, .6, col(k)) + chip(cx, cy + 82, NAME[k], 26); }).join('')}`;
    return svg(`${bg()}${chip(400, 46, autumn ? '🍁 가을' : '☀️ 여름', 38, autumn ? '#c2410c' : '#2f7d32')}${box(12, labels[0], LEAVES.filter(isA))}${box(408, labels[1], LEAVES.filter(k => !isA(k)))}`, `${autumn ? '가을' : '여름'}에 ${by === 'shape' ? '모양' : '색깔'}으로 나눈 잎`, o.cls || '');
  }
  /* ---------- 벚나무 잎과 감나무 잎 ---------- */
  function twoLeaves(p = 0, o = {}) {
    const moved = clamp((p - .1) / .55);
    const lerp = (a, b) => a + (b - a) * moved;
    return svg(`${bg()}${panel(16, 214, 500, 274)}${panel(534, 214, 250, 274)}${chip(266, 262, '넓적한 잎', 36, '#2f6b22')}${chip(659, 262, '가늘고 긴 잎', 32, '#2f6b22')}
      ${at('cherry', lerp(280, 150), lerp(92, 358), .8)}${at('persimmon', lerp(520, 382), lerp(92, 358), .8)}
      ${moved > .02 && moved < 1 ? '' : chip(lerp(280, 150), lerp(200, 468), NAME.cherry, 30) + chip(lerp(520, 382), lerp(200, 468), NAME.persimmon, 30)}`, moved >= 1 ? '벚나무 잎과 감나무 잎이 모두 넓적한 잎 바구니에 있어요' : '벚나무 잎과 감나무 잎', o.cls || '');
  }
  const bigTwo = (mag, o = {}) => svg(`${bg()}${panel(16, 16, 376, 468)}${panel(408, 16, 376, 468)}
    ${at('cherry', 204, mag ? 150 : 228, mag ? 1.25 : 1.8)}${at('persimmon', 596, mag ? 150 : 228, mag ? 1.25 : 1.8)}
    ${mag ? zoom('cherry', 204, 354, 78) + zoom('persimmon', 596, 354, 78) : ''}${chip(204, mag ? 476 : 450, NAME.cherry, 34)}${chip(596, mag ? 476 : 450, NAME.persimmon, 34)}`, mag ? '가장자리를 크게 본 두 잎' : '벚나무 잎과 감나무 잎', o.cls || '');

  /* ---------- 두 바구니에 나누기 ---------- */
  const CRIT = {
    wide: { q: '잎이 넓적한가요?', yl: '넓적한 잎', nl: '가늘고 긴 잎', all: LEAVES, yes: WIDE },
    edge: { q: '잎 가장자리가 톱니 모양인가요?', yl: '톱니 모양', nl: '매끈한 모양', all: WIDE, yes: ['cherry', 'maple'] },
  };
  // 위 두 줄 바구니 (o.look: 왼쪽에 살펴보는 잎)
  function trays(ck, placed, o = {}) {
    const C = CRIT[ck], withLook = 'look' in o;
    const x0 = withLook ? 326 : 16, w = 800 - x0 - 16;
    const row = (y, label, list) => { const gap = w / 4; return `${panel(x0, y, w, 232)}${chip(x0 + w / 2, y + 44, label, 36, '#2f6b22')}${list.map((k, i) => { const cx = x0 + gap * i + gap / 2; return at(k, cx, y + 126, withLook ? .52 : .6) + chip(cx, y + 216, NAME[k], withLook ? 25 : 30); }).join('')}`; };
    const look = !withLook ? '' : `${panel(16, 14, 296, 472, '#fffdf5')}${chip(164, 56, '살펴보는 잎', 30, '#51708f')}${o.look ? (ck === 'edge' ? at(o.look, 164, 162, .95) + zoom(o.look, 164, 340, 80) : at(o.look, 164, 250, 1.6)) + chip(164, 468, NAME[o.look], 34) : chip(164, 250, '잎 버튼을', 32, '#8aa0b4') + chip(164, 296, '눌러요', 32, '#8aa0b4')}`;
    return svg(`${bg()}${look}${row(14, C.yl, placed.filter(k => C.yes.includes(k)))}${row(254, C.nl, placed.filter(k => !C.yes.includes(k)))}`, `${C.yl}과 ${C.nl} 두 무리`, o.cls || '');
  }
  const thumbArt = k => `<svg class="srm-ani" viewBox="-100 -112 200 224" width="66" height="74" aria-hidden="true">${at(k, 0, 0, 1)}</svg>`;

  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = { wide: [], edge: [] });
    const full = k => T[k].length === CRIT[k].all.length;
    const ck = !full('wide') ? 'wide' : 'edge', C = CRIT[ck], all = full('wide') && full('edge');
    api.setArt(trays(ck, T[ck], { look: null }));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts an4"></div>');
    const trayBtns = api.add('<div class="srm-opts c2"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    const card = k => api.el(`<div class="srm-res">${trays(k, CRIT[k].all, { cls: 'thumb' })}<div>기준 「${CRIT[k].q}」: <b>${CRIT[k].yl} ${CRIT[k].yes.length}가지 · ${CRIT[k].nl} ${CRIT[k].all.length - CRIT[k].yes.length}가지</b></div></div>`);
    ['wide', 'edge'].filter(full).forEach(k => out.appendChild(card(k)));
    const done = () => {
      keys.style.display = trayBtns.style.display = 'none';
      head.innerHTML = '기준 두 개로 차례차례 나눴어요! 아래 두 결과를 봐요.';
      api.ask('crit', { q: '벚나무 잎과 <em>같은 무리</em>에 끝까지 함께 남은 잎은?', opts: ['감나무', '단풍나무', '소나무'], ans: '단풍나무', keepOrder: true, hints: ['첫 번째는 넓적한가, 두 번째는 가장자리를 봤어요.', '아래 결과의 “톱니 모양” 줄을 봐요.'], why: '맞아요! 벚나무와 단풍나무 잎은 <em>넓적하고</em> 가장자리가 <em>톱니 모양</em>이에요. 한 무리를 <em>다른 기준</em>으로 또 나눌 수 있어요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all) { api.setArt(trays('edge', WIDE)); return done(); }
    api.next(null, false);
    let sel = null;
    head.innerHTML = ck === 'wide' ? `기준: <em>${C.q}</em> 잎을 하나 누르고, 알맞은 무리를 눌러요.` : `<em>넓적한 잎</em>만 다시 나눠요. 기준: <em>${C.q}</em><small>잎을 누르면 가장자리를 크게 볼 수 있어요.</small>`;
    C.all.filter(k => !T[ck].includes(k)).forEach(k => {
      const b = api.el(`<button class="srm-opt">${thumbArt(k)}<span>${NAME[k]}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); api.setArt(trays(ck, T[ck], { look: k })); trayBtns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    [[true, C.yl], [false, C.nl]].forEach(([yes, label]) => {
      const b = api.el(`<button class="srm-go sub">${label} 무리에 넣기</button>`); trayBtns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 잎을 눌러요'); return; }
        if (C.yes.includes(sel) !== yes) { SFX.pop(); st.wrong = st.wrong || {}; st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast(ck === 'wide' ? '잎이 넓은지, 좁고 긴지 다시 살펴봐요' : '가장자리를 다시 크게 살펴봐요'); api.speak('다시 살펴봐요.'); return; }
        SFX.ok(); T[ck].push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(trays(ck, T[ck], { look: null }));
        if (!full(ck)) return;
        const c = card(ck); out.appendChild(c); api.reveal(c);
        if (ck === 'edge') { api.setArt(trays('edge', WIDE)); return done(); }
        keys.style.display = trayBtns.style.display = 'none';
        head.innerHTML = '넓적한 잎이 네 가지나 모였어요. 이 넓적한 잎들을 <em>또 나눌</em> 수 있을까요?';
        const nx = api.add('<button class="srm-go">가장자리 기준으로 나누기 ▶</button>'); api.reveal(nx);
        nx.onclick = () => { SFX.pop(); document.querySelector('#srm .srm-panel').innerHTML = ''; sortLab(); };
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const allArt = () => svg(bg() + grid(), '여러 가지 생김새의 잎');
  function conceptArt(i) {
    if (i === 0) return allArt();
    if (i === 1) return trays('wide', LEAVES);
    if (i === 2) return trays('edge', WIDE);
    return seasons('shape', 1);
  }
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eef8ea"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#3f9a45" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const oneLeaf = (k, col = 'green') => svg(`${bg()}${panel(200, 20, 400, 460)}${at(k, 400, 224, 1.85, col)}${chip(400, 450, NAME[k], 36)}`, `${NAME[k]} 잎`);
  const needleTalk = s => s ? oneLeaf('pine') : talk('“소나무 잎은 바늘처럼 생겼으니까', '잎이 아니야.”');
  const colorTalk = s => s ? svg(`${bg()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}${chip(204, 84, '☀️ 여름', 36, '#2f7d32')}${chip(596, 84, '🍁 가을', 36, '#c2410c')}${at('maple', 204, 250, 1.4)}${at('maple', 596, 250, 1.4, 'red')}${chip(204, 438, '단풍나무 잎', 32)}${chip(596, 438, '단풍나무 잎', 32)}`, '여름에는 초록색, 가을에는 붉은색인 단풍나무 잎') : talk('“초록 잎, 빨간 잎으로 나누면', '언제 나눠도 똑같아.”');
  const groups = solved => svg(`${bg()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}${chip(204, 80, '㉮ 무리', 36)}${chip(596, 80, '㉯ 무리', 36)}${at('cherry', 114, 260, .9)}${at('maple', 294, 260, .9)}${at('persimmon', 506, 260, .9)}${at('magnolia', 686, 260, .9)}${chip(114, 388, NAME.cherry, 28)}${chip(294, 388, NAME.maple, 28)}${chip(506, 388, NAME.persimmon, 28)}${chip(686, 388, NAME.magnolia, 28)}${solved ? chip(204, 444, '톱니 모양', 34, '#2f6b22') + chip(596, 444, '매끈한 모양', 34, '#2f6b22') : ''}`, '㉮ 벚나무와 단풍나무, ㉯ 감나무와 목련');
  const Q_MYTH = [
    { q: '친구가 말해요. “소나무 잎은 바늘처럼 생겼으니까 <em>잎이 아니야</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['잎은 꼭 넓적해야만 할까요?', '소나무를 나눌 때 어느 무리에 넣었나요?'], why: '맞아요! 소나무의 바늘 모양도 <em>잎</em>이에요. 잎은 넓적한 것도, 가늘고 긴 것도 있어요.', art: needleTalk },
    { q: '친구가 말해요. “<em>초록 잎</em>과 <em>빨간 잎</em>으로 나누면 언제 나눠도 똑같아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['여름과 가을의 잎을 견줘 봤던 것을 떠올려 봐요.', '단풍나무 잎은 가을에 무슨 색이 되나요?'], why: '맞아요! 단풍나무 잎은 여름에는 초록색이지만 가을에는 <em>붉게</em> 변해요. 색깔로 나눈 결과는 <em>계절에 따라 달라질 수</em> 있어요.', art: colorTalk },
  ];
  const Q_PRAC = [
    { q: '잎을 나눌 때 <em>좋은 기준</em>은?', opts: ['잎이 넓적한가요?', '잎이 예쁜가요?', '내가 좋아하나요?'], ans: '잎이 넓적한가요?', hints: ['누가 살펴봐도 같은 답이 나오는 것을 골라요.', '“예쁘다, 좋다”는 사람마다 달라요.'], why: '맞아요! <em>넓적한지</em>는 살펴보면 누구나 같게 나눌 수 있어요.', art: () => allArt() },
    { q: '㉮와 ㉯는 <em>무엇을 기준</em>으로 나눈 것일까요?', opts: ['가장자리가 톱니 모양인가요?', '잎이 넓적한가요?', '바늘처럼 생겼나요?'], ans: '가장자리가 톱니 모양인가요?', hints: ['네 잎은 모두 넓적해요. 다른 점은 어디일까요?', '잎의 테두리를 자세히 봐요.'], why: '맞아요! ㉮는 가장자리가 <em>톱니 모양</em>이고, ㉯는 <em>매끈해요</em>.', art: s => groups(s) },
    { q: '처음 보는 <em>난초 잎</em>이에요. “잎이 넓적한가요?”로 나누면?', opts: ['가늘고 긴 잎 무리', '넓적한 잎 무리', '어느 무리에도 못 들어가요'], ans: '가늘고 긴 잎 무리', hints: ['잎의 폭이 넓은가요, 좁고 긴가요?', '강아지풀 잎과 견줘 봐요.'], why: '맞아요! 기준이 분명하면 <em>처음 보는 잎</em>도 나눌 수 있어요.', art: () => oneLeaf('orchid') },
    { q: '<em>깻잎</em>을 두 기준으로 차례차례 나누면 어느 무리일까요?', opts: ['넓적하고 톱니 모양', '넓적하고 매끈한 모양', '가늘고 긴 잎'], ans: '넓적하고 톱니 모양', hints: ['먼저 넓적한지 보고, 그다음 가장자리를 봐요.', '테두리가 뾰족뾰족한가요, 매끈한가요?'], why: '맞아요! 깻잎은 <em>넓적하고</em> 가장자리가 <em>톱니 모양</em>이에요.', art: () => oneLeaf('perilla') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['색깔로 나눠요', '큰지 작은지로 나눠요', '생긴 모양으로 나눠요', '아직 잘 모르겠어요'];
  const PICK = [['S', '여름과 가을이 같아요'], ['D', '달라질 수 있어요']];
  const PRIOR = [
    { k: 'color', btn: '🎨 색깔로 나누기', q: '여름에 <em>색깔</em>로 나눈 잎이에요. <em>가을</em>에 다시 나누면 결과가 같을까요?', picks: PICK, whys: ['잎은 늘 그 색이라서', '가을에는 색이 변해서', '같은 나무 잎이라서', '그냥 그럴 것 같아서'], go: '🍁 가을에 다시 나누기', ans: ['D'], ms: 2400, play: p => seasons('color', p), result: { name: '색깔로 나누기', what: '가을에는 결과가 달라졌어요', note: '색깔은 계절에 따라 변하기도 해요' } },
    { k: 'shape', btn: '🍃 모양으로 나누기', q: '이번에는 <em>모양</em>으로 나눈 잎이에요. <em>가을</em>에 다시 나누면 결과가 같을까요?', picks: PICK, whys: ['색이 변해도 모양은 비슷해서', '색처럼 모양도 확 변해서', '아까와 비슷할 것 같아서', '그냥 그럴 것 같아서'], go: '🍁 가을에 다시 나누기', ans: ['S'], ms: 2400, play: p => seasons('shape', p), result: { name: '모양으로 나누기', what: '가을에도 결과가 같았어요', note: '색이 변해도 모양은 비슷해요' } },
  ];
  const HARD = [
    { k: 'two', btn: '🤔 벚나무 잎과 감나무 잎', q: '벚나무 잎과 감나무 잎을 “<em>잎이 넓적한가요?</em>”로 나눠요. 두 잎은 어떻게 될까요?', picks: [['S', '같은 무리예요'], ['D', '갈라져요']], whys: ['둘 다 넓적해 보여서', '서로 다른 나무라서', '크기가 조금 달라서', '그냥 그럴 것 같아서'], go: '🔎 나눠 보기', ans: ['S'], ms: 2200, play: p => twoLeaves(p), result: { name: '벚나무 잎과 감나무 잎', what: '둘 다 넓적한 잎 무리에 들어갔어요', note: '이 기준으로는 두 잎을 가를 수 없어요' } },
  ];
  const THUMB = { color: () => seasons('color', 1, { cls: 'thumb' }), shape: () => seasons('shape', 1, { cls: 'thumb' }), two: () => twoLeaves(1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3131',
    labStep: 4,
    reviewLabel: '🔍 잎 나누기 다시 보기',
    steps: [
      S_.hook({ art: leavesArt, text: () => `${S.name}, 산책길에서 잎을 여러 장 주웠어요. <em>비슷한 잎끼리</em> 모아 식물 수첩을 만들려고 해요. 어떻게 모으면 좋을까?`, sub: (S.best && S.best.s3121) ? '동물을 나눌 때 “누가 해도 같은 기준”을 찾아봤지? 잎에서도 찾아봐요!' : '누가 모아도 똑같이 모을 수 있는 방법을 찾아봐요!' }),
      S_.first({ art: leavesArt, q: '잎을 비슷한 것끼리 모을 때 <em>어떻게</em> 나누면 좋을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>색깔</em>과 <em>모양</em>으로 나눠 봐요. 두 가지를 모두 해 봐요.',
        art: () => leavesArt(), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '색깔로 나눈 결과는 계절이 바뀌자 달라졌어요. 넓적한지, 가늘고 긴지는 가을에도 같았어요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그런데 <em>넓적한 잎</em>끼리는 어떻게 가를까요?',
        art: () => twoLeaves(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '직접 나눠 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          if (api.st.q.tq) api.setArt(bigTwo(true));
          else { api.setArt(twoLeaves(1)); setTimeout(() => { if (head.isConnected && !api.st.q.tq) api.setArt(bigTwo(false)); }, 1800); }
          api.ask('tq', { q: '두 잎을 <em>가르려면</em> 어디를 더 살펴보면 좋을까요?', opts: ['잎 가장자리의 모양', '주운 곳', '내가 더 좋아하는 쪽'], ans: '잎 가장자리의 모양', hints: ['두 잎 그림에서 테두리를 천천히 따라가 봐요.', '누가 봐도 알 수 있는 생김새를 골라요.'], why: '맞아요! 벚나무 잎 가장자리는 <em>톱니</em>처럼 뾰족뾰족하고, 감나무 잎은 <em>매끈해요</em>. 이렇게 나눌 때 살펴보는 것을 <em>기준</em>이라고 해요.' }, fresh => { api.setArt(bigTwo(true)); done(fresh); });
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '식물의 잎은 <em>모양, 가장자리, 크기, 색깔</em> 같은 생김새가 여러 가지예요.',
          '특징에 따라 무리 짓는 것을 <em>분류</em>라고 해요. 잎이 <em>넓적한지, 가늘고 긴지</em>로 식물을 분류할 수 있어요.',
          '한 무리를 <em>다른 기준</em>으로 또 나눌 수 있어요. 넓적한 잎은 가장자리가 톱니 모양인 것과 매끈한 것으로 나눠요.',
          '좋은 <em>기준</em>은 누가 살펴봐도 <em>같은 결과</em>가 나와요. 색깔처럼 계절에 따라 변하는 것은 조심해요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: leavesArt, opts: FIRST, q: '식물 수첩을 만드는 친구에게 <em>잎을 나누는 방법</em>을 알려 주세요. 어떤 기준이 좋고, 왜 그런지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['소나무는 왜 겨울에도 초록색일까?', '선인장의 가시도 잎일까?', '잎 색은 왜 가을에 변할까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 기준을 정해서 잎을 차례차례 나눴어요!`,
    qNames: { tq: '넓적한 잎 가르기', crit: '같은 무리 찾기', sort: '잎 나누기', m0: '바늘 모양은 잎이 아니다?', m1: '색깔은 늘 같다?', p0: '좋은 기준', p1: '나눈 기준 찾기', p2: '난초 잎 분류', p3: '깻잎 분류' },
    preds: rec => [['prior', PRIOR], ['conflict', HARD]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '산책하며 잎 두 장을 주워 “어떤 기준이면 둘을 가를 수 있을까?”', '집에 있는 양말이나 단추를 기준 두 개로 차례차례 나눠 보기'],
    limits: ['소나무·강아지풀 잎 가장자리에도 아주 작은 톱니가 있어요. 그래서 톱니 기준은 넓적한 잎에만 썼어요.', '같은 나무라도 잎마다 모양과 색이 조금씩 달라요. 그림의 크기 비율은 실제와 달라요.', '가을에 잎 색이 변하는 모습은 나무마다 달라요.'],
  });
  window.SROOM._art3131 = { leavesArt, seasons, twoLeaves, bigTwo, trays, groups, needleTalk, colorTalk, oneLeaf };
})();
