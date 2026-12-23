/* =========================================================
   과학 탑 3학년 「지레」(s3107) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과01-04] 지레·빗면을 이용해 작은 힘으로 일할 수 있음을 알기 (힘과 우리 생활)
   질문(큰 바위) → 처음 생각 → 수평대에서 가벼운 것이 무거운 것 들기(아는 것)
   → 받침을 손 가까이 두니 안 들림(막히는 장면) → 받침 자리 바꿔 보기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   내부 값: 필요한 누르는 힘 = 바위 무게 × (받침~바위) / (받침~손). 화면에는 식을 쓰지 않음(3학년).
   막대 무게와 휘어짐은 생각하지 않음
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.hands || !window.SROOM._art3105) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { pressHand } = window.SROOM.hands;
  const A5 = window.SROOM._art3105;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'lv' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const GY = 430, FY = 372, X0 = 110, LEN = 570;
  const room_ = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/><path d="M0 ${GY} H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#b9d98a"/><path d="M0 ${GY}H800" stroke="#6b9440" stroke-width="5"/><g stroke="#8db45e" stroke-width="3" stroke-linecap="round" fill="none"><path d="M70 462l6 -10l6 10M300 478l6 -10l6 10M520 458l6 -10l6 10M730 476l6 -10l6 10"/></g>`;

  /* ---------- 바위 (바닥 가운데 0,0) ---------- */
  const rock = () => `<path d="M-70 -6 C-82 -38 -66 -80 -34 -92 C-12 -112 30 -108 46 -90 C74 -82 82 -46 70 -18 C62 2 30 0 2 0 C-26 0 -62 8 -70 -6Z" fill="#9ca3af" stroke="#4b5563" stroke-width="5" stroke-linejoin="round"/><path d="M-48 -70 C-34 -90 -10 -96 12 -92" stroke="#d1d5db" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10 -62 l14 18 l-8 16 M-40 -34 l18 6 l6 14" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#6b7280" opacity=".5"><circle cx="42" cy="-48" r="5"/><circle cx="-12" cy="-18" r="4"/><circle cx="28" cy="-16" r="3"/></g>`;
  const fulcrum = x => `<path d="M${f1(x)} ${FY + 4} C${f1(x + 14)} ${FY + 10} ${f1(x + 40)} ${GY - 16} ${f1(x + 40)} ${GY} H${f1(x - 40)} C${f1(x - 40)} ${GY - 16} ${f1(x - 14)} ${FY + 10} ${f1(x)} ${FY + 4}Z" fill="#c08457" stroke="#7c4a22" stroke-width="4.5" stroke-linejoin="round"/>`;
  // a = 받침점에서 바위 쪽 끝까지, k = 누른 정도(0: 바위 끝이 땅, 1: 막대가 수평)
  function geom(a, k) {
    const th0 = Math.asin((GY - FY - 8) / a), th = th0 * (1 - k), c = Math.cos(th), s = Math.sin(th), xf = X0 + a;
    const pt = d => [xf + d * c, FY - 8 - d * s];
    return { th, th0, xf, pt, rockEnd: pt(-a), handEnd: pt(LEN - a) };
  }
  const stick = (g, a, ghost) => { const [lx, ly] = g.pt(-a), [rx, ry] = g.pt(LEN - a); const line = `M${f1(lx)} ${f1(ly)}L${f1(rx)} ${f1(ry)}`; return ghost ? `<path d="${line}" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 14" fill="none"/>` : `<path d="${line}" stroke="#7c4a22" stroke-width="21" stroke-linecap="round"/><path d="${line}" stroke="#d99a5b" stroke-width="13" stroke-linecap="round"/>`; };
  const rockOn = (g, a) => { const [x, y] = g.pt(-a + 52), deg = -g.th * 180 / Math.PI; return `<g transform="translate(${f1(x)} ${f1(y - 9)}) rotate(${f1(deg)})">${rock()}</g>`; };
  // 누르는 손: 팔은 오른쪽 위에서
  const hand = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(-.82 .82)">${pressHand(0, 0)}</g>`;
  const redArrow = (x, y1, y2, label) => `<path d="M${x} ${y1}V${y2 - 24}" stroke="#fff" stroke-width="26" stroke-linecap="round"/><path d="M${x} ${y1}V${y2 - 24}" stroke="#dc2626" stroke-width="16" stroke-linecap="round"/><path d="M${x - 24} ${y2 - 30}H${x + 24}L${x} ${y2}Z" fill="#dc2626" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${chip(x, y1 - 18, label, 32, '#b91c1c')}`;
  const POS = {
    near: { a: 130, lift: true, F: .3, btn: '바위 바로 옆', what: '가볍게 눌러도 들렸어요', say: '가볍게 눌러도 바위가 들렸어요!' },
    half: { a: 215, lift: true, F: .6, btn: '바위 쪽', what: '힘껏 눌러야 들렸어요', say: '힘껏 눌러야 바위가 들렸어요.' },
    mid: { a: 300, lift: false, F: 1, btn: '가운데', what: '힘껏 눌러도 안 들려요', say: '힘껏 눌러도 바위가 안 들려요.' },
    far: { a: 430, lift: false, F: 1, btn: '손 가까이', what: '힘껏 눌러도 안 들려요', say: '힘껏 눌러도 바위가 안 들려요.' },
  };
  // p 0: 누르기 전 → 1: 누른 뒤. o.hand=false 면 손 없이
  function scene(key, p = 0, o = {}) {
    const P = POS[key], a = P.a, u = clamp((p - .15) / .65);
    const shake = !P.lift && p > .15 && p < .85 ? Math.sin(p * 60) * 3 : 0;
    const k = P.lift ? u * u * (3 - 2 * u) : 0;
    const g = geom(a, k), end = p >= .9;
    const [hx, hy] = g.handEnd;
    const label = p === 0 ? '받침돌 위의 긴 막대와 바위' : P.lift ? '막대를 눌러 바위가 들린 지레' : '힘껏 눌러도 바위가 안 들리는 지레';
    let top = '';
    if (end && !o.cls) {
      const len = P.lift ? 30 + P.F * 90 : 150, y2 = hy - 108;
      top = redArrow(Math.round(hx) - 6, Math.round(y2 - len), Math.round(y2), P.lift ? '누르는 힘' : '힘껏!');
    }
    return svg(`${room_()}${end && P.lift ? stick(geom(a, 0), a, true) : ''}${fulcrum(g.xf)}${stick(g, a)}${rockOn(g, a)}${o.hand === false ? '' : hand(hx - 6 + shake, hy - 11 + shake * .5)}${top}`, label, o.cls || '');
  }
  const thumb = k => scene(k, 1, { cls: 'thumb' });

  /* ---------- 질문 그림 ---------- */
  const hookArt = () => svg(`${room_()}<g transform="translate(220 ${GY}) scale(1.6)">${rock()}</g><path d="M390 ${GY - 12}H640" stroke="#7c4a22" stroke-width="21" stroke-linecap="round"/><path d="M390 ${GY - 12}H640" stroke="#d99a5b" stroke-width="13" stroke-linecap="round"/>${fulcrum(715)}${chip(400, 90, '이 큰 바위를 어떻게 들까?', 42)}`, '큰 바위와 긴 막대, 받침돌');

  /* ---------- 받침 자리 실험 ---------- */
  const LAB = ['near', 'half', 'mid'];
  const card = k => api.el(`<div class="srm-res">${thumb(k)}<div>받침돌 「${POS[k].btn}」: <b>${POS[k].what}</b></div></div>`);
  function lab() {
    const st = api.st, T = st.tr.lab || (st.tr.lab = []);
    const all = () => LAB.every(k => T.includes(k));
    api.setArt(T.length ? scene(T[T.length - 1], 1) : scene('half', 0));
    const head = api.add('<div class="srm-say">받침돌의 <em>자리</em>를 바꿔 가며 눌러 봐요. 세 곳을 모두 해 봐요.</div>');
    const keys = api.add('<div class="srm-opts c3"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    out.appendChild(card('far'));
    T.forEach(k => out.appendChild(card(k)));
    let busy = false;
    const done = () => {
      keys.style.display = 'none';
      head.innerHTML = '받침돌 자리에 따라 결과가 달랐어요. 아래 결과를 견주어 봐요.';
      api.ask('near', { q: '<em>가장 작은 힘</em>으로 바위가 들린 때는 받침돌이 어디에 있었나요?', opts: ['바위 가까이', '가운데', '손 가까이'], ans: '바위 가까이', keepOrder: true, cls: 'c3', hints: ['“가볍게 눌러도 들렸어요”를 찾아봐요.', '그때 받침돌은 바위 바로 옆이었어요.'], why: '맞아요! 받침돌이 <em>바위 가까이</em>, 손에서는 <em>멀리</em> 있을수록 작은 힘으로 들 수 있어요.' }, () => {
        api.setArt(scene('near', 1));
        api.ask('move', { q: '점선은 누르기 전 막대예요. 작은 힘으로 들 때 <em>손</em>은 <em>바위</em>보다 어떻게 움직였나요?', opts: ['손이 더 많이 움직였어요', '바위가 더 많이 움직였어요', '똑같이 움직였어요'], ans: '손이 더 많이 움직였어요', hints: ['점선과 지금 막대 사이가 더 벌어진 쪽은 어느 끝인가요?', '손 쪽 끝을 잘 봐요.'], why: '맞아요! 힘은 적게 들지만 <em>손은 더 많이</em> 움직이고, 바위는 조금 올라가요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
      });
    };
    if (all()) return done();
    api.next(null, false);
    LAB.forEach(k => {
      const b = api.el(`<button class="srm-opt ${T.includes(k) ? 'sel' : ''}">${POS[k].btn}</button>`); keys.appendChild(b);
      b.onclick = () => {
        if (busy) return; busy = true; SFX.pop();
        $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b || T.includes(LAB[[...keys.children].indexOf(x)])));
        document.querySelector('#srm .srm-art').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        api.anim(2300, p => api.setArt(scene(k, p)), () => {
          busy = false; api.speak(POS[k].say);
          if (!T.includes(k)) { T.push(k); api.keepState(); const c = card(k); out.appendChild(c); api.reveal(c); }
          if (all()) done();
        }, true);
      };
    });
    api.speak('받침돌의 자리를 바꿔 가며 눌러 봐요.');
  }

  /* ---------- 생활 속 지레: 장도리 ---------- */
  // 장도리: 갈라진 날(노루발)이 손잡이 쪽으로 휘어 못머리 밑에 걸리고, 날 등이 나무에 닿아 받침점
  const hammer = () => `<path d="M130 360H670V${GY}H130Z" fill="#e7b77a" stroke="#8a5525" stroke-width="5"/><path d="M160 386H640M160 408H640" stroke="#c48d4f" stroke-width="3" opacity=".7"/>
    <path d="M336 360V276" stroke="#475569" stroke-width="13" stroke-linecap="round"/><ellipse cx="336" cy="272" rx="21" ry="8" fill="#94a3b8" stroke="#475569" stroke-width="4"/>
    <path d="M462 292 L652 96" stroke="#7c4a22" stroke-width="38" stroke-linecap="round"/><path d="M462 292 L652 96" stroke="#d99a5b" stroke-width="28" stroke-linecap="round"/>
    <path d="M346 284 C364 290 380 312 412 316 C424 310 432 290 450 276 L492 312 L506 326 Q512 344 494 356 Q478 362 470 346 L462 338 C444 356 414 362 390 354 C362 344 346 322 338 290 Q338 282 346 284Z" fill="#64748b" stroke="#334155" stroke-width="5" stroke-linejoin="round"/>`;
  const hammerArt = (mark) => svg(`${room_()}${hammer()}${mark ? `<circle cx="404" cy="358" r="14" fill="#0b63c5" stroke="#fff" stroke-width="5"/>${chip(404, 406, '받침점', 34, '#0b63c5')}${chip(280, 260, '못', 34)}${chip(640, 56, '손으로 당기는 곳', 32, '#b91c1c')}` : ''}`, '장도리로 못을 빼는 모습');

  /* ---------- 개념 그림 ---------- */
  function conceptArt(i) {
    const tag = (x, y, t, col) => chip(x, y, t, 32, col);
    if (i === 0) { const g = geom(150, 0), [hx, hy] = g.handEnd, [rx] = g.pt(-98); return svg(`${room_()}${fulcrum(g.xf)}${stick(g, 150)}${rockOn(g, 150)}${tag(rx, 180, '① 드는 물체')}<circle cx="${f1(g.xf)}" cy="${FY - 8}" r="11" fill="#0b63c5" stroke="#fff" stroke-width="4"/>${tag(g.xf, 476, '② 받침점', '#0b63c5')}<circle cx="${f1(hx)}" cy="${f1(hy)}" r="13" fill="#dc2626" stroke="#fff" stroke-width="4"/>${tag(Math.min(700, hx), hy - 34, '③ 힘을 주는 곳', '#b91c1c')}`, '지레의 세 부분'); }
    if (i === 1) return scene('near', 1);
    if (i === 2) return scene('near', 1, { hand: false }).replace('</g></svg>', `${chip(400, 80, '바위 무게는 그대로!', 42)}</g></svg>`);
    return hammerArt(true);
  }

  /* ---------- 오개념·연습 그림 ---------- */
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  // 세 지레를 세로로 견줌(누르기 전 모습, 손 없이)
  const three = (solved) => {
    const row = (i, a) => { const xf = 190 + a * .9, y = 92 + i * 160, th = Math.asin(34 / (a * .9)), c = Math.cos(th), s = Math.sin(th), pt = d => [xf + d * c, y - d * s]; const [lx, ly] = pt(-a * .9), [rx, ry] = pt((LEN - a) * .9), [bx, by] = pt(-a * .9 + 40);
      return `<circle cx="80" cy="${y}" r="32" fill="${solved && a === 130 ? '#22c55e' : '#fff'}" stroke="#1d3b57" stroke-width="4"/><text x="80" y="${y + 14}" font-size="40" text-anchor="middle" fill="${solved && a === 130 ? '#fff' : '#1d3b57'}">${'①②③'[i]}</text><path d="M${f1(xf)} ${y + 8}L${f1(xf + 28)} ${y + 46}H${f1(xf - 28)}Z" fill="#c08457" stroke="#7c4a22" stroke-width="4" stroke-linejoin="round"/><path d="M${f1(lx)} ${f1(ly)}L${f1(rx)} ${f1(ry)}" stroke="#a9713d" stroke-width="13" stroke-linecap="round"/><g transform="translate(${f1(bx)} ${f1(by - 4)}) rotate(${f1(-th * 180 / Math.PI)}) scale(.55)">${rock()}</g>`; };
    return svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${row(0, 340)}${row(1, 130)}${row(2, 230)}`, '받침돌 자리가 다른 지레 ①②③');
  };
  const Q_MYTH = [
    { q: '친구가 말해요. “지레를 쓰면 <em>바위가 가벼워져</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['지레를 써도 바위는 같은 바위예요.', '달라진 것은 바위 무게일까요, 내가 주어야 하는 힘일까요?'], why: '맞아요! 바위 무게는 <em>그대로</em>예요. 지레를 쓰면 <em>작은 힘</em>으로 들 수 있는 거예요.', art: s => s ? conceptArt(2) : talk('“지레를 쓰면', '바위가 가벼워져.”') },
    { q: '친구가 말해요. “막대만 있으면 <em>받침은 아무 데나</em> 둬도 쉽게 들려.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['받침돌을 손 가까이 두었을 때를 떠올려 봐요.', '그때 바위가 들렸나요?'], why: '맞아요! <em>받침 자리</em>가 중요해요. 손 가까이 두면 힘껏 눌러도 안 들렸어요.', art: s => s ? scene('far', 1) : talk('“받침은 아무 데나', '둬도 쉽게 들려.”') },
  ];
  const Q_PRAC = [
    { q: '같은 바위를 <em>가장 작은 힘</em>으로 들 수 있는 지레는?', opts: ['①', '②', '③'], ans: '②', keepOrder: true, cls: 'c3', hints: ['받침돌이 바위에서 얼마나 떨어져 있는지 봐요.', '받침돌이 바위에 가장 가까운 것을 찾아요.'], why: '맞아요! <em>②</em>는 받침돌이 바위에 가장 가까워요.', art: s => three(s) },
    { q: '받침돌을 <em>바위 쪽</em>으로 더 옮기면 누르는 힘은?', opts: ['작아져요', '커져요', '똑같아요'], ans: '작아져요', hints: ['가운데에 두었을 때와 바위 옆에 두었을 때를 견줘 봐요.', '바위 옆에서는 가볍게 눌러도 들렸어요.'], why: '맞아요! 받침돌이 바위에 가까워질수록 <em>작은 힘</em>이 들어요.', art: s => scene(s ? 'near' : 'half', s ? 1 : 0) },
    { q: '다음 중 <em>지레</em>를 이용한 것은?', opts: ['장도리로 못 빼기', '컵으로 물 마시기', '공 굴리기'], ans: '장도리로 못 빼기', hints: ['받침점을 중심으로 막대가 돌아가는 것을 찾아요.', '긴 손잡이를 당기면 못이 빠지는 도구예요.'], why: '맞아요! 장도리는 머리가 나무에 닿은 곳이 <em>받침점</em>이에요. 긴 손잡이를 당기면 작은 힘으로 못을 빼요.', art: s => hammerArt(s) },
    { q: '시소에서 가벼운 <em>로희</em>가 무거운 <em>아빠</em>를 들어 올리려면?', opts: ['아빠가 받침점 가까이, 로희는 멀리 앉기', '로희가 받침점 가까이, 아빠는 멀리 앉기', '둘 다 받침점에서 같은 거리에 앉기'], ans: '아빠가 받침점 가까이, 로희는 멀리 앉기', hints: ['아빠를 바위라고 생각해 봐요.', '받침점은 무거운 쪽에 가까이, 힘을 주는 쪽에서는 멀리!'], why: '맞아요! 아빠가 받침점 <em>가까이</em>, 로희가 <em>멀리</em> 앉으면 로희가 아빠를 들어 올릴 수 있어요.', art: s => s ? A5.release({ k: 'cube3', d: 1 }, { k: 'cube1', d: 4 }, 1) : A5.beam({ props: true }) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['바위 가까이', '손 가까이', '어디에 두어도 같아요', '아직 잘 모르겠어요'];
  const PICK = [['L', '왼쪽이 내려가요'], ['E', '수평이에요'], ['R', '오른쪽이 내려가요']];
  const P = (k, d) => ({ k, d });
  const PRIOR = [
    { k: 'bal', btn: '🧱 블록 3개(1칸) · 1개(3칸)', q: '왼쪽 <em>1칸</em>에 블록 <em>3개</em>, 오른쪽 <em>3칸</em>에 <em>1개</em>. 받침목을 빼면?', picks: PICK, whys: ['왼쪽에 블록이 더 많아서', '오른쪽 블록이 더 멀리 있어서', '전에 해 본 것 같아서', '그냥 그럴 것 같아서'], go: '✋ 받침목 빼기', ans: ['E'], ms: 2200, play: p => A5.release(P('cube3', 1), P('cube1', 3), p), result: { name: '블록 3개(1칸) · 1개(3칸)', what: '수평이 되었어요', note: '가벼워도 멀리 있으면 버텨요' } },
    { k: 'up', btn: '🧱 블록 3개(1칸) · 1개(4칸)', q: '이번엔 블록 <em>1개</em>를 더 멀리, <em>4칸</em>에 놓았어요. 받침목을 빼면?', picks: PICK, whys: ['블록 3개가 더 무거워서', '블록 1개가 훨씬 멀리 있어서', '아까와 비슷해서', '그냥 그럴 것 같아서'], go: '✋ 받침목 빼기', ans: ['R'], ms: 2200, play: p => A5.release(P('cube3', 1), P('cube1', 4), p), result: { name: '블록 3개(1칸) · 1개(4칸)', what: '블록 1개 쪽이 내려갔어요', note: '1개가 3개를 들어 올렸어요!' } },
  ];
  const STUCK = [
    { k: 'far', btn: '🪨 받침돌을 손 가까이 두고 누르기', q: '긴 막대를 바위 밑에 넣고, 받침돌은 <em>손 가까이</em> 두었어요. 힘껏 누르면?', picks: [['Y', '바위가 들려요'], ['N', '안 들려요']], whys: ['긴 막대를 쓰니까', '바위가 너무 무거워서', '받침돌 자리 때문에', '그냥 그럴 것 같아서'], go: '👇 힘껏 누르기', ans: ['N'], ms: 2300, play: p => scene('far', p), result: { name: '받침돌 「손 가까이」', what: '힘껏 눌러도 안 들려요', note: '막대만으로는 안 돼요!' } },
  ];
  const THUMB = { bal: () => A5.release(P('cube3', 1), P('cube1', 3), 1, { cls: 'thumb' }), up: () => A5.release(P('cube3', 1), P('cube1', 4), 1, { cls: 'thumb' }), far: () => thumb('far') };

  window.SROOM.add({
    id: 's3107',
    labStep: 4,
    reviewLabel: '🔍 받침 자리 다시 해 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 마당에 큰 바위가 있어요. 손으로는 꿈쩍도 안 해요. <em>긴 막대</em>와 <em>받침돌</em>로 들 수 있을까요?`, sub: '힘이 센 사람이 아니어도 무거운 것을 들 수 있는 방법을 찾아봐요!' }),
      S_.first({ art: hookArt, q: '막대 끝을 바위 밑에 넣고 반대쪽 끝을 누를 거예요. <em>받침돌</em>은 어디에 두면 작은 힘으로 들 수 있을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '<em>전에 해 봤지?</em> 수평대에서 무게와 자리를 바꿔 봤어요. 다시 두 가지를 해 봐요.',
        art: () => A5.beam({ props: true }), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '가벼운 것도 받침점에서 멀리 있으면, 가까이 있는 무거운 것을 들어 올릴 수 있어요. 바위에도 써 볼까요?'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>긴 막대</em>만 있으면 바위도 번쩍 들 수 있을까요?',
        art: () => scene('far', 0), thumb: k => THUMB[k](), cases: STUCK, readyLabel: '받침 자리 바꿔 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '긴 막대만 쓰면 <em>언제나</em> 작은 힘으로 들 수 있나요?', opts: ['언제나 그래요', '아니에요'], ans: '아니에요', keepOrder: true, cls: 'c2', hints: ['방금 바위가 들렸나요?', '막대는 길었는데도 안 들렸어요.'], why: '맞아요! 긴 막대를 써도 안 들릴 때가 있어요. <em>받침돌의 자리</em>를 바꿔 보면 어떨까요?' }, done);
        },
      }),
      lab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '막대를 <em>받침점</em> 위에 올려 물체를 움직이는 도구를 <em>지레</em>라고 해요.',
          '받침점이 <em>물체 가까이</em>, 손에서 <em>멀리</em> 있을수록 작은 힘으로 들 수 있어요.',
          '지레를 써도 물체의 <em>무게는 그대로</em>예요. 작은 힘으로 드는 대신 손은 더 많이 움직여요.',
          '<em>장도리, 병따개, 시소</em>처럼 우리 생활에도 지레가 있어요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '힘이 세지 않아도 큰 바위를 들려면 <em>받침돌</em>을 어디에 두어야 할까요? 왜 그렇게 생각하는지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['비스듬한 판을 쓰면 힘이 덜 들까?', '가위는 어디가 받침점일까?', '아주 긴 막대면 지구도 들 수 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 작은 힘으로 바위를 드는 방법을 알아냈어요!`,
    qNames: { tq: '막대만 있으면 된다?', near: '가장 작은 힘', move: '손과 바위의 움직임', m0: '바위가 가벼워진다?', m1: '받침은 아무 데나?', p0: '작은 힘 지레', p1: '받침 옮기기', p2: '지레 도구', p3: '아빠와 시소' },
    preds: rec => [['prior', PRIOR], ['conflict', STUCK]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })).concat(rec.tr.lab && rec.tr.lab.length ? [`받침돌 자리 실험 순서: ${rec.tr.lab.map(k => POS[k].btn).join(' → ')}`] : []),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“시소에서 로희가 아빠를 들어 올리려면 어디에 앉아야 할까? 왜?”', '집에서: 병따개나 장도리를 보며 받침점·힘 주는 곳 찾아보기 (도구는 어른과 함께)'],
    limits: ['바위 무게와 누를 수 있는 힘의 크기는 정해 놓은 값이에요. 빨간 화살표 길이는 힘을 견주려고 그린 것이에요.', '막대 무게와 휘어짐, 받침돌이 밀리는 것은 생각하지 않았어요.', '실제로 무거운 것은 어른과 함께 들어야 해요. 지레가 미끄러지면 위험해요.'],
  }, { live: false });
  window.SROOM._art3107 = { hookArt, scene, conceptArt, hammerArt, three };
})();
