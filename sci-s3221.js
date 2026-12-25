/* =========================================================
   과학 탑 3학년 「소리가 나는 물체는 떨려요」(s3221) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과07-01] (2022 개정)
   질문(북·줄·목소리) → 처음 생각 → 소리굽쇠 치기(아는 것: 치면 소리) → 가만히 있는 듯한데 물에 대면 튀어요(막히는 장면)
   → 좁쌀 북·손으로 잡기·목에 손 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.sound) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { svg, chip, fork, mallet, waves, ping, once, hand, girl } = window.SROOM.sound;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const sky = (c = '#fff7ea') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>`;
  const wob = (p, a) => p > .15 && p < 1 ? Math.sin(p * 150) * a : 0;

  /* ---------- 소리굽쇠를 고무망치로 ---------- */
  const s1 = once(.2);
  function strike(hit, p = 0, o = {}) {
    s1(p, () => hit && ping(440, 1.6));
    const sw = hit ? clamp(p / .2) : 0, ringing = hit && p > .2;
    const ma = hit ? 70 - 70 * sw + (p > .2 ? clamp((p - .2) / .2) * 50 : 0) : 60;
    const mx = hit ? 560 - 74 * sw + (p > .2 ? clamp((p - .2) / .2) * 90 : 0) : 650;
    const name = hit ? '고무망치로 치기' : '그냥 들고 있기';
    return svg(`${sky()}${fork(400, 318, { spread: ringing ? wob(p, 9) : 0, blur: ringing && p >= 1 ? 9 : 0 })}${hand(410, 396, .8, -8)}${mallet(mx, 160, ma)}${ringing ? waves(400, 190, clamp((p - .2) / .5), { r0: 120 }) : ''}${chip(400, 52, `소리굽쇠 ${name}`, 36)}${p >= 1 ? chip(400, 478, hit ? '“웅~” 소리가 나요' : '소리가 안 나요', 34, hit ? '#0b63c5' : '#475569') : ''}`, p >= 1 ? (hit ? '친 소리굽쇠에서 소리가 나요' : '가만히 든 소리굽쇠는 조용해요') : name, o.cls || '');
  }
  /* ---------- 물에 살짝 대기 ---------- */
  const s2 = once(.2);
  function dip(ring, p = 0, o = {}) {
    s2(p, () => ring && ping(440, 1.4));
    const k = clamp((p - .1) / .45), y = 120 + 55 * k, touch = p > .55, WL = 318;
    const splash = ring && touch ? Array.from({ length: 14 }, (_, i) => { const t = p >= 1 ? ((i * .137) % 1) * .7 + .15 : ((p * 6 + i * .137) % 1), side = i % 2 ? 1 : -1, x = 400 + side * (52 + t * (50 + (i % 4) * 26)), yy = WL - 4 - Math.sin(t * Math.PI) * (50 + (i % 3) * 30); return `<circle cx="${f(x)}" cy="${f(yy)}" r="${f(5 + (i % 3) * 2)}" fill="#3fa9dc"/>`; }).join('') : '';
    const ripple = ring && touch ? [1, 2, 3].map(i => `<ellipse cx="400" cy="${WL}" rx="${60 + i * 34}" ry="${6 + i * 3}" fill="none" stroke="#2b83b3" stroke-width="3" opacity="${f(1 - i * .25)}"/>`).join('') : '';
    const bowl = `<path d="M190 ${WL} H 610 C 604 410 520 442 400 442 C 280 442 196 410 190 ${WL}Z" fill="#8fd0ee" opacity=".75"/><path d="M180 290 C 184 420 280 452 400 452 C 520 452 616 420 620 290" fill="none" stroke="#5d9fbd" stroke-width="9" ${RJ}/><path d="M190 ${WL} H 610" stroke="#2b83b3" stroke-width="5"/>`;
    const name = ring ? '울리는 소리굽쇠' : '조용한 소리굽쇠';
    // 갈래가 아래를 향하도록 뒤집음: 끝(갈래) 위치 = y + 160
    const fk = fork(400, y, { flip: true, len: 160, spread: ring ? wob(p, 8) : 0, blur: ring && p >= 1 ? 8 : 0 });
    return svg(`${sky()}${fk}${bowl}${ripple}${splash}${hand(410, y - 78, .66, -10)}${chip(150, 52, name, 34)}${chip(150, 94, '물에 살짝 대기', 34)}${p >= 1 ? chip(400, 486, ring ? '물이 튀어 올라요!' : '물이 잔잔해요', 34, ring ? '#b91c1c' : '#475569') : ''}`, p >= 1 ? (ring ? '울리는 소리굽쇠를 대자 물이 튀었어요' : '조용한 소리굽쇠를 대면 물이 잔잔해요') : `${name}를 물에 대기`, o.cls || '');
  }
  /* ---------- 좁쌀 올린 북 ---------- */
  const s3 = once(.2);
  function drum(p = 0, o = {}) {
    s3(p, () => { if (typeof tone === 'function') { tone(110, .5, 'sine', .5, 0, 70); tone(160, .25, 'triangle', .2, 0, 90); } });
    const hit = p > .2, sw = clamp(p / .2), back = clamp((p - .2) / .2);
    const grains = Array.from({ length: 46 }, (_, i) => { const gx = 286 + (i * 67) % 232, gy = 222 + (i * 23) % 56, t = p >= 1 ? ((i * .173) % 1) : (p * 4 + i * .173) % 1, up = hit ? Math.sin(t * Math.PI) * (24 + (i % 5) * 22) : 0; return `<ellipse cx="${gx}" cy="${f(gy - up)}" rx="7" ry="5" fill="#f2b84b" stroke="#8a5a12" stroke-width="2"/>`; }).join('');
    const body = `<path d="M230 250 V 380 C 230 414 306 440 400 440 C 494 440 570 414 570 380 V 250" fill="#e5484d" stroke="#8f1f24" stroke-width="6" ${RJ}/><path d="M236 290 L 290 420 L 346 306 L 400 436 L 456 306 L 510 420 L 564 290" fill="none" stroke="#ffd86b" stroke-width="7" ${RJ}/><ellipse cx="400" cy="250" rx="170" ry="54" fill="#f8ecd2" stroke="#8f1f24" stroke-width="9"/>`;
    const stick = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 H 170" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><circle r="20" fill="#f8fafc" stroke="#64748b" stroke-width="5"/></g>`;
    return svg(`${sky()}${body}${grains}${stick(470 + (hit ? 70 * back : 0), 110 + 130 * sw - (hit ? 100 * back : 0), -28)}${hit ? waves(400, 260, clamp((p - .2) / .5), { r0: 190 }) : ''}${chip(400, 52, '좁쌀을 올린 북 치기', 36)}${p >= 1 ? chip(400, 486, '“둥~” 좁쌀이 튀어 올라요', 34, '#b91c1c') : ''}`, p >= 1 ? '북을 치자 좁쌀이 튀어 올라요' : '좁쌀을 올린 북', o.cls || '');
  }
  /* ---------- 울리는 소리굽쇠를 손으로 꽉 잡기 ---------- */
  const s4 = once(.05);
  function grab(p = 0, o = {}) {
    s4(p, () => ping(440, 1.1));
    const k = clamp((p - .45) / .2), held = p > .65, ringing = !held;
    const hx = 576 - 158 * k;
    return svg(`${sky()}${fork(400, 318, { spread: ringing ? wob(p + .2, 9) : 0, blur: ringing && p < .1 ? 9 : 0 })}${ringing ? waves(400, 190, p < .1 ? 1 : 1, { r0: 120, col: '#2a8fd8' }) : ''}${hand(410, 396, .8, -8)}${hand(hx, 160, 1.05)}${chip(400, 52, '울리는 소리굽쇠 꽉 잡기', 36)}${p >= 1 ? chip(400, 478, '떨림이 멈추고 소리도 멈췄어요', 34, '#475569') : ''}`, p >= 1 ? '손으로 잡자 떨림과 소리가 멈췄어요' : '울리는 소리굽쇠', o.cls || '');
  }
  /* ---------- 목에 손 대고 아~ ---------- */
  const s5 = once(.25);
  function throat(p = 0, o = {}) {
    s5(p, () => { if (typeof tone === 'function') { tone(262, 1.3, 'triangle', .22); tone(524, 1.3, 'sine', .07); } });
    const open = clamp((p - .15) / .15), on = p > .25, sh = on && p < 1 ? Math.sin(p * 170) * 3 : 0;
    const buzz = on ? `<g stroke="#e5484d" stroke-width="6" fill="none" ${RJ} transform="translate(${f(sh)} 0)"><path d="M346 350 l -14 9 l 14 9 l -14 9 l 14 9"/><path d="M322 344 l -14 9 l 14 9 l -14 9 l 14 9 l -14 9 l 14 9"/></g>` : '';
    return svg(`${sky('#eef6ff')}${girl({ open })}${hand(392 + sh, 366, .82, 6)}${buzz}${on ? waves(400, 290, clamp((p - .25) / .5), { r0: 180 }) : ''}${chip(130, 52, '목에 손 대고', 34)}${chip(130, 94, '“아~”', 34)}${p >= 1 ? chip(670, 300, '손에', 34, '#b91c1c') + chip(670, 342, '부르르!', 34, '#b91c1c') : ''}`, p >= 1 ? '아 소리를 내자 목에 댄 손에 떨림이 느껴져요' : '목에 손을 댄 아이', o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const rubber = (p = 1) => { const a = p ? 30 : 0; return `<g transform="translate(400 290)"><rect x="-230" y="0" width="460" height="120" rx="14" fill="#c98f55" stroke="#7c4a22" stroke-width="6"/><ellipse cy="50" rx="66" ry="34" fill="#5b3717"/>${a ? `<path d="M-230 -6 Q 0 ${-6 - a * 2} 230 -6 Q 0 ${-6 + a * 2} -230 -6Z" fill="#e5484d" opacity=".22"/><path d="M-230 -6 Q 0 ${-6 - a * 2} 230 -6 M -230 -6 Q 0 ${-6 + a * 2} 230 -6" fill="none" stroke="#e5484d" stroke-width="4" opacity=".55"/>` : ''}<path d="M-230 -6 H 230" stroke="#e5484d" stroke-width="9"/></g>`; };
  const rubberArt = (on, title) => svg(`${sky()}${rubber(on ? 1 : 0)}${on ? waves(400, 270, 1, { r0: 160 }) : ''}${title ? chip(400, 60, title, 36) : ''}`, on ? '튕겨서 떨리는 고무줄' : '상자에 건 고무줄');
  const hookArt = () => svg(`${sky()}${[0, 1, 2].map(i => panel(14 + i * 262, 60, 248, 380)).join('')}<g transform="translate(138 250) scale(.46) translate(-400 -300)"><path d="M230 250 V 380 C 230 414 306 440 400 440 C 494 440 570 414 570 380 V 250" fill="#e5484d" stroke="#8f1f24" stroke-width="10"/><ellipse cx="400" cy="250" rx="170" ry="54" fill="#f8ecd2" stroke="#8f1f24" stroke-width="12"/></g><g transform="translate(400 250) scale(.46) translate(-400 -330)">${rubber(0)}</g><g transform="translate(662 228) scale(.56) translate(-400 -250)">${girl({ open: 1 })}</g>${chip(138, 400, '북', 36)}${chip(400, 400, '고무줄 기타', 34)}${chip(662, 400, '목소리', 36)}`, '북, 고무줄 기타, 목소리');
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “소리굽쇠는 <em>가만히 있는데</em> 소리만 나와.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['물에 댔을 때를 떠올려 봐요.', '눈에 안 보이면 안 움직이는 걸까요?'], why: '맞아요! 너무 <em>빠르고 작게 떨려서</em> 눈에 잘 안 보일 뿐이에요.', art: s => s ? dip(true, 1) : talk('“소리굽쇠는 가만히', '있는데 소리만 나.”') },
    { q: '친구가 말해요. “울리는 물체를 <em>손으로 꽉 잡아도</em> 소리는 <em>계속</em> 나.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['손으로 소리굽쇠를 잡았을 때 어떻게 되었나요?', '떨림이 멈추면?'], why: '맞아요! 손이 <em>떨림을 멈추면</em> 소리도 곧 멈춰요.', art: s => s ? grab(1) : talk('“꽉 잡아도', '소리는 계속 나.”') },
  ];
  const Q_PRAC = [
    { q: '지금 <em>소리가 나고 있는</em> 것은?', opts: ['튕겨서 떨리는 고무줄', '서랍 속 종', '벽에 걸린 북'], ans: '튕겨서 떨리는 고무줄', hints: ['소리가 나려면 무엇이 있어야 하나요?', '떨고 있는 것을 찾아요.'], why: '맞아요! <em>떨리고 있는</em> 고무줄에서 소리가 나요.', art: s => rubberArt(!!s) },
    { q: '북을 치고 <em>북면에 손바닥</em>을 대면?', opts: ['소리가 곧 멈춰요', '소리가 더 커져요', '아무 변화가 없어요'], ans: '소리가 곧 멈춰요', hints: ['손이 떨림을 어떻게 하나요?', '소리굽쇠를 잡았을 때와 같아요.'], why: '맞아요! 손이 <em>떨림을 멈춰서</em> 소리도 멈춰요.', art: () => drum(0) },
    { q: '북을 칠 때 <em>좁쌀이 튀는</em> 까닭은?', opts: ['북면이 떨려서', '좁쌀이 살아 있어서', '북이 뜨거워져서'], ans: '북면이 떨려서', hints: ['좁쌀 아래에는 무엇이 있나요?', '소리가 날 때 물체는 어떻게 되나요?'], why: '맞아요! <em>북면이 떨려서</em> 위의 좁쌀이 튀어요.', art: s => drum(s ? 1 : 0) },
    { q: '소리가 나는 스피커에 <em>손끝</em>을 살짝 대면?', opts: ['떨림이 느껴져요', '차가워져요', '아무것도 못 느껴요'], ans: '떨림이 느껴져요', hints: ['목에 손을 댔을 때를 떠올려 봐요.', '소리가 나는 것은 모두 어떤 공통점이 있나요?'], why: '맞아요! 스피커도 <em>떨려서</em> 소리를 내요.', art: () => svg(`${sky('#eaf6ff')}<rect x="220" y="80" width="300" height="360" rx="26" fill="#4b5563" stroke="#1f2937" stroke-width="7"/><circle cx="370" cy="300" r="104" fill="#1f2937" stroke="#9aa4b2" stroke-width="10"/><circle cx="370" cy="300" r="40" fill="#6b7280"/><circle cx="370" cy="150" r="36" fill="#1f2937" stroke="#9aa4b2" stroke-width="7"/>${waves(370, 290, 1, { r0: 180, col: '#2a8fd8' })}`, '소리가 나는 스피커') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['물체는 가만히 있고 소리만 나와요', '물체가 부르르 떨려요', '물체가 뜨거워져요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'st', btn: '🔕 그냥 들고 있기', q: '소리굽쇠를 <em>그냥 들고만</em> 있으면 소리가 날까요?', picks: [['Y', '나요'], ['N', '안 나요']], whys: ['아무것도 안 했으니까', '쇠는 늘 소리가 나서', '손으로 잡고 있어서', '그냥 그럴 것 같아서'], go: '✋ 들고 있기', ans: ['N'], ms: 1800, play: p => strike(false, p), result: { name: '그냥 들기', what: '조용해요', note: '가만히 있으면 소리가 안 나요' } },
    { k: 'ht', btn: '🔨 고무망치로 치기', q: '<em>고무망치로 톡</em> 치면?', picks: [['Y', '소리가 나요'], ['N', '안 나요']], whys: ['치면 소리가 나는 걸 알아서', '고무라 푹신해서', '작은 물건이라서', '그냥 그럴 것 같아서'], go: '🔨 치기', ans: ['Y'], ms: 2600, play: p => strike(true, p), result: { name: '고무망치', what: '“웅~” 소리가 나요', note: '눈으로 보면 모양은 비슷해 보여요' } },
  ];
  const HARD = [
    { k: 'q', btn: '💧 조용한 것 대기', q: '먼저 <em>조용한</em> 소리굽쇠를 물에 살짝 대면?', picks: [['S', '잔잔해요'], ['J', '물이 튀어요']], whys: ['아무것도 안 했으니까', '쇠가 닿으니까', '물은 늘 튀어서', '그냥 그럴 것 같아서'], go: '💧 대기', ans: ['S'], ms: 2600, play: p => dip(false, p), result: { name: '조용한 소리굽쇠', what: '물이 잔잔해요', note: '견주어 볼 기준이에요' } },
    { k: 'r', btn: '🔊 울리는 것 대기', q: '이번에는 <em>“웅~” 울리는</em> 소리굽쇠를 대면? 눈으로 보면 가만히 있는 것 같았어요.', picks: [['S', '잔잔해요'], ['J', '물이 튀어요']], whys: ['눈으로 보니 가만히 있어서', '몰래 움직이고 있을 것 같아서', '소리는 물과 상관없어서', '그냥 그럴 것 같아서'], go: '💧 대기', ans: ['J'], ms: 3000, play: p => dip(true, p), result: { name: '울리는 소리굽쇠', what: '물이 튀어 올라요', note: '사실은 떨고 있었어요' } },
  ];
  const LAB = [
    { k: 'dr', btn: '🥁 좁쌀 북', q: '북 위에 <em>좁쌀</em>을 올리고 치면?', picks: [['J', '좁쌀이 튀어요'], ['S', '좁쌀은 그대로']], whys: ['북면이 떨릴 것 같아서', '북은 커서 안 움직여서', '좁쌀이 무거워서', '그냥 그럴 것 같아서'], go: '🥁 치기', ans: ['J'], ms: 2800, play: p => drum(p), result: { name: '좁쌀 북', what: '좁쌀이 튀어 올라요', note: '북면이 떨려요' } },
    { k: 'gr', btn: '✋ 꽉 잡기', q: '<em>울리는</em> 소리굽쇠의 갈래를 손으로 꽉 잡으면 소리는?', picks: [['G', '계속 나요'], ['S', '멈춰요']], whys: ['이미 난 소리라서', '떨림을 손이 막을 것 같아서', '쇠는 단단해서', '그냥 그럴 것 같아서'], go: '✋ 잡기', ans: ['S'], ms: 3000, play: p => grab(p), result: { name: '꽉 잡기', what: '소리가 멈춰요', note: '떨림이 멈췄어요' } },
    { k: 'th', btn: '🗣️ 목에 손', q: '목에 손을 대고 <em>“아~”</em> 하면 손에는?', picks: [['B', '부르르 떨려요'], ['N', '아무 느낌 없어요']], whys: ['목에서 소리가 나니까', '소리는 입에서만 나서', '손이 차가워서', '그냥 그럴 것 같아서'], go: '🗣️ 아~', ans: ['B'], ms: 3000, play: p => throat(p), result: { name: '목에 손', what: '부르르 떨려요', note: '내 목도 떨려요' } },
  ];
  const THUMB = { st: () => strike(false, 1, { cls: 'thumb' }), ht: () => strike(true, 1, { cls: 'thumb' }), q: () => dip(false, 1, { cls: 'thumb' }), r: () => dip(true, 1, { cls: 'thumb' }), dr: () => drum(1, { cls: 'thumb' }), gr: () => grab(1, { cls: 'thumb' }), th: () => throat(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3221',
    labStep: 4,
    reviewLabel: '🔍 떨림 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, <em>북</em>, <em>고무줄</em>, <em>목소리</em>! 소리가 날 때 물체에는 무슨 일이 생길까?`, sub: '눈과 손으로 직접 알아봐요. 소리를 켜 두세요!' }),
      S_.first({ art: hookArt, q: '소리가 날 때 <em>물체</em>는 어떻게 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>소리굽쇠</em>로! 두 가지를 모두 해 봐요.',
        art: () => strike(false, 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('치면 소리가 났어요. 그런데 눈으로 보면 소리굽쇠는 그대로인 것 같아요. 정말 가만히 있을까요?'); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '눈으로는 안 보여도 <em>물</em>은 알 수 있을지 몰라요.',
        art: () => dip(false, 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '다른 물체도 알아보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '눈에는 가만히 있는 것 같은데 <em>물이 튄</em> 까닭은?', opts: ['아주 빠르게 떨고 있어서', '소리굽쇠가 뜨거워서', '물이 저절로 튀어서'], ans: '아주 빠르게 떨고 있어서', hints: ['조용한 것을 댔을 때는 어땠나요?', '두 소리굽쇠의 다른 점은 소리뿐이었어요.'], why: '맞아요! 소리가 나는 소리굽쇠는 <em>아주 빠르게 떨고</em> 있어요. 너무 빨라 눈에 잘 안 보였어요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '다른 물체도 그럴까? 세 가지를 모두 해 봐요.',
        art: () => drum(0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('common', { q: '북, 소리굽쇠, 목소리에서 찾은 <em>공통점</em>은?', opts: ['소리가 날 때 떨려요', '모두 쇠로 만들었어요', '모두 손으로 쳐야 해요'], ans: '소리가 날 때 떨려요', hints: ['좁쌀, 손끝의 느낌을 떠올려요.', '멈추면 어떻게 되었나요?'], why: '맞아요! 소리가 나는 물체는 <em>떨려요</em>. 떨림이 멈추면 소리도 멈춰요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>소리가 나는 물체는 떨려요.</em> 북, 고무줄, 스피커가 그래요.',
          '<em>떨림이 멈추면</em> 소리도 멈춰요. 그래서 종을 꽉 잡으면 조용해져요.',
          '떨림이 <em>눈에 안 보일 때</em>도 있어요. 물이나 좁쌀, 손끝으로 알 수 있어요.',
          '목소리도 <em>목 안의 성대가 떨려서</em> 나요.',
        ],
        art: i => [rubberArt(true), grab(1), dip(true, 1), throat(1)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '소리가 날 때 물체에 무슨 일이 생기는지, <em>어떻게 알아냈는지</em> <em>내 말로</em> 설명해 봐요.',
        wonders: ['물속에서도 소리가 날까?', '모기는 어떻게 윙 소리를 낼까?', '북을 세게 치면 뭐가 달라질까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 소리의 비밀 “떨림”을 찾았어요!`,
    qNames: { tq: '물이 튄 까닭', common: '소리의 공통점', m0: '가만히 있는데 소리?', m1: '잡아도 계속 난다?', p0: '소리 나는 것', p1: '북면에 손', p2: '좁쌀', p3: '스피커' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '숟가락으로 컵을 치고 손가락을 대 보며 떨림 말하기', '“조용히 하고 싶을 때 무엇을 멈추면 될까?” 이야기하기'],
    limits: ['갈래가 벌어지고 오므라드는 모습은 알아보기 쉽게 크게 그렸어요. 실제 떨림은 아주 작고 빨라요.', '둥근 줄은 소리가 퍼지는 것을 표시한 것이에요. 실제로 눈에 보이지는 않아요.', '유리나 소리굽쇠 실험은 어른과 함께 해요.'],
  });
  window.SROOM._art3221 = { strike, dip, drum, grab, throat, hookArt, rubberArt };
})();
