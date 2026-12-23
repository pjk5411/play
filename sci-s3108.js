/* =========================================================
   과학 탑 3학년 「빗면」(s3108) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과01-04] 지레·빗면을 이용해 작은 힘으로 일할 수 있음을 알기 (힘과 우리 생활)
   질문(무거운 짐을 마루 위로) → 처음 생각 → 번쩍 들기·지레(아는 것) → 지레로는 조금만 올라감
   → 짧고 가파른 판은 안 밀림(막히는 장면) → 판 길이 바꿔 보기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   내부 값: 필요한 미는 힘 = 짐 무게 × 높이 / 빗면 길이 (마찰은 생각하지 않음). 화면에는 식을 쓰지 않음
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.hands || !window.SROOM.hands.pushHand) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { pressHand, pushHand } = window.SROOM.hands;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'rp' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const GY = 430, H = 150, EDGE = 640;
  const sky = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/>`;
  const ground = () => `<rect x="0" y="${GY}" width="800" height="70" fill="#b9d98a"/><path d="M0 ${GY}H800" stroke="#6b9440" stroke-width="5"/><g stroke="#8db45e" stroke-width="3" stroke-linecap="round" fill="none"><path d="M70 466l6 -10l6 10M300 482l6 -10l6 10M520 462l6 -10l6 10M730 480l6 -10l6 10"/></g>`;
  // 마루(짐을 올릴 곳): 높이 H
  const deck = () => `<path d="M${EDGE} ${GY - H}H800V${GY}H${EDGE}Z" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><path d="M${EDGE} ${GY - H + 50}H800M${EDGE} ${GY - H + 100}H800M720 ${GY - H}v50M690 ${GY - H + 50}v50M740 ${GY - H + 100}v50" stroke="#94a3b8" stroke-width="3"/><rect x="${EDGE - 4}" y="${GY - H - 8}" width="170" height="14" rx="4" fill="#c4935a" stroke="#8a5525" stroke-width="4"/>`;
  // 택배 상자: (0,0)=바닥 왼쪽, 한 변 92
  const boxArt = () => `<rect x="0" y="-92" width="92" height="92" rx="8" fill="#d9a35f" stroke="#8a5525" stroke-width="5"/><rect x="36" y="-92" width="20" height="40" fill="#f3d9a4" stroke="#8a5525" stroke-width="3"/><path d="M8 -52H84" stroke="#a9713d" stroke-width="3" opacity=".7"/><path d="M12 -30h22M12 -18h32" stroke="#8a5525" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
  const box = (x, y, deg = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})">${boxArt()}</g>`;
  const arrow = (x1, y1, x2, y2, label, lx, ly) => { const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - Math.cos(a) * 30, by = y2 - Math.sin(a) * 30, hw = 24; const head = `M${f1(x2)} ${f1(y2)}L${f1(bx - Math.sin(a) * hw)} ${f1(by + Math.cos(a) * hw)}L${f1(bx + Math.sin(a) * hw)} ${f1(by - Math.cos(a) * hw)}Z`; return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="${head}" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M${f1(x1)} ${f1(y1)}L${f1(bx + Math.cos(a) * 4)} ${f1(by + Math.sin(a) * 4)}" stroke="#dc2626" stroke-width="15" stroke-linecap="round"/><path d="${head}" fill="#dc2626"/>${label ? chip(Math.round(lx), Math.round(ly), label, 32, '#b91c1c') : ''}`; };

  /* ---------- 빗면 ---------- */
  // len: 판 길이(px), 높이 H
  const PLANK = {
    steep: { len: 200, lift: false, btn: '짧은 판', what: '힘껏 밀어도 안 올라가요', say: '힘껏 밀어도 짐이 안 올라가요.' },
    mid: { len: 300, lift: true, F: .5, btn: '보통 판', what: '힘껏 밀어야 올라갔어요', say: '힘껏 밀어야 짐이 올라갔어요.' },
    long: { len: 440, lift: true, F: .34, btn: '긴 판', what: '밀 만했어요', say: '긴 판에서는 밀 만했어요.' },
    xlong: { len: 560, lift: true, F: .27, btn: '아주 긴 판', what: '가볍게 밀어도 올라갔어요', say: '아주 긴 판에서는 가볍게 밀어도 올라갔어요.' },
  };
  function scene(key, p = 0, o = {}) {
    const P = PLANK[key], L = P.len, ang = Math.asin(H / L), c = Math.cos(ang), s = Math.sin(ang), deg = -ang * 180 / Math.PI;
    const x0 = EDGE - L * c, y0 = GY;
    const pt = (d, up = 0) => [x0 + d * c - up * s, y0 - d * s - up * c];
    const u = clamp((p - .12) / .72), e = u * u * (3 - 2 * u);
    const d0 = Math.min(74, L - 100), d1 = L - 92;
    const d = P.lift ? d0 + (d1 - d0) * e : d0 + (p > .12 && p < .85 ? Math.sin(p * 55) * 3 : 0);
    const [bx, by] = pt(d, 7), [hx, hy] = pt(d, 7 + 44), end = p >= .9;
    const [ax, ay] = pt(0), [zx, zy] = pt(L);
    let top = '';
    if (end && !o.cls) {
      const len = P.lift ? 30 + P.F * 180 : 160, up = 150, [sx, sy] = pt(Math.max(d - 30, 10), up), ex = sx + len * c, ey = sy - len * s;
      top = arrow(sx, sy, ex, ey, P.lift ? '미는 힘' : '힘껏!', (sx + ex) / 2 - 40, (sy + ey) / 2 - 34);
    }
    const hand = o.hand === false ? '' : pushHand(hx, hy, { rot: deg, sc: .72 });
    return svg(`${sky()}${deck()}<path d="M${f1(ax)} ${f1(ay)}L${f1(zx)} ${f1(zy)}" stroke="#7c4a22" stroke-width="18" stroke-linecap="round"/><path d="M${f1(ax)} ${f1(ay)}L${f1(zx)} ${f1(zy)}" stroke="#d99a5b" stroke-width="10" stroke-linecap="round"/>${hand}${box(bx, by, deg)}${ground()}${top}`, p === 0 ? '마루에 걸쳐 놓은 ' + P.btn + ' 위의 짐' : P.lift ? '비스듬한 판을 따라 짐을 밀어 올림' : '가파른 판에서 짐이 안 올라감', o.cls || '');
  }
  const thumb = k => scene(k, 1, { cls: 'thumb' });

  /* ---------- 번쩍 들기 · 지레 ---------- */
  function liftArt(p = 0, o = {}) {
    const shake = p > .15 && p < .85 ? Math.sin(p * 55) * 3 : 0, x = 300 + shake;
    const up = p >= .9 && !o.cls ? arrow(x + 46, 320, x + 46, 190, '힘껏!', x + 46, 160) : '';
    return svg(`${sky()}${deck()}${box(x, GY)}${p > .1 ? pushHand(x - 2, GY - 16, { sc: .66, rot: 24 }) + pushHand(x + 94, GY - 16, { sc: .66, flip: true, rot: -24 }) : ''}${ground()}${up}`, p >= .9 ? '두 손으로 힘껏 들어도 짐이 꼼짝 안 함' : '바닥에 놓인 짐과 높은 마루', o.cls || '');
  }
  function leverArt(p = 0, o = {}) {
    const a = 110, len = 390, x0 = 130, fy = GY - 58, th0 = Math.asin(50 / a), k = clamp((p - .15) / .65), e = k * k * (3 - 2 * k), th = th0 * (1 - e), c = Math.cos(th), s = Math.sin(th), xf = x0 + a;
    const pt = d => [xf + d * c, fy - d * s];
    const [lx, ly] = pt(-a), [rx, ry] = pt(len - a), [bx, by] = pt(-a + 2), deg = -th * 180 / Math.PI;
    const line = `M${f1(lx)} ${f1(ly)}L${f1(rx)} ${f1(ry)}`;
    const mark = p >= .9 && !o.cls ? `<path d="M110 ${GY - H - 46}H${EDGE}" stroke="#0b63c5" stroke-width="5" stroke-dasharray="14 12"/>${chip(470, GY - H - 62, '마루 높이', 34, '#0b63c5')}` : '';
    return svg(`${sky()}${deck()}<path d="M${xf} ${fy + 4}C${xf + 14} ${fy + 12} ${xf + 40} ${GY - 16} ${xf + 40} ${GY}H${xf - 40}C${xf - 40} ${GY - 16} ${xf - 14} ${fy + 12} ${xf} ${fy + 4}Z" fill="#c08457" stroke="#7c4a22" stroke-width="4.5"/><path d="${line}" stroke="#7c4a22" stroke-width="20" stroke-linecap="round"/><path d="${line}" stroke="#d99a5b" stroke-width="12" stroke-linecap="round"/>${box(bx, by - 9, deg)}<g transform="translate(${f1(rx - 6)} ${f1(ry - 10)}) scale(-.72 .72)">${pressHand(0, 0)}</g>${ground()}${mark}`, p >= .9 ? '지레로는 짐이 조금만 올라감' : '지레 위에 올린 짐', o.cls || '');
  }

  /* ---------- 질문 그림 ---------- */
  const hookArt = () => svg(`${sky()}${deck()}${box(300, GY)}${ground()}<path d="M420 ${GY - 4}V${GY - H}" stroke="#0b63c5" stroke-width="7" stroke-dasharray="14 12"/><path d="M402 ${GY - H + 26}L420 ${GY - H}L438 ${GY - H + 26}" stroke="#0b63c5" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${chip(400, 90, '무거운 짐을 마루 위로!', 42)}`, '바닥의 무거운 상자와 높은 마루');

  /* ---------- 판 길이 실험 ---------- */
  const LAB = ['mid', 'long', 'xlong'];
  const card = k => api.el(`<div class="srm-res">${thumb(k)}<div>${PLANK[k].btn}: <b>${PLANK[k].what}</b></div></div>`);
  function lab() {
    const st = api.st, T = st.tr.lab || (st.tr.lab = []);
    const all = () => LAB.every(k => T.includes(k));
    api.setArt(T.length ? scene(T[T.length - 1], 1) : scene('mid', 0));
    const head = api.add('<div class="srm-say">판의 <em>길이</em>를 바꿔 가며 밀어 봐요. 마루 높이는 그대로예요.</div>');
    const keys = api.add('<div class="srm-opts c3"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    out.appendChild(card('steep'));
    T.forEach(k => out.appendChild(card(k)));
    let busy = false;
    const done = () => {
      keys.style.display = 'none';
      head.innerHTML = '판 길이에 따라 결과가 달랐어요. 아래 결과를 견주어 봐요.';
      api.ask('small', { q: '<em>가장 작은 힘</em>으로 짐이 올라간 판은?', opts: ['짧은 판', '보통 판', '아주 긴 판'], ans: '아주 긴 판', keepOrder: true, cls: 'c3', hints: ['“가볍게 밀어도 올라갔어요”를 찾아봐요.', '판이 길수록 덜 가파랐어요.'], why: '맞아요! 높이가 같다면 판이 <em>길고 덜 가파를수록</em> 작은 힘으로 올릴 수 있어요.' }, () => {
        api.ask('far', { q: '그 대신 달라진 것은?', opts: ['더 먼 거리를 밀어야 해요', '짐이 가벼워졌어요', '마루가 낮아졌어요'], ans: '더 먼 거리를 밀어야 해요', hints: ['긴 판에서 짐이 지나간 길을 떠올려 봐요.', '짐도, 마루 높이도 그대로였어요.'], why: '맞아요! 작은 힘으로 올리는 대신 <em>더 먼 거리</em>를 움직여야 해요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
      });
    };
    if (all()) return done();
    api.next(null, false);
    LAB.forEach(k => {
      const b = api.el(`<button class="srm-opt ${T.includes(k) ? 'sel' : ''}">${PLANK[k].btn}</button>`); keys.appendChild(b);
      b.onclick = () => {
        if (busy) return; busy = true; SFX.pop();
        $$('.srm-opt', keys).forEach((x, i) => x.classList.toggle('sel', x === b || T.includes(LAB[i])));
        document.querySelector('#srm .srm-art').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        api.anim(2600, p => api.setArt(scene(k, p)), () => {
          busy = false; api.speak(PLANK[k].say);
          if (!T.includes(k)) { T.push(k); api.keepState(); const c = card(k); out.appendChild(c); api.reveal(c); }
          if (all()) done();
        }, true);
      };
    });
    api.speak('판의 길이를 바꿔 가며 밀어 봐요.');
  }

  /* ---------- 생활 속 빗면 ---------- */
  const rampWay = () => svg(`${sky()}<path d="M470 ${GY - 120}H800V${GY}H470Z" fill="#f1d9b5" stroke="#a9713d" stroke-width="5"/><rect x="600" y="${GY - 270}" width="110" height="150" rx="10" fill="#c4935a" stroke="#8a5525" stroke-width="5"/><circle cx="688" cy="${GY - 195}" r="8" fill="#fde047" stroke="#8a5525" stroke-width="3"/><path d="M110 ${GY}L470 ${GY - 120}V${GY}Z" fill="#cbd5e1" stroke="#64748b" stroke-width="5" stroke-linejoin="round"/><path d="M110 ${GY - 56}L470 ${GY - 176}M110 ${GY - 56}V${GY}M290 ${GY - 116}V${GY - 60}M470 ${GY - 176}V${GY - 120}" stroke="#475569" stroke-width="9" stroke-linecap="round" fill="none"/>${ground()}${chip(290, 120, '경사로', 40)}`, '건물 문 앞의 경사로');
  const road = () => svg(`${sky()}<path d="M40 ${GY}L400 60L760 ${GY}Z" fill="#8fbf6a" stroke="#4d7c32" stroke-width="5" stroke-linejoin="round"/><path d="M140 ${GY}C300 ${GY - 40} 560 ${GY - 50} 590 ${GY - 96}C610 ${GY - 140} 300 ${GY - 140} 270 ${GY - 180}C250 ${GY - 220} 450 ${GY - 220} 490 ${GY - 256}C520 ${GY - 290} 420 ${GY - 290} 400 ${GY - 330}" stroke="#64748b" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M140 ${GY}C300 ${GY - 40} 560 ${GY - 50} 590 ${GY - 96}C610 ${GY - 140} 300 ${GY - 140} 270 ${GY - 180}C250 ${GY - 220} 450 ${GY - 220} 490 ${GY - 256}C520 ${GY - 290} 420 ${GY - 290} 400 ${GY - 330}" stroke="#fff" stroke-width="3" stroke-dasharray="14 14" fill="none"/>${ground()}${chip(160, 110, '구불구불 산길', 38)}`, '산을 구불구불 올라가는 길');

  /* ---------- 개념·오개념·연습 그림 ---------- */
  function conceptArt(i) {
    if (i === 0) return scene('long', 0, { hand: false }).replace('</g></svg>', `${chip(300, 200, '비스듬한 면 = 빗면', 40)}</g></svg>`);
    if (i === 1) return scene('xlong', 1);
    if (i === 2) return rampWay();
    return road();
  }
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const three = solved => {
    const row = (i, run) => { const y = 140 + i * 156, x1 = 690; return `<circle cx="80" cy="${y - 45}" r="32" fill="${solved && run === 470 ? '#22c55e' : '#fff'}" stroke="#1d3b57" stroke-width="4"/><text x="80" y="${y - 31}" font-size="40" text-anchor="middle" fill="${solved && run === 470 ? '#fff' : '#1d3b57'}">${'①②③'[i]}</text><path d="M${x1 - run} ${y}L${x1} ${y - 90}V${y}Z" fill="#d99a5b" stroke="#7c4a22" stroke-width="4" stroke-linejoin="round"/><rect x="${x1}" y="${y - 90}" width="70" height="90" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/>`; };
    return svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${row(0, 180)}${row(1, 470)}${row(2, 300)}`, '높이가 같고 길이가 다른 빗면 ①②③');
  };
  const Q_MYTH = [
    { q: '친구가 말해요. “판이 <em>가파를수록</em> 짧게 가니까 <em>힘도 적게</em> 들어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['짧은 판에서 짐을 밀었을 때를 떠올려 봐요.', '힘껏 밀었는데 올라갔나요?'], why: '맞아요! 가파른 판은 <em>짧지만 힘이 많이</em> 들어요. 길고 덜 가파른 판이 힘이 적게 들어요.', art: s => s ? scene('steep', 1) : talk('“가파른 판이', '힘도 적게 들어.”') },
    { q: '친구가 말해요. “빗면에 올리면 짐이 <em>가벼워져</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['빗면에 올려도 같은 상자예요.', '달라진 것은 상자의 무게일까요, 내가 주어야 하는 힘일까요?'], why: '맞아요! 짐의 무게는 <em>그대로</em>예요. 빗면을 쓰면 <em>작은 힘</em>으로 올릴 수 있는 거예요.', art: s => s ? scene('xlong', 1) : talk('“빗면에 올리면', '짐이 가벼워져.”') },
  ];
  const Q_PRAC = [
    { q: '같은 높이로 짐을 올려요. <em>가장 작은 힘</em>이 드는 빗면은?', opts: ['①', '②', '③'], ans: '②', keepOrder: true, cls: 'c3', hints: ['가장 덜 가파른 것을 찾아요.', '가장 길게 비스듬한 것은?'], why: '맞아요! <em>②</em>가 가장 길고 덜 가팔라요.', art: s => three(s) },
    { q: '빗면으로 짐을 올리면, 곧장 들어 올릴 때보다 짐이 움직이는 거리는?', opts: ['더 길어요', '더 짧아요', '똑같아요'], ans: '더 길어요', hints: ['비스듬한 길과 곧은 높이를 견줘 봐요.', '손가락으로 두 길을 따라가 봐요.'], why: '맞아요! 비스듬한 길은 곧장 올라가는 높이보다 <em>더 길어요</em>. 대신 힘이 적게 들어요.', art: () => scene('long', 0, { hand: false }) },
    { q: '다음 중 <em>빗면</em>을 이용한 것은?', opts: ['구불구불한 산길', '시소', '병따개'], ans: '구불구불한 산길', hints: ['시소와 병따개는 받침점이 있는 지레였어요.', '비스듬하게 올라가는 것을 찾아요.'], why: '맞아요! 산길을 구불구불 내면 <em>덜 가파른 빗면</em>이 되어 작은 힘으로 올라가요. 대신 더 멀리 걸어요.', art: s => s ? road() : svg(`${sky()}${ground()}<text x="400" y="250" font-size="54" text-anchor="middle" fill="#1d3b57">빗면은 어디에?</text>`, '빗면을 찾는 문제') },
    { q: '휠체어로 문 앞 경사로를 <em>더 쉽게</em> 올라가게 하려면?', opts: ['더 길고 덜 가파르게 만들어요', '더 짧고 가파르게 만들어요', '계단으로 바꿔요'], ans: '더 길고 덜 가파르게 만들어요', hints: ['판 길이를 바꿔 본 실험을 떠올려 봐요.', '작은 힘이 들었던 판은 어땠나요?'], why: '맞아요! 경사로가 <em>길고 덜 가파를수록</em> 작은 힘으로 올라갈 수 있어요.', art: () => rampWay() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['짧고 가파른 판을 놓아요', '긴 판을 비스듬히 놓아요', '판 길이는 상관없어요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'lift', btn: '💪 번쩍 들기', q: '무거운 상자를 두 손으로 <em>힘껏</em> 들면 어떻게 될까요?', picks: [['Y', '번쩍 들려요'], ['N', '안 들려요']], whys: ['힘껏 들면 되니까', '상자가 너무 무거워서', '두 손을 써서', '그냥 그럴 것 같아서'], go: '💪 힘껏 들기', ans: ['N'], ms: 2000, play: p => liftArt(p), result: { name: '번쩍 들기', what: '꼼짝도 안 해요', note: '로희 힘보다 무거워요' } },
    { k: 'lever', btn: '🪵 지레로 누르기', q: '전에 해 봤지? <em>지레</em>로 상자를 올려 봐요. 마루 위까지 올라갈까요?', picks: [['Y', '마루 위까지 올라가요'], ['N', '조금만 올라가요']], whys: ['지레는 작은 힘으로 드니까', '막대 끝은 조금만 움직여서', '받침돌이 있어서', '그냥 그럴 것 같아서'], go: '👇 누르기', ans: ['N'], ms: 2300, play: p => leverArt(p), result: { name: '지레로 누르기', what: '조금만 올라갔어요', note: '마루 높이에는 못 미쳐요' } },
  ];
  const STUCK = [
    { k: 'steep', btn: '📏 짧은 판 놓고 밀기', q: '마루에 <em>짧은 판</em>을 걸치고 상자를 밀어 올려요. 올라갈까요?', picks: [['Y', '올라가요'], ['N', '안 올라가요']], whys: ['판을 따라 밀면 되니까', '판이 너무 가팔라서', '상자가 무거워서', '그냥 그럴 것 같아서'], go: '✋ 힘껏 밀기', ans: ['N'], ms: 2300, play: p => scene('steep', p), result: { name: '짧은 판', what: '힘껏 밀어도 안 올라가요', note: '판만 있으면 되는 게 아니었어요' } },
  ];
  const THUMB = { lift: () => liftArt(1, { cls: 'thumb' }), lever: () => leverArt(1, { cls: 'thumb' }), steep: () => thumb('steep') };

  window.SROOM.add({
    id: 's3108',
    labStep: 4,
    reviewLabel: '🔍 판 길이 다시 해 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 무거운 택배 상자를 <em>높은 마루</em> 위에 올려야 해요. 들기엔 너무 무거워요. 어떻게 할까요?`, sub: '작은 힘으로 무거운 짐을 높은 곳에 올리는 방법을 찾아봐요!' }),
      S_.first({ art: hookArt, q: '비스듬한 판을 마루에 걸치고 상자를 밀 거예요. <em>어떤 판</em>이 작은 힘으로 올리기 좋을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>아는 방법</em>으로 해 봐요. 두 가지를 모두 해 봐요.',
        art: () => hookArt(), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '번쩍 들 수도 없고, 지레로는 조금밖에 못 올려요. 마루까지 올릴 다른 방법이 필요해요!'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>판</em>을 비스듬히 놓고 밀면 될까요?',
        art: () => scene('steep', 0), thumb: k => THUMB[k](), cases: STUCK, readyLabel: '판 길이 바꿔 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '비스듬한 판만 놓으면 <em>언제나</em> 작은 힘으로 올릴 수 있나요?', opts: ['언제나 그래요', '아니에요'], ans: '아니에요', keepOrder: true, cls: 'c2', hints: ['방금 상자가 올라갔나요?', '판을 놓았는데도 안 올라갔어요.'], why: '맞아요! 판이 있어도 안 될 때가 있어요. <em>판의 길이</em>를 바꿔 보면 어떨까요?' }, done);
        },
      }),
      lab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '이렇게 <em>비스듬하게 기울어진 면</em>을 <em>빗면</em>이라고 해요.',
          '높이가 같다면, 빗면이 <em>길고 덜 가파를수록</em> 작은 힘으로 올릴 수 있어요. 대신 더 먼 거리를 움직여요.',
          '문 앞의 <em>경사로</em>는 빗면이에요. 휠체어나 유모차가 쉽게 올라가요.',
          '산길을 <em>구불구불</em> 내면 덜 가파른 빗면이 되어 차가 올라가기 쉬워요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '힘이 세지 않아도 무거운 상자를 <em>마루 위</em>에 올리려면 어떤 판을 어떻게 놓아야 할까요? 왜 그렇게 생각하는지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['왜 계단 옆에 경사로를 만들까?', '아주아주 긴 판이면 힘이 안 들까?', '나사못에도 빗면이 숨어 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 빗면으로 작은 힘을 써서 짐을 올렸어요!`,
    qNames: { tq: '판만 있으면 된다?', small: '작은 힘 빗면', far: '그 대신 달라진 것', m0: '가파를수록 힘이 적다?', m1: '짐이 가벼워진다?', p0: '작은 힘 빗면 고르기', p1: '움직인 거리', p2: '빗면 찾기', p3: '경사로' },
    preds: rec => [['prior', PRIOR], ['conflict', STUCK]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })).concat(rec.tr.lab && rec.tr.lab.length ? [`판 길이 실험 순서: ${rec.tr.lab.map(k => PLANK[k].btn).join(' → ')}`] : []),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“우리 동네에서 경사로를 본 곳은 어디야? 왜 거기에 있을까?”', '집에서: 책으로 높이를 만들고 긴 판·짧은 판에 장난감을 밀어 올려 손에 드는 힘 견주기'],
    limits: ['짐 무게와 밀 수 있는 힘은 정해 놓은 값이에요. 빨간 화살표 길이는 힘을 견주려고 그린 것이에요.', '바닥과 상자 사이의 마찰은 생각하지 않았어요. 실제로는 끌리는 힘이 더 들고, 상자가 미끄러져 내려올 수도 있어요.'],
  }, { live: false });
  window.SROOM._art3108 = { hookArt, scene, liftArt, leverArt, conceptArt, three, rampWay, road };
})();
