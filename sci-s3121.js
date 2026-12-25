/* =========================================================
   과학 탑 3학년 「동물을 나누는 기준」(s3121) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과02-01] (2022 개정)
   단원: 동물의 생활 — 여러 가지 동물을 특징에 따라 분류하기
   질문(비슷한 친구끼리) → 처음 생각 → '귀여움'과 '다리' 견주기(아는 것)
   → '크다/작다'는 견주는 것에 따라 달라짐(막히는 장면) → 기준으로 직접 나누기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { NAME, at } = window.SROOM.animals;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'an' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const bg = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const ZOO = ['dog', 'sparrow', 'goldfish', 'snake', 'frog', 'ant', 'butterfly', 'snail'];
  const zooGrid = () => ZOO.map((k, i) => { const x = 12 + (i % 4) * 196, y = 40 + Math.floor(i / 4) * 222; return `${panel(x, y, 188, 204)}${at(k, x + 94, y + 156, 1.02)}${chip(x + 94, y + 192, NAME[k], 28)}`; }).join('');
  const zooArt = () => svg(bg() + zooGrid(), '동물 여덟 마리: 개, 참새, 금붕어, 뱀, 개구리, 개미, 나비, 달팽이');

  /* ---------- 두 사람이 고르기 ---------- */
  const PICKS = { cute: [['dog', 'sparrow', 'butterfly', 'goldfish'], ['frog', 'snail', 'dog', 'snake']], leg: [['dog', 'sparrow', 'frog', 'ant', 'butterfly'], ['dog', 'sparrow', 'frog', 'ant', 'butterfly']] };
  function pickTwo(kind, p = 0, o = {}) {
    const [A, B] = PICKS[kind], n = Math.floor(clamp((p - .1) / .75) * A.length + .001);
    const nB = Math.floor(clamp((p - .1) / .75) * B.length + .001);
    const row = (y, who, list, m, col) => `${panel(16, y, 768, 196)}${chip(72, y + 108, who, 36, col)}${list.slice(0, m).map((k, i) => `${at(k, 190 + i * 128, y + 146, .8)}${chip(190 + i * 128, y + 182, NAME[k], 28)}`).join('')}`;
    const title = kind === 'cute' ? '귀여운 동물' : '다리가 있는 동물';
    return svg(`${bg()}${chip(400, 48, title, 36, '#0b63c5')}${row(72, '로희', A, n, '#be185d')}${row(286, '지우', B, nB, '#1d4ed8')}`, '로희와 지우가 고른 ' + title, o.cls || '');
  }
  /* ---------- 크다·작다 ---------- */
  function sizeScene(p = 0, o = {}) {
    const left = p > .3, right = p > .65;
    return svg(`${bg()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}
      ${at('dog', left ? 160 : 204, 390, 1.5)}${left ? at('ant', 320, 388, .34) + chip(204, 440, '개미보다 커요', 34, '#0b63c5') : ''}
      ${right ? at('dog', 460, 390, .6) + at('elephant', 630, 390, 1.3) + chip(596, 440, '코끼리보다 작아요', 34, '#b91c1c') : ''}`, right ? '개는 개미보다 크고 코끼리보다 작아요' : '개의 크기를 견주기', o.cls || '');
  }
  /* ---------- 두 바구니 ---------- */
  const CRIT = {
    leg: { q: '다리가 있나요?', yl: '다리가 있어요', nl: '다리가 없어요', yes: ['dog', 'sparrow', 'frog', 'ant', 'butterfly'], name: '다리' },
    wing: { q: '날개가 있나요?', yl: '날개가 있어요', nl: '날개가 없어요', yes: ['sparrow', 'butterfly'], name: '날개' },
  };
  function trays(ck, placed, o = {}) {
    const C = CRIT[ck];
    const col = (x, label, list, fill, tc) => `${panel(x, 12, 380, 478, fill)}${chip(x + 190, 58, label, 38, tc)}${list.map((k, i) => { const cx = x + 100 + (i % 2) * 180, cy = 170 + Math.floor(i / 2) * 138; return at(k, cx, cy, .72) + chip(cx, cy + 38, NAME[k], 36); }).join('')}`;
    return svg(`${bg()}${col(12, C.yl, placed.filter(k => C.yes.includes(k)), '#fff', '#047857')}${col(408, C.nl, placed.filter(k => !C.yes.includes(k)), '#fff', '#b45309')}`, `${C.yl}와 ${C.nl} 두 무리`, o.cls || '');
  }
  const thumbArt = k => `<svg class="srm-ani" viewBox="-82 -130 172 134" width="74" height="58" aria-hidden="true">${at(k, 0, 0, 1)}</svg>`;

  function sortLab() {
    const st = api.st, T = st.tr.sort || (st.tr.sort = { leg: [], wing: [] });
    const full = k => T[k].length === ZOO.length;
    const ck = !full('leg') ? 'leg' : 'wing', C = CRIT[ck], all = full('leg') && full('wing');
    api.setArt(trays(ck, T[ck]));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts an4"></div>');
    const trayBtns = api.add('<div class="srm-opts c2"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    const card = k => api.el(`<div class="srm-res">${trays(k, ZOO, { cls: 'thumb' })}<div>기준 「${CRIT[k].q}」: <b>${CRIT[k].yl.replace(' 있어요', ' 있음')} ${CRIT[k].yes.length}마리 · 없음 ${ZOO.length - CRIT[k].yes.length}마리</b></div></div>`);
    ['leg', 'wing'].filter(full).forEach(k => out.appendChild(card(k)));
    const done = () => {
      keys.style.display = trayBtns.style.display = 'none';
      head.innerHTML = '두 가지 기준으로 나눴어요! 아래 두 결과를 견주어 봐요.';
      api.ask('crit', { q: '<em>기준</em>을 “다리”에서 “날개”로 바꾸면 무리는 어떻게 되었나요?', opts: ['같은 동물끼리 그대로였어요', '무리에 들어가는 동물이 달라졌어요', '동물이 사라졌어요'], ans: '무리에 들어가는 동물이 달라졌어요', keepOrder: true, hints: ['개는 두 번 모두 어느 무리에 있었나요?', '“있어요” 무리의 동물을 견주어 봐요.'], why: '맞아요! <em>기준</em>이 바뀌면 함께 묶이는 동물도 <em>달라져요</em>. 그래서 무엇으로 나눴는지 말해야 해요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all) { api.setArt(trays('wing', ZOO)); return done(); }
    api.next(null, false);
    let sel = null;
    head.innerHTML = `기준: <em>${C.q}</em> 동물을 하나 누르고, 알맞은 무리를 눌러요.`;
    ZOO.filter(k => !T[ck].includes(k)).forEach(k => {
      const b = api.el(`<button class="srm-opt">${thumbArt(k)}<span>${NAME[k]}</span></button>`); keys.appendChild(b); b.dataset.k = k;
      b.onclick = () => { SFX.pop(); sel = k; $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); trayBtns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
    [[true, C.yl], [false, C.nl]].forEach(([yes, label]) => {
      const b = api.el(`<button class="srm-go sub">${label} 무리에 넣기</button>`); trayBtns.appendChild(b);
      b.onclick = () => {
        if (!sel) { toast('먼저 동물을 눌러요'); return; }
        if (C.yes.includes(sel) !== yes) { SFX.pop(); st.wrong = st.wrong || {}; st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast(`${NAME[sel]}${sel === 'snake' ? '을' : '를'} 다시 살펴봐요. ${C.name}가 있나요?`); api.speak('다시 살펴봐요.'); return; }
        SFX.ok(); T[ck].push(sel); api.keepState();
        const btn = $$('.srm-opt', keys).find(x => x.dataset.k === sel); if (btn) btn.remove();
        sel = null; api.setArt(trays(ck, T[ck]));
        if (!full(ck)) return;
        const c = card(ck); out.appendChild(c); api.reveal(c);
        if (ck === 'wing') return done();
        keys.style.display = trayBtns.style.display = 'none';
        head.innerHTML = '다리로 나눴어요! 이번에는 <em>다른 기준</em>으로 같은 동물을 나눠 볼까요?';
        const nx = api.add('<button class="srm-go">날개 기준으로 나누기 ▶</button>'); api.reveal(nx);
        nx.onclick = () => { SFX.pop(); document.querySelector('#srm .srm-panel').innerHTML = ''; sortLab(); };
      };
    });
    api.speak(head.textContent);
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  function conceptArt(i) {
    if (i === 0) return trays('leg', ZOO);
    if (i === 1) return sizeScene(1);
    if (i === 2) return trays('wing', ZOO);
    return zooArt();
  }
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const lines = (x, y) => `<path d="M${x} ${y}h-46 M${x + 6} ${y + 18}h-60 M${x} ${y + 36}h-46" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 12"/>`;
  const movers = () => svg(`${bg()}${panel(16, 30, 250, 440)}${panel(275, 30, 250, 440)}${panel(534, 30, 250, 440)}${lines(84, 250)}${at('snake', 150, 310, 1.15)}${lines(328, 250)}${at('goldfish', 410, 310, 1.15)}${lines(590, 260)}${at('snail', 668, 310, 1.15)}${chip(141, 390, '몸을 구불구불', 28)}${chip(400, 390, '지느러미·꼬리', 28)}${chip(659, 390, '배발로 스르르', 28)}${chip(141, 90, '뱀', 34)}${chip(400, 90, '금붕어', 34)}${chip(659, 90, '달팽이', 34)}`, '다리 없이 움직이는 뱀, 금붕어, 달팽이');
  const groups = solved => svg(`${bg()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}${chip(204, 80, '㉮ 무리', 34)}${chip(596, 80, '㉯ 무리', 34)}${at('sparrow', 130, 250, 1)}${at('butterfly', 290, 250, 1)}${at('dog', 500, 240, .95)}${at('snake', 690, 250, .9)}${at('frog', 596, 400, 1)}${solved ? chip(204, 440, '날개가 있어요', 32, '#047857') + chip(596, 440, '날개가 없어요', 32, '#b45309') : ''}`, '㉮ 참새와 나비, ㉯ 개와 뱀과 개구리');
  const three = () => svg(`${bg()}${[['snail', 150], ['ant', 400], ['sparrow', 650]].map(([k, x]) => `${panel(x - 118, 100, 236, 290)}${at(k, x, 310, 1.3)}${chip(x, 362, NAME[k], 30)}`).join('')}`, '달팽이, 개미, 참새');
  const eleArt = () => svg(`${bg()}${at('elephant', 390, 400, 2.3)}${chip(400, 470, '코끼리', 36)}`, '코끼리');
  const Q_MYTH = [
    { q: '친구가 말해요. “다리가 <em>없는</em> 동물은 <em>움직일 수 없어</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['뱀이나 물고기가 움직이는 모습을 떠올려 봐요.', '다리 말고 무엇을 써서 움직일까요?'], why: '맞아요! 뱀은 몸을 구부려, 금붕어는 지느러미와 꼬리로, 달팽이는 배 쪽의 넓은 발(배발)로 움직여요.', art: s => s ? movers() : talk('“다리가 없는 동물은', '움직일 수 없어.”') },
    { q: '친구가 말해요. “<em>예쁜</em> 동물과 <em>안 예쁜</em> 동물로 나누면 좋은 분류야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['로희와 지우가 귀여운 동물을 고른 결과를 떠올려 봐요.', '누가 해도 같은 결과가 나올까요?'], why: '맞아요! 예쁜지 아닌지는 <em>사람마다 달라서</em> 좋은 기준이 아니에요.', art: s => s ? pickTwo('cute', 1) : talk('“예쁜 것과 안 예쁜 것으로', '나누면 좋아.”') },
  ];
  const Q_PRAC = [
    { q: '동물을 나눌 때 <em>좋은 기준</em>은?', opts: ['다리가 있나요?', '귀여운가요?', '내가 좋아하나요?'], ans: '다리가 있나요?', hints: ['누가 살펴봐도 같은 답이 나오는 것을 골라요.', '“귀엽다, 좋다”는 사람마다 달라요.'], why: '맞아요! <em>다리가 있는지</em>는 누가 살펴봐도 같아요.', art: () => zooArt() },
    { q: '㉮와 ㉯는 <em>무엇을 기준</em>으로 나눈 것일까요?', opts: ['날개가 있나요?', '다리가 있나요?', '물에서 사나요?'], ans: '날개가 있나요?', hints: ['㉮ 동물만 가진 것을 찾아봐요.', '참새와 나비는 날 수 있어요.'], why: '맞아요! ㉮는 <em>날개</em>가 있고 ㉯는 없어요. ㉯의 뱀은 다리가 없지만 개와 개구리는 있으니 다리 기준은 아니에요.', art: s => groups(s) },
    { q: '“다리가 있나요?”로 나눌 때 <em>다리가 없는 무리</em>에 들어갈 동물은?', opts: ['달팽이', '개미', '참새'], ans: '달팽이', hints: ['그림에서 다리를 찾아봐요.', '개미는 여섯 개, 참새는 두 개 있어요.'], why: '맞아요! 달팽이는 <em>다리가 없어요</em>. 개미는 다리 6개, 참새는 2개예요.', art: () => three() },
    { q: '코끼리를 “<em>날개가 있나요?</em>”로 나누면 어느 무리에 들어갈까요?', opts: ['날개가 없는 무리', '날개가 있는 무리', '어느 무리에도 못 들어가요'], ans: '날개가 없는 무리', hints: ['코끼리 그림에 날개가 있나요?', '있다, 없다 둘 중 하나예요.'], why: '맞아요! 기준이 분명하면 <em>처음 보는 동물</em>도 어느 무리인지 바로 알 수 있어요.', art: () => eleArt() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['귀여운지 안 귀여운지로 나눠요', '큰지 작은지로 나눠요', '다리가 있는지 없는지로 나눠요', '아직 잘 모르겠어요'];
  const PICK = [['S', '똑같이 골라요'], ['D', '다르게 고를 수 있어요']];
  const PRIOR = [
    { k: 'cute', btn: '💕 귀여운 동물 고르기', q: '로희와 지우가 각자 <em>귀여운 동물</em>을 골라요. 둘이 똑같이 고를까요?', picks: PICK, whys: ['같은 동물을 보니까', '사람마다 느낌이 달라서', '귀여운 동물은 정해져 있어서', '그냥 그럴 것 같아서'], go: '🔎 골라 보기', ans: ['D'], ms: 2400, play: p => pickTwo('cute', p), result: { name: '귀여운 동물', what: '서로 다르게 골랐어요', note: '사람마다 느낌이 달라요' } },
    { k: 'leg', btn: '🦵 다리 있는 동물 고르기', q: '이번에는 <em>다리가 있는 동물</em>을 골라요. 둘이 똑같이 고를까요?', picks: PICK, whys: ['다리는 보고 확인할 수 있어서', '사람마다 다르게 보여서', '아까와 비슷할 것 같아서', '그냥 그럴 것 같아서'], go: '🔎 골라 보기', ans: ['S'], ms: 2400, play: p => pickTwo('leg', p), result: { name: '다리가 있는 동물', what: '똑같이 골랐어요', note: '살펴보면 확인할 수 있어요' } },
  ];
  const SIZE = [
    { k: 'size', btn: '📏 개는 큰 동물일까?', q: '동물을 <em>큰 것</em>과 <em>작은 것</em>으로 나눠요. 개는 어느 쪽일까요?', picks: [['B', '큰 동물'], ['S', '작은 동물'], ['X', '견주는 것에 따라 달라요']], whys: ['개는 꽤 커 보여서', '더 큰 동물이 많아서', '얼마부터 큰지 안 정해서', '그냥 그럴 것 같아서'], go: '🔎 견주어 보기', ans: ['X'], ms: 2600, play: p => sizeScene(p), result: { name: '개의 크기', what: '개미보다 크고, 코끼리보다 작아요', note: '“크다”만으로는 정해지지 않아요' } },
  ];
  const THUMB = { cute: () => pickTwo('cute', 1, { cls: 'thumb' }), leg: () => pickTwo('leg', 1, { cls: 'thumb' }), size: () => sizeScene(1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3121',
    labStep: 4,
    reviewLabel: '🔍 동물 나누기 다시 보기',
    steps: [
      S_.hook({ art: zooArt, text: () => `${S.name}, 동물원에 새 친구들이 왔어요. 사육사가 <em>비슷한 친구끼리</em> 묶으려고 해요. 어떻게 나누면 좋을까요?`, sub: '누가 나눠도 똑같이 나눌 수 있는 방법을 찾아봐요!' }),
      S_.first({ art: zooArt, q: '동물을 두 무리로 나눌 때 <em>어떤 기준</em>이 좋을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>아는 것</em>으로 나눠 봐요. 두 가지를 모두 해 봐요.',
        art: () => zooArt(), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '“귀엽다”는 사람마다 달라서 결과가 달랐어요. “다리가 있다”는 살펴보면 누구나 같게 나눌 수 있었어요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>크다·작다</em>로 나누는 건 어떨까요?',
        art: () => sizeScene(0), thumb: k => THUMB[k](), cases: SIZE, readyLabel: '직접 나눠 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '“큰 동물”로 나누려면 어떻게 해야 누가 해도 같을까요?', opts: ['보이는 느낌대로 골라요', '“개보다 크다”처럼 견줄 것을 정해요'], ans: '“개보다 크다”처럼 견줄 것을 정해요', cls: 'c2', hints: ['개는 개미 옆에서는 크고 코끼리 옆에서는 작았어요.', '무엇과 견줄지 정해 두면 어떨까요?'], why: '맞아요! <em>견줄 것</em>을 분명히 정해야 누가 나눠도 같아요. 이렇게 나눌 때 정하는 잣대를 <em>기준</em>이라고 해요.' }, done);
        },
      }),
      sortLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '특징에 따라 무리 짓는 것을 <em>분류</em>라고 해요. 다리가 있는지로 동물을 분류할 수 있어요.',
          '좋은 <em>기준</em>은 누가 살펴봐도 <em>같은 결과</em>가 나와요. “크다”처럼 애매하면 견줄 것을 정해요.',
          '<em>기준</em>을 바꾸면 같은 동물도 다른 무리에 들어갈 수 있어요.',
          '동물에는 다리, 날개, 지느러미처럼 살펴볼 수 있는 특징이 여러 가지 있어요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: zooArt, opts: FIRST, q: '사육사에게 동물을 나누는 방법을 알려 주세요. <em>어떤 기준</em>이 좋고, 왜 그런지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['고래는 물에 사는데 물고기일까?', '박쥐는 날개가 있는데 새일까?', '거미는 곤충일까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 누가 해도 같은 기준으로 동물을 나눴어요!`,
    qNames: { tq: '크다·작다 기준', crit: '기준을 바꾸면', sort: '동물 나누기', m0: '다리 없으면 못 움직인다?', m1: '예쁨 기준', p0: '좋은 기준', p1: '나눈 기준 찾기', p2: '다리 없는 동물', p3: '코끼리 분류' },
    preds: rec => [['prior', PRIOR], ['conflict', SIZE]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“우리 집 물건을 누가 해도 같게 나누려면 어떤 기준이 좋을까?”', '산책하며 만난 동물의 다리·날개를 세어 보고 두 무리로 나눠 보기'],
    limits: ['그림은 다리와 날개가 보이도록 단순하게 그렸고, 실제 크기 비율과 달라요.', '동물은 다리·날개 말고도 여러 기준으로 나눌 수 있어요.'],
  });
  window.SROOM._art3121 = { zooArt, pickTwo, sizeScene, trays, movers, groups, three, eleArt };
})();
